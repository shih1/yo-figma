.DEFAULT_GOAL := start

ADDR   ?= 127.0.0.1:17172
UI_DIR ?= $(HOME)/yo-illuminate/ui

.PHONY: start serve test help

help: ## Show available targets
	@awk 'BEGIN {FS = ":.*## "} /^[a-zA-Z0-9_-]+:.*## / {printf "  make %-10s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

start: ## Launch yo-figma on http://$(ADDR) and open in browser
	@echo "Opening yo-figma at http://$(ADDR)"
	@(sleep 0.4 && open "http://$(ADDR)" >/dev/null 2>&1 &)
	python3 server.py --addr $(ADDR) --ui-dir "$(UI_DIR)"

serve: ## Run yo-figma headless on http://$(ADDR)
	python3 server.py --addr $(ADDR) --ui-dir "$(UI_DIR)"

test: ## Syntax-check server.py and studio JS files
	python3 -m py_compile server.py
	@if command -v node >/dev/null 2>&1; then \
		for f in *.js; do node --check "$$f" || exit 1; done; \
		echo "yo-figma JS syntax: ok"; \
	fi
