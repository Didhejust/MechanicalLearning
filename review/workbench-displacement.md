# Workbench: Engine displacement — review sheet (WDP)

**Live pages:** `/MechanicalLearning/workbench/displacement/index.html`

**Items:** 61 (✅ 57 · ⚠️ 4 · ❌ 0). **Model assumptions:** Pure geometry: swept volume π/4 × bore² × stroke; compression ratio from chamber + dish + gasket + deck volumes; mean piston speed; octane guide by ratio.

How to mark: write ✅ (correct), ❌ (wrong), or ✏️ (needs edit) in the *Reviewer mark* column and a note if you like. The *Your check* column is the AI reviewer's opinion, not a ruling.

## Lesson claims (21)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| WDP-L-01 | “Big idea An engine’s size is the volume its pistons sweep: bore × stroke × cylinders. The shape of that volume, the bore to stroke ratio, and the compression ratio decide how the engine feels.” | `workbench/displacement/index.html:15` | ✅ |  |  |
| WDP-L-02 | “Enter your bore, stroke and number of cylinders to get the displacement in cc, litres and cubic inches. Add chamber details to get the compression ratio, and try an overbore or a stroker crank. Use the Imperial units button for inches and cubic inches.” | `workbench/displacement/index.html:16` | ✅ |  |  |
| WDP-L-03 | “Swept volume per cylinder = π ÷ 4 × bore² × stroke = 0 cc. Displacement = 0 cc × 0 cylinders = 0 cc.” | `workbench/displacement/index.html:20` | ✅ |  |  |
| WDP-L-04 | “Mean piston speed = 2 × stroke × rpm ÷ 60,000 = 0 m/s. Compression ratio = (swept + clearance) ÷ clearance = –.” | `workbench/displacement/index.html:21` | ✅ |  |  |
| WDP-L-05 | “This calculator needs JavaScript.” | `workbench/displacement/index.html:23` | ✅ |  |  |
| WDP-L-06 | “Close to square: a balance of torque and revs” | `workbench/displacement/rigs/displacement-math.js:15` | ✅ |  |  |
| WDP-L-07 | “Regular or mid-grade, depending on the engine” | `workbench/displacement/rigs/displacement-math.js:49` | ✅ |  |  |
| WDP-L-08 | “High-octane or race fuel, or direct injection and careful tuning” | `workbench/displacement/rigs/displacement-math.js:51` | ⚠️ Same as WDP-F-17 ("High-octane or race fuel" above 12:1). → **Fix:** As WDP-F-17. _[sev 4]_ |  |  |
| WDP-L-09 | “${D.ccToCi(cc).toFixed(0)} cubic inches (${D.ccToLitres(cc).toFixed(1)} L)” | `workbench/displacement/rigs/displacement-rig.js:15` | ✅ |  |  |
| WDP-L-10 | “${Math.round(ms * D.FT_PER_MIN_PER_MS).toLocaleString('en-US')} ft/min” | `workbench/displacement/rigs/displacement-rig.js:16` | ✅ |  |  |
| WDP-L-11 | “Piston below deck at the top (negative if it sticks up)” | `workbench/displacement/rigs/displacement-rig.js:32` | ✅ |  |  |
| WDP-L-12 | “Optional. The <dfn data-term="compression-ratio">compression ratio</dfn> depends on the <dfn data-term="clearance-volume">clearance volume</dfn> left above the piston. Enter what you know; the defaults are typical.” | `workbench/displacement/rigs/displacement-rig.js:38` | ✅ |  |  |
| WDP-L-13 | “Chamber ${clear.chamberCc.toFixed(1)} + dish ${clear.dishCc.toFixed(1)} + gasket ${clear.gasketCc.toFixed(1)} + deck ${clear.deckCc.toFixed(1)} cc” | `workbench/displacement/rigs/displacement-rig.js:69` | ✅ |  |  |
| WDP-L-14 | “The combustion chamber volume needed in the head, with everything else as entered.” | `workbench/displacement/rigs/displacement-rig.js:70` | ✅ |  |  |
| WDP-L-15 | “The other volumes already add up to more than the target allows. Use a dome, a thinner gasket or a smaller dish.” | `workbench/displacement/rigs/displacement-rig.js:70` | ✅ |  |  |
| WDP-L-16 | “${sgn(ncr - cr)} compared with now. A bigger swept volume raises it unless the chamber grows too.” | `workbench/displacement/rigs/displacement-rig.js:77` | ✅ |  |  |
| WDP-L-17 | “Bigger displacement usually means more torque, but the engine also needs more air and fuel and may use more fuel.” | `workbench/displacement/rigs/displacement-rig.js:82` | ✅ |  |  |
| WDP-L-18 | “Piston speed limits revs. Above about 20 m/s (about 4,000 ft/min) parts need to be built for it.” | `workbench/displacement/rigs/displacement-rig.js:83` | ✅ |  |  |
| WDP-L-19 | “A higher compression ratio makes more power but needs higher-octane fuel, or the engine can knock and be damaged.” | `workbench/displacement/rigs/displacement-rig.js:84` | ✅ |  |  |
| WDP-L-20 | “Diesels run much higher compression ratios, around 15:1 to 20:1, because they ignite the fuel by compression alone.” | `workbench/displacement/rigs/displacement-rig.js:85` | ✅ |  |  |
| WDP-L-21 | “Always check the real clearance volume by measuring (a “cc-ing” of the chamber). Casting variations, valve recesses and the exact gasket change the answer.” | `workbench/displacement/rigs/displacement-rig.js:86` | ✅ |  |  |

## Formulas and constants (18)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| WDP-F-01 | `CC_PER_CI` — 1 in³ = 16.387064 cm³ ✓ exact. | `workbench/displacement/rigs/displacement-math.js:2` | ✅ |  |  |
| WDP-F-02 | `MM_PER_IN` — 25.4 mm/in ✓. | `workbench/displacement/rigs/displacement-math.js:3` | ✅ |  |  |
| WDP-F-03 | `FT_PER_MIN_PER_MS` — 1 m/s = 196.850394 ft/min ✓. | `workbench/displacement/rigs/displacement-math.js:4` | ✅ |  |  |
| WDP-F-04 | `ccToCi` — cc → ci. | `workbench/displacement/rigs/displacement-math.js:5` | ✅ |  |  |
| WDP-F-05 | `ccToLitres` — cc → L. | `workbench/displacement/rigs/displacement-math.js:6` | ✅ |  |  |
| WDP-F-06 | `cylinderVolumeCc` — V = π/4 × bore² × stroke ÷ 1000 (cc) ✓. | `workbench/displacement/rigs/displacement-math.js:9` | ✅ |  |  |
| WDP-F-07 | `displacementCc` — Displacement = V × cylinders ✓. | `workbench/displacement/rigs/displacement-math.js:10` | ✅ |  |  |
| WDP-F-08 | `boreStrokeRatio` — Bore/stroke ratio. | `workbench/displacement/rigs/displacement-math.js:11` | ✅ |  |  |
| WDP-F-09 | `squareness` — Oversquare > 1.05, undersquare < 0.95, else square. | `workbench/displacement/rigs/displacement-math.js:12` | ✅ |  |  |
| WDP-F-10 | `meanPistonSpeedMs` — Mean piston speed = 2 × stroke × rpm ÷ 60 000 (m/s) ✓. | `workbench/displacement/rigs/displacement-math.js:18` | ✅ |  |  |
| WDP-F-11 | `pistonSpeedBand` — Bands: < 15 relaxed, < 20 normal, < 25 high, else extreme ✓ plausible. | `workbench/displacement/rigs/displacement-math.js:19` | ✅ |  |  |
| WDP-F-12 | `rpmForPistonSpeed` — rpm for a given piston speed ✓. | `workbench/displacement/rigs/displacement-math.js:26` | ✅ |  |  |
| WDP-F-13 | `clearanceVolumeCc` — Clearance = chamber + dish + gasket (π/4 gasketBore² × thickness) + deck (π/4 bore² × deck) ✓ standard. | `workbench/displacement/rigs/displacement-math.js:33` | ✅ |  |  |
| WDP-F-14 | `compressionRatio` — CR = (swept + clearance) ÷ clearance ✓. | `workbench/displacement/rigs/displacement-math.js:38` | ✅ |  |  |
| WDP-F-15 | `clearanceForRatio` — Clearance for a ratio = swept ÷ (CR − 1) ✓. | `workbench/displacement/rigs/displacement-math.js:40` | ✅ |  |  |
| WDP-F-16 | `chamberForRatio` — Chamber needed in the head for a target CR ✓. | `workbench/displacement/rigs/displacement-math.js:42` | ✅ |  |  |
| WDP-F-17 | `octaneGuide` — See flag. | `workbench/displacement/rigs/displacement-math.js:47` | ⚠️ Octane guide (< 9 regular, < 10.5 mid, < 12 premium, ≥ 12 "race fuel or DI + tuning") is conservative: many production engines run 12–14:1 on 87–91 AKI using direct injection, cooled EGR, high turbulence and knock control (see ENG-F-06). Unlabelled octane scale (US AKI). → **Fix:** Shift thresholds up by ≈ 1.5–2 or add "older, port-injected designs". _[sev 4]_ |  |  |
| WDP-F-18 | `PRESETS` — Presets 1.6 L / 2.0 L / 3.5 L V6 / 5.7 L V8 / 6.2 L V8: all match real bore × stroke (e.g. 99.2 × 92 → 5.69 L; 103.25 × 92 → 6.16 L) ✅. | `workbench/displacement/rigs/displacement-math.js:53` | ✅ |  |  |

## Defaults and presets (4)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| WDP-D-01 | `export const CC_PER_CI = 16.387064; // cubic centimetres in one cubic inch` | `workbench/displacement/rigs/displacement-math.js:2` | ✅ 16.387064. |  |  |
| WDP-D-02 | `export const MM_PER_IN = 25.4;` | `workbench/displacement/rigs/displacement-math.js:3` | ✅ 25.4. |  |  |
| WDP-D-03 | `export const FT_PER_MIN_PER_MS = 196.850394;` | `workbench/displacement/rigs/displacement-math.js:4` | ✅ 196.85. |  |  |
| WDP-D-04 | `export const PRESETS = [ { id: 'i4-16', name: '1.6 L four', boreMm: 79, strokeMm: 81.5, cylinders: 4, rpm: 6500 }, { id: 'i4-20', name: '2.0 L four', boreMm: 86, strokeMm: 86, cylinders: 4, rpm: 6500 }, { id: 'v6-35', name: '3.5 L V6', boreMm: 94, strokeMm: 84, cylinders: 6, rpm: 6500 }, { id: 'v8-57', name: '5.7 L V8', boreMm:…` | `workbench/displacement/rigs/displacement-math.js:53` | ✅ Presets realistic; piston speeds at the stated rpm 17.7–19.0 m/s (normal road engines) ✅. |  |  |

## Safety callouts (0)

_No safety callouts exist in this tool._

## Glossary (18)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| WDP-G-01 | **displacement**: “The total volume swept by all the pistons in one trip from the bottom of the cylinder to the top. It is the usual measure of engine size, in litres, cubic centimetres (cc) or cubic inches.” | `workbench/displacement/specs/glossary.js:3` | ✅ |  |  |
| WDP-G-02 | **bore**: “The diameter of the cylinder.” | `workbench/displacement/specs/glossary.js:4` | ✅ |  |  |
| WDP-G-03 | **stroke**: “The distance the piston travels from the bottom of the cylinder to the top.” | `workbench/displacement/specs/glossary.js:5` | ✅ |  |  |
| WDP-G-04 | **swept-volume**: “The volume the piston sweeps through in one stroke: the area of the bore times the stroke.” | `workbench/displacement/specs/glossary.js:6` | ✅ |  |  |
| WDP-G-05 | **bore-stroke-ratio**: “The bore divided by the stroke. Above 1 the engine is oversquare, below 1 it is undersquare.” | `workbench/displacement/specs/glossary.js:7` | ✅ |  |  |
| WDP-G-06 | **oversquare**: “An engine whose bore is wider than its stroke is long. It can rev higher and has room for large valves.” | `workbench/displacement/specs/glossary.js:8` | ⚠️ "oversquare … can rev higher" – true for a given piston speed; mean piston speed, not bore/stroke ratio itself, sets the rev limit. → **Fix:** Add "because a short stroke keeps piston speed down". _[sev 5]_ |  |  |
| WDP-G-07 | **undersquare**: “An engine with a long stroke compared with its bore. It usually makes strong torque at low speed and revs less.” | `workbench/displacement/specs/glossary.js:9` | ✅ |  |  |
| WDP-G-08 | **compression-ratio**: “The volume above the piston at the bottom of the stroke divided by the volume at the top. Higher ratios squeeze the mixture harder and make more power from each bit of fuel.” | `workbench/displacement/specs/glossary.js:10` | ✅ |  |  |
| WDP-G-09 | **clearance-volume**: “The small volume left above the piston at the top of its stroke. It includes the combustion chamber in the head, any dish in the piston, the head gasket and the gap to the deck.” | `workbench/displacement/specs/glossary.js:11` | ✅ |  |  |
| WDP-G-10 | **combustion-chamber**: “The pocket in the cylinder head where the fuel and air burn.” | `workbench/displacement/specs/glossary.js:12` | ✅ |  |  |
| WDP-G-11 | **deck**: “The flat top surface of the engine block where the head gasket sits.” | `workbench/displacement/specs/glossary.js:13` | ✅ |  |  |
| WDP-G-12 | **piston-dish**: “A shallow bowl in the top of the piston. It adds to the clearance volume and lowers the compression ratio. A dome does the opposite.” | `workbench/displacement/specs/glossary.js:14` | ✅ |  |  |
| WDP-G-13 | **head-gasket**: “The seal between the engine block and cylinder head. A thicker gasket adds clearance volume.” | `workbench/displacement/specs/glossary.js:15` | ✅ |  |  |
| WDP-G-14 | **mean-piston-speed**: “The average speed of the piston: two strokes per revolution times the stroke times the engine speed. It limits how fast an engine can safely rev.” | `workbench/displacement/specs/glossary.js:16` | ✅ |  |  |
| WDP-G-15 | **knock**: “An abnormal explosion of the fuel and air that can damage the engine. High compression ratios make it more likely, which is why they need higher-octane fuel.” | `workbench/displacement/specs/glossary.js:17` | ⚠️ "An abnormal explosion of the fuel and air" – knock is the end-gas auto-igniting after the spark; wording is loose (see ENG-L-19). → **Fix:** Use "the last part of the charge burns almost instantly and rings the engine like a hammer". _[sev 5]_ |  |  |
| WDP-G-16 | **octane**: “A fuel rating of its resistance to knock. Higher octane resists knock better.” | `workbench/displacement/specs/glossary.js:18` | ✅ |  |  |
| WDP-G-17 | **stroker**: “An engine rebuilt with a longer-stroke crankshaft to raise its displacement.” | `workbench/displacement/specs/glossary.js:19` | ✅ |  |  |
| WDP-G-18 | **overbore**: “Machining the cylinders to a larger diameter, usually to fit bigger pistons and raise the displacement slightly.” | `workbench/displacement/specs/glossary.js:20` | ✅ |  |  |

## Worked-number checks (run against the real modules)

- Presets: 1598 cc / 1998 cc / 3498 cc / 5688 cc / 6162 cc (97.5 / 122 / 213 / 347 / 376 ci) ✅. Mean piston speeds 17.7 / 18.6 / 18.2 / 18.4 / 19.0 m/s ✅.
- 86 × 86 mm, 45 cc chamber, 88 mm × 1.2 mm gasket, 0.5 mm deck: swept 499.6 cc, clearance 55.2 cc, CR 10.05:1 ✅.
- Octane guide: 10:1 "mid", 11:1 "premium", 12.5:1 "high".

