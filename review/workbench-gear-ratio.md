# Workbench: Gear ratio — review sheet (WGR)

**Live pages:** `/MechanicalLearning/workbench/gear-ratio/index.html`

**Items:** 60 (✅ 56 · ⚠️ 4 · ❌ 0). **Model assumptions:** Pure arithmetic: rpm = speed ÷ circumference × gear × axle ratio; ignores converter slip, tire growth at speed and the loaded radius.

How to mark: write ✅ (correct), ❌ (wrong), or ✏️ (needs edit) in the *Reviewer mark* column and a note if you like. The *Your check* column is the AI reviewer's opinion, not a ruling.

## Lesson claims (26)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| WGR-L-01 | “Big idea Engine speed follows from road speed, tire size and the gear ratios. A numerically higher axle ratio or a smaller tire gives shorter gearing: the engine turns faster and the vehicle pulls harder. The opposite is tall gearing.” | `workbench/gear-ratio/index.html:15` | ✅ |  |  |
| WGR-L-02 | “Enter your tire size, axle ratio and transmission to see the rpm in every gear. Then try a different axle ratio or tire size. Use the Imperial units button for miles per hour.” | `workbench/gear-ratio/index.html:16` | ✅ |  |  |
| WGR-L-03 | “Tire circumference = π × overall diameter = 0 mm. Overall ratio = gear ratio × axle ratio; in top gear that is 0.” | `workbench/gear-ratio/index.html:20` | ✅ |  |  |
| WGR-L-04 | “Engine rpm = road speed (m/min) ÷ circumference (m) × overall ratio = 0 rpm in top gear at the speed chosen.” | `workbench/gear-ratio/index.html:21` | ✅ |  |  |
| WGR-L-05 | “Effective gearing change = (new axle ÷ new diameter) ÷ (old axle ÷ old diameter) − 1 = 0%.” | `workbench/gear-ratio/index.html:22` | ✅ |  |  |
| WGR-L-06 | “This calculator needs JavaScript.” | `workbench/gear-ratio/index.html:24` | ✅ |  |  |
| WGR-L-07 | “Enter the gear ratios, first gear first, separated by commas.” | `workbench/gear-ratio/rigs/gear-math.js:15` | ✅ |  |  |
| WGR-L-08 | “Those ratios do not look right. Gear ratios are usually between about 0.5 and 6.” | `workbench/gear-ratio/rigs/gear-math.js:17` | ✅ |  |  |
| WGR-L-09 | “That is more gears than a road vehicle usually has. Enter up to 12.” | `workbench/gear-ratio/rigs/gear-math.js:18` | ✅ |  |  |
| WGR-L-10 | “Very low: the engine may lug and struggle on hills” | `workbench/gear-ratio/rigs/gear-math.js:39` | ⚠️ Same petrol-car assumption as WGR-F-13 ("Very low: the engine may lug"). → **Fix:** As WGR-F-13. _[sev 4]_ |  |  |
| WGR-L-11 | “Enter the tooth counts stamped on the axle or in its spec sheet.” | `workbench/gear-ratio/rigs/gear-ratio-rig.js:38` | ✅ |  |  |
| WGR-L-12 | “Optional. Try a different axle ratio (a <dfn data-term="regear">regear</dfn>), a different tire size, or both. Not sure of the tire diameter? Use the <a href="../tire-size/index.html">Tire &amp; Rim Size Calculator</a>.” | `workbench/gear-ratio/rigs/gear-ratio-rig.js:49` | ✅ |  |  |
| WGR-L-13 | “Recognised ${T.label(tire)}: overall diameter ${imp() ? (T.diameterMm(tire) / 25.4).toFixed(2) + ' in' : T.diameterMm(tire).toFixed(1) + ' mm'}.” | `workbench/gear-ratio/rigs/gear-ratio-rig.js:79` | ✅ |  |  |
| WGR-L-14 | “Engine at ${st.redline} rpm. The real top speed is usually lower because of drag.” | `workbench/gear-ratio/rigs/gear-ratio-rig.js:89` | ✅ |  |  |
| WGR-L-15 | “Gear table. Scrolls sideways on small screens.” | `workbench/gear-ratio/rigs/gear-ratio-rig.js:94` | ✅ |  |  |
| WGR-L-16 | “${Math.round(top.rpmAtSpeed)} → ${Math.round(topB.rpmAtSpeed)} rpm” | `workbench/gear-ratio/rigs/gear-ratio-rig.js:99` | ✅ |  |  |
| WGR-L-17 | “Shorter: more rpm and more pulling power at the wheels, with higher fuel use at speed.” | `workbench/gear-ratio/rigs/gear-ratio-rig.js:100` | ✅ |  |  |
| WGR-L-18 | “Taller: lower rpm and better economy, with less pulling power at the wheels.” | `workbench/gear-ratio/rigs/gear-ratio-rig.js:100` | ✅ |  |  |
| WGR-L-19 | “Pulling force at the road changes by the same amount as the effective gearing.” | `workbench/gear-ratio/rigs/gear-ratio-rig.js:101` | ⚠️ "Pulling force at the road changes by the same amount as the effective gearing" – true at the same engine rpm and torque; in practice the engine moves along its torque curve. → **Fix:** Add "at the same engine speed". _[sev 5]_ |  |  |
| WGR-L-20 | “Check the speedometer: changing the tire size or the axle ratio changes what the speedometer reads. Many vehicles can be recalibrated.” | `workbench/gear-ratio/rigs/gear-ratio-rig.js:103` | ✅ |  |  |
| WGR-L-21 | “Engine speed here ignores torque converter slip, which adds a little rpm in an automatic, and the transfer case low range, which multiplies all ratios again.” | `workbench/gear-ratio/rigs/gear-ratio-rig.js:107` | ✅ |  |  |
| WGR-L-22 | “If you regear a four-wheel-drive or all-wheel-drive vehicle, change both axles to the same ratio.” | `workbench/gear-ratio/rigs/gear-ratio-rig.js:108` | ✅ |  |  |
| WGR-L-23 | “Shorter gearing (numerically higher) pulls harder but revs higher and burns more fuel on the highway. Taller gearing does the opposite and can make the engine lug on hills.” | `workbench/gear-ratio/rigs/gear-ratio-rig.js:109` | ✅ |  |  |
| WGR-L-24 | “Keep the engine inside its power band when you choose a ratio.” | `workbench/gear-ratio/rigs/gear-ratio-rig.js:110` | ✅ |  |  |
| WGR-L-25 | “A tire change shifts the gearing the same way as an axle change.” | `workbench/gear-ratio/rigs/gear-ratio-rig.js:111` | ✅ |  |  |
| WGR-L-26 | “With ${T.label(tire)} tires, a ${st.axle.toFixed(2)} axle and top gear ${gears.at(-1).toFixed(2)}, the engine turns ${Math.round(top.rpmAtSpeed)} rpm at ${spd(st.speed)}. ${band.label}.${whatText}” | `workbench/gear-ratio/rigs/gear-ratio-rig.js:113` | ✅ |  |  |

## Formulas and constants (13)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| WGR-F-01 | `KMH_PER_MPH` — km/mile = 1.609344 ✓ exact. | `workbench/gear-ratio/rigs/gear-math.js:2` | ✅ |  |  |
| WGR-F-02 | `PRESETS` — Gear presets: 5-speed manual 3.62/2.05/1.37/1.00/0.80; 6-speed manual 3.82/…/0.76; 4-speed auto 2.84/1.55/1.00/0.70 (Ford AODE ✓); 6-speed 4.17…0.69 (typical); 8-speed 4.70/3.14/2.11/1.67/1.29/1.00/0.84/0.67 (matches the ZF 8HP ✓). | `workbench/gear-ratio/rigs/gear-math.js:3` | ✅ |  |  |
| WGR-F-03 | `AXLES` — Axle ratios 3.08, 3.42, 3.73, 4.10, 4.56 ✓ common truck ratios. | `workbench/gear-ratio/rigs/gear-math.js:10` | ✅ |  |  |
| WGR-F-04 | `parseRatios` — Parser; allows 0.5–6 and up to 12 gears. | `workbench/gear-ratio/rigs/gear-math.js:13` | ✅ |  |  |
| WGR-F-05 | `axleFromTeeth` — Axle = ring teeth ÷ pinion teeth ✓. | `workbench/gear-ratio/rigs/gear-math.js:21` | ✅ |  |  |
| WGR-F-06 | `overallRatio` — Overall = gear × axle ✓. | `workbench/gear-ratio/rigs/gear-math.js:22` | ✅ |  |  |
| WGR-F-07 | `rpmAt` — rpm = (v[km/h] × 10⁶ ÷ 60 ÷ C[mm]) × gear × axle ✓. | `workbench/gear-ratio/rigs/gear-math.js:24` | ✅ |  |  |
| WGR-F-08 | `speedAt` — v = rpm × C × 60 ÷ 10⁶ ÷ (gear × axle) ✓. | `workbench/gear-ratio/rigs/gear-math.js:26` | ✅ |  |  |
| WGR-F-09 | `upshiftRpm` — rpm after upshift = rpm × g_{n+1} ÷ g_n ✓. | `workbench/gear-ratio/rigs/gear-math.js:28` | ✅ |  |  |
| WGR-F-10 | `gearTable` — Gear table rows. | `workbench/gear-ratio/rigs/gear-math.js:30` | ✅ |  |  |
| WGR-F-11 | `gearingChangePct` — Effective gearing change = (axle_B/d_B)/(axle_A/d_A) − 1 ✓. | `workbench/gear-ratio/rigs/gear-math.js:34` | ✅ |  |  |
| WGR-F-12 | `axleToRestore` — Axle to restore engine speed = axle × d_new/d_old ✓ (3.73 × 33/31.6 = 3.90). | `workbench/gear-ratio/rigs/gear-math.js:36` | ✅ |  |  |
| WGR-F-13 | `cruiseBand` — See flag. | `workbench/gear-ratio/rigs/gear-math.js:38` | ⚠️ Highway rpm bands (< 1300 "lug", < 2000 relaxed, < 3000 typical, < 3800 busy) are for petrol cars. A diesel truck cruises happily at 1200–1800 rpm and a motorcycle/small petrol at 4000+; the label "may lug" can be wrong for diesels. → **Fix:** Say "for a typical petrol car". _[sev 4]_ |  |  |

## Defaults and presets (5)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| WGR-D-01 | `export const KMH_PER_MPH = 1.609344;` | `workbench/gear-ratio/rigs/gear-math.js:2` | ✅ 1.609344. |  |  |
| WGR-D-02 | `export const PRESETS = { manual5: { name: '5-speed manual', gears: [3.62, 2.05, 1.37, 1.0, 0.8] }, manual6: { name: '6-speed manual', gears: [3.82, 2.2, 1.52, 1.22, 1.0, 0.76] }, auto4: { name: '4-speed automatic', gears: [2.84, 1.55, 1.0, 0.7] }, auto6: { name: '6-speed automatic', gears: [4.17, 2.34, 1.52, 1.14, 0.87, 0.69] }…` | `workbench/gear-ratio/rigs/gear-math.js:3` | ✅ Gear presets plausible and 8-speed exact. |  |  |
| WGR-D-03 | `export const AXLES = [3.08, 3.42, 3.73, 4.1, 4.56];` | `workbench/gear-ratio/rigs/gear-math.js:10` | ✅ Axle ratios. |  |  |
| WGR-D-04 | `const CHIPS = ['205/55R16', '225/65R17', '265/70R17', '275/55R20', 'LT285/75R16'];` | `workbench/gear-ratio/rigs/gear-ratio-rig.js:15` | ✅ Example tire chips. |  |  |
| WGR-D-05 | `const slSpeed = createSlider({ label: 'Road speed', min: 40, max: 160, step: 5, value: st.speed, unit: 'km/h' }); slSpeed.el.id = 'sl-speed';` | `workbench/gear-ratio/rigs/gear-ratio-rig.js:36` | ✅ 40–160 km/h road speed slider. |  |  |

## Safety callouts (0)

_No safety callouts exist in this tool._

## Glossary (16)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| WGR-G-01 | **gear-ratio**: “How many times the engine turns for one turn of the transmission output. A first gear of 3.62 means 3.62 engine turns for each output turn, which gives lots of pulling power and low speed.” | `workbench/gear-ratio/specs/glossary.js:3` | ✅ |  |  |
| WGR-G-02 | **final-drive**: “The last gear reduction, in the axle (differential). Also called the axle ratio or ring-and-pinion ratio. A 3.73 axle turns the driveshaft 3.73 times for each wheel turn.” | `workbench/gear-ratio/specs/glossary.js:4` | ✅ |  |  |
| WGR-G-03 | **overall-ratio**: “The gear ratio multiplied by the axle ratio. It is the number of engine turns for each turn of the wheels.” | `workbench/gear-ratio/specs/glossary.js:5` | ✅ |  |  |
| WGR-G-04 | **ring-and-pinion**: “The pair of gears in the axle that turn the power through a right angle and give the final drive ratio. The ratio is the ring gear teeth divided by the pinion teeth.” | `workbench/gear-ratio/specs/glossary.js:6` | ✅ |  |  |
| WGR-G-05 | **rpm**: “Revolutions per minute: how fast the engine is turning.” | `workbench/gear-ratio/specs/glossary.js:7` | ✅ |  |  |
| WGR-G-06 | **redline**: “The highest engine speed the maker recommends. Beyond it the engine can be damaged.” | `workbench/gear-ratio/specs/glossary.js:8` | ✅ |  |  |
| WGR-G-07 | **overdrive**: “A top gear with a ratio below 1.00, so the engine turns slower than the transmission output. It lowers rpm and fuel use at highway speed.” | `workbench/gear-ratio/specs/glossary.js:9` | ✅ |  |  |
| WGR-G-08 | **tire-circumference**: “The distance the tire rolls in one turn. A bigger tire rolls farther per turn, so the engine turns slower at the same road speed.” | `workbench/gear-ratio/specs/glossary.js:10` | ✅ |  |  |
| WGR-G-09 | **effective-gearing**: “How the engine speed relates to road speed, once the tire size is included. A taller tire acts like a taller (numerically lower) axle ratio.” | `workbench/gear-ratio/specs/glossary.js:11` | ✅ |  |  |
| WGR-G-10 | **short-gearing**: “Numerically high gearing: the engine turns faster at a given road speed and the car pulls harder off the line.” | `workbench/gear-ratio/specs/glossary.js:12` | ✅ |  |  |
| WGR-G-11 | **tall-gearing**: “Numerically low gearing: the engine turns slower at a given road speed, which is quieter and uses less fuel but pulls less hard.” | `workbench/gear-ratio/specs/glossary.js:13` | ✅ |  |  |
| WGR-G-12 | **regear**: “Changing the ring and pinion in an axle to a different ratio. On four-wheel-drive vehicles both axles must be changed to the same ratio.” | `workbench/gear-ratio/specs/glossary.js:14` | ✅ |  |  |
| WGR-G-13 | **lugging**: “Running the engine at a very low speed under heavy load. It is hard on the engine and gives poor response.” | `workbench/gear-ratio/specs/glossary.js:15` | ✅ |  |  |
| WGR-G-14 | **torque-converter**: “The fluid coupling in an automatic transmission. It slips, so real engine speed is a little higher than the calculation, especially at low speed.” | `workbench/gear-ratio/specs/glossary.js:16` | ⚠️ "fluid coupling … it slips" – a converter is more than a coupling (it has a stator and multiplies torque); and many converters lock up at highway speed, removing the slip assumed here. → **Fix:** Say "slips except when locked up". _[sev 5]_ |  |  |
| WGR-G-15 | **transfer-case**: “A gearbox in four-wheel-drive vehicles that splits power between the axles and may add a low range. Low range multiplies all the ratios again.” | `workbench/gear-ratio/specs/glossary.js:17` | ✅ |  |  |
| WGR-G-16 | **wheel-torque**: “The twisting force at the wheels. It equals engine torque times the overall ratio, so a shorter overall ratio gives more force at the wheels.” | `workbench/gear-ratio/specs/glossary.js:18` | ✅ |  |  |

## Worked-number checks (run against the real modules)

- 4-speed auto (0.70 OD), 3.73 axle, 265/70R17 at 100 km/h: 1725 rpm ("relaxed") ✅ plausible. 5-speed manual, 3.42 axle: 5th gear 1808 rpm at 100 km/h, top speed in 5th at 6500 rpm = 360 km/h (unrealistic – drag-limited, noted by the tool).
- Axle 3.73 → 4.56 same tire = +22.3 % shorter gearing ✅; restoring gearing after 31.6 → 33 in tires needs 3.90 ✅.

