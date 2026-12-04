(() => {
  const FIXTURES = window.STUDIO_FIXTURES;
  const STORAGE_KEY = 'yo-illuminate:figma-at-home:deck:v17';
  const SWATCHES = ['#ffffff', '#f5f3ff', '#e9d5ff', '#c084fc', '#9333ea', '#4c1d95', '#f2f2f5', '#16161a'];

  const clone = (obj) => JSON.parse(JSON.stringify(obj));
  const uid = (prefix = 'el') => `${prefix}-${Math.random().toString(36).slice(2, 8)}`;

  const els = {
    deckNameInput: document.getElementById('deckNameInput'),
    btnSaveDeck: document.getElementById('btnSaveDeck'),
    btnUndo: document.getElementById('btnUndo'),
    btnRedo: document.getElementById('btnRedo'),
    btnCopySpec: document.getElementById('btnCopySpec'),
    btnPresent: document.getElementById('btnPresent'),
    btnAddSlide: document.getElementById('btnAddSlide'),
    btnDupSlide: document.getElementById('btnDupSlide'),
    btnDelSlide: document.getElementById('btnDelSlide'),
    slideList: document.getElementById('slideList'),
    stageViewport: document.getElementById('stageViewport'),
    slideWrapper: document.getElementById('slideWrapper'),
    slideCanvas: document.getElementById('slideCanvas'),
    guideV: document.getElementById('guideV'),
    guideH: document.getElementById('guideH'),
    zoomSelect: document.getElementById('zoomSelect'),
    formatSection: document.getElementById('formatSection'),
    presentOverlay: document.getElementById('presentOverlay'),
    presentStage: document.getElementById('presentStage'),
    btnPresPrev: document.getElementById('btnPresPrev'),
    btnPresNext: document.getElementById('btnPresNext'),
    btnPresExit: document.getElementById('btnPresExit'),
    presCounter: document.getElementById('presCounter'),
    toast: document.getElementById('toast'),
  };

  function loadInitialDeck() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.slides) && parsed.slides.length > 0) {
          return parsed;
        }
      }
    } catch {
      // fall back to starter deck
    }
    return clone(FIXTURES.STARTER_DECK);
  }

  const app = {
    deck: loadInitialDeck(),
    slideIdx: 0,
    selectedId: null,
    editingId: null,
    interactiveHudIds: new Set(),
    clipboard: null,
    snapEnabled: true,
    zoomMode: 'fit',
    scale: 1,
    presenting: false,
    undoStack: [],
    redoStack: [],
  };

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2200);
  }

  function currentSlide() {
    if (app.slideIdx < 0) app.slideIdx = 0;
    if (app.slideIdx >= app.deck.slides.length) app.slideIdx = app.deck.slides.length - 1;
    return app.deck.slides[app.slideIdx];
  }

  function selectedElement() {
    const sl = currentSlide();
    if (!sl || !app.selectedId) return null;
    return sl.elements.find((e) => e.id === app.selectedId) || null;
  }

  function persistLocal() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(app.deck));
    } catch {
      // ignore quota errors
    }
  }

  function pushHistory() {
    app.undoStack.push(clone(app.deck));
    if (app.undoStack.length > 50) app.undoStack.shift();
    app.redoStack = [];
    persistLocal();
  }

  function undo() {
    if (app.undoStack.length === 0) return;
    app.redoStack.push(clone(app.deck));
    app.deck = app.undoStack.pop();
    app.selectedId = null;
    app.editingId = null;
    persistLocal();
    renderAll();
    showToast('Undo');
  }

  function redo() {
    if (app.redoStack.length === 0) return;
    app.undoStack.push(clone(app.deck));
    app.deck = app.redoStack.pop();
    app.selectedId = null;
    app.editingId = null;
    persistLocal();
    renderAll();
    showToast('Redo');
  }

  function computeScale() {
    const cw = app.deck.canvasWidth || 1200;
    const ch = app.deck.canvasHeight || 750;
    if (app.zoomMode !== 'fit') {
      return parseFloat(app.zoomMode) || 1;
    }
    const rect = els.stageViewport.getBoundingClientRect();
    const availW = Math.max(240, rect.width - 56);
    const availH = Math.max(180, rect.height - 56);
    return Math.min(availW / cw, availH / ch, 1.15);
  }

  function applyCanvasScale() {
    const cw = app.deck.canvasWidth || 1200;
    const ch = app.deck.canvasHeight || 750;
    app.scale = computeScale();
    els.slideCanvas.style.width = `${cw}px`;
    els.slideCanvas.style.height = `${ch}px`;
    els.slideWrapper.style.width = `${cw}px`;
    els.slideWrapper.style.height = `${ch}px`;
    els.slideWrapper.style.transform = `scale(${app.scale})`;
  }

  function createArrowSVG(el) {
    const w = Math.max(20, el.w);
    const h = Math.max(20, el.h);
    const stroke = el.stroke || '#f59e0b';
    const sw = el.strokeWidth || 3;
    const mid = `m-${el.id}`;
    return `
      <svg width="100%" height="100%" viewBox="0 0 ${w} ${h}" style="overflow:visible;pointer-events:none;">
        <defs>
          <marker id="${mid}" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
            <path d="M0,1 L9,5 L0,9 z" fill="${stroke}" />
          </marker>
        </defs>
        <line x1="6" y1="6" x2="${w - 10}" y2="${h - 10}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" marker-end="url(#${mid})" />
      </svg>
    `;
  }

  function broadcastTokensToFrames() {
    const tokens = app.deck.tokens || FIXTURES.DEFAULT_TOKENS;
    document.querySelectorAll('.hud-iframe').forEach((iframe) => {
      if (iframe.contentWindow) {
        iframe.contentWindow.postMessage({ type: 'studio:tokens', tokens }, '*');
      }
    });
  }

  function buildShapeNode(el, interactive = true) {
    const node = document.createElement('div');
    node.className = 'shape';
    node.dataset.id = el.id;
    node.dataset.type = el.type;

    if (interactive && app.selectedId === el.id) node.classList.add('selected');
    if (interactive && app.editingId === el.id) node.classList.add('editing');
    if (interactive && el.type === 'hud-frame' && app.interactiveHudIds.has(el.id)) {
      node.classList.add('hud-interactive');
    }

    node.style.left = `${el.x}px`;
    node.style.top = `${el.y}px`;
    node.style.width = `${el.w}px`;
    node.style.height = `${el.h}px`;
    node.style.background = el.fill || 'transparent';
    node.style.border =
      el.stroke && el.stroke !== 'transparent' && (el.strokeWidth ?? 1) > 0
        ? `${el.strokeWidth ?? 1}px ${el.borderStyle || 'solid'} ${el.stroke}`
        : 'none';
    node.style.borderRadius = `${el.radius ?? 0}px`;
    if (el.shadow) node.style.boxShadow = el.shadow;
    if (el.anim && el.anim !== 'none') node.classList.add(`anim-${el.anim}`);
    node.style.color = el.color || '#18181b';
    node.style.fontSize = `${el.fontSize || 13}px`;
    node.style.fontWeight = String(el.fontWeight || 500);
    node.style.textAlign = el.align || 'left';
    if (el.opacity !== undefined && el.opacity !== 1) {
      node.style.opacity = String(el.opacity);
    }

    if (el.type === 'arrow') {
      node.innerHTML = createArrowSVG(el);
    } else if (el.type === 'gif') {
      const img = document.createElement('img');
      img.src = el.src || '/assets/godspeed-warp.gif';
      img.alt = el.text || 'Animated GIF';
      img.draggable = false;
      node.appendChild(img);
    } else if (el.type === 'hud-frame') {
      const fixture = el.fixture || 'pray';
      const iframe = document.createElement('iframe');
      iframe.className = 'hud-iframe';
      iframe.src = `/hud-frame.html?fixture=${encodeURIComponent(fixture)}`;
      iframe.addEventListener('load', () => {
        iframe.contentWindow?.postMessage(
          { type: 'studio:tokens', tokens: app.deck.tokens || FIXTURES.DEFAULT_TOKENS },
          '*'
        );
      });
      node.appendChild(iframe);

      if (interactive) {
        const bar = document.createElement('div');
        bar.className = 'hud-frame-toolbar';
        const isLiveClick = app.interactiveHudIds.has(el.id);
        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = `hud-frame-chip ${isLiveClick ? 'active' : ''}`;
        toggleBtn.textContent = isLiveClick ? 'Interact: ON' : 'Interact: OFF';
        toggleBtn.title = 'Toggle clicking inside the live HUD vs dragging/resizing the frame';
        toggleBtn.addEventListener('mousedown', (ev) => ev.stopPropagation());
        toggleBtn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          if (app.interactiveHudIds.has(el.id)) app.interactiveHudIds.delete(el.id);
          else app.interactiveHudIds.add(el.id);
          renderCanvas();
        });
        bar.appendChild(toggleBtn);
        node.appendChild(bar);
      } else {
        // In Present mode, allow live interaction inside HUD frame!
        node.classList.add('hud-interactive');
      }
    } else {
      const textEl = document.createElement('div');
      textEl.className = 'shape-text';
      textEl.textContent = el.text || '';
      if (interactive && app.editingId === el.id) {
        textEl.contentEditable = 'true';
        textEl.addEventListener('blur', () => {
          el.text = textEl.innerText;
          app.editingId = null;
          persistLocal();
          renderFilmstrip();
          renderCanvas();
        });
        textEl.addEventListener('keydown', (ev) => {
          if (ev.key === 'Escape') {
            ev.stopPropagation();
            textEl.blur();
          }
        });
      }
      node.appendChild(textEl);
    }

    if (interactive && app.selectedId === el.id && app.editingId !== el.id) {
      ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'].forEach((dir) => {
        const h = document.createElement('div');
        h.className = 'resize-handle';
        h.dataset.dir = dir;
        h.addEventListener('mousedown', (ev) => startResize(ev, el, dir));
        node.appendChild(h);
      });
    }

    if (interactive) {
      node.addEventListener('mousedown', (ev) => {
        if (ev.target.classList.contains('resize-handle')) return;
        if (app.editingId === el.id) return;
        ev.stopPropagation();
        app.selectedId = el.id;
        app.editingId = null;
        renderInspector();
        renderCanvas();
        if (!(el.type === 'hud-frame' && app.interactiveHudIds.has(el.id))) {
          startDrag(ev, el);
        }
      });

      node.addEventListener('dblclick', (ev) => {
        if (el.type === 'arrow' || el.type === 'hud-frame' || el.type === 'gif') return;
        ev.stopPropagation();
        app.selectedId = el.id;
        app.editingId = el.id;
        pushHistory();
        renderCanvas();
        const editable = els.slideCanvas.querySelector(`.shape[data-id="${el.id}"] .shape-text`);
        if (editable) {
          editable.focus();
          const range = document.createRange();
          range.selectNodeContents(editable);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        }
      });
    }

    return node;
  }

  function hideGuides() {
    els.guideV.hidden = true;
    els.guideH.hidden = true;
  }

  function startDrag(ev, el) {
    const startX = ev.clientX;
    const startY = ev.clientY;
    const origX = el.x;
    const origY = el.y;
    const cw = app.deck.canvasWidth || 1200;
    const ch = app.deck.canvasHeight || 750;
    let moved = false;

    const onMove = (e) => {
      const dx = (e.clientX - startX) / app.scale;
      const dy = (e.clientY - startY) / app.scale;
      if (!moved && (Math.abs(dx) > 2 || Math.abs(dy) > 2)) {
        moved = true;
        pushHistory();
      }
      if (!moved) return;

      let nx = Math.round(origX + dx);
      let ny = Math.round(origY + dy);

      hideGuides();
      if (app.snapEnabled) {
        const snapThresh = 6;
        const cx = nx + el.w / 2;
        const cy = ny + el.h / 2;
        if (Math.abs(cx - cw / 2) <= snapThresh) {
          nx = Math.round(cw / 2 - el.w / 2);
          els.guideV.style.left = `${cw / 2}px`;
          els.guideV.hidden = false;
        }
        if (Math.abs(cy - ch / 2) <= snapThresh) {
          ny = Math.round(ch / 2 - el.h / 2);
          els.guideH.style.top = `${ch / 2}px`;
          els.guideH.hidden = false;
        }
        // Snap to sibling edges
        const sl = currentSlide();
        for (const other of sl.elements) {
          if (other.id === el.id) continue;
          if (Math.abs(nx - other.x) <= snapThresh) {
            nx = other.x;
            els.guideV.style.left = `${other.x}px`;
            els.guideV.hidden = false;
          }
          if (Math.abs(ny - other.y) <= snapThresh) {
            ny = other.y;
            els.guideH.style.top = `${other.y}px`;
            els.guideH.hidden = false;
          }
        }
      }

      el.x = nx;
      el.y = ny;
      const dom = els.slideCanvas.querySelector(`.shape[data-id="${el.id}"]`);
      if (dom) {
        dom.style.left = `${el.x}px`;
        dom.style.top = `${el.y}px`;
      }
    };

    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      hideGuides();
      if (moved) {
        persistLocal();
        renderInspector();
        renderFilmstrip();
      }
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }

  function startResize(ev, el, dir) {
    ev.stopPropagation();
    const startX = ev.clientX;
    const startY = ev.clientY;
    const orig = { x: el.x, y: el.y, w: el.w, h: el.h };
    let resized = false;

    const onMove = (e) => {
      const dx = (e.clientX - startX) / app.scale;
      const dy = (e.clientY - startY) / app.scale;
      if (!resized && (Math.abs(dx) > 1 || Math.abs(dy) > 1)) {
        resized = true;
        pushHistory();
      }
      if (!resized) return;

      let { x, y, w, h } = orig;
      if (dir.includes('e')) w = Math.max(24, Math.round(orig.w + dx));
      if (dir.includes('s')) h = Math.max(20, Math.round(orig.h + dy));
      if (dir.includes('w')) {
        const nw = Math.max(24, Math.round(orig.w - dx));
        x = Math.round(orig.x + (orig.w - nw));
        w = nw;
      }
      if (dir.includes('n')) {
        const nh = Math.max(20, Math.round(orig.h - dy));
        y = Math.round(orig.y + (orig.h - nh));
        h = nh;
      }

      el.x = x;
      el.y = y;
      el.w = w;
      el.h = h;
      renderCanvas();
    };

    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      if (resized) {
        persistLocal();
        renderInspector();
        renderFilmstrip();
      }
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }

  function renderFilmstrip() {
    const cw = app.deck.canvasWidth || 1200;
    const ch = app.deck.canvasHeight || 750;
    els.slideList.innerHTML = '';

    app.deck.slides.forEach((sl, idx) => {
      const card = document.createElement('div');
      card.className = `slide-thumb-card ${idx === app.slideIdx ? 'active' : ''}`;
      card.addEventListener('click', () => {
        app.slideIdx = idx;
        app.selectedId = null;
        app.editingId = null;
        renderAll();
      });

      const preview = document.createElement('div');
      preview.className = 'slide-thumb-preview';
      preview.style.background = sl.background || '#f2f2f5';

      // Lightweight scaled miniature preview of slide shapes
      const thumbScale = 170 / cw;
      const mini = document.createElement('div');
      mini.style.position = 'absolute';
      mini.style.left = '0';
      mini.style.top = '0';
      mini.style.width = `${cw}px`;
      mini.style.height = `${ch}px`;
      mini.style.transformOrigin = 'top left';
      mini.style.transform = `scale(${thumbScale})`;
      sl.elements.forEach((el) => {
        const box = document.createElement('div');
        box.style.position = 'absolute';
        box.style.left = `${el.x}px`;
        box.style.top = `${el.y}px`;
        box.style.width = `${el.w}px`;
        box.style.height = `${el.h}px`;
        box.style.borderRadius = `${el.radius || 0}px`;
        box.style.background = el.type === 'hud-frame' ? '#dbeafe' : el.fill || 'transparent';
        if (el.stroke && el.stroke !== 'transparent') {
          box.style.border = `${Math.max(2, el.strokeWidth || 1)}px solid ${el.stroke}`;
        }
        mini.appendChild(box);
      });
      preview.appendChild(mini);

      const meta = document.createElement('div');
      meta.className = 'slide-thumb-meta';
      meta.innerHTML = `<span class="slide-thumb-num">${idx + 1}</span><span class="slide-thumb-title"></span>`;
      meta.querySelector('.slide-thumb-title').textContent = sl.title || `Slide ${idx + 1}`;

      card.appendChild(preview);
      card.appendChild(meta);
      els.slideList.appendChild(card);
    });
  }

  function renderCanvas() {
    const sl = currentSlide();
    els.slideCanvas.style.background = sl.background || '#f2f2f5';
    els.slideCanvas.innerHTML = '';
    sl.elements.forEach((el) => {
      els.slideCanvas.appendChild(buildShapeNode(el, true));
    });
    applyCanvasScale();
  }

  function renderInspector() {
    const el = selectedElement();
    const sl = currentSlide();
    els.formatSection.innerHTML = '';

    if (!el) {
      els.formatSection.innerHTML = `
        <div class="inspector-head"><span>SLIDE PROPERTIES</span></div>
        <div class="prop-row">
          <label>Slide Title</label>
          <input id="propSlideTitle" class="prop-input" type="text" />
        </div>
        <div class="prop-row">
          <label>Background Color</label>
          <div class="color-input-row">
            <input id="propSlideBgColor" class="color-swatch" type="color" />
            <input id="propSlideBgText" class="prop-input" type="text" />
          </div>
        </div>
      `;
      const titleIn = document.getElementById('propSlideTitle');
      const bgCol = document.getElementById('propSlideBgColor');
      const bgTxt = document.getElementById('propSlideBgText');
      titleIn.value = sl.title || '';
      bgCol.value = sl.background?.startsWith('#') ? sl.background : '#f2f2f5';
      bgTxt.value = sl.background || '#f2f2f5';

      titleIn.addEventListener('input', () => {
        sl.title = titleIn.value;
        persistLocal();
        renderFilmstrip();
      });
      const updateBg = (val) => {
        sl.background = val;
        bgCol.value = val.startsWith('#') ? val : '#f2f2f5';
        bgTxt.value = val;
        persistLocal();
        renderCanvas();
        renderFilmstrip();
      };
      bgCol.addEventListener('input', () => updateBg(bgCol.value));
      bgTxt.addEventListener('change', () => updateBg(bgTxt.value));
      return;
    }

    els.formatSection.innerHTML = `
      <div class="inspector-head">
        <span>FORMAT · ${el.type.toUpperCase()}</span>
        <button id="btnDeleteSelected" class="link-btn" type="button" style="color:#dc2626">Delete</button>
      </div>
      <div class="prop-grid">
        <div class="prop-row"><label>X</label><input id="pX" class="prop-input" type="number" /></div>
        <div class="prop-row"><label>Y</label><input id="pY" class="prop-input" type="number" /></div>
        <div class="prop-row"><label>W</label><input id="pW" class="prop-input" type="number" /></div>
        <div class="prop-row"><label>H</label><input id="pH" class="prop-input" type="number" /></div>
      </div>
      ${
        el.type === 'hud-frame'
          ? `
        <div class="prop-row">
          <label>Fixture State</label>
          <select id="pFixture" class="prop-input">
            <option value="pray">PRAY (88% Ready + 46%)</option>
            <option value="godspeed">GODSPEED (FIN / Done)</option>
            <option value="empty">Empty / S1 Offline</option>
          </select>
        </div>
      `
          : el.type === 'gif'
          ? `
        <div class="prop-row">
          <label>GIF / Image URL</label>
          <input id="pGifSrc" class="prop-input" type="text" placeholder="/assets/godspeed-warp.gif" />
        </div>
        <div class="prop-row">
          <button id="btnUploadGif" class="btn" type="button" style="width:100%">Upload Local GIF…</button>
        </div>
        <div class="prop-row">
          <label>Corner Radius (px)</label>
          <input id="pRadius" class="prop-input" type="number" min="0" max="999" />
        </div>
      `
          : `
        <div class="prop-row">
          <label>Fill</label>
          <div class="color-input-row">
            <input id="pFillCol" class="color-swatch" type="color" />
            <input id="pFillTxt" class="prop-input" type="text" />
          </div>
          <div id="pSwatches" class="swatch-bar"></div>
        </div>
        <div class="prop-grid">
          <div class="prop-row">
            <label>Border</label>
            <input id="pStrokeCol" class="color-swatch" type="color" style="width:100%" />
          </div>
          <div class="prop-row">
            <label>Radius (px)</label>
            <input id="pRadius" class="prop-input" type="number" min="0" max="999" />
          </div>
        </div>
        <div class="prop-grid">
          <div class="prop-row">
            <label>Font Size</label>
            <input id="pFontSize" class="prop-input" type="number" min="8" max="96" />
          </div>
          <div class="prop-row">
            <label>Text Color</label>
            <input id="pTextCol" class="color-swatch" type="color" style="width:100%" />
          </div>
        </div>
        <div class="prop-row">
          <label>Text Align</label>
          <div class="seg-group">
            <button type="button" class="btn ${el.align === 'left' ? 'is-active' : ''}" data-align="left">Left</button>
            <button type="button" class="btn ${el.align === 'center' ? 'is-active' : ''}" data-align="center">Center</button>
            <button type="button" class="btn ${el.align === 'right' ? 'is-active' : ''}" data-align="right">Right</button>
          </div>
        </div>
      `
      }
      <div class="prop-row">
        <label>Animation</label>
        <select id="pAnim" class="prop-input">
          <option value="none">None</option>
          <option value="vu-fill-up">VU Fill Up</option>
          <option value="neon-pulse">Neon Pulse</option>
          <option value="plasma-shimmer">Plasma Shimmer</option>
          <option value="glow-breathe">Glow Breathe</option>
          <option value="float">Soft Float</option>
        </select>
      </div>
    `;

    document.getElementById('btnDeleteSelected').addEventListener('click', deleteSelected);

    const animSel = document.getElementById('pAnim');
    if (animSel) {
      animSel.value = el.anim || 'none';
      animSel.addEventListener('change', () => {
        pushHistory();
        el.anim = animSel.value;
        persistLocal();
        renderCanvas();
      });
    }

    const bindNum = (id, key, min = -2000) => {
      const inp = document.getElementById(id);
      if (!inp) return;
      inp.value = Math.round(el[key] ?? 0);
      inp.addEventListener('change', () => {
        pushHistory();
        el[key] = Math.max(min, Number(inp.value) || 0);
        persistLocal();
        renderCanvas();
        renderFilmstrip();
      });
    };
    bindNum('pX', 'x');
    bindNum('pY', 'y');
    bindNum('pW', 'w', 20);
    bindNum('pH', 'h', 16);

    if (el.type === 'hud-frame') {
      const fSel = document.getElementById('pFixture');
      fSel.value = el.fixture || 'pray';
      fSel.addEventListener('change', () => {
        pushHistory();
        el.fixture = fSel.value;
        persistLocal();
        renderCanvas();
      });
      return;
    }

    if (el.type === 'gif') {
      const srcIn = document.getElementById('pGifSrc');
      const upBtn = document.getElementById('btnUploadGif');
      const fileIn = document.getElementById('gifFileInput');
      srcIn.value = el.src || '/assets/godspeed-warp.gif';
      srcIn.addEventListener('change', () => {
        pushHistory();
        el.src = srcIn.value.trim() || '/assets/godspeed-warp.gif';
        persistLocal();
        renderCanvas();
      });
      upBtn.addEventListener('click', () => {
        fileIn.onchange = () => {
          const file = fileIn.files?.[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            pushHistory();
            el.src = String(reader.result || '');
            persistLocal();
            renderCanvas();
            renderInspector();
            showToast(`Loaded ${file.name}`);
          };
          reader.readAsDataURL(file);
        };
        fileIn.click();
      });
      bindNum('pRadius', 'radius', 0);
      return;
    }

    const fillCol = document.getElementById('pFillCol');
    const fillTxt = document.getElementById('pFillTxt');
    fillCol.value = el.fill?.startsWith('#') ? el.fill : '#ffffff';
    fillTxt.value = el.fill || 'transparent';
    const setFill = (val) => {
      pushHistory();
      el.fill = val;
      fillTxt.value = val;
      if (val.startsWith('#')) fillCol.value = val;
      persistLocal();
      renderCanvas();
      renderFilmstrip();
    };
    fillCol.addEventListener('input', () => setFill(fillCol.value));
    fillTxt.addEventListener('change', () => setFill(fillTxt.value));

    const swatchWrap = document.getElementById('pSwatches');
    SWATCHES.forEach((hex) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'swatch-dot';
      dot.style.background = hex;
      dot.title = hex;
      dot.addEventListener('click', () => setFill(hex));
      swatchWrap.appendChild(dot);
    });

    const strokeCol = document.getElementById('pStrokeCol');
    strokeCol.value = el.stroke?.startsWith('#') ? el.stroke : '#d4d4d8';
    strokeCol.addEventListener('input', () => {
      el.stroke = strokeCol.value;
      if (!el.strokeWidth) el.strokeWidth = 1.5;
      persistLocal();
      renderCanvas();
    });

    bindNum('pRadius', 'radius', 0);
    bindNum('pFontSize', 'fontSize', 8);

    const textCol = document.getElementById('pTextCol');
    textCol.value = el.color?.startsWith('#') ? el.color : '#18181b';
    textCol.addEventListener('input', () => {
      el.color = textCol.value;
      persistLocal();
      renderCanvas();
    });

    els.formatSection.querySelectorAll('[data-align]').forEach((btn) => {
      btn.addEventListener('click', () => {
        pushHistory();
        el.align = btn.dataset.align;
        persistLocal();
        renderInspector();
        renderCanvas();
      });
    });
  }

  function renderAll() {
    els.deckNameInput.value = app.deck.name || 'illuminate-v2';
    renderFilmstrip();
    renderCanvas();
    renderInspector();
  }

  function insertShape(type) {
    const sl = currentSlide();
    pushHistory();
    const offset = (sl.elements.length % 6) * 24;
    const base = {
      id: uid(type),
      type,
      x: 120 + offset,
      y: 120 + offset,
      w: 240,
      h: 90,
      fill: '#ffffff',
      stroke: '#d4d4d8',
      strokeWidth: 1.5,
      radius: 10,
      text: 'Double-click to edit',
      fontSize: 14,
      fontWeight: 600,
      color: '#18181b',
      align: 'left',
    };

    if (type === 'text') {
      Object.assign(base, {
        w: 260,
        h: 48,
        fill: 'transparent',
        stroke: 'transparent',
        strokeWidth: 0,
        radius: 0,
        text: 'Heading / Note',
        fontSize: 18,
        fontWeight: 700,
      });
    } else if (type === 'pill') {
      Object.assign(base, {
        w: 160,
        h: 36,
        fill: '#dcfce7',
        stroke: '#22c55e',
        radius: 999,
        text: '⚡ GODSPEED',
        fontSize: 12,
        fontWeight: 800,
        color: '#15803d',
        align: 'center',
      });
    } else if (type === 'arrow') {
      Object.assign(base, {
        w: 180,
        h: 80,
        fill: 'transparent',
        stroke: '#f59e0b',
        strokeWidth: 3,
        radius: 0,
        text: '',
      });
    } else if (type === 'gif') {
      Object.assign(base, {
        w: 112,
        h: 112,
        fill: '#120824',
        stroke: '#e879f9',
        strokeWidth: 1.5,
        radius: 16,
        src: '/assets/godspeed-warp.gif',
        shadow: '0 0 20px rgba(192,38,211,0.55)',
        text: 'godspeed-warp.gif',
      });
    } else if (type === 'hud-frame') {
      Object.assign(base, {
        x: 60,
        y: 60,
        w: 960,
        h: 600,
        fill: '#ffffff',
        stroke: '#cbd5e1',
        strokeWidth: 1,
        radius: 12,
        fixture: 'pray',
        text: '',
      });
    }

    sl.elements.push(base);
    app.selectedId = base.id;
    persistLocal();
    renderAll();
  }

  function deleteSelected() {
    const sl = currentSlide();
    if (!app.selectedId) return;
    pushHistory();
    sl.elements = sl.elements.filter((e) => e.id !== app.selectedId);
    app.selectedId = null;
    app.editingId = null;
    persistLocal();
    renderAll();
  }

  function moveLayer(delta) {
    const sl = currentSlide();
    if (!app.selectedId) return;
    const idx = sl.elements.findIndex((e) => e.id === app.selectedId);
    if (idx < 0) return;
    const nextIdx = Math.max(0, Math.min(sl.elements.length - 1, idx + delta));
    if (nextIdx === idx) return;
    pushHistory();
    const [item] = sl.elements.splice(idx, 1);
    sl.elements.splice(nextIdx, 0, item);
    persistLocal();
    renderCanvas();
    renderFilmstrip();
  }

  function buildMarkdownSpec() {
    const lines = [
      `# UI Design Deck: ${app.deck.name || 'untitled'}`,
      `Canvas: ${app.deck.canvasWidth}x${app.deck.canvasHeight}`,
      '',
    ];
    app.deck.slides.forEach((sl, i) => {
      lines.push(`## Slide ${i + 1}: ${sl.title}`);
      if (sl.notes) lines.push(`> ${sl.notes.replace(/\n/g, '\n> ')}`);
      lines.push('');
      sl.elements.forEach((el) => {
        const label = (el.text || el.fixture || '').replace(/\s+/g, ' ').trim();
        lines.push(`- \`${el.type}\` (${el.x},${el.y} ${el.w}x${el.h})${label ? `: "${label}"` : ''}`);
      });
      lines.push('');
    });
    return lines.join('\n');
  }

  function buildCssDiff() {
    const tokens = app.deck.tokens || {};
    const changed = Object.entries(FIXTURES.DEFAULT_TOKENS)
      .filter(([k, def]) => tokens[k] && tokens[k].toLowerCase() !== def.toLowerCase())
      .map(([k, _]) => `  ${k}: ${tokens[k]};`);
    if (changed.length === 0) {
      return `/* No HUD CSS tokens changed yet — current defaults: */\n:root {\n${Object.entries(FIXTURES.DEFAULT_TOKENS)
        .map(([k, v]) => `  ${k}: ${v};`)
        .join('\n')}\n}`;
    }
    return `/* Updated HUD tokens for ui/styles/app.css */\n:root {\n${changed.join('\n')}\n}`;
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied ${label} to clipboard`);
    } catch {
      showToast(`Copy failed — check browser clipboard permissions`);
    }
  }

  async function refreshSavedDecks() {
    try {
      const resp = await fetch('/api/decks');
      const data = await resp.json();
      if (!data.ok) return;
      els.savedDecksSelect.innerHTML = '<option value="">Saved decks…</option>';
      (data.decks || []).forEach((name) => {
        const opt = document.createElement('option');
        opt.value = name;
        opt.textContent = name;
        els.savedDecksSelect.appendChild(opt);
      });
    } catch {
      // ignore if offline
    }
  }

  async function saveDeckToDisk() {
    const name = (els.deckNameInput.value || 'illuminate-v2').trim().replace(/[^a-zA-Z0-9._-]/g, '-');
    app.deck.name = name;
    els.deckNameInput.value = name;
    persistLocal();
    try {
      const resp = await fetch(`/api/decks/${encodeURIComponent(name)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(app.deck),
      });
      const data = await resp.json();
      if (data.ok) {
        showToast(`Saved decks/${name}.json`);
      } else {
        showToast(`Save error: ${data.error}`);
      }
    } catch (err) {
      showToast(`Save failed: ${err.message}`);
    }
  }

  async function loadDeckFromDisk(name) {
    if (!name) return;
    try {
      const resp = await fetch(`/api/decks/${encodeURIComponent(name)}`);
      const data = await resp.json();
      if (data.ok && data.deck) {
        pushHistory();
        app.deck = data.deck;
        app.slideIdx = 0;
        app.selectedId = null;
        persistLocal();
        renderAll();
        showToast(`Loaded ${name}.json`);
      }
    } catch {
      showToast('Failed to load deck');
    }
  }

  // Present mode
  function renderPresentSlide() {
    const sl = currentSlide();
    const cw = app.deck.canvasWidth || 1200;
    const ch = app.deck.canvasHeight || 750;
    const availW = window.innerWidth - 64;
    const availH = window.innerHeight - 110;
    const sc = Math.min(availW / cw, availH / ch);

    els.presentStage.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'slide-canvas';
    wrap.style.width = `${cw}px`;
    wrap.style.height = `${ch}px`;
    wrap.style.background = sl.background || '#f2f2f5';
    wrap.style.transform = `scale(${sc})`;
    wrap.style.transformOrigin = 'center center';
    wrap.style.boxShadow = '0 24px 64px rgba(0,0,0,0.55)';
    sl.elements.forEach((el) => wrap.appendChild(buildShapeNode(el, false)));
    els.presentStage.appendChild(wrap);
    els.presCounter.textContent = `${app.slideIdx + 1} / ${app.deck.slides.length}`;
  }

  function setPresenting(on) {
    app.presenting = on;
    els.presentOverlay.hidden = !on;
    if (on) renderPresentSlide();
  }

  // Wire toolbar & events
  document.querySelectorAll('[data-insert]').forEach((btn) => {
    btn.addEventListener('click', () => insertShape(btn.dataset.insert));
  });

  els.btnSaveDeck.addEventListener('click', saveDeckToDisk);
  els.btnUndo.addEventListener('click', undo);
  els.btnRedo.addEventListener('click', redo);
  els.btnCopySpec.addEventListener('click', () => copyText(buildMarkdownSpec(), 'Markdown Spec'));
  els.btnPresent.addEventListener('click', () => setPresenting(true));
  els.btnPresExit.addEventListener('click', () => setPresenting(false));
  els.btnPresPrev.addEventListener('click', () => {
    app.slideIdx = Math.max(0, app.slideIdx - 1);
    renderPresentSlide();
  });
  els.btnPresNext.addEventListener('click', () => {
    app.slideIdx = Math.min(app.deck.slides.length - 1, app.slideIdx + 1);
    renderPresentSlide();
  });

  els.btnAddSlide.addEventListener('click', () => {
    pushHistory();
    const n = app.deck.slides.length + 1;
    app.deck.slides.push({
      id: uid('slide'),
      title: `${n}. New Slide`,
      notes: '',
      background: '#f2f2f5',
      elements: [],
    });
    app.slideIdx = app.deck.slides.length - 1;
    app.selectedId = null;
    persistLocal();
    renderAll();
  });

  els.btnDupSlide.addEventListener('click', () => {
    pushHistory();
    const dup = clone(currentSlide());
    dup.id = uid('slide');
    dup.title = `${dup.title} (copy)`;
    dup.elements.forEach((e) => {
      e.id = uid(e.type);
    });
    app.deck.slides.splice(app.slideIdx + 1, 0, dup);
    app.slideIdx += 1;
    app.selectedId = null;
    persistLocal();
    renderAll();
  });

  els.btnDelSlide.addEventListener('click', () => {
    if (app.deck.slides.length <= 1) return;
    pushHistory();
    app.deck.slides.splice(app.slideIdx, 1);
    app.slideIdx = Math.max(0, app.slideIdx - 1);
    app.selectedId = null;
    persistLocal();
    renderAll();
  });

  els.slideCanvas.addEventListener('mousedown', () => {
    if (app.selectedId || app.editingId) {
      app.selectedId = null;
      app.editingId = null;
      renderCanvas();
      renderInspector();
    }
  });

  els.zoomSelect.addEventListener('change', () => {
    app.zoomMode = els.zoomSelect.value;
    applyCanvasScale();
  });

  // Keyboard shortcuts
  window.addEventListener('keydown', (ev) => {
    if (app.presenting) {
      if (ev.key === 'Escape') setPresenting(false);
      if (ev.key === 'ArrowRight' || ev.key === ' ') {
        app.slideIdx = Math.min(app.deck.slides.length - 1, app.slideIdx + 1);
        renderPresentSlide();
      }
      if (ev.key === 'ArrowLeft') {
        app.slideIdx = Math.max(0, app.slideIdx - 1);
        renderPresentSlide();
      }
      return;
    }

    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || app.editingId) return;

    const meta = ev.metaKey || ev.ctrlKey;
    if (meta && ev.key.toLowerCase() === 'z') {
      ev.preventDefault();
      if (ev.shiftKey) redo();
      else undo();
      return;
    }
    if (meta && ev.key.toLowerCase() === 'c') {
      const el = selectedElement();
      if (el) {
        app.clipboard = clone(el);
        showToast('Copied shape');
      }
      return;
    }
    if (meta && ev.key.toLowerCase() === 'v') {
      if (app.clipboard) {
        ev.preventDefault();
        pushHistory();
        const copy = clone(app.clipboard);
        copy.id = uid(copy.type);
        copy.x += 20;
        copy.y += 20;
        currentSlide().elements.push(copy);
        app.selectedId = copy.id;
        persistLocal();
        renderAll();
      }
      return;
    }
    if (meta && ev.key.toLowerCase() === 'd') {
      const el = selectedElement();
      if (el) {
        ev.preventDefault();
        pushHistory();
        const copy = clone(el);
        copy.id = uid(copy.type);
        copy.x += 20;
        copy.y += 20;
        currentSlide().elements.push(copy);
        app.selectedId = copy.id;
        persistLocal();
        renderAll();
      }
      return;
    }
    if (ev.key === 'Delete' || ev.key === 'Backspace') {
      if (app.selectedId) {
        ev.preventDefault();
        deleteSelected();
      }
      return;
    }
    if (ev.key === 'Escape') {
      app.selectedId = null;
      renderCanvas();
      renderInspector();
      return;
    }
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(ev.key)) {
      const el = selectedElement();
      if (!el) return;
      ev.preventDefault();
      const step = ev.shiftKey ? 10 : 1;
      if (ev.key === 'ArrowLeft') el.x -= step;
      if (ev.key === 'ArrowRight') el.x += step;
      if (ev.key === 'ArrowUp') el.y -= step;
      if (ev.key === 'ArrowDown') el.y += step;
      persistLocal();
      renderCanvas();
      renderInspector();
    }
  });

  window.addEventListener('resize', () => {
    if (app.presenting) renderPresentSlide();
    else applyCanvasScale();
  });

  // Live reload via SSE
  try {
    const es = new EventSource('/api/events');
    es.addEventListener('reload', () => {
      window.location.reload();
    });
  } catch {
    // ignore if EventSource unavailable
  }

  async function loadServerDefaultDeckIfNeeded() {
    try {
      const params = new URLSearchParams(window.location.search);
      const queryDeck = (params.get('deck') || '').trim();
      const hasLocal = !!localStorage.getItem(STORAGE_KEY);
      let targetDeck = queryDeck;
      if (!targetDeck && !hasLocal) {
        const hRes = await fetch('/api/health');
        const hData = await hRes.json();
        if (hData && hData.defaultDeck) targetDeck = hData.defaultDeck;
      }
      if (!targetDeck) return;
      const res = await fetch(`/api/decks/${encodeURIComponent(targetDeck)}`);
      const data = await res.json();
      if (data && data.ok && data.deck && Array.isArray(data.deck.slides) && data.deck.slides.length > 0) {
        app.deck = data.deck;
        app.slideIdx = 0;
        app.selectedId = null;
        app.editingId = null;
        persistLocal();
        renderAll();
        showToast(`Loaded "${targetDeck}"`);
      }
    } catch {
      // keep fallback deck
    }
  }

  renderAll();
  loadServerDefaultDeckIfNeeded();
})();
