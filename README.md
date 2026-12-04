# yo-figma (Figma-at-Home)

Zero-build, PowerPoint-style local UI prototyping studio.

## Quick Start
```bash
cd ~/yo-figma
make start
```
Opens `http://127.0.0.1:17172` and mounts `~/yo-illuminate/ui` read-only at `/ui/` (override with `UI_DIR=/path/to/ui make start`).

## Features
- **PowerPoint slide deck model:** Left slide filmstrip, top Insert/Arrange ribbon, center direct-manipulation slide canvas (drag, 8-handle resize, snap guides, inline double-click text edit, arrow nudge, `⌘C`/`⌘V`/`⌘D`, `⌘Z`/`⇧⌘Z`), Speaker Notes, and fullscreen `Present ▶` mode.
- **Live UI Frame:** Embed a real `ui/` app inside a slide with deterministic fixtures (`fixtures.js`) and tweak CSS tokens (`--bg`, `--sidebar-bg`, `--card-bg`, etc.) in real time.
- **Agent Handoff:** Save decks to `decks/*.json`, or click **Copy Spec** / **Copy CSS** to paste straight into `/pray` → `/godspeed`.
