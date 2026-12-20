# Sandglass

An hourglass pomodoro timer. Plain HTML/CSS/JS with native ES modules — **no build step**.

## Run locally

ES modules don't load over `file://`, so use any static server:

```bash
npx serve .
# or: python3 -m http.server 8000
```

## Deploy to Netlify

Push to GitHub, then in Netlify choose **Add new site → Import from Git**.
Leave the build command empty and set the publish directory to `.` (already set in `netlify.toml`).

## Structure

```
index.html              page shell + stylesheet links
css/                    base · topbar · stage · settings · ledger · toasts · focus-mode · responsive
js/
  main.js               entry point: wires modules together, runs the render loop
  components/           HTML markup per UI section, injected by mount.js
  core/                 utils · config · state · phases · geometry · timer · persistence · restore
  render/               canvas (sizing, gradients) · particles · scene (per-frame draw)
  features/             zen (focus view) · battery · cues · vibration · wake-lock
  ui/                   readout · settings-panel · ledger · controls · theme · feedback · favicon
```

### Notes for editing

- **Shared state** lives in `js/core/state.js`: `settings`, `state` (timer machine) and `rt` (runtime flags, today's ledger, task). Modules mutate these objects in place; nothing is reassigned.
- **Hourglass geometry** for the active design is on the `geo` object in `core/geometry.js` (`setDesign()` swaps it).
- `components/mount.js` must remain the first import in `main.js` so the DOM exists before other modules query it.
- Each feature/UI module with event listeners exposes an `initX()` function, called from `main.js`.
