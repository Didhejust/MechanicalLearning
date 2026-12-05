# Maintenance — review sheet (MNT)

**Live pages:** `/MechanicalLearning/bays/maintenance/index.html`  
`/MechanicalLearning/bays/maintenance/stations/01-oil-and-lubrication.html`  
`/MechanicalLearning/bays/maintenance/stations/02-filters-and-service-intervals.html`  
`/MechanicalLearning/bays/maintenance/stations/03-reading-your-fluids.html`  
`/MechanicalLearning/bays/maintenance/stations/04-final-inspection.html`

**Items:** 151 (✅ 141 · ⚠️ 10 · ❌ 0). **Model assumptions:** Oil viscosity from the Walther/ASTM D341 equation fitted to kv40/kv100; SAE J300 cranking/pumping limits; filter pressure drop model; fixed service-interval table with condition factors; brake fluid boiling point linear in water %, 0.7 %/year uptake.

How to mark: write ✅ (correct), ❌ (wrong), or ✏️ (needs edit) in the *Reviewer mark* column and a note if you like. The *Your check* column is the AI reviewer's opinion, not a ruling.

## Lesson claims (50)

### Station 1: Oil and lubrication

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| MNT-L-01 | “Big idea Oil is a thin film that keeps moving metal parts from touching. It has to flow when the engine is cold and still protect when the engine is hot, and that is what the numbers on the bottle describe.” | `bays/maintenance/stations/01-oil-and-lubrication.html:14` | ✅ |  |  |
| MNT-L-02 | “Engine viscosity is how thick the oil is, measured in centistokes. Every oil thins as it warms up: a cold engine can have oil hundreds of times thicker than a hot one. The SAE grade on the bottle, such as 5W-30, tells you both ends. The number before the W (for winter) is the cold behaviour, where lower flows better. The second number is how thick it stays at 100 °C. A multigrade oil is built to behave like a thin o…” | `bays/maintenance/stations/01-oil-and-lubrication.html:20` | ✅ |  |  |
| MNT-L-03 | “Most engine wear happens at a cold start, in the seconds before thick oil reaches every part. That is why 0W and 5W oils are valued in cold climates, and why a heavy oil such as 20W-50 can be hard to crank on a freezing morning. When the engine runs hot, the oil film must stay thick enough to keep parts apart. A film that is too thin lets metal touch, especially when towing or racing. Synthetic oil resists thinning…” | `bays/maintenance/stations/01-oil-and-lubrication.html:21` | ✅ |  |  |
| MNT-L-04 | “Try it: choose Arctic morning, heavy oil, then switch to 0W-20 and compare the start. Then try Towing uphill, hot oil.” | `bays/maintenance/stations/01-oil-and-lubrication.html:22` | ✅ |  |  |
| MNT-L-05 | “Oil thickness follows the Walther equation: ln ln(ν + 0.7) = A − B × ln T, with T in kelvin and ν in centistokes. Fitting it to the 40 °C and 100 °C values of the grade gives the whole curve.” | `bays/maintenance/stations/01-oil-and-lubrication.html:28` | ✅ |  |  |
| MNT-L-06 | “At the start temperature the oil is 0 cSt, and at the running temperature 0 cSt. The oil film grows with about the 0.67th power of the thickness, which gives 0% of the reference film strength.” | `bays/maintenance/stations/01-oil-and-lubrication.html:29` | ✅ |  |  |
| MNT-L-07 | “Oil thins a lot as it warms up. A cold engine has far thicker oil than a hot one.” | `bays/maintenance/stations/01-oil-and-lubrication.html:33` | ✅ |  |  |
| MNT-L-08 | “In 5W-30 the 5W is the cold behaviour (lower flows better) and the 30 is the thickness when hot.” | `bays/maintenance/stations/01-oil-and-lubrication.html:34` | ✅ |  |  |
| MNT-L-09 | “Most engine wear happens in the first seconds after a cold start, before oil has reached every part.” | `bays/maintenance/stations/01-oil-and-lubrication.html:35` | ✅ |  |  |
| MNT-L-10 | “Use the grade the maker specifies: too thin and the film fails when hot, too thick and it flows slowly when cold.” | `bays/maintenance/stations/01-oil-and-lubrication.html:36` | ✅ |  |  |

### Station 2: Filters and service intervals

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| MNT-L-11 | “Big idea Filters clean what flows through the engine and the cabin, and they fill up. A service schedule says when each wearing part or fluid needs attention, and hard driving brings every job around sooner.” | `bays/maintenance/stations/02-filters-and-service-intervals.html:14` | ✅ |  |  |
| MNT-L-12 | “Each filter has a job. The oil filter traps dirt and metal particles. If it clogs, a spring-loaded bypass valve opens so the engine is never starved of oil, but then unfiltered oil reaches the bearings. A clogged air filter restricts airflow, a clogged fuel filter starves the engine under load, and a clogged cabin filter weakens the airflow from the vents and fogs the windows.” | `bays/maintenance/stations/02-filters-and-service-intervals.html:20` | ✅ |  |  |
| MNT-L-13 | “A service interval is given in distance or time, whichever comes first, because oil and fluids age even in a parked car. The additives in oil wear out over time. Severe service such as short trips, towing and dusty roads shortens the intervals: the engine never warms up fully, or works harder, or breathes dirty air.” | `bays/maintenance/stations/02-filters-and-service-intervals.html:21` | ✅ |  |  |
| MNT-L-14 | “Try it: on the Filters tab, drag the oil filter to 100% and watch the bypass open. On the Service planner tab, change the driving conditions and see which jobs come due.” | `bays/maintenance/stations/02-filters-and-service-intervals.html:22` | ✅ |  |  |
| MNT-L-15 | “The pressure drop across an oil filter rises with the dirt it holds and with how thick the oil is. At 0 kPa the bypass valve (which opens at 90 kPa) is closed.” | `bays/maintenance/stations/02-filters-and-service-intervals.html:28` | ✅ |  |  |
| MNT-L-16 | “The next service is due at the next multiple of the interval. With the interval adjusted for your driving, the soonest job is due in 0 months.” | `bays/maintenance/stations/02-filters-and-service-intervals.html:29` | ⚠️ Planner assumes service was done exactly on schedule since new; the page does not say so. → **Fix:** Add a sentence. _[sev 5]_ |  |  |
| MNT-L-17 | “A clogged filter restricts flow. Oil filters have a bypass valve so the engine is never starved.” | `bays/maintenance/stations/02-filters-and-service-intervals.html:33` | ✅ |  |  |
| MNT-L-18 | “Service intervals use distance or time, whichever comes first.” | `bays/maintenance/stations/02-filters-and-service-intervals.html:34` | ✅ |  |  |
| MNT-L-19 | “Short trips, towing and dust are severe service and need shorter intervals.” | `bays/maintenance/stations/02-filters-and-service-intervals.html:35` | ✅ |  |  |
| MNT-L-20 | “Follow the maker’s schedule for your vehicle: this planner shows how conditions change the timing.” | `bays/maintenance/stations/02-filters-and-service-intervals.html:36` | ✅ |  |  |

### Station 3: Reading your fluids

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| MNT-L-21 | “Big idea Fluids tell you how healthy a vehicle is. Their level, colour and smell often warn of trouble long before something fails.” | `bays/maintenance/stations/03-reading-your-fluids.html:14` | ✅ |  |  |
| MNT-L-22 | “Pull the dipstick, wipe it, push it back in and read the level. It should lie between the MIN and MAX marks. Too low risks starving parts, and too high can whip the oil into foam. Then look at the fluid itself. Healthy engine oil is amber to dark brown and smooth. Milky oil points to a failed head gasket letting coolant in. Thin oil that smells of petrol shows fuel dilution, and glittery oil means metal is wearing a…” | `bays/maintenance/stations/03-reading-your-fluids.html:20` | ⚠️ "Milky oil points to a failed head gasket" – short trips in cold weather also cause milky condensation under the filler cap; head gasket is the serious cause to rule out (check coolant loss). → **Fix:** Add "or condensation from short trips". _[sev 5]_ |  |  |
| MNT-L-23 | “Coolant should be bright and clear, never rusty, oily or sludgy, and it must only be checked when cold. Automatic transmission fluid is red and clear when healthy and brown with a burnt smell when overheated. Brake fluid is hygroscopic: it soaks up about 0.7% water a year, which lowers its boiling point. Hard braking heats the fluid, and if wet fluid boils, vapour in the lines makes the pedal go soft and the brakes…” | `bays/maintenance/stations/03-reading-your-fluids.html:21` | ⚠️ "soaks up about 0.7 % water a year" – see MNT-F-22; typical figure is ≈ 2 % per year. → **Fix:** "roughly 2 % water a year". _[sev 3]_ |  |  |
| MNT-L-24 | “Try it: pick each fluid and each condition to see what it means. Then choose brake fluid and move the years slider to see the boiling point fall.” | `bays/maintenance/stations/03-reading-your-fluids.html:22` | ✅ |  |  |
| MNT-L-25 | “Brake fluid boiling point falls roughly in proportion to its water content: boiling point = dry boiling point − (dry − wet) ÷ 3.7 × water %. After 0 years it holds 0% water and boils at – °C.” | `bays/maintenance/stations/03-reading-your-fluids.html:28` | ⚠️ Panel shows water % after N years from 0.7 %/yr; see MNT-F-22. → **Fix:** Fix with MNT-F-22. _[sev 3]_ |  |  |
| MNT-L-26 | “Read the level and the condition: between MIN and MAX, and the colour, smell and feel.” | `bays/maintenance/stations/03-reading-your-fluids.html:32` | ✅ |  |  |
| MNT-L-27 | “Milky oil, oily coolant, burnt or pink transmission fluid and metal flecks mean stop and get it checked.” | `bays/maintenance/stations/03-reading-your-fluids.html:33` | ✅ |  |  |
| MNT-L-28 | “Brake fluid absorbs water, which lowers its boiling point. Replace it about every two years.” | `bays/maintenance/stations/03-reading-your-fluids.html:34` | ✅ |  |  |
| MNT-L-29 | “Only open the radiator cap when the engine is cold.” | `bays/maintenance/stations/03-reading-your-fluids.html:35` | ✅ |  |  |

### Station 4: Final inspection

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| MNT-L-30 | “Big idea Show what you know. Ten questions from every station. Score 8 or more to pass and earn the badge on the bay overview.” | `bays/maintenance/stations/04-final-inspection.html:14` | ✅ |  |  |
| MNT-L-31 | “★ Passed inspection” | `bays/maintenance/stations/04-final-inspection.html:15` | ✅ |  |  |

### Maintenance & Fluids

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| MNT-L-32 | “A vehicle lasts if you look after it. Three short stations with interactive demos and a quick inspection (quiz) after each: how oil works and why the grade matters, how filters and service intervals keep things healthy, and how to read the fluids in your vehicle. It pairs well with the Engine bay and the Cooling bay.” | `bays/maintenance/index.html:14` | ✅ |  |  |

### fluids-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| MNT-L-33 | “A sample of the fluid shown as a coloured swatch beside a dipstick or a brake fluid boiling-point bar, with the severity of the condition marked.” | `bays/maintenance/rigs/fluids-rig.js:12` | ✅ |  |  |
| MNT-L-34 | “Hard braking can heat the fluid to about 150 °C” | `bays/maintenance/rigs/fluids-rig.js:55` | ✅ |  |  |
| MNT-L-35 | “After ${st.years.toFixed(1)} years the fluid holds ${P.waterAfterYears(st.years).toFixed(1)}% water and boils at ${Math.round(bp)} °C (${P.brakeFluidState(bp).label.toLowerCase()}).” | `bays/maintenance/rigs/fluids-rig.js:59` | ✅ |  |  |

### oil-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| MNT-L-36 | “A chart of oil thickness against temperature on a logarithmic scale. Every grade falls steeply as the oil warms. The selected grade is highlighted, with markers at the outside temperature and the running temperature.” | `bays/maintenance/rigs/oil-rig.js:10` | ✅ |  |  |

### physics.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| MNT-L-37 | “Too thick to pump: the oil pump cannot draw it up” | `bays/maintenance/rigs/physics.js:28` | ✅ |  |  |
| MNT-L-38 | “Too thick for easy cranking: the starter struggles” | `bays/maintenance/rigs/physics.js:29` | ✅ |  |  |
| MNT-L-39 | “Slow to circulate: most engine wear happens in these first seconds” | `bays/maintenance/rigs/physics.js:30` | ✅ |  |  |
| MNT-L-40 | “Flows quickly and protects from the first second” | `bays/maintenance/rigs/physics.js:31` | ✅ |  |  |
| MNT-L-41 | “Thick film: strong protection but more drag and slower circulation” | `bays/maintenance/rigs/physics.js:35` | ✅ |  |  |
| MNT-L-42 | “The bypass valve is open, so unfiltered oil reaches the bearings.” | `bays/maintenance/rigs/physics.js:47` | ✅ |  |  |
| MNT-L-43 | “Weak airflow from the vents, a musty smell and fogging windows.” | `bays/maintenance/rigs/physics.js:51` | ✅ |  |  |
| MNT-L-44 | “Overfull: the crankshaft can whip the oil into foam” | `bays/maintenance/rigs/physics.js:100` | ✅ |  |  |
| MNT-L-45 | “Replace now: it can boil in hard braking and the pedal fades” | `bays/maintenance/rigs/physics.js:109` | ✅ |  |  |
| MNT-L-46 | “Due for replacement: the safety margin is shrinking” | `bays/maintenance/rigs/physics.js:110` | ✅ |  |  |

### service-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| MNT-L-47 | “A filter cartridge seen from the side with dirt collecting on the filter paper as it clogs, and a bar showing how much of the flow still gets through.” | `bays/maintenance/rigs/service-rig.js:23` | ✅ |  |  |
| MNT-L-48 | “${Number.isFinite(n.kmLeft) ? dist(n.kmLeft) + ', ' : ''}${n.monthsLeft.toFixed(1)} months” | `bays/maintenance/rigs/service-rig.js:57` | ✅ |  |  |
| MNT-L-49 | “Service schedule. Scrolls sideways on small screens.” | `bays/maintenance/rigs/service-rig.js:58` | ✅ |  |  |
| MNT-L-50 | “${P.CONDITIONS[st.cond].name}: ${soon} job${soon === 1 ? ' is' : 's are'} due now or soon. The next one is ${first.it.name.toLowerCase()} in ${first.n.monthsLeft.toFixed(1)} months.${st.cond !== 'normal' ? ' Hard driving shortens the intervals, so jobs come around sooner.' : ''}” | `bays/maintenance/rigs/service-rig.js:60` | ✅ |  |  |

## Formulas and constants (23)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| MNT-F-01 | `clamp` — clamp helper. | `bays/maintenance/rigs/physics.js:2` | ✅ |  |  |
| MNT-F-02 | `GRADES` — Grades (kv40/kv100 cSt; cranking/pumping limit °C): 0W-20 36/8.6, −35/−40; 5W-30 62/10.4, −30/−35; 10W-40 90/14.2, −25/−30; 15W-40 106/14.3, −20/−25; 20W-50 165/18.4, −15/−20. Viscosities typical of real products; limits match SAE J300 exactly ✅. | `bays/maintenance/rigs/physics.js:5` | ✅ |  |  |
| MNT-F-03 | `viscosityCst` — ν = exp(exp(A − B ln T)) − 0.7, A,B fitted at 40 and 100 °C (ASTM D341 Walther) ✓. 5W-30 at 0 °C ≈ 400 cSt; −20 ≈ 2500 (real ≈ 400 / 2300 ✓). | `bays/maintenance/rigs/physics.js:17` | ✅ |  |  |
| MNT-F-04 | `OPERATING_C` — Operating oil temperature 100 °C ✓. | `bays/maintenance/rigs/physics.js:21` | ✅ |  |  |
| MNT-F-05 | `coldFlowSeconds` — Cold flow time = 0.5 + 0.7 log10(ν/10) s. Invented. | `bays/maintenance/rigs/physics.js:23` | ✅ |  |  |
| MNT-F-06 | `hotFilmIndex` — Film index = (ν/ν_5W30,100)^0.67 ✓ (EHL film exponent ≈ 0.67). | `bays/maintenance/rigs/physics.js:25` | ✅ |  |  |
| MNT-F-07 | `oilStartState` — Start states from J300 cranking/pumping limits and the cold-flow time (> 3 s = "slow"). | `bays/maintenance/rigs/physics.js:26` | ✅ |  |  |
| MNT-F-08 | `hotFilmState` — Film thin < 0.7, thick > 1.4 of 5W-30 at 100 °C. Heuristic. | `bays/maintenance/rigs/physics.js:33` | ✅ |  |  |
| MNT-F-09 | `FILTERS` — Filter types. | `bays/maintenance/rigs/physics.js:40` | ✅ |  |  |
| MNT-F-10 | `BYPASS_KPA` — Oil-filter bypass opens at 90 kPa (≈ 13 psi) ✓ typical 8–15 psi. | `bays/maintenance/rigs/physics.js:41` | ✅ |  |  |
| MNT-F-11 | `filterEffect` — Oil: Δp = 20 kPa × (ν/ν100) × (1 + 9 load²), bypass ramps 90→150 kPa. Air: flow 100 − 35 load². Invented but monotone and plausible. | `bays/maintenance/rigs/physics.js:43` | ✅ |  |  |
| MNT-F-12 | `ITEMS` — Schedule table (see flag). | `bays/maintenance/rigs/physics.js:55` | ⚠️ Intervals (oil 10 000 km/12 mo, ATF 80 000 km/6 yr, plugs 100 000 km/8 yr, coolant 100 000 km/5 yr) are generic; makers vary widely (oil 7 500–20 000 km; many ATFs are "lifetime"). Fuel filter is taught in Station 2 but absent from the planner. → **Fix:** Label "example schedule only". _[sev 4]_ |  |  |
| MNT-F-13 | `CONDITIONS` — Severe-service factors (oil ×0.6 short trips/towing, air ×0.35 dust …) plausible; not from a standard. | `bays/maintenance/rigs/physics.js:65` | ✅ |  |  |
| MNT-F-14 | `adjustedInterval` — Adjusted interval = base × factor (months × max(0.5, factor)). | `bays/maintenance/rigs/physics.js:73` | ✅ |  |  |
| MNT-F-15 | `nextDue` — Next due = next multiple of the interval from odometer and age. | `bays/maintenance/rigs/physics.js:78` | ✅ |  |  |
| MNT-F-16 | `dueState` — "Due now" < 1 month, "soon" < 3 months. | `bays/maintenance/rigs/physics.js:86` | ✅ |  |  |
| MNT-F-17 | `MIN_MARK` — Dipstick MIN 25 %, MAX 75 % of the scale (visual). | `bays/maintenance/rigs/physics.js:94` | ✅ |  |  |
| MNT-F-18 | `levelStatus` — Level states: < 10 % danger, < 25 % low, ≤ 75 % ok, ≤ 90 % high, else overfull ✓. | `bays/maintenance/rigs/physics.js:95` | ✅ |  |  |
| MNT-F-19 | `BRAKE_FLUIDS` — Brake fluid boiling points (°C), dry/wet: DOT3 205/140, DOT4 230/155, DOT5.1 260/180 = FMVSS 116 minimums ✅. | `bays/maintenance/rigs/physics.js:102` | ✅ |  |  |
| MNT-F-20 | `WET_WATER_PCT` — "Wet" = 3.7 % water ✓ (FMVSS 116 ERBP basis). | `bays/maintenance/rigs/physics.js:103` | ✅ |  |  |
| MNT-F-21 | `brakeFluidBoilingC` — BP = dry − (dry − wet)/3.7 × water% (linear; real curve is slightly non-linear). | `bays/maintenance/rigs/physics.js:105` | ✅ |  |  |
| MNT-F-22 | `waterAfterYears` — Water = 0.7 %/yr, cap 6 % (see flag). | `bays/maintenance/rigs/physics.js:107` | ⚠️ Brake fluid water uptake of 0.7 %/year is low. Common references give ≈ 2 %/year (range 1–3 %), reaching the 3.7 % "wet" state in about 2 years; the model takes ≈ 5 years, so the demo understates the hazard and conflicts with the advice to change fluid every 2 years. Sources: NRMA (mynrma.com.au) and AMSOIL brake-fluid articles quote ≈ 2 %/yr. → **Fix:** Use ≈ 2 %/yr (cap 4–5 %), or label "slow sealed system". _[sev 3]_ |  |  |
| MNT-F-23 | `brakeFluidState` — Replace now < 145 °C, due < 165 °C. Reasonable (DOT4 reaches 155 °C at 3.7 %). | `bays/maintenance/rigs/physics.js:108` | ✅ |  |  |

## Defaults and presets (13)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| MNT-D-01 | `const st = { fluid: 'oil', cond: 'healthy', level: 50, dot: 'DOT4', years: 0 };` | `bays/maintenance/rigs/fluids-rig.js:14` | ✅ Oil, healthy, 50 % level, DOT4, 0 years. |  |  |
| MNT-D-02 | `const sLvl = createSlider({ label: 'Level on the dipstick', min: 0, max: 100, step: 5, value: 50, unit: '%',` | `bays/maintenance/rigs/fluids-rig.js:20` | ✅ 0–100 % dipstick. |  |  |
| MNT-D-03 | `const sYr = createSlider({ label: 'Years since the brake fluid was changed', min: 0, max: 8, step: 0.5, value: 0, unit: 'years', format: (v) => v.toFixed(1) }); sYr.el.id = 'sl-years';` | `bays/maintenance/rigs/fluids-rig.js:23` | ✅ 0–8 years. |  |  |
| MNT-D-04 | `const st = { grade: '5W-30', cold: 20, hot: 100 };` | `bays/maintenance/rigs/oil-rig.js:12` | ✅ 5W-30, 20 °C start, 100 °C hot. |  |  |
| MNT-D-06 | `export const GRADES = { '0W-20': { kv40: 36, kv100: 8.6, crankC: -35, pumpC: -40 }, '5W-30': { kv40: 62, kv100: 10.4, crankC: -30, pumpC: -35 }, '10W-40': { kv40: 90, kv100: 14.2, crankC: -25, pumpC: -30 }, '15W-40': { kv40: 106, kv100: 14.3, crankC: -20, pumpC: -25 }, '20W-50': { kv40: 165, kv100: 18.4, crankC: -15, pumpC: -20…` | `bays/maintenance/rigs/physics.js:5` | ✅ Viscosity grades realistic and J300 limits exact. |  |  |
| MNT-D-09 | `export const OPERATING_C = 100;` | `bays/maintenance/rigs/physics.js:21` | ✅ 100 °C. |  |  |
| MNT-D-10 | `export const BYPASS_KPA = 90;` | `bays/maintenance/rigs/physics.js:41` | ✅ 90 kPa. |  |  |
| MNT-D-11 | `export const ITEMS = [ { id: 'oil', name: 'Engine oil and filter', km: 10000, months: 12 }, { id: 'rotate', name: 'Tire rotation', km: 10000, months: 6 }, { id: 'cabin', name: 'Cabin air filter', km: 20000, months: 12 }, { id: 'air', name: 'Engine air filter', km: 30000, months: 36 }, { id: 'brakefluid', name: 'Brake fluid', km…` | `bays/maintenance/rigs/physics.js:55` | ⚠️ Example intervals; makers differ. → **Fix:** See reviewer note / adjust value. _[sev 4]_ |  |  |
| MNT-D-12 | `export const CONDITIONS = { normal: { name: 'Normal driving', factors: {} }, short: { name: 'Mostly short trips', factors: { oil: 0.6, plugs: 0.8, coolant: 0.9 } }, towing: { name: 'Towing or heavy loads', factors: { oil: 0.6, atf: 0.5, rotate: 0.8, brakefluid: 0.75 } }, dusty: { name: 'Dusty or dirt roads', factors: { air: 0.3…` | `bays/maintenance/rigs/physics.js:65` | ✅ Condition factors plausible. |  |  |
| MNT-D-13 | `export const MIN_MARK = 25, MAX_MARK = 75;` | `bays/maintenance/rigs/physics.js:94` | ✅ MIN 25 / MAX 75. |  |  |
| MNT-D-14 | `export const BRAKE_FLUIDS = { DOT3: { dry: 205, wet: 140 }, DOT4: { dry: 230, wet: 155 }, 'DOT5.1': { dry: 260, wet: 180 } };` | `bays/maintenance/rigs/physics.js:102` | ✅ FMVSS 116 values. |  |  |
| MNT-D-15 | `export const WET_WATER_PCT = 3.7;` | `bays/maintenance/rigs/physics.js:103` | ✅ 3.7 %. |  |  |
| MNT-D-16 | `const st = { type: 'oil', load: 0, oilT: 90, cond: 'normal', odo: 23000, perYear: 15000 };` | `bays/maintenance/rigs/service-rig.js:14` | ✅ 23 000 km, 15 000 km/year. |  |  |

## Quizzes (inspections) (27)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| MNT-Q-01 | Q1 [oil] “What do the two numbers in 5W-30 describe?” — A) How the oil flows when cold and how thick it stays when hot ✔ marked correct · B) The pressure and the temperature · C) The brand and the grade · D) The age and the mileage — Explanation: “The number before the W (for winter) is the cold behaviour and the second number is the hot thickness.” | `bays/maintenance/specs/inspections.js:4` | ✅ |  |  |
| MNT-Q-02 | Q2 [oil] “What happens to oil viscosity as it warms up?” — A) It falls: the oil gets thinner ✔ marked correct · B) It rises · C) It stays the same · D) It turns to water — Explanation: “All oils thin as they warm up. Multigrade oils thin less than single grade ones.” | `bays/maintenance/specs/inspections.js:5` | ✅ |  |  |
| MNT-Q-03 | Q3 [oil] “Why does most engine wear happen at a cold start?” — A) Thick cold oil takes time to reach every part ✔ marked correct · B) The engine is too hot · C) The battery is flat · D) The tires are cold — Explanation: “Parts run with little oil until it flows.” | `bays/maintenance/specs/inspections.js:6` | ✅ |  |  |
| MNT-Q-04 | Q4 [oil] “Hot oil that is too thin can…” — A) Let metal parts touch under load ✔ marked correct · B) Fill the filter · C) Raise the oil level · D) Cool the engine — Explanation: “The oil film becomes too thin to keep the parts apart.” | `bays/maintenance/specs/inspections.js:7` | ✅ |  |  |
| MNT-Q-05 | Q5 [oil] “True or false: a heavier oil is always better protection.” — A) True · B) False ✔ marked correct — Explanation: “Too thick an oil flows slowly when cold and adds drag. Use the grade the maker specifies.” | `bays/maintenance/specs/inspections.js:8` | ✅ |  |  |
| MNT-Q-06 | Q1 [service] “What does the bypass valve in an oil filter do?” — A) Lets oil flow around a clogged filter so the engine is not starved ✔ marked correct · B) Cools the oil · C) Filters better · D) Lowers the oil level — Explanation: “A clogged filter would starve the engine, so the valve opens, at the price of unfiltered oil.” | `bays/maintenance/specs/inspections.js:11` | ✅ |  |  |
| MNT-Q-07 | Q2 [service] “Which is an example of severe service?” — A) Mostly short trips or towing ✔ marked correct · B) A long motorway journey every weekend · C) Parking in a garage · D) Driving in daylight — Explanation: “Short trips never fully warm the engine, and towing adds load. Both need shorter intervals.” | `bays/maintenance/specs/inspections.js:12` | ✅ |  |  |
| MNT-Q-08 | Q3 [service] “A service schedule lists 10,000 km or 12 months. You drive 4,000 km a year. When is the oil due?” — A) After 12 months ✔ marked correct · B) After 10,000 km · C) After 24 months · D) Never — Explanation: “Whichever limit comes first applies. Oil ages even when you do not drive much.” | `bays/maintenance/specs/inspections.js:13` | ✅ |  |  |
| MNT-Q-09 | Q4 [service] “A badly clogged cabin air filter causes…” — A) Weak airflow from the vents and fogging ✔ marked correct · B) Higher engine power · C) Brake fade · D) A flat tire — Explanation: “Less air gets through to the blower.” | `bays/maintenance/specs/inspections.js:14` | ✅ |  |  |
| MNT-Q-10 | Q5 [service] “Why change the oil even if it still looks clean?” — A) The additives wear out ✔ marked correct · B) It is lighter · C) The filter is full of gold · D) The law says so — Explanation: “The chemicals that fight wear and acids are used up over time.” | `bays/maintenance/specs/inspections.js:15` | ✅ |  |  |
| MNT-Q-11 | Q6 [service] “You drive on dusty dirt roads. Which item needs the shortest interval?” — A) The engine air filter ✔ marked correct · B) The spark plugs · C) The tires · D) The windshield — Explanation: “Dust clogs the air filter quickly.” | `bays/maintenance/specs/inspections.js:16` | ✅ |  |  |
| MNT-Q-12 | Q1 [fluids] “Milky engine oil is a sign of…” — A) Water or coolant in the oil, often a head gasket failure ✔ marked correct · B) New oil · C) Overfilling · D) A good engine — Explanation: “Coolant mixing with oil makes a milky emulsion.” | `bays/maintenance/specs/inspections.js:19` | ⚠️ Same as MNT-L-22: milky oil can be condensation. → **Fix:** Add to the explanation. _[sev 5]_ |  |  |
| MNT-Q-13 | Q2 [fluids] “Brake fluid must be replaced every couple of years because…” — A) It absorbs water, which lowers its boiling point ✔ marked correct · B) It turns into oil · C) It gets lighter · D) It loses its colour only — Explanation: “Wet fluid can boil in hard braking and the pedal goes soft.” | `bays/maintenance/specs/inspections.js:20` | ✅ |  |  |
| MNT-Q-14 | Q3 [fluids] “The engine oil is above the MAX mark. What is the risk?” — A) The crankshaft whips the oil into foam ✔ marked correct · B) Nothing · C) Better cooling · D) More power — Explanation: “Foam does not lubricate well.” | `bays/maintenance/specs/inspections.js:21` | ✅ |  |  |
| MNT-Q-15 | Q4 [fluids] “Transmission fluid is dark brown and smells burnt. This points to…” — A) Overheating or worn clutches ✔ marked correct · B) A fresh fluid change · C) Too much oil · D) A bad tire — Explanation: “Burnt fluid means the transmission has overheated.” | `bays/maintenance/specs/inspections.js:22` | ✅ |  |  |
| MNT-Q-16 | Q5 [fluids] “When should you open a radiator cap?” — A) Only when the engine is cold ✔ marked correct · B) While the engine is hot · C) At speed · D) Never, ever — Explanation: “Hot, pressurised coolant can spray out and scald.” | `bays/maintenance/specs/inspections.js:23` | ✅ |  |  |
| MNT-Q-17 | Q6 [fluids] “Gritty, glittery oil on the dipstick means…” — A) Metal particles from badly worn parts ✔ marked correct · B) Normal wear · C) Added cleaner · D) Brand-new oil — Explanation: “Have the engine checked before driving further.” | `bays/maintenance/specs/inspections.js:24` | ✅ |  |  |
| MNT-Q-18 | Q1 [final] “Which oil flows best when cold?” — A) 0W-20 ✔ marked correct · B) 20W-50 · C) 15W-40 · D) They are all the same — Explanation: “The lowest W number means the best cold flow.” | `bays/maintenance/specs/inspections.js:27` | ✅ |  |  |
| MNT-Q-19 | Q2 [final] “A cold engine start is hard on an engine because…” — A) Oil takes time to reach all the parts ✔ marked correct · B) The oil is too hot · C) There is too much oil · D) The filter is open — Explanation: “Thick cold oil circulates slowly.” | `bays/maintenance/specs/inspections.js:28` | ✅ |  |  |
| MNT-Q-20 | Q3 [final] “Which factor matters most for the oil you choose?” — A) The grade the maker specifies ✔ marked correct · B) The colour of the can · C) The price · D) The size of the bottle — Explanation: “The maker designed the engine for a certain viscosity.” | `bays/maintenance/specs/inspections.js:29` | ✅ |  |  |
| MNT-Q-21 | Q4 [final] “Schedules usually give distance and time. Which applies?” — A) Whichever comes first ✔ marked correct · B) Always the distance · C) Always the time · D) The longer one — Explanation: “Both distance and age wear things out.” | `bays/maintenance/specs/inspections.js:30` | ✅ |  |  |
| MNT-Q-22 | Q5 [final] “An oil filter bypass valve opens when…” — A) The filter is too clogged or the oil too thick ✔ marked correct · B) The engine is off · C) The oil is new · D) The tank is full — Explanation: “It protects the engine from oil starvation.” | `bays/maintenance/specs/inspections.js:31` | ✅ |  |  |
| MNT-Q-23 | Q6 [final] “Which job suits “due soon” for a car with 28,000 km on the clock and a 30,000 km air filter interval?” — A) The engine air filter ✔ marked correct · B) The tires · C) The battery · D) The mirrors — Explanation: “It is almost at its interval.” | `bays/maintenance/specs/inspections.js:32` | ⚠️ "The tires" is arguably also correct: the planner’s tire rotation interval is 10 000 km, so it is also due at 30 000 km. Oil (10 000 km) is also due at 30 000 but is not offered. → **Fix:** Change distractor to "The battery terminals" or reword to "Which job is due next at 30 000 km?" and accept more than one. _[sev 4]_ |  |  |
| MNT-Q-24 | Q7 [final] “A clogged fuel filter can cause…” — A) Hesitation under load ✔ marked correct · B) Brighter lights · C) Colder air · D) A quieter engine — Explanation: “The engine is starved of fuel at higher demand.” | `bays/maintenance/specs/inspections.js:33` | ✅ |  |  |
| MNT-Q-25 | Q8 [final] “Which fluid absorbs water from the air?” — A) Brake fluid ✔ marked correct · B) Engine oil · C) Washer fluid · D) Diesel — Explanation: “Brake fluid is hygroscopic.” | `bays/maintenance/specs/inspections.js:34` | ✅ |  |  |
| MNT-Q-26 | Q9 [final] “An oily film on top of the coolant means…” — A) Oil is leaking into the coolant: possible head gasket failure ✔ marked correct · B) A healthy system · C) A new fill · D) Too much antifreeze — Explanation: “It needs a proper diagnosis.” | `bays/maintenance/specs/inspections.js:35` | ✅ |  |  |
| MNT-Q-27 | Q10 [final] “The dipstick level is between MIN and MAX. That means…” — A) The level is correct ✔ marked correct · B) The fluid is new · C) The fluid is clean · D) The engine is cool — Explanation: “The level is right, though you still need to check the condition.” | `bays/maintenance/specs/inspections.js:36` | ✅ |  |  |

## Diagnostic data tables (9)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| MNT-X-01 | **FLUIDS.oil** {"name":"Engine oil","dipstick":true,"conditions":[{"id":"healthy","label":"Amber to brown, smooth","color":"#b9822b","severity":"ok","meaning":"Normal engine oil. It darkens with use because it is carrying away soot and dirt. That is its job.","action":"Nothing to do. Change it on the schedule."},{"id":"black","label":"Black but smooth","color":"#1e1b17","severity":"watch","meaning":"Very dark oil is common in diesels and in oil near the end of its life. Colour alone is not a sign of trouble.","action":"Check the date and the distance since the last change, and change it if it is due."},{"id":"milky","label":"Milky, like chocolate milk","color":"#c8b49a","severity":"stop","meaning":"Water… | `bays/maintenance/specs/fluids.js:3` | ✅ |  |  |
| MNT-X-02 | **FLUIDS.coolant** {"name":"Coolant (check only when cold)","dipstick":false,"conditions":[{"id":"healthy","label":"Bright and clear","color":"#2fae4a","severity":"ok","meaning":"Healthy coolant is clear and brightly coloured, whether it is green, orange or pink.","action":"Nothing to do. Replace it on the schedule."},{"id":"rust","label":"Rusty brown","color":"#8b4a1f","severity":"act","meaning":"The corrosion inhibitors are used up and the cooling system is rusting inside.","action":"Flush and refill with the correct coolant, and check for leaks."},{"id":"oily","label":"Oily film on top","color":"#6b6a3c","severity":"stop","meaning":"Oil is getting into the coolant, often from a failed head gasket or oil co… | `bays/maintenance/specs/fluids.js:11` | ✅ |  |  |
| MNT-X-03 | **FLUIDS.brake** {"name":"Brake fluid","dipstick":false,"conditions":[{"id":"new","label":"Clear to light amber","color":"#e8c36a","severity":"ok","meaning":"New brake fluid is nearly clear. It boils at a high temperature.","action":"Nothing to do. Replace it every two years."},{"id":"dark","label":"Dark brown","color":"#4a2f1a","severity":"act","meaning":"Old fluid that has absorbed water and picked up dirt from rubber parts. Its boiling point has fallen.","action":"Replace it. Test strips can show the water content."},{"id":"low","label":"Level below MIN","color":"#e8c36a","severity":"act","meaning":"Either the pads are worn and the calipers have moved out, or fluid is leaking.","action":"Check the pads a… | `bays/maintenance/specs/fluids.js:18` | ✅ |  |  |
| MNT-X-04 | **FLUIDS.atf** {"name":"Automatic transmission fluid","dipstick":true,"conditions":[{"id":"red","label":"Bright red, clear","color":"#c4252a","severity":"ok","meaning":"Healthy ATF is red or pink and smells slightly sweet.","action":"Nothing to do."},{"id":"brown","label":"Dark brown, smells burnt","color":"#4b2a1c","severity":"act","meaning":"Overheated fluid and worn clutch material. The transmission has been working hard or slipping.","action":"Have the fluid changed and the transmission checked."},{"id":"pink","label":"Pink and milky","color":"#e49aa6","severity":"stop","meaning":"Coolant from the radiator transmission cooler has leaked into the fluid. It quickly destroys the clutches.","action":"Do n… | `bays/maintenance/specs/fluids.js:23` | ✅ |  |  |
| MNT-X-05 | **FLUIDS.steering** {"name":"Power steering fluid","dipstick":false,"conditions":[{"id":"clear","label":"Clear amber or red","color":"#d89a3c","severity":"ok","meaning":"Healthy power steering fluid.","action":"Nothing to do."},{"id":"foam","label":"Foamy","color":"#e0c086","severity":"act","meaning":"Air is getting in, usually from a leak on the suction side. The steering may whine or feel uneven.","action":"Find and fix the leak and bleed the system."},{"id":"dark","label":"Dark and gritty","color":"#3b2a1b","severity":"act","meaning":"Old fluid with particles from the pump or hoses.","action":"Flush the system and check the pump."}]} | `bays/maintenance/specs/fluids.js:29` | ✅ |  |  |
| MNT-X-06 | **SEVERITY.ok** "Fine" | `bays/maintenance/specs/fluids.js:35` | ✅ |  |  |
| MNT-X-07 | **SEVERITY.watch** "Keep an eye on it" | `bays/maintenance/specs/fluids.js:35` | ✅ |  |  |
| MNT-X-08 | **SEVERITY.act** "Needs attention soon" | `bays/maintenance/specs/fluids.js:35` | ✅ |  |  |
| MNT-X-09 | **SEVERITY.stop** "Stop driving" | `bays/maintenance/specs/fluids.js:35` | ✅ |  |  |

## Safety callouts (6)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| MNT-S-01 | “Safety: hot oil causes burns, so let the engine cool before draining. Support the vehicle on jack stands, never on a jack alone. Take used oil to a recycling point, and never pour it down a drain or onto the ground.” | `bays/maintenance/stations/01-oil-and-lubrication.html:23` | ✅ |  |  |
| MNT-S-02 | “Safety: the maker’s manual sets the real schedule for your vehicle. Never reuse an old oil filter gasket, and never run an engine with an oil filter loose. Let exhaust parts and the engine cool before changing filters.” | `bays/maintenance/stations/02-filters-and-service-intervals.html:23` | ✅ |  |  |
| MNT-S-03 | “Safety: never open a radiator or coolant cap while the engine is hot: scalding coolant can spray out. Brake fluid damages paint and irritates skin, so wear gloves and rinse spills. Milky oil or a burnt, metallic or pink fluid is a reason to stop and get the vehicle checked, not to keep driving.” | `bays/maintenance/stations/03-reading-your-fluids.html:23` | ✅ |  |  |
| MNT-S-04 | “if (levelPct < 10) return { id: 'danger', label: 'Dangerously low: do not drive' };” | `bays/maintenance/rigs/physics.js:96` | ✅ |  |  |
| MNT-S-05 | “if (boilC < 165) return { id: 'old', label: 'Due for replacement: the safety margin is shrinking' };” | `bays/maintenance/rigs/physics.js:110` | ✅ |  |  |
| MNT-S-M1 | “MISSING: checking automatic-transmission fluid is done with the engine running – chock the wheels, apply the parking brake, keep clear of the fan/belts; used oil and ATF can irritate skin (wear gloves).” | `bays/maintenance/stations/03-reading-your-fluids.html:23` | ⚠️ ATF dipstick procedure involves a running engine; not mentioned. → **Fix:** Add to the Station 3 safety callout. _[sev 2]_ |  |  |

## Glossary (23)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| MNT-G-01 | **viscosity**: “How thick a liquid is, or how much it resists flowing. Honey has a high viscosity and water has a low one. Oil gets thinner as it warms up.” | `bays/maintenance/specs/glossary.js:3` | ✅ |  |  |
| MNT-G-02 | **sae-grade**: “The oil thickness rating, such as 5W-30. The number before the W (for winter) shows how well it flows when cold, and the second number shows how thick it stays when hot.” | `bays/maintenance/specs/glossary.js:4` | ✅ |  |  |
| MNT-G-03 | **multigrade**: “An oil that behaves like a thin oil when cold and a thicker one when hot, shown with two numbers such as 10W-40.” | `bays/maintenance/specs/glossary.js:5` | ✅ |  |  |
| MNT-G-04 | **cst**: “Centistokes, the unit for kinematic viscosity of oil. Water is about 1 cSt and cold engine oil can be thousands.” | `bays/maintenance/specs/glossary.js:6` | ✅ |  |  |
| MNT-G-05 | **oil-film**: “The thin layer of oil that keeps moving metal parts from touching. If it is too thin or breaks down, parts wear quickly.” | `bays/maintenance/specs/glossary.js:7` | ✅ |  |  |
| MNT-G-06 | **cold-start**: “Starting an engine that has cooled down. Most engine wear happens in the first seconds, before the oil has reached every part.” | `bays/maintenance/specs/glossary.js:8` | ✅ |  |  |
| MNT-G-07 | **synthetic-oil**: “Oil made from carefully built molecules. It flows better in the cold and resists heat and ageing better than conventional oil.” | `bays/maintenance/specs/glossary.js:9` | ✅ |  |  |
| MNT-G-08 | **additive**: “Chemicals blended into oil to clean, fight wear and neutralise acids. They wear out over time, which is why oil must be changed even if it looks clean.” | `bays/maintenance/specs/glossary.js:10` | ✅ |  |  |
| MNT-G-09 | **oil-filter**: “A canister that traps dirt and metal particles from the oil. A bypass valve in it opens if it clogs so the engine is never starved of oil.” | `bays/maintenance/specs/glossary.js:11` | ✅ |  |  |
| MNT-G-10 | **bypass**: “A spring-loaded valve in an oil filter that opens when the filter is too clogged or the oil is too thick, letting oil flow around the filter.” | `bays/maintenance/specs/glossary.js:12` | ✅ |  |  |
| MNT-G-11 | **air-filter**: “Cleans the air going into the engine. A clogged one restricts airflow.” | `bays/maintenance/specs/glossary.js:13` | ✅ |  |  |
| MNT-G-12 | **cabin-filter**: “Cleans the air coming into the passenger cabin through the vents.” | `bays/maintenance/specs/glossary.js:14` | ✅ |  |  |
| MNT-G-13 | **service-interval**: “The distance or time between jobs on a maintenance schedule, whichever comes first.” | `bays/maintenance/specs/glossary.js:15` | ✅ |  |  |
| MNT-G-14 | **severe-service**: “Hard driving conditions, such as short trips, towing, dust, stop-and-go traffic or extreme heat and cold, that need shorter service intervals.” | `bays/maintenance/specs/glossary.js:16` | ✅ |  |  |
| MNT-G-15 | **dipstick**: “A marked rod that you pull out of the engine or transmission to check the fluid level. The level should lie between the MIN and MAX marks.” | `bays/maintenance/specs/glossary.js:17` | ✅ |  |  |
| MNT-G-16 | **coolant**: “The antifreeze mixture that carries heat out of the engine. It also has corrosion inhibitors that wear out.” | `bays/maintenance/specs/glossary.js:18` | ✅ |  |  |
| MNT-G-17 | **brake-fluid**: “The hydraulic fluid that carries pedal force to the brakes. It absorbs water from the air over time, which lowers its boiling point.” | `bays/maintenance/specs/glossary.js:19` | ✅ |  |  |
| MNT-G-18 | **hygroscopic**: “Absorbing water from the air. Brake fluid is hygroscopic, so it needs replacing every couple of years.” | `bays/maintenance/specs/glossary.js:20` | ✅ |  |  |
| MNT-G-19 | **boiling-point**: “The temperature at which a liquid turns to vapour. Brake fluid that boils makes a spongy pedal because vapour can be compressed.” | `bays/maintenance/specs/glossary.js:21` | ✅ |  |  |
| MNT-G-20 | **atf**: “Automatic transmission fluid. It transfers power in the torque converter, lubricates the gears and operates the clutches.” | `bays/maintenance/specs/glossary.js:22` | ✅ |  |  |
| MNT-G-21 | **head-gasket**: “The seal between the engine block and cylinder head. When it fails, coolant and oil can mix or coolant can enter the cylinders.” | `bays/maintenance/specs/glossary.js:23` | ✅ |  |  |
| MNT-G-22 | **fuel-dilution**: “Fuel that leaks past the piston rings into the oil and thins it.” | `bays/maintenance/specs/glossary.js:24` | ✅ |  |  |
| MNT-G-23 | **foaming**: “Oil whipped into froth, usually from overfilling or air getting in. Froth does not lubricate well.” | `bays/maintenance/specs/glossary.js:25` | ✅ |  |  |

## Worked-number checks (run against the real modules)

- Walther fit: 5W-30 viscosity at 100 °C = 10.4 cSt, 40 °C = 62 cSt (inputs) ✅; film index at 100 °C = 1.00 by construction. 0W-20 starts at −35 °C = "too thick to crank" limit ✅ (J300).
- Brake fluid DOT4 at 2 years: 1.4 % water → BP 230 − (75/3.7)×1.4 = 201.6 °C; model "Good". With 2 %/yr it would be 4 % (> 3.7 %, 154 °C). Reality: ≈ 2 yr of service ≈ wet fluid.
- Service planner: 28 000 km at 10 000 km oil interval → due in 2 000 km as well as air filter (30 000) – both "due soon" (see MNT-Q-23).

