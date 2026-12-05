# Workbench: Torque & units — review sheet (WTQ)

**Live pages:** `/MechanicalLearning/workbench/torque-units/index.html`

**Items:** 57 (✅ 53 · ⚠️ 4 · ❌ 0). **Model assumptions:** Unit conversion with exact factors; bolt torque T = K d F with F = 75 % of proof load (metric classes and SAE grades); torque-wrench extension correction.

How to mark: write ✅ (correct), ❌ (wrong), or ✏️ (needs edit) in the *Reviewer mark* column and a note if you like. The *Your check* column is the AI reviewer's opinion, not a ruling.

## Lesson claims (20)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| WTQ-L-01 | “Big idea Torque is a twist, and a bolt only holds because of the tension, or preload, that the twist builds. Friction decides how much tension each unit of torque makes, so the same number can be too loose or too tight depending on the threads.” | `workbench/torque-units/index.html:15` | ✅ |  |  |
| WTQ-L-02 | “Three small tools: a unit converter for the numbers in service manuals, an estimate of bolt torque for ordinary fasteners, and a helper for a torque wrench with a crowfoot or extension. For a vehicle, the maker’s torque specification always wins.” | `workbench/torque-units/index.html:16` | ✅ |  |  |
| WTQ-L-03 | “Bolt torque T = K × d × F, where K is the friction factor (about 0.20 dry, 0.15 oiled, 0.12 with anti-seize), d is the bolt diameter and F is the preload. Preload F = 75% × proof strength × stress area.” | `workbench/torque-units/index.html:20` | ⚠️ K = 0.20 dry / 0.15 oiled / 0.12 anti-seize and 75 % preload are typical textbook values (K spans 0.15–0.30 in practice; 75 % is for reusable joints, 90 % for permanent). Fine as an estimate; the page already says the maker’s figure wins. → **Fix:** No change. _[sev 5]_ |  |  |
| WTQ-L-04 | “A pound-foot is 1.3558 newton metres. A wrench setting with an extension E on a wrench of length L is desired × L ÷ (L + E).” | `workbench/torque-units/index.html:21` | ✅ |  |  |
| WTQ-L-05 | “This tool needs JavaScript.” | `workbench/torque-units/index.html:23` | ✅ |  |  |
| WTQ-L-06 | “Converted values. Scrolls sideways on small screens.” | `workbench/torque-units/rigs/torque-units-rig.js:41` | ✅ |  |  |
| WTQ-L-07 | “Rule of thumb: one pound-foot is about 1.36 newton metres, and 12 pound-inches make one pound-foot.” | `workbench/torque-units/rigs/torque-units-rig.js:42` | ✅ |  |  |
| WTQ-L-08 | “Litres per 100 km counts fuel used, so smaller is better. Miles per gallon counts distance, so larger is better. US and imperial gallons differ.” | `workbench/torque-units/rigs/torque-units-rig.js:43` | ✅ |  |  |
| WTQ-L-09 | “A general-purpose estimate for ordinary bolts, from the <dfn data-term="preload">preload</dfn> they should carry. <strong>For anything on a vehicle, use the maker’s torque specification.</strong> Many engine, suspension and wheel fasteners have their own values and some are <dfn data-term="torque-to-yield">torque-to-yield</dfn>.” | `workbench/torque-units/rigs/torque-units-rig.js:55` | ✅ |  |  |
| WTQ-L-10 | “Using the dry figure on ${st.lube === 'oiled' ? 'oiled' : 'anti-seize'} threads would over-tighten by about ${Math.round((dry.torqueNm / t.torqueNm - 1) * 100)}%.” | `workbench/torque-units/rigs/torque-units-rig.js:67` | ✅ |  |  |
| WTQ-L-11 | “Bolt torque table. Scrolls sideways on small screens.” | `workbench/torque-units/rigs/torque-units-rig.js:70` | ✅ |  |  |
| WTQ-L-12 | “Torque is only a way to reach clamp force. Friction uses up most of the effort: roughly 90% goes into friction under the head and in the threads.” | `workbench/torque-units/rigs/torque-units-rig.js:72` | ✅ |  |  |
| WTQ-L-13 | “Oil, anti-seize or dirty threads change the friction a lot. Use a torque figure for the condition the maker specifies, and never lubricate a bolt that is specified dry.” | `workbench/torque-units/rigs/torque-units-rig.js:73` | ⚠️ "never lubricate a bolt that is specified dry" ✓ safety-relevant; no change, but the tool’s own table shows oiled K lower by 25 % – a reminder would help (already WTQ-L-10). → **Fix:** No change. _[sev 5]_ |  |  |
| WTQ-L-14 | “Wheel lug nuts, cylinder head bolts, suspension and brake fasteners have vehicle-specific values. Look them up in the service information.” | `workbench/torque-units/rigs/torque-units-rig.js:74` | ✅ |  |  |
| WTQ-L-15 | “Torque-to-yield and angle-tightened bolts must be replaced every time they are removed.” | `workbench/torque-units/rigs/torque-units-rig.js:75` | ✅ |  |  |
| WTQ-L-16 | “Tighten in the right order and in stages. Use a calibrated torque wrench and keep the threads clean.” | `workbench/torque-units/rigs/torque-units-rig.js:75` | ✅ |  |  |
| WTQ-L-17 | “A <dfn data-term="crowfoot">crowfoot</dfn> or extension that lengthens a <dfn data-term="torque-wrench">torque wrench</dfn> in a straight line makes the fastener receive more torque than the wrench shows. Set the wrench lower to compensate. Measure the wrench from the middle of the handle grip to the centre of the drive square, and the extension from the drive square to the centre of the nut.” | `workbench/torque-units/rigs/torque-units-rig.js:84` | ✅ |  |  |
| WTQ-L-18 | “Enter a torque, a wrench length and an extension length (0 or more).” | `workbench/torque-units/rigs/torque-units-rig.js:91` | ✅ |  |  |
| WTQ-L-19 | “The setting only applies when the extension points straight along the wrench. At 90 degrees to the wrench the torque does not change, so no adjustment is needed. A torque multiplier or an extension with a different drive size can change things again.” | `workbench/torque-units/rigs/torque-units-rig.js:93` | ✅ |  |  |
| WTQ-L-20 | “Setting = desired × wrench length ÷ (wrench length + extension length).” | `workbench/torque-units/rigs/torque-units-rig.js:94` | ✅ |  |  |

## Formulas and constants (14)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| WTQ-F-01 | `CATEGORIES` — Conversion table: lb·ft 1.3558179483, lb·in 0.1129848290, kgf·m 9.80665 N·m; kPa↔bar/psi/MPa/atm/inHg; mm…mi; km/h…kn; L, US/imp gal, qt, fl oz, in³; kg, lb, oz; N, kgf, lbf; kW, hp (0.74569987), PS (0.73549875); °C/°F/K; L/100 km ↔ mpg (235.2146, 282.4809), km/L. All verified ✅ (100 N·m = 73.756 lb·ft; 220 kPa = 31.908 psi; 100 kW = 134.10 hp = 135.96 PS; 8 L/100 km = 29.40 mpg US / 35.31 mpg imp). | `workbench/torque-units/rigs/torque-math.js:4` | ✅ |  |  |
| WTQ-F-02 | `category` — Category lookup. | `workbench/torque-units/rigs/torque-math.js:16` | ✅ |  |  |
| WTQ-F-03 | `convert` — Convert via a base unit ✓. | `workbench/torque-units/rigs/torque-math.js:18` | ✅ |  |  |
| WTQ-F-04 | `fmt` — Formatting to 6 significant digits. | `workbench/torque-units/rigs/torque-math.js:25` | ✅ |  |  |
| WTQ-F-05 | `NM_PER_LBFT` — 1 lb·ft = 1.3558179483 N·m ✓ exact. | `workbench/torque-units/rigs/torque-math.js:33` | ✅ |  |  |
| WTQ-F-06 | `LUBE` — K dry 0.20, oiled 0.15, anti-seize 0.12 ✓ typical. | `workbench/torque-units/rigs/torque-math.js:34` | ✅ |  |  |
| WTQ-F-07 | `METRIC_CLASSES` — Metric proof stress 4.8: 310; 8.8: 580; 10.9: 830; 12.9: 970 MPa ✓ (ISO 898-1; see flag for ≥ M20 8.8). | `workbench/torque-units/rigs/torque-math.js:35` | ⚠️ Class 8.8 proof stress 580 MPa applies to sizes up to M16; M20 and larger are 600 MPa (ISO 898-1). The M20 row is ≈ 3 % low (conservative). → **Fix:** Use 600 MPa for M20. _[sev 5]_ |  |  |
| WTQ-F-08 | `SAE_GRADES` — SAE grade proof: Gr 2 379 (55 ksi), Gr 5 586 (85 ksi), Gr 8 827 (120 ksi) MPa ✓ exact. | `workbench/torque-units/rigs/torque-math.js:36` | ✅ |  |  |
| WTQ-F-09 | `METRIC_SIZES` — Metric stress areas M6 20.1 … M20 245 mm² ✓ (ISO 898-1). | `workbench/torque-units/rigs/torque-math.js:37` | ✅ |  |  |
| WTQ-F-10 | `SAE_SIZES` — UNC stress areas 1/4-20 20.5 … 3/4-10 215.5 mm² ✓ (0.0318 … 0.334 in²). | `workbench/torque-units/rigs/torque-math.js:38` | ✅ |  |  |
| WTQ-F-11 | `boltTorque` — T = K d F, F = 0.75 × proof stress × stress area ✓. M10 8.8 dry = 50.5 N·m (published ≈ 49), M12 8.8 = 88.0 N·m (published ≈ 86) ✅. | `workbench/torque-units/rigs/torque-math.js:40` | ✅ |  |  |
| WTQ-F-12 | `sizeTable` — Table for all sizes. | `workbench/torque-units/rigs/torque-math.js:44` | ✅ |  |  |
| WTQ-F-13 | `extensionSetting` — Wrench setting = desired × L ÷ (L + E) ✓ (extension in line). | `workbench/torque-units/rigs/torque-math.js:48` | ✅ |  |  |
| WTQ-F-14 | `extensionActual` — Actual = setting × (L + E) ÷ L ✓. | `workbench/torque-units/rigs/torque-math.js:50` | ✅ |  |  |

## Defaults and presets (7)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| WTQ-D-01 | `export const CATEGORIES = [ { id: 'torque', name: 'Torque', base: 'N·m', units: [{ id: 'Nm', label: 'newton metres (N·m)', ...lin(1) }, { id: 'lbft', label: 'pound-feet (lb·ft)', ...lin(1.3558179483) }, { id: 'lbin', label: 'pound-inches (lb·in)', ...lin(0.1129848290) }, { id: 'kgfm', label: 'kilogram-force metres (kgf·m)', ...…` | `workbench/torque-units/rigs/torque-math.js:4` | ✅ Conversion factors verified. |  |  |
| WTQ-D-02 | `export const NM_PER_LBFT = 1.3558179483;` | `workbench/torque-units/rigs/torque-math.js:33` | ✅ 1.3558179483. |  |  |
| WTQ-D-03 | `export const LUBE = { dry: { name: 'Dry, plain steel threads', k: 0.2 }, oiled: { name: 'Lightly oiled threads', k: 0.15 }, antiseize: { name: 'Anti-seize compound', k: 0.12 } };` | `workbench/torque-units/rigs/torque-math.js:34` | ✅ K values. |  |  |
| WTQ-D-04 | `export const METRIC_CLASSES = { '4.8': { proofMPa: 310 }, '8.8': { proofMPa: 580 }, '10.9': { proofMPa: 830 }, '12.9': { proofMPa: 970 } };` | `workbench/torque-units/rigs/torque-math.js:35` | ✅ Metric classes (M20 8.8: see flag). |  |  |
| WTQ-D-05 | `export const SAE_GRADES = { '2': { proofMPa: 379 }, '5': { proofMPa: 586 }, '8': { proofMPa: 827 } };` | `workbench/torque-units/rigs/torque-math.js:36` | ✅ SAE grades. |  |  |
| WTQ-D-06 | `export const METRIC_SIZES = [{ id: 'M6', d: 6, pitch: 1.0, as: 20.1 }, { id: 'M8', d: 8, pitch: 1.25, as: 36.6 }, { id: 'M10', d: 10, pitch: 1.5, as: 58.0 }, { id: 'M12', d: 12, pitch: 1.75, as: 84.3 }, { id: 'M14', d: 14, pitch: 2.0, as: 115 }, { id: 'M16', d: 16, pitch: 2.0, as: 157 }, { id: 'M20', d: 20, pitch: 2.5, as: 245…` | `workbench/torque-units/rigs/torque-math.js:37` | ✅ Metric stress areas. |  |  |
| WTQ-D-07 | `export const SAE_SIZES = [{ id: '1/4-20', d: 6.35, as: 20.5 }, { id: '5/16-18', d: 7.9375, as: 33.8 }, { id: '3/8-16', d: 9.525, as: 50.0 }, { id: '7/16-14', d: 11.1125, as: 68.6 }, { id: '1/2-13', d: 12.7, as: 91.5 }, { id: '9/16-12', d: 14.2875, as: 117.4 }, { id: '5/8-11', d: 15.875, as: 145.8 }, { id: '3/4-10', d: 19.05, as…` | `workbench/torque-units/rigs/torque-math.js:38` | ✅ Inch stress areas. |  |  |

## Safety callouts (1)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| WTQ-S-M1 | “MISSING: wheel lug nuts and safety-critical fasteners – re-check torque after 50–100 km, never use an impact wrench to final-tighten, do not lubricate studs unless the maker says so (the tool says to use the maker’s figure but does not call out wheels).” | `workbench/torque-units/index.html:16` | ⚠️ WTQ-L-14 lists wheel lug nuts as vehicle-specific but gives no procedure; over/under-torqued wheels are a real safety hazard. → **Fix:** Add a short safety line to the Bolt torque panel. _[sev 2]_ |  |  |

## Glossary (15)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| WTQ-G-01 | **torque**: “A twisting force: how hard something is being turned. It is a force times the length of the lever, in newton metres (N·m) or pound-feet (lb·ft).” | `workbench/torque-units/specs/glossary.js:3` | ✅ |  |  |
| WTQ-G-02 | **newton-metre**: “The metric unit of torque: the twist from a one-newton force on a lever one metre long. About 0.74 pound-feet.” | `workbench/torque-units/specs/glossary.js:4` | ✅ |  |  |
| WTQ-G-03 | **pound-foot**: “The imperial unit of torque: the twist from one pound of force on a lever one foot long. About 1.36 newton metres.” | `workbench/torque-units/specs/glossary.js:5` | ✅ |  |  |
| WTQ-G-04 | **preload**: “The tension (clamp force) in a tightened bolt. It is what actually holds the parts together. Torque is only a way of reaching it.” | `workbench/torque-units/specs/glossary.js:6` | ✅ |  |  |
| WTQ-G-05 | **proof-load**: “The highest tension a bolt can carry and still spring back to its original length. Bolts are tightened to a fraction of it, such as 75%.” | `workbench/torque-units/specs/glossary.js:7` | ✅ |  |  |
| WTQ-G-06 | **stress-area**: “The effective cross-section of a threaded bolt that carries the load. It is a little smaller than the plain shank.” | `workbench/torque-units/specs/glossary.js:8` | ✅ |  |  |
| WTQ-G-07 | **property-class**: “The strength rating of a metric bolt, stamped on its head, such as 8.8, 10.9 or 12.9. A higher number means a stronger bolt.” | `workbench/torque-units/specs/glossary.js:9` | ✅ |  |  |
| WTQ-G-08 | **sae-grade**: “The strength rating of an inch-size bolt, shown by marks on its head. Grade 5 has three lines and grade 8 has six.” | `workbench/torque-units/specs/glossary.js:10` | ✅ |  |  |
| WTQ-G-09 | **nut-factor**: “A number (about 0.2 for dry threads) that relates the tightening torque to the tension in the bolt. Oil or anti-seize lowers it, so the same torque gives more tension.” | `workbench/torque-units/specs/glossary.js:11` | ✅ |  |  |
| WTQ-G-10 | **anti-seize**: “A paste that stops threads from seizing. It cuts friction, so a bolt tightened to a dry torque figure would be over-tightened.” | `workbench/torque-units/specs/glossary.js:12` | ✅ |  |  |
| WTQ-G-11 | **torque-to-yield**: “A bolt designed to be tightened by torque plus an angle so that it stretches permanently. It must be replaced every time.” | `workbench/torque-units/specs/glossary.js:13` | ✅ |  |  |
| WTQ-G-12 | **torque-wrench**: “A wrench that clicks or shows when a set torque is reached.” | `workbench/torque-units/specs/glossary.js:14` | ✅ |  |  |
| WTQ-G-13 | **crowfoot**: “An open-ended wrench head that attaches to a torque wrench to reach a nut in a tight spot. If it extends the wrench in a straight line, the setting must be adjusted.” | `workbench/torque-units/specs/glossary.js:15` | ✅ |  |  |
| WTQ-G-14 | **unit-conversion**: “Changing a number from one unit to another, such as kilopascals to pounds per square inch.” | `workbench/torque-units/specs/glossary.js:16` | ✅ |  |  |
| WTQ-G-15 | **fuel-economy**: “How far a vehicle goes on fuel. Metric countries use litres per 100 km, so a smaller number is better. North America uses miles per gallon, so a larger number is better.” | `workbench/torque-units/specs/glossary.js:17` | ✅ |  |  |

## Worked-number checks (run against the real modules)

- M8 8.8 dry: 25.5 N·m; M10: 50.5; M12: 88.0 N·m ✅ close to published dry torque tables (25 / 49 / 86).
- Extension: desired 100 N·m, wrench 0.5 m, extension 0.1 m → setting 83.3 N·m ✅ (and actual 100 back ✅).
- All conversion factors spot-checked ✅ (see WTQ-F-01).

