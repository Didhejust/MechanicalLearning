# MechanicalLearning

Interactive lessons that teach how vehicle systems work, covering hydraulics, engines, brakes, drivetrains, electrical systems, EVs and diagnostics. Built for people with no hydraulics background. The math is optional: flip the "Show the math" switch to see formulas with live numbers.

**Live site:** https://didhejust.github.io/MechanicalLearning/ (after GitHub Pages is enabled, see below)

Plain HTML, CSS and JavaScript (ES modules). No build step, no framework, no runtime dependencies, no trackers or CDNs.

## Bays

Fourteen bays, grouped on the home page by category.

| Category | Bay | What you can play with |
| --- | --- | --- |
| Fluid Power | [Hydraulic Systems](bays/hydraulics/) | Pascal's law, a full hydraulic circuit, jack, brakes, excavator, dump truck |
| Fluid Power | [Heavy Equipment Hydraulics](bays/heavy-hydraulics/) | Load sensing vs open center, proportional valves and load holding, hydrostatic drives, ISO symbols and excavator schematics, contamination, cavitation and hydraulic safety |
| Fluid Power | [Pneumatics & Air Brakes](bays/pneumatics/) | Air vs oil, compressor and governor, truck brake chain, spring brakes and fail-safe |
| Engine | [Engine Basics](bays/engine/) | The four strokes, displacement and compression, torque and horsepower curves |
| Engine | [Fuel, Ignition & Emissions](bays/fuel-ignition/) | Air-fuel ratio, spark timing and injection, oxygen sensors, converter and check-engine light |
| Engine | [Sensors & Engine Computers](bays/sensors/) | How sensors become voltages, closed-loop fuel trims and what they reveal, live-data detective |
| Engine | [Diesel & Turbochargers](bays/diesel/) | Compression ignition, turbo lag and boost, DEF/SCR, soot filter and PTO |
| Engine | [Exhaust & Emissions](bays/exhaust/) | Exhaust flow, back pressure and noise, the three-way converter with oxygen sensors and fuel trim, EGR, EVAP, particulate filters and SCR |
| Engine | [Engine Cooling](bays/cooling/) | Heat balance, the coolant loop and its failures, antifreeze and pressure |
| Drivetrain | [Transmissions](bays/transmission/) | Gear ratios, a five-speed gearbox you shift yourself, clutch and torque converter |
| Drivetrain | [Driveline & Differentials](bays/driveline/) | U-joint speed variation, the differential on a corner and on ice, 4WD and AWD |
| Chassis | [Braking Systems](bays/brakes/) | Stopping distance, discs vs drums and brake fade, ABS |
| Chassis | [Tires & Traction](bays/tires/) | The friction circle and grip on dry, wet, snow and ice, pressure and wear, hydroplaning, reading the sidewall |
| Chassis | [Safety Systems](bays/safety/) | Crash energy and crumple zones, seatbelts, pretensioners and airbags in the first 120 ms, automatic emergency braking and stability control |
| Chassis | [Vehicle Dynamics](bays/dynamics/) | Weight transfer, understeer and oversteer, sliding versus tipping and what stability control can do |
| Chassis | [Suspension & Steering](bays/suspension/) | Springs and shocks over a curb, alignment and tire wear, rack-and-pinion and power assist |
| Electrical & EV | [Electrical & Charging](bays/electrical/) | Ohm's law, series/parallel circuits and fuses, battery and alternator |
| Electrical & EV | [EV & Hybrid](bays/ev-hybrid/) | Battery pack, electric motor torque, regenerative braking, series vs parallel hybrids |
| Body & Comfort | [Air Conditioning & Climate](bays/hvac/) | The refrigeration cycle, reading A/C gauges and faults, heater, blend door and defrost |
| Body & Comfort | [Lighting & Visibility](bays/lighting/) | Halogen vs LED and wiring voltage drop, beam aim and seeing distance, finding a lamp-circuit fault with a voltmeter |
| Maintenance & Care | [Maintenance & Fluids](bays/maintenance/) | Oil grades and cold starts, clogging filters and service intervals for your driving, reading oil, coolant, brake and transmission fluid |
| Diagnostics | [Diagnostics](bays/diagnostics/) | The diagnostic loop, a mock scan tool, twenty-seven case files with scoring |

## Home page

The home page has a search box (matching bay titles, descriptions and keyword tags) and filters by area and by progress, which are kept in the address so a filtered view can be shared. A "Continue where you left off" panel links to the last station or calculator you opened, remembered only in the browser (`localStorage`). To make a bay easier to find, add words to its `tags` in `toolbox/bay-board.js`.

## Progress

The [Progress](progress/) page shows every bay with the stations finished and the final inspections passed, suggests where to go next, and can clear it all. Progress is stored only in the browser (`localStorage`).

## Workbench

The [Workbench](workbench/) holds practical calculators for real jobs, separate from the teaching bays. Everything runs in the browser with no data sent anywhere.

| Tool | What it does |
| --- | --- |
| [Tire & Rim Size Calculator](workbench/tire-size/) | Enter your tire size, find other tire and rim sizes with the same overall diameter, compare two sizes, and see what a wheel's width and offset do to fitment. Shareable by link. |
| [Gear Ratio Calculator](workbench/gear-ratio/) | Engine speed in every gear from tire size, gear ratios and axle ratio. Try a different axle ratio or tire, and get the axle ratio that keeps stock rpm. Shareable by link. |
| [Engine Displacement Calculator](workbench/displacement/) | Displacement from bore, stroke and cylinders in cc, litres and cubic inches; bore-to-stroke ratio, piston speed, compression ratio from chamber volume, and the effect of an overbore or stroker. Shareable by link. |
| [Hydraulic Cylinder & Pump Calculator](workbench/hydraulic-calc/) | Cylinder force, speed and cycle time; pump flow and the engine power it needs; motor speed and torque; and a hose oil-speed check against rules of thumb. Shareable by link. |
| [Torque Specs & Unit Converter](workbench/torque-units/) | Convert torque, pressure, length, speed, volume, power, temperature and fuel economy; estimate bolt torque for ordinary fasteners; set a torque wrench for an extension or crowfoot. Shareable by link. |

## Metric and imperial

Station pages have an **Imperial units** button. It switches the numbers inside the interactive diagrams (sliders, readouts, labels and messages). The explanatory text and the "math" sections keep the units they were written in. The choice is remembered in the browser.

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
