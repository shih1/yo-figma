#!/usr/bin/env python3
"""Zero-dependency local dev server for Figma-at-Home (yo-illuminate studio).

Serves:
  - /               -> studio/ (read/write deck studio, no-store cache)
  - /ui/*           -> ui/ (read-only mount of live HUD assets)
  - /api/events     -> SSE live-reload when studio/ or ui/ files change
  - /api/decks      -> GET list of saved decks in studio/decks/*.json
  - /api/decks/:id  -> GET / POST / DELETE deck JSON files
"""

from __future__ import annotations

import argparse
import json
import mimetypes
import os
import re
import sys
import time
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlparse

STUDIO_DIR = Path(__file__).resolve().parent
DEFAULT_UI_DIR = Path(os.environ.get("YO_FIGMA_UI_DIR", str(Path.home() / "yo-illuminate" / "ui"))).expanduser()
UI_DIR = DEFAULT_UI_DIR
DEFAULT_DECK = os.environ.get("YO_FIGMA_DEFAULT_DECK", "").strip()
DECKS_DIR = STUDIO_DIR / "decks"

SAFE_DECK_RE = re.compile(r"^[a-zA-Z0-9][a-zA-Z0-9._-]{0,63}$")
WATCH_EXTS = {".html", ".css", ".js", ".svg"}


def compute_watch_signature() -> str:
    """Return a lightweight mtime signature across studio/ and ui/ assets."""
    items: list[tuple[str, int]] = []
    for base in (STUDIO_DIR, UI_DIR):
        if not base.exists():
            continue
        for root, dirs, files in os.walk(base):
            # Skip saved decks so saving a deck doesn't trigger a full page reload.
            dirs[:] = [d for d in dirs if d not in ("decks", "__pycache__", ".git")]
            for name in files:
                p = Path(root) / name
                if p.suffix.lower() not in WATCH_EXTS:
                    continue
                try:
                    items.append((str(p), p.stat().st_mtime_ns))
                except OSError:
                    continue
    items.sort()
    return str(hash(tuple(items)))


def deck_path(name: str) -> Path | None:
    clean = name.removesuffix(".json").strip()
    if not SAFE_DECK_RE.match(clean):
        return None
    return DECKS_DIR / f"{clean}.json"


class StudioHandler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, fmt: str, *args: object) -> None:
        if os.environ.get("STUDIO_QUIET") == "1":
            return
        sys.stderr.write(f"[studio] {self.address_string()} - {fmt % args}\n")

    def send_json(self, status: int, payload: object) -> None:
        body = json.dumps(payload, indent=2).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def serve_file(self, base_dir: Path, rel_path: str) -> None:
        rel_clean = unquote(rel_path).lstrip("/")
        if rel_clean == "":
            rel_clean = "index.html"
        target = (base_dir / rel_clean).resolve()
        try:
            target.relative_to(base_dir.resolve())
        except ValueError:
            self.send_json(HTTPStatus.FORBIDDEN, {"ok": False, "error": "forbidden"})
            return

        if target.is_dir():
            target = target / "index.html"
        if not target.is_file():
            self.send_json(HTTPStatus.NOT_FOUND, {"ok": False, "error": "not found"})
            return

        ctype, _ = mimetypes.guess_type(str(target))
        if not ctype:
            ctype = "application/octet-stream"
        if ctype.startswith("text/") or ctype in ("application/javascript", "application/json"):
            ctype = f"{ctype}; charset=utf-8"

        data = target.read_bytes()
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", ctype)
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def handle_sse(self) -> None:
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", "text/event-stream")
        self.send_header("Cache-Control", "no-cache")
        self.send_header("Connection", "keep-alive")
        self.end_headers()

        last_sig = compute_watch_signature()
        try:
            self.wfile.write(b": studio-connected\n\n")
            self.wfile.flush()
            while True:
                time.sleep(0.6)
                sig = compute_watch_signature()
                if sig != last_sig:
                    last_sig = sig
                    self.wfile.write(f"event: reload\ndata: {sig}\n\n".encode("utf-8"))
                    self.wfile.flush()
        except (BrokenPipeError, ConnectionResetError, OSError):
            return

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        path = parsed.path

        if path == "/api/health":
            self.send_json(HTTPStatus.OK, {"ok": True, "service": "figma-at-home", "defaultDeck": DEFAULT_DECK})
            return

        if path == "/api/events":
            self.handle_sse()
            return

        if path == "/api/decks":
            DECKS_DIR.mkdir(parents=True, exist_ok=True)
            decks = sorted(p.stem for p in DECKS_DIR.glob("*.json") if p.is_file())
            self.send_json(HTTPStatus.OK, {"ok": True, "decks": decks})
            return

        if path.startswith("/api/decks/"):
            name = unquote(path[len("/api/decks/") :])
            p = deck_path(name)
            if p is None:
                self.send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "invalid deck name"})
                return
            if not p.is_file():
                self.send_json(HTTPStatus.NOT_FOUND, {"ok": False, "error": "deck not found"})
                return
            try:
                data = json.loads(p.read_text(encoding="utf-8"))
            except (OSError, json.JSONDecodeError) as exc:
                self.send_json(HTTPStatus.INTERNAL_SERVER_ERROR, {"ok": False, "error": str(exc)})
                return
            self.send_json(HTTPStatus.OK, {"ok": True, "name": p.stem, "deck": data})
            return

        if path == "/ui" or path.startswith("/ui/"):
            rel = path[len("/ui") :].lstrip("/")
            self.serve_file(UI_DIR, rel)
            return

        self.serve_file(STUDIO_DIR, path)

    def do_POST(self) -> None:
        parsed = urlparse(self.path)
        path = parsed.path

        if not path.startswith("/api/decks/"):
            self.send_json(HTTPStatus.NOT_FOUND, {"ok": False, "error": "not found"})
            return

        name = unquote(path[len("/api/decks/") :])
        p = deck_path(name)
        if p is None:
            self.send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "invalid deck name"})
            return

        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0 or length > 5_000_000:
            self.send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "invalid body size"})
            return

        raw = self.rfile.read(length)
        try:
            payload = json.loads(raw.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError) as exc:
            self.send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": f"invalid json: {exc}"})
            return

        DECKS_DIR.mkdir(parents=True, exist_ok=True)
        p.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
        self.send_json(HTTPStatus.OK, {"ok": True, "name": p.stem, "path": str(p.relative_to(STUDIO_DIR))})

    def do_DELETE(self) -> None:
        parsed = urlparse(self.path)
        path = parsed.path
        if not path.startswith("/api/decks/"):
            self.send_json(HTTPStatus.NOT_FOUND, {"ok": False, "error": "not found"})
            return
        name = unquote(path[len("/api/decks/") :])
        p = deck_path(name)
        if p is None:
            self.send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "invalid deck name"})
            return
        if p.is_file():
            p.unlink()
        self.send_json(HTTPStatus.OK, {"ok": True, "deleted": p.stem})


class ReusableThreadingHTTPServer(ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True


def main() -> int:
    global UI_DIR, DEFAULT_DECK
    parser = argparse.ArgumentParser(description="yo-figma (Figma-at-Home) local PowerPoint-style UI design studio")
    parser.add_argument("--addr", default=os.environ.get("YO_FIGMA_ADDR", "127.0.0.1:17172"))
    parser.add_argument("--ui-dir", default=str(DEFAULT_UI_DIR), help="Target project ui/ directory to mount read-only at /ui/")
    parser.add_argument("--default-deck", default=DEFAULT_DECK, help="Optional saved deck name to load by default on fresh sessions")
    args = parser.parse_args()

    UI_DIR = Path(args.ui_dir).expanduser().resolve()
    DEFAULT_DECK = (args.default_deck or "").strip()
    host, _, port_str = args.addr.rpartition(":")
    host = host or "127.0.0.1"
    port = int(port_str or "17172")

    DECKS_DIR.mkdir(parents=True, exist_ok=True)
    server = ReusableThreadingHTTPServer((host, port), StudioHandler)
    print(f"yo-figma listening on http://{host}:{port} (ui mount: {UI_DIR})", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down studio server.", flush=True)
    finally:
        server.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
