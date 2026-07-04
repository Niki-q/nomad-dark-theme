# Nomad Dark Theme

Deep dark theme for the [HashiCorp Nomad](https://www.nomadproject.io/) web UI (tested on Nomad 1.8.x), delivered as a single userscript.

- Pure CSS injected at `document-start` — no DOM rewriting, survives Ember re-routing, no white flash on load.
- Detects Nomad UI on **any domain** via the `<meta name="nomad-ui/config/environment">` marker, so it works with every Nomad cluster you open and stays inert on other sites.
- Full coverage: jobs list, job/allocation/client/server detail pages, logs terminal, exec window, CodeMirror job editor, topology view, charts, dropdowns, modals, tooltips, empty states, evaluations sidebar.
- Status semantics preserved: running/healthy stays green, pending/degraded yellow, failed/dead red — hues retuned for contrast on dark backgrounds (primary text ≈ 13:1, secondary ≈ 7:1).
- Theming via CSS variables in `:root` (`--nd-*`) plus HDS (Helios Design System) token overrides — easy to re-tint.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) (or any userscript manager).
2. Open [`nomad-theme.user.js`](nomad-theme.user.js?raw=1) and confirm the install prompt.
3. Open your Nomad UI — it's dark now.
