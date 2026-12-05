# Workbench: Tire & rim size — review sheet (WTS)

**Live pages:** `/MechanicalLearning/workbench/tire-size/index.html`

**Items:** 74 (✅ 68 · ⚠️ 6 · ❌ 0). **Model assumptions:** Pure geometry: nominal diameter = rim × 25.4 + 2 × (width × aspect %), no tire-maker tolerances, no loaded-radius correction; wheel fitment from width, offset and a 0.5 in flange convention.

How to mark: write ✅ (correct), ❌ (wrong), or ✏️ (needs edit) in the *Reviewer mark* column and a note if you like. The *Your check* column is the AI reviewer's opinion, not a ruling.

## Lesson claims (33)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| WTS-L-01 | “Big idea A tire’s overall diameter decides your speedometer, your gearing and whether it fits. Change the wheel size and you can keep the same overall diameter by changing the aspect ratio, a trick called plus-sizing.” | `workbench/tire-size/index.html:15` | ✅ |  |  |
| WTS-L-02 | “Type the size printed on your tire. You can find other sizes with nearly the same diameter, compare two sizes, and see what a new wheel’s width and offset do to backspacing and poke. Use the Imperial units button for inches and miles.” | `workbench/tire-size/index.html:16` | ✅ |  |  |
| WTS-L-03 | “Sidewall height = width × aspect ratio ÷ 100 = 0 mm. Overall diameter = wheel diameter × 25.4 + 2 × sidewall = 0 mm.” | `workbench/tire-size/index.html:20` | ✅ |  |  |
| WTS-L-04 | “Difference = new diameter ÷ old diameter − 1 = 0%. True speed = indicated speed × new diameter ÷ old diameter, so 100 km/h shows as 100 km/h.” | `workbench/tire-size/index.html:21` | ✅ |  |  |
| WTS-L-05 | “Backspacing = wheel width ÷ 2 + offset ÷ 25.4 + 0.5 inch. Changing the offset by +10 mm moves the wheel 10 mm toward the suspension and the outer edge 10 mm away from the fender.” | `workbench/tire-size/index.html:22` | ✅ |  |  |
| WTS-L-06 | “This calculator needs JavaScript.” | `workbench/tire-size/index.html:24` | ✅ |  |  |
| WTS-L-07 | “Type the size printed on your tire sidewall, for example 225/45R17.” | `workbench/tire-size/rigs/tire-math.js:31` | ✅ |  |  |
| WTS-L-08 | “Those numbers do not look like a real tire size. Check the width (three digits), the aspect ratio (two digits) and the wheel diameter in inches.” | `workbench/tire-size/rigs/tire-math.js:32` | ✅ |  |  |
| WTS-L-09 | “For a flotation size use the form 33x12.50R15: overall diameter, section width, wheel diameter.” | `workbench/tire-size/rigs/tire-math.js:33` | ✅ |  |  |
| WTS-L-10 | “That does not look like a tire size yet. Try a metric size like 265/70R17 or a flotation size like 33x12.50R15.” | `workbench/tire-size/rigs/tire-math.js:34` | ✅ |  |  |
| WTS-L-11 | “It is printed on the sidewall of the tire, and usually on a sticker in the driver’s door jamb, for example “265/70R17 115S”. Use the part before the load index and speed rating. Prefixes like P or LT are fine.” | `workbench/tire-size/rigs/tire-size-rig.js:32` | ✅ |  |  |
| WTS-L-12 | “Optional. The calculator uses the tire widths from the sizes above. Enter the wheel width in inches and the offset in millimetres from your wheel or its catalogue, for the current wheel and the new wheel. The width starts at the middle of the usual range for each tire.” | `workbench/tire-size/rigs/tire-size-rig.js:47` | ✅ |  |  |
| WTS-L-13 | “Enter your current tire size above to find equivalents.” | `workbench/tire-size/rigs/tire-size-rig.js:74` | ✅ |  |  |
| WTS-L-14 | “${rim}-inch wheel sizes table. Scrolls sideways on small screens.” | `workbench/tire-size/rigs/tire-size-rig.js:92` | ✅ |  |  |
| WTS-L-15 | “Side view to scale: dashed = current, solid = new” | `workbench/tire-size/rigs/tire-size-rig.js:103` | ✅ |  |  |
| WTS-L-16 | “Inside: ${Math.abs(fit.tire.inwardMm).toFixed(0)} mm ${fit.tire.inwardMm > 0.5 ? 'closer' : fit.tire.inwardMm < -0.5 ? 'farther' : 'no change'}” | `workbench/tire-size/rigs/tire-size-rig.js:114` | ✅ |  |  |
| WTS-L-17 | “The overall diameter changes by ${pctText(c.dDiaPct)}. The speedometer and odometer will read ${c.dDiaPct > 0 ? 'low' : 'high'}, and ABS, traction control and automatic shift points can be affected. Consider recalibration.” | `workbench/tire-size/rigs/tire-size-rig.js:121` | ⚠️ "The speedometer and odometer will read low" is correct relative to the original, but factory speedometers deliberately over-read by ≈ 2–5 % (regulations forbid under-reading), so a slightly taller tire may make the speedometer more accurate. → **Fix:** Add one clause on factory over-reading. _[sev 5]_ |  |  |
| WTS-L-18 | “The overall diameter changes by ${pctText(c.dDiaPct)}, which is within the usual tolerance, but the speedometer will be slightly off.” | `workbench/tire-size/rigs/tire-size-rig.js:122` | ✅ |  |  |
| WTS-L-19 | “A bigger tire can rub on the body or suspension at full steering lock or when the suspension compresses. Check clearance at full lock, both ways.” | `workbench/tire-size/rigs/tire-size-rig.js:123` | ✅ |  |  |
| WTS-L-20 | “Match or exceed the load index and speed rating of the tire you are replacing.” | `workbench/tire-size/rigs/tire-size-rig.js:124` | ✅ |  |  |
| WTS-L-21 | “The wheel’s bolt pattern and centre bore must match your car exactly. This calculator cannot check them.” | `workbench/tire-size/rigs/tire-size-rig.js:125` | ✅ |  |  |
| WTS-L-22 | “On four-wheel-drive and all-wheel-drive vehicles, replace all four tires, and keep them within the maker’s diameter limit.” | `workbench/tire-size/rigs/tire-size-rig.js:126` | ✅ |  |  |
| WTS-L-23 | “Engine speed at the same road speed changes by ${pctText(c.gearingPct)}, which changes acceleration and highway revs like a different final gear.” | `workbench/tire-size/rigs/tire-size-rig.js:127` | ✅ |  |  |
| WTS-L-24 | “Heavier and larger tires lengthen stopping distance and can confuse ABS.” | `workbench/tire-size/rigs/tire-size-rig.js:128` | ✅ |  |  |
| WTS-L-25 | “The inside of the wheel or tire moves closer to the suspension and brake parts. Check clearance to the strut, spring and brake caliper.” | `workbench/tire-size/rigs/tire-size-rig.js:129` | ✅ |  |  |
| WTS-L-26 | “The outside of the wheel or tire sits farther out toward the fender. It may poke out past the fender, which is illegal in many places and throws mud and stones.” | `workbench/tire-size/rigs/tire-size-rig.js:129` | ✅ |  |  |
| WTS-L-27 | “The wheel and tire sit farther in. Check clearance to the suspension.” | `workbench/tire-size/rigs/tire-size-rig.js:129` | ✅ |  |  |
| WTS-L-28 | “${T.label(A)}: overall diameter ${fmtLen(T.diameterMm(A))}, ${fmtLen(T.sidewallMm(A))} sidewall. Choose a size in the table or compare two sizes to see the differences.” | `workbench/tire-size/rigs/tire-size-rig.js:139` | ✅ |  |  |
| WTS-L-29 | “Engine speed at the same road speed is higher, like a shorter final gear.” | `workbench/tire-size/rigs/tire-size-rig.js:143` | ✅ |  |  |
| WTS-L-30 | “Positive means farther out toward the fender.” | `workbench/tire-size/rigs/tire-size-rig.js:151` | ✅ |  |  |
| WTS-L-31 | “Recognised ${T.label(A)}: overall diameter ${fmtLen(T.diameterMm(A))}, section width ${fmtLen(A.widthMm)}.” | `workbench/tire-size/rigs/tire-size-rig.js:166` | ✅ |  |  |
| WTS-L-32 | “Recognised ${T.label(B)}: overall diameter ${fmtLen(T.diameterMm(B))}.” | `workbench/tire-size/rigs/tire-size-rig.js:168` | ✅ |  |  |
| WTS-L-33 | “Optional. Enter a second size, or pick one from Find equivalents.” | `workbench/tire-size/rigs/tire-size-rig.js:168` | ✅ |  |  |

## Formulas and constants (17)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| WTS-F-01 | `MM_PER_IN` — MM_PER_IN = 25.4 ✓ exact. | `workbench/tire-size/rigs/tire-math.js:2` | ✅ |  |  |
| WTS-F-02 | `MILE_M` — Mile = 1609.344 m ✓ exact. | `workbench/tire-size/rigs/tire-math.js:3` | ✅ |  |  |
| WTS-F-03 | `roundHalf` — Round to 0.5. | `workbench/tire-size/rigs/tire-math.js:5` | ✅ |  |  |
| WTS-F-04 | `parseSize` — Parser for metric (P/LT/ST/T, ZR, R, D, −) and flotation sizes; widths 125–425, aspect and rim limits. | `workbench/tire-size/rigs/tire-math.js:11` | ✅ |  |  |
| WTS-F-05 | `explainParseError` — Error messages. | `workbench/tire-size/rigs/tire-math.js:29` | ✅ |  |  |
| WTS-F-06 | `sidewallMm` — Sidewall = width × aspect/100; flotation: (D − rim)/2 ✓. | `workbench/tire-size/rigs/tire-math.js:38` | ✅ |  |  |
| WTS-F-07 | `diameterMm` — Diameter = rim × 25.4 + 2 × sidewall ✓ (see flag). 265/70R17 = 802.8 mm (31.6 in ✓ matches published 31.6); 33×12.50R15 = 838.2 mm ✓. | `workbench/tire-size/rigs/tire-math.js:39` | ⚠️ Nominal diameter from the size code is only accurate to ± 1–2 %: actual tires vary by make and model (measured overall diameter and section width differ from the code). Differences under 1 % are inside manufacturing variation and loaded rolling radius is ≈ 2 % smaller than the unloaded diameter. → **Fix:** Add "nominal – check the maker’s published overall diameter". _[sev 5]_ |  |  |
| WTS-F-08 | `circumferenceMm` — C = π D ✓. | `workbench/tire-size/rigs/tire-math.js:40` | ✅ |  |  |
| WTS-F-09 | `revsPerKm` — Revs per km = 10⁶ ÷ C(mm): 205/55R16 → 503.7 ✓ (published ≈ 500–510). | `workbench/tire-size/rigs/tire-math.js:41` | ✅ |  |  |
| WTS-F-10 | `revsPerMile` — Revs per mile ✓ 810.7. | `workbench/tire-size/rigs/tire-math.js:42` | ✅ |  |  |
| WTS-F-11 | `label` — Label helper. | `workbench/tire-size/rigs/tire-math.js:43` | ✅ |  |  |
| WTS-F-12 | `compare` — Differences: Δdia = d_B/d_A − 1; ride height change = Δdia/2 ✓; gearing change = d_A/d_B − 1 ✓ sign convention explained. | `workbench/tire-size/rigs/tire-math.js:46` | ✅ |  |  |
| WTS-F-13 | `speedoActual` — True speed = indicated × d_B/d_A ✓. | `workbench/tire-size/rigs/tire-math.js:56` | ✅ |  |  |
| WTS-F-14 | `rimWidthRangeIn` — See flag. | `workbench/tire-size/rigs/tire-math.js:59` | ⚠️ Rim-width range 70–90 % of section width is a rule of thumb; makers publish approved rim widths per size (e.g. 225 mm: 6.5–8.0 in ≈ 73–90 %). → **Fix:** Label rule of thumb ✓ (already says "tire maker’s chart wins"). _[sev 5]_ |  |  |
| WTS-F-15 | `findEquivalents` — Finds sizes within ± tolerance % of diameter, across rims/widths, nearest first. | `workbench/tire-size/rigs/tire-math.js:63` | ✅ |  |  |
| WTS-F-16 | `grade` — Traffic light: ≤ 1.5 % very close, ≤ 3 % close enough, else too different. | `workbench/tire-size/rigs/tire-math.js:83` | ⚠️ "Close enough" up to 3 % may be too loose for AWD vehicles (diameter mismatch between axles should be ≲ 1–2 %). → **Fix:** Add AWD note (already in WTS-L-22). _[sev 5]_ |  |  |
| WTS-F-17 | `wheelFit` — Backspacing = W/2 + offset/25.4 + 0.5 in ✓ (common convention; real flange 0.4–0.6 in). Edge movement: wheel inward = ΔW/2 + Δoffset (positive offset moves the wheel in) ✓. | `workbench/tire-size/rigs/tire-math.js:91` | ✅ |  |  |

## Defaults and presets (5)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| WTS-D-01 | `export const MM_PER_IN = 25.4;` | `workbench/tire-size/rigs/tire-math.js:2` | ✅ 25.4. |  |  |
| WTS-D-02 | `export const MILE_M = 1609.344;` | `workbench/tire-size/rigs/tire-math.js:3` | ✅ 1609.344. |  |  |
| WTS-D-06 | `const CHIPS = ['205/55R16', '225/65R17', '265/70R17', '275/55R20', 'LT285/75R16'];` | `workbench/tire-size/rigs/tire-size-rig.js:9` | ✅ Example chips 205/55R16, 225/65R17, 265/70R17, 275/55R20, LT285/75R16 – all real sizes. |  |  |
| WTS-D-07 | `const st = { size: q.get('size') \|\| '', compare: q.get('compare') \|\| '', tol: Math.min(5, Math.max(1, Number(q.get('tol')) \|\| 3)), rims: new Set([0, 1, 2]), keepWidth: false, sort: { key: 'diff', dir: 1 }, tab: q.get('tab') \|\| (q.get('compare') ? 'cmp' : 'eq'),` | `workbench/tire-size/rigs/tire-size-rig.js:24` | ✅ Default tolerance 3 %, rims ±. |  |  |
| WTS-D-08 | `const slTol = createSlider({ label: 'How close the overall diameter must be', min: 1, max: 5, step: 0.5, value: st.tol, unit: '%', format: (v) => v.toFixed(1) }); slTol.el.id = 'sl-tol';` | `workbench/tire-size/rigs/tire-size-rig.js:37` | ⚠️ Tolerance slider goes to 5 %; most makers and tire shops advise ≤ 3 % overall-diameter change (≤ 2 % for AWD with a centre differential). → **Fix:** Max 3 %, or label sizes beyond 3 % as "too different". _[sev 4]_ |  |  |

## Safety callouts (1)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| WTS-S-M1 | “MISSING: wheel fitment safety – wrong lug-nut seat type, bolt pattern or centre bore, or too little thread engagement, can let a wheel come off; torque lug nuts to spec and re-check after 50–100 km; spacers and wide offsets change bearing load.” | `workbench/tire-size/index.html:20` | ⚠️ The tool says "bolt pattern and centre bore must match" but gives no lug-nut or torque warning; the brief asks about tire mounting safety. → **Fix:** Add a Safety line to the tool page. _[sev 2]_ |  |  |

## Glossary (18)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| WTS-G-01 | **aspect-ratio**: “The height of the tire sidewall as a percentage of the tire width. In 265/70R17 the sidewall is 70% as tall as the tire is wide.” | `workbench/tire-size/specs/glossary.js:3` | ✅ |  |  |
| WTS-G-02 | **sidewall**: “The side of the tire between the tread and the wheel. A taller sidewall gives a softer ride and a bigger overall tire.” | `workbench/tire-size/specs/glossary.js:4` | ✅ |  |  |
| WTS-G-03 | **overall-diameter**: “The height of the whole tire from the ground to the top. Keeping it the same keeps your speedometer accurate.” | `workbench/tire-size/specs/glossary.js:5` | ✅ |  |  |
| WTS-G-04 | **rim-diameter**: “The diameter of the wheel in inches, the last number in the tire size. A bigger wheel needs a shorter sidewall to keep the same overall diameter.” | `workbench/tire-size/specs/glossary.js:6` | ✅ |  |  |
| WTS-G-05 | **flotation**: “A tire size written as overall diameter x section width, such as 33x12.50R15. Common on trucks and off-road tires.” | `workbench/tire-size/specs/glossary.js:7` | ✅ |  |  |
| WTS-G-06 | **plus-sizing**: “Fitting a bigger wheel and a tire with a shorter sidewall so the overall diameter stays about the same.” | `workbench/tire-size/specs/glossary.js:8` | ✅ |  |  |
| WTS-G-07 | **speedometer**: “The dash gauge that shows speed. It counts wheel turns and assumes the original tire size, so a different tire makes it read wrong.” | `workbench/tire-size/specs/glossary.js:9` | ✅ |  |  |
| WTS-G-08 | **wheel-offset**: “How far the wheel’s mounting face is from the centre line of the wheel, in millimetres. A higher offset pulls the wheel in toward the car, and a lower offset pushes it out.” | `workbench/tire-size/specs/glossary.js:10` | ✅ |  |  |
| WTS-G-09 | **backspacing**: “The distance from the wheel’s mounting face to its inner edge. More backspacing means the wheel sits closer to the suspension.” | `workbench/tire-size/specs/glossary.js:11` | ✅ |  |  |
| WTS-G-10 | **poke**: “When the wheel and tire stick out past the fender.” | `workbench/tire-size/specs/glossary.js:12` | ✅ |  |  |
| WTS-G-11 | **scrub-radius**: “The distance, seen from the front, between where the steering pivot line meets the ground and the middle of the tire contact patch. Big offset changes alter it and can change the steering feel.” | `workbench/tire-size/specs/glossary.js:13` | ✅ |  |  |
| WTS-G-12 | **load-index**: “A number printed on the tire that shows the heaviest load it can carry.” | `workbench/tire-size/specs/glossary.js:14` | ✅ |  |  |
| WTS-G-13 | **speed-rating**: “A letter showing the highest speed the tire is designed for.” | `workbench/tire-size/specs/glossary.js:15` | ✅ |  |  |
| WTS-G-14 | **bolt-pattern**: “The number of wheel studs and the circle they sit on, such as 5x114.3. It must match the car exactly.” | `workbench/tire-size/specs/glossary.js:16` | ✅ |  |  |
| WTS-G-15 | **centre-bore**: “The hole in the middle of the wheel. It must fit over the hub, or the wheel needs hub-centric rings.” | `workbench/tire-size/specs/glossary.js:17` | ✅ |  |  |
| WTS-G-16 | **ride-height**: “How far the car body sits above the ground. A taller tire raises the axle and the car.” | `workbench/tire-size/specs/glossary.js:18` | ✅ |  |  |
| WTS-G-17 | **effective-gearing**: “How the engine speed relates to road speed. A taller tire acts like a taller final gear: lower revs at the same road speed.” | `workbench/tire-size/specs/glossary.js:19` | ✅ |  |  |
| WTS-G-18 | **rubbing**: “When the tire touches the body, fender liner or suspension, usually at full steering lock or when the suspension compresses.” | `workbench/tire-size/specs/glossary.js:20` | ✅ |  |  |

## Worked-number checks (run against the real modules)

- 205/55R16 = 631.9 mm; 225/45R17 = 634.3 mm (+0.38 %) ✅; 265/70R17 = 802.8 mm = 31.6 in ✅; 33×12.50R15 = 838.2 mm ✅.
- Revolutions per km for 205/55R16: 503.7; per mile 810.7 ✅. Speed with 225/60R16 (676.4 mm, +7.0 %): indicated 100 → true 107 km/h ✅.
- Backspacing 8 in wheel, +35 mm offset: 4 + 1.378 + 0.5 = 5.88 in ✅ arithmetic.

