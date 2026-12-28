# Simulator components

`SimulatorView.astro` renders the index, each chunk and each collection
from the data fragments in `src/data/simulators/`, with scoped styles in
`simulators.css` (all selectors under `#view-simulators`).
Engines: `index-filter.js`, `passover.js`, `sabbath.js`,
`chunk-engine.js` (shared by the other 15 chunks, beats from JSON),
`one-day.js` and `three-times.js` (collections) — all extracted from
the combined prototype, cross-links rewritten to real `/simulators/…/`
URLs. Routes: `/simulators/` and `/simulators/<slug>/` (19 pages),
driven by `src/content/simulators/*.md`.
