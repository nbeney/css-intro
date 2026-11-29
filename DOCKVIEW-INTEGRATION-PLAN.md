# Dockview layout integration plan

Make each app's panes draggable, reorderable, resizable, with the layout auto-saved and
restored, and with panes that cannot be closed by mistake. Based on the validated POC
(`poc-dockview.html`, commit `a60cdcf`).

## What the POC proved

- **Dockview vanilla build works** without a framework: `dockview-core@8.10.0` UMD from jsDelivr,
  global `window['dockview-core']`, CSS injected by the script (no separate stylesheet).
- **Drag / reorder / resize** behave well, including the shared full-span divider in a 2x2
  (nested split-view model; accepted as-is).
- **Live preview iframe survives drags** via an overlay/portal: the iframe lives once at
  `document.body`, is never reparented, and is repositioned over a placeholder slot on every
  layout change, resize, scroll, and each animation frame during a drag. No reload on reorder.
- **CodeMirror stays correct** via a per-panel `ResizeObserver` calling `cm.refresh()`, plus a
  refresh on `onDidLayoutChange`.
- **Panes cannot be closed:** a custom title-only tab component (no close button at the source),
  `disableFloatingGroups: true`, and middle-click interception on tabs.
- **Auto-save / restore:** debounced save to `localStorage` on `onDidLayoutChange`; restore on
  boot with fallback to a default layout if the saved JSON is missing or invalid; a `booted`
  guard prevents clobbering the save during build/restore. Reset rebuilds the default.

## Scope per app

| App        | Panes | Preview iframe | Extra widget to refresh | Notes |
|------------|-------|----------------|-------------------------|-------|
| css-intro  | 4 (HTML, CSS, Guide, Result) | yes | CodeMirror x2 | Start here; POC already lives here. |
| html-intro | 3 (editor, Result, ...)       | yes | CodeMirror     | Same overlay trick as css-intro. |
| pyblocks   | 3 (Blocks, Python, Output)    | no  | CodeMirror + Blockly | `Blockly.svgResize(ws)` on layout change. |
| pywatch    | 4                             | no  | CodeMirror     | Must handle edit vs Visualize mode. |

## Shared helper

Factor the POC logic into one small helper reused by all four apps (inline `<script>` or a
shared `layout.js`). Responsibilities:

1. `createDockview` with `createComponent`, `createTabComponent` (title-only LockedTab),
   `disableFloatingGroups: true`.
2. Panel component that mounts a caller-supplied persistent DOM node and runs a one-time init
   (build CodeMirror / attach Blockly) after the node is in the DOM; a `ResizeObserver` per
   panel that refreshes the embedded widget.
3. Optional overlay-iframe manager (css-intro, html-intro only): create once at body level,
   reposition over a named slot on layout change / resize / scroll / rAF-during-drag, hide when
   the slot is absent or too small.
4. Auto-save (debounced) + boot-restore with validation and default-layout fallback, keyed per
   app (`<app>-layout` in `localStorage`).
5. A `defaultLayout()` builder (the app chooses panel order and split directions) and a Reset
   action.

## Per-app steps

For each app, in order (css-intro first):

1. Add the Dockview script tag (and keep CodeMirror/Blockly/Iconify as-is).
2. Replace the `<main>` CSS grid with a `#dock` container; move each pane's inner content into a
   persistent node handed to the panel component. Keep the existing pane headers/help icons
   inside each node.
3. For iframe apps: convert the preview pane to a placeholder slot and route the existing
   `updatePreview()` to set `srcdoc` on the single overlay iframe.
4. Wire widget refresh: `cm.refresh()` for every CodeMirror; `Blockly.svgResize(ws)` for pyblocks.
5. Choose the default layout nesting so the most useful divider spans a full edge (e.g. editors
   as a full-height left column, Result full-height right).
6. Add auto-save/restore keyed to the app; validate restored layout against the expected panel
   ids and fall back to default if stale.
7. Keep a single **Reset** control. No Save/Restore buttons (auto).
8. Preserve the mobile breakpoint: below ~900px, disable dragging and show a simple stacked
   layout, ignoring saved desktop layouts (Dockview is desktop-oriented).

## App-specific risks

- **pyblocks (Blockly):** Blockly can lose metrics when its container is reparented during a
  drag. Call `Blockly.svgResize(ws)` on layout change and after drop; verify blocks don't shift
  or clip. Highest-risk widget after the iframe.
- **pywatch (modes):** decide whether edit mode and Visualize mode share one layout or each
  stores its own. Simplest: one layout, and treat Visualize as a full-width overlay as today,
  outside the dock. Confirm with a quick test before full wiring.
- **html-intro / css-intro (iframe):** the overlay is a floating element kept aligned manually.
  Anything moving a panel without firing the reposition hooks can briefly misalign it; the rAF
  loop covers drags. Watch z-index against dialogs (Share/Export) and the help tooltip.

## Cross-cutting concerns

- **Offline:** Dockview is another CDN dependency on otherwise self-contained apps. An outage
  blanks the layout engine (as happened during development). Consider vendoring the single
  min.js locally per app to remove the runtime network dependency.
- **Persistence vs content:** layout lives in `localStorage` (`<app>-layout`); it is independent
  of the existing content persistence (css-intro's IndexedDB, Share links). Keep them separate.
- **Stale layouts:** when panes are added/removed/renamed in a future version, bump a layout
  schema version in the saved JSON and discard older saves rather than trying to migrate.
- **Accessibility / touch:** Dockview advertises touch support; verify tab drag works on a
  touchscreen since the audience is kids on mixed devices.

## Effort estimate

- css-intro (first, helper extracted from POC): ~1–2 days incl. overlay + CodeMirror refresh.
- html-intro: ~0.5 day (reuses overlay helper).
- pyblocks: ~0.5–1 day (Blockly tuning).
- pywatch: ~0.5–1 day (mode handling).
- Hardening (offline vendoring, mobile fallback, schema versioning): ~0.5 day total.

## Recommended sequence

1. Extract the POC into a shared helper and ship css-intro behind it (revertible).
2. Validate on real classroom content, then roll to html-intro (shared overlay path).
3. Then pyblocks, then pywatch (the two higher-risk widgets/modes).
4. Decide on local vendoring of dockview-core before wide release.

## Open decisions for you

- Vendor `dockview-core.min.js` locally, or keep the CDN link?
- pywatch: one shared layout, or per-mode layouts?
- Default nesting per app (which divider should span the full edge)?
- Keep a visible Reset button, or move it into an existing menu/header?
