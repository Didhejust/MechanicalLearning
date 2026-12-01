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
