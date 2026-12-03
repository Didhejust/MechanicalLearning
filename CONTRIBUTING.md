# Shop Manual

## Run locally

```sh
python3 -m http.server 8000   # from the repo root
```

Open http://localhost:8000/. Run tests with `node --test dyno/*.test.mjs`.

## Rules of the shop

- Plain HTML/CSS/JS ES modules only. No build step, no npm runtime dependencies, no CDNs or web fonts.
- Every link and import is **relative** (e.g. `../../toolbox/...`). The site is served from `/MechanicalLearning/` on GitHub Pages, so absolute paths break.
- Lesson text: grade 7–8 reading level, everyday analogies, standard technical terms.
- Accessible by default: keyboard operable, labelled controls, not color alone, respects reduced motion.
- Shared tools take data, not hard-coded content.

## Opening a new bay

1. Copy `bays/_blueprint/` to `bays/<id>/` (e.g. `bays/brakes/`).
2. Fill in `specs/glossary.js`, `specs/inspections.js` (and `parts.js` if you use the parts panel).
3. Write stations in `stations/`, copying `01-example.html`. Each page declares `const STATIONS = [{id, title, href}]` inline; the station nav reads it. Progress is stored under `ml:progress:<bayId>`.
4. Put simulations in `rigs/`. Keep calculations in a pure `physics.js` and unit-test it in `dyno/`.
5. In `toolbox/bay-board.js`, add the bay (with a `category` and optional `related` list) or set its `status` to `'open'`. For tabbed rigs use `toolbox/tools/tabs.js`.
6. Run `node --test dyno/*.test.mjs` and the road test.

## Adding a Workbench tool

A Workbench tool is a bay without stations, inspections or progress.

1. Create `workbench/<id>/index.html` with `<body data-root="../../" data-tool="<id>" data-math>` (the `data-math` attribute enables the "Show the math" section).
2. Keep calculations in a pure `rigs/<name>-math.js` and unit-test it in `dyno/<name>.test.mjs`. Put the interface in `rigs/<name>-rig.js` and glossary terms in `specs/glossary.js`.
3. Add the tool to `TOOLS` in `toolbox/workbench-board.js` (with `status: 'open'`, a decal, and `related` bay ids). The home page, the Workbench landing page, breadcrumbs and the related-bays strip are built from that list.
4. Format numbers yourself when you need metric and imperial: read `getUnits()` and re-render on `onUnitsChange` from `toolbox/tools/units.js`, and mark the rig container `data-no-units` so the automatic converter leaves it alone.
5. Add the pages to `dyno/road-test.mjs` and run the unit tests and the road test.
