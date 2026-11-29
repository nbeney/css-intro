// Shared Dockview layout helper for the icantech apps (css-intro, html-intro, pyblocks, pywatch).
// BYTE-IDENTICAL across repos: do not add app-specific code here. Apps pass a config instead.
// Requires window['dockview-core'] (the dockview-core UMD build) to be loaded first.
//
// createLayout(config) -> { api, reset }
//
// config = {
//   container:  DOM element to host the dock (required)
//   storageKey: localStorage key for the saved layout (required)
//   panels:     [{ id, title, node, onResize?, overlay? }]  in build order (required)
//                 node     : persistent DOM element mounted into the panel (never recreated)
//                 onResize : optional fn() called when the panel is resized / layout changes
//                 overlay  : optional { el, slot } — `el` is kept positioned over `slot`
//                            (a child element of `node`), or over the whole panel if no slot.
//                            Used for <iframe> panes so they are never reparented/reloaded.
//   layout(api, add):  fn to build the default arrangement. `add` is a helper:
//                        add(id, { referencePanel, direction })
//   onReady?:   optional fn() run after the layout is built or restored
//   mobileBreakpoint?: px width at/below which Dockview is skipped and panes are stacked
//                      (default 900). Decided once at load; crossing it needs a reload.
//   mobileContainer?:  element to stack the panel nodes into on mobile (default config.container)
// }
//
// On mobile (<= breakpoint) the panel nodes are appended in order to a plain stacked column,
// no dragging, no iframe overlay. createLayout returns { api:null, reset } in that case.
(function () {
  'use strict';

  // Mobile fallback: stack the persistent nodes in a plain column, no Dockview, no overlay.
  function createStacked(config) {
    var host = config.mobileContainer || config.container;
    host.classList.add('dvx-stacked');
    config.panels.forEach(function (p) {
      if (p.overlay && p.overlay.el) {
        // Let the iframe flow normally instead of floating.
        var el = p.overlay.el;
        el.style.position = 'static';
        el.style.display = 'block';
        el.style.left = el.style.top = el.style.width = el.style.height = '';
      }
      var node = p.node || (p.overlay && p.overlay.el);
      if (!node) return;
      host.appendChild(node);
      if (node._init && !node._done) { node._done = true; node._init(); }
      // If this panel has a node AND an overlay slot, drop the iframe into that slot.
      if (p.node && p.overlay && p.overlay.el && p.overlay.slot) p.overlay.slot.appendChild(p.overlay.el);
    });
    if (typeof config.onReady === 'function') config.onReady();
    function reset() {}  // nothing to reset when stacked
    return { api: null, reset: reset };
  }

  function createLayout(config) {
    var DV = window['dockview-core'];
    if (!DV) throw new Error('dockview-core is not loaded');

    var bp = config.mobileBreakpoint == null ? 900 : config.mobileBreakpoint;
    if (window.innerWidth <= bp) return createStacked(config);

    var byId = {};
    config.panels.forEach(function (p) { byId[p.id] = p; });
    var panelIds = config.panels.map(function (p) { return p.id; });

    var overlays = config.panels.filter(function (p) { return p.overlay && p.overlay.el; });

    // Reposition every overlay element over its panel's slot (viewport coordinates).
    function positionOverlays() {
      overlays.forEach(function (p) {
        var slot = p.overlay.slot || p._slot, el = p.overlay.el;
        if (!slot || !slot.isConnected) { el.style.display = 'none'; return; }
        var r = slot.getBoundingClientRect();
        if (r.width < 2 || r.height < 2) { el.style.display = 'none'; return; }
        el.style.display = 'block';
        el.style.left = r.left + 'px';
        el.style.top = r.top + 'px';
        el.style.width = r.width + 'px';
        el.style.height = r.height + 'px';
      });
    }

    function refreshAll() {
      config.panels.forEach(function (p) { if (typeof p.onResize === 'function') p.onResize(); });
      positionOverlays();
    }

    // Title-only tab with no close button, so panes can't be closed by mistake.
    function LockedTab() { this.element = document.createElement('div'); this.element.className = 'dvx-tab'; }
    LockedTab.prototype.init = function (params) {
      var el = this.element;
      el.textContent = params.title || '';
      this._sub = params.api.onDidTitleChange(function (e) { el.textContent = e.title || ''; });
      el.addEventListener('mousedown', function (e) { if (e.button === 1) e.preventDefault(); });
      el.addEventListener('auxclick', function (e) { if (e.button === 1) { e.preventDefault(); e.stopPropagation(); } });
    };
    LockedTab.prototype.dispose = function () { if (this._sub) this._sub.dispose(); };

    // Panel content component: mounts the persistent node (or an overlay slot) once.
    function PanelComponent() { this.element = document.createElement('div'); this.element.style.height = '100%'; }
    PanelComponent.prototype.init = function (params) {
      var p = byId[params.params.id];
      this._p = p;
      if (p.node) {
        this.element.appendChild(p.node);
        // Build the pane's widget once, after its node is in the DOM.
        if (typeof p.node._init === 'function' && !p.node._done) { p.node._done = true; p.node._init(); }
      } else if (p.overlay) {
        // No node: create a bare slot for the overlay to cover.
        var slot = document.createElement('div');
        slot.className = 'dvx-slot';
        slot.style.width = '100%';
        slot.style.height = '100%';
        p._slot = slot;
        p.overlay.slot = p.overlay.slot || slot;
        this.element.appendChild(slot);
      }
      var self = this;
      this._ro = new ResizeObserver(function () {
        if (typeof p.onResize === 'function') p.onResize();
        positionOverlays();
      });
      this._ro.observe(this.element);
    };
    PanelComponent.prototype.dispose = function () { if (this._ro) this._ro.disconnect(); };

    var api = DV.createDockview(config.container, {
      createComponent: function () { return new PanelComponent(); },
      createTabComponent: function () { return new LockedTab(); },
      disableFloatingGroups: true
    });

    function addHelper(id, position) {
      var p = byId[id];
      api.addPanel({ id: id, component: 'c', tabComponent: 't', title: p.title, params: { id: id }, position: position });
    }

    function buildDefault() {
      api.clear();
      config.layout(api, addHelper);
    }

    // Debounced auto-save, gated until after boot so building/restoring can't clobber the save.
    var booted = false, saveTimer;
    function saveNow() { try { localStorage.setItem(config.storageKey, JSON.stringify(api.toJSON())); } catch (e) {} }
    function scheduleSave() { if (!booted) return; clearTimeout(saveTimer); saveTimer = setTimeout(saveNow, 400); }

    api.onDidLayoutChange(function () { refreshAll(); scheduleSave(); });
    window.addEventListener('resize', positionOverlays);
    window.addEventListener('scroll', positionOverlays, true);
    // Keep overlays glued to their slots during drags (layout shifts continuously).
    (function raf() { positionOverlays(); requestAnimationFrame(raf); })();

    function finishBoot() {
      setTimeout(function () { refreshAll(); if (typeof config.onReady === 'function') config.onReady(); }, 50);
      booted = true;
    }

    // A saved layout is usable only if it contains exactly the configured panel ids. This
    // discards stale saves after panes are added/removed/renamed in a future version.
    function layoutHasAllPanels() {
      var ids = api.panels.map(function (x) { return x.id; });
      if (ids.length !== panelIds.length) return false;
      return panelIds.every(function (id) { return ids.indexOf(id) >= 0; });
    }

    // Restore a saved layout if present and valid; otherwise build the default.
    var raw = null;
    try { raw = localStorage.getItem(config.storageKey); } catch (e) {}
    var restored = false;
    if (raw) {
      try {
        api.fromJSON(JSON.parse(raw));
        restored = layoutHasAllPanels();
        if (!restored) api.clear();
      } catch (e) { restored = false; }
    }
    if (!restored) buildDefault();
    finishBoot();

    function reset() { buildDefault(); saveNow(); refreshAll(); if (typeof config.onReady === 'function') config.onReady(); }

    return { api: api, reset: reset };
  }

  window.createLayout = createLayout;
})();
