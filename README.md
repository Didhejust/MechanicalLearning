# MechanicalLearning

Interactive lessons that teach how vehicle systems work, starting with **hydraulics** (how liquid under pressure lifts tons, stops cars and moves excavator arms). Built for people with no hydraulics background. The math is optional: flip the "Show the math" switch to see formulas with live numbers.

**Live site:** https://didhejust.github.io/MechanicalLearning/ (after GitHub Pages is enabled, see below)

Plain HTML, CSS and JavaScript (ES modules). No build step, no framework, no runtime dependencies, no trackers or CDNs.

## Bays

| Bay | What you can play with |
| --- | --- |
| [Hydraulic Systems](bays/hydraulics/) | Pascal's law, a full hydraulic circuit, jack, brakes, excavator, dump truck |
| [Braking Systems](bays/brakes/) | Stopping distance, discs vs drums and brake fade, ABS |
| [Transmissions](bays/transmission/) | Gear ratios, a five-speed gearbox you shift yourself, clutch and torque converter |
| [Engine Cooling](bays/cooling/) | Heat balance, the coolant loop and its failures, antifreeze and pressure |
| [Electrical & Charging](bays/electrical/) | Ohm's law, series/parallel circuits and fuses, battery and alternator |

## Run locally

```sh
python3 -m http.server 8000
# open http://localhost:8000/
```

ES modules need a web server; opening `index.html` straight from disk will not work.

## Tests

```sh
node --test dyno/*.test.mjs              # physics unit tests
node dyno/road-test.mjs        # browser smoke test (needs Playwright; server on :8000)
```

## The shop: naming legend

The files follow a mechanic's-shop theme. Lesson text itself uses standard terms (pressure, cylinder, valve).

| Shop word | Meaning |
| --- | --- |
| Shop | The whole site |
| Bay | One system (hydraulics, brakes, …): `bays/<id>/` |
| Station | One lesson page: `bays/<id>/stations/` |
| Inspection | A quiz at the end of a lesson |
| `toolbox/` | Shared assets |
| `toolbox/tools/` | Reusable UI components (slider, inspection, glossary, …) |
| `toolbox/paint/` | Stylesheets |
| `toolbox/decals/` | SVG icons |
| `toolbox/shop-floor.js` | Site shell: header, footer, home cards, theme toggle |
| `toolbox/bay-board.js` | Registry of all bays |
| `bays/<id>/rigs/` | Interactive simulations (`physics.js` is the pure calculation model) |
| `bays/<id>/specs/` | Data: glossary, inspections, parts |
| `bays/_blueprint/` | Copy-this starter for a new bay |
| `dyno/` | Tests |

Want to add a bay or fix something? See [CONTRIBUTING.md](CONTRIBUTING.md).

## Publish with GitHub Pages

The site is static files at the repo root (`.nojekyll` is included), so there is no workflow to run. After this work is merged to `main`:

1. Repo **Settings → Pages**.
2. **Source:** Deploy from a branch. **Branch:** `main`, folder `/ (root)`. Save.
3. After a minute the site is at https://didhejust.github.io/MechanicalLearning/.

All links are relative so the site works under the `/MechanicalLearning/` path.

## License

See [LICENSE](LICENSE).
