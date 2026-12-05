# Fuel and ignition — review sheet (FUL)

**Live pages:** `/MechanicalLearning/bays/fuel-ignition/index.html`  
`/MechanicalLearning/bays/fuel-ignition/stations/01-air-fuel-ratio.html`  
`/MechanicalLearning/bays/fuel-ignition/stations/02-spark-and-injection.html`  
`/MechanicalLearning/bays/fuel-ignition/stations/03-emissions-and-check-engine.html`  
`/MechanicalLearning/bays/fuel-ignition/stations/04-final-inspection.html`

**Items:** 144 (✅ 131 · ⚠️ 12 · ❌ 1). **Model assumptions:** Gasoline-only model: stoichiometric AFR 14.7 (λ = AFR/14.7), empirical bell-shaped power/economy/emission curves vs λ, injector pulse = fuel ÷ 3.1 mg/ms with 85 % volumetric efficiency, fixed MBT 30° BTDC, knock limit = 30° + (octane − 87), narrowband O2 sensor traces.

How to mark: write ✅ (correct), ❌ (wrong), or ✏️ (needs edit) in the *Reviewer mark* column and a note if you like. The *Your check* column is the AI reviewer's opinion, not a ruling.

## Lesson claims (62)

### Station 1: Air-fuel ratio

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| FUL-L-01 | “Big idea Fuel needs air to burn. Too much fuel (rich) or too much air (lean) changes power, economy and pollution. The computer aims for the ideal 14.7 to 1.” | `bays/fuel-ignition/stations/01-air-fuel-ratio.html:14` | ✅ |  |  |
| FUL-L-02 | “The air-fuel ratio says how many parts of air mix with one part of fuel. Gasoline burns completely at 14.7 to 1. That perfect mix is called stoichiometric, and its lambda is 1.00.” | `bays/fuel-ignition/stations/01-air-fuel-ratio.html:20` | ⚠️ 14.7:1 is for pure gasoline; E10 pump fuel ≈ 14.1:1, E85 ≈ 9.8:1, diesel ≈ 14.5:1. Fine for beginners but unlabelled. → **Fix:** "about 14.7 for pure gasoline (E10 ≈ 14.1)". _[sev 5]_ |  |  |
| FUL-L-03 | “Rich (less air): more power, but wasted fuel, smoke and carbon monoxide (CO).” | `bays/fuel-ignition/stations/01-air-fuel-ratio.html:22` | ✅ |  |  |
| FUL-L-04 | “Lean (more air): better economy, but a hotter flame that makes nitrogen oxides (NOx). Too lean causes a misfire.” | `bays/fuel-ignition/stations/01-air-fuel-ratio.html:23` | ⚠️ "Lean: … a hotter flame that makes NOx" – peak flame temperature is slightly rich of stoichiometric, but NOx peaks slightly lean (λ ≈ 1.05–1.1) because oxygen is plentiful; very lean mixtures are cooler and make less NOx. The simulator’s NOx curve peaks at λ 1.07 ✓. → **Fix:** Say "slightly lean mixtures burn hot with spare oxygen, making the most NOx". _[sev 5]_ |  |  |
| FUL-L-05 | “Best power is a little rich of ideal, and best economy is a little lean of it. Cars aim for ideal most of the time because the exhaust cleaner (you will meet it in Station 3) works best there.” | `bays/fuel-ignition/stations/01-air-fuel-ratio.html:25` | ✅ |  |  |
| FUL-L-06 | “Try it: drag the ratio, or press the preset buttons, and watch the bars.” | `bays/fuel-ignition/stations/01-air-fuel-ratio.html:26` | ✅ |  |  |
| FUL-L-07 | “Lambda = air-fuel ratio ÷ 14.7 = 0 ÷ 14.7 = 0” | `bays/fuel-ignition/stations/01-air-fuel-ratio.html:31` | ✅ |  |  |
| FUL-L-08 | “Lambda below 1 is rich, above 1 is lean. Zone now: –.” | `bays/fuel-ignition/stations/01-air-fuel-ratio.html:32` | ✅ |  |  |
| FUL-L-09 | “Gasoline burns cleanly at 14.7 parts air to 1 part fuel.” | `bays/fuel-ignition/stations/01-air-fuel-ratio.html:36` | ✅ |  |  |
| FUL-L-10 | “Rich: more power, more smoke and CO. Lean: better economy but more NOx, and misfire if too lean.” | `bays/fuel-ignition/stations/01-air-fuel-ratio.html:37` | ✅ |  |  |
| FUL-L-11 | “Lambda 1.00 is ideal.” | `bays/fuel-ignition/stations/01-air-fuel-ratio.html:38` | ✅ |  |  |
| FUL-L-12 | “Best power is slightly rich. Best economy is slightly lean.” | `bays/fuel-ignition/stations/01-air-fuel-ratio.html:39` | ✅ |  |  |

### Station 2: Spark and injection

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| FUL-L-13 | “Big idea Fuel takes time to burn, so the spark fires before the piston reaches the top. The injector opens for just the right number of milliseconds to deliver the fuel.” | `bays/fuel-ignition/stations/02-spark-and-injection.html:14` | ✅ |  |  |
| FUL-L-14 | “The mixture does not burn instantly. To get the pressure peak just after the piston passes the top, the ignition timing fires the spark early, measured in degrees BTDC.” | `bays/fuel-ignition/stations/02-spark-and-injection.html:20` | ✅ |  |  |
| FUL-L-15 | “Too early: the burn pushes against the rising piston. You get knock and lose torque.” | `bays/fuel-ignition/stations/02-spark-and-injection.html:22` | ✅ |  |  |
| FUL-L-16 | “Too late: the push comes after the piston is already running away, so power is weak.” | `bays/fuel-ignition/stations/02-spark-and-injection.html:23` | ✅ |  |  |
| FUL-L-17 | “Higher octane fuel lets the timing advance further before knock. A modern computer adjusts timing constantly using a knock sensor.” | `bays/fuel-ignition/stations/02-spark-and-injection.html:25` | ✅ |  |  |
| FUL-L-18 | “The fuel injector sprays fuel for a set pulse width. More air (higher load) needs more fuel, so a longer pulse. At high rpm there is less time per cycle, so the injector is open for a bigger share of it.” | `bays/fuel-ignition/stations/02-spark-and-injection.html:26` | ✅ |  |  |
| FUL-L-19 | “Try it: drag the timing and watch the spark marker, the peak-push dot and the torque curve. Then change load and rpm to see the injector.” | `bays/fuel-ignition/stations/02-spark-and-injection.html:27` | ✅ |  |  |
| FUL-L-20 | “Air per cylinder per cycle = 1.2 mg/cc × 500 cc × 0.85 × load = 0 mg” | `bays/fuel-ignition/stations/02-spark-and-injection.html:32` | ✅ |  |  |
| FUL-L-21 | “Fuel = air ÷ 14.7 = 0 mg. Pulse width = fuel ÷ 3.1 mg/ms = 0 ms” | `bays/fuel-ignition/stations/02-spark-and-injection.html:33` | ✅ |  |  |
| FUL-L-22 | “One cycle at 0 rpm lasts 120000 ÷ rpm = 0 ms, so the injector is open 0% of the time.” | `bays/fuel-ignition/stations/02-spark-and-injection.html:34` | ✅ |  |  |
| FUL-L-23 | “Spark fires before the top so peak pressure lands just after the top.” | `bays/fuel-ignition/stations/02-spark-and-injection.html:38` | ✅ |  |  |
| FUL-L-24 | “Too early causes knock. Too late loses power.” | `bays/fuel-ignition/stations/02-spark-and-injection.html:39` | ✅ |  |  |
| FUL-L-25 | “Higher octane allows more spark advance.” | `bays/fuel-ignition/stations/02-spark-and-injection.html:40` | ✅ |  |  |
| FUL-L-26 | “Injector pulse width goes up with load. At high rpm the injector is open a bigger share of each cycle.” | `bays/fuel-ignition/stations/02-spark-and-injection.html:41` | ✅ |  |  |

### Station 3: Emissions and the check-engine light

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| FUL-L-27 | “Big idea The exhaust is cleaned by a catalytic converter and watched by two oxygen sensors. When something goes wrong, the computer lights the check-engine light and stores a code.” | `bays/fuel-ignition/stations/03-emissions-and-check-engine.html:14` | ✅ |  |  |
| FUL-L-28 | “Exhaust leaves the engine with harmful gases. The catalytic converter turns them into carbon dioxide, water and nitrogen, but only when the mixture is close to ideal.” | `bays/fuel-ignition/stations/03-emissions-and-check-engine.html:20` | ✅ |  |  |
| FUL-L-29 | “A front oxygen sensor reports whether the engine is rich or lean, so the computer can keep correcting the mixture. A rear sensor watches the exhaust after the converter. If the converter works, the rear signal stays steady. If the rear signal copies the front, the converter is not doing its job.” | `bays/fuel-ignition/stations/03-emissions-and-check-engine.html:21` | ✅ |  |  |
| FUL-L-30 | “When the computer notices a problem it turns on the check-engine light and stores a fault code. A code points to a system, not an exact part. For example a vacuum leak lets in extra air, so the engine runs lean and the computer adds extra fuel to compensate.” | `bays/fuel-ignition/stations/03-emissions-and-check-engine.html:22` | ✅ |  |  |
| FUL-L-31 | “Try it: add each fault, then watch the sensor traces, the light and the code. Remove it to see things return to normal.” | `bays/fuel-ignition/stations/03-emissions-and-check-engine.html:23` | ✅ |  |  |
| FUL-L-32 | “Converter cleaning = 0%. Pollutant leaving the tailpipe = engine-out × (1 − cleaning).” | `bays/fuel-ignition/stations/03-emissions-and-check-engine.html:29` | ✅ |  |  |
| FUL-L-33 | “Extra fuel the computer adds (fuel trim): +0%.” | `bays/fuel-ignition/stations/03-emissions-and-check-engine.html:30` | ✅ |  |  |
| FUL-L-34 | “Healthy front sensor swings between about 0.1 V (lean) and 0.9 V (rich), crossing 0.45 V at ideal.” | `bays/fuel-ignition/stations/03-emissions-and-check-engine.html:31` | ⚠️ Describes the "front sensor" as a narrowband 0.1–0.9 V switching sensor. Most cars since ≈ 2000 use a wideband (air-fuel ratio) front sensor whose signal does not switch; only the rear sensor stays narrowband. Diagnosing P0420 by "rear copies front" applies to switching-type front sensors. → **Fix:** Add "(older/narrowband type; modern cars often use a wideband front sensor)". _[sev 4]_ |  |  |
| FUL-L-35 | “The converter works best when the mixture is ideal.” | `bays/fuel-ignition/stations/03-emissions-and-check-engine.html:35` | ✅ |  |  |
| FUL-L-36 | “Front sensor switches rapidly. Rear sensor should be steady.” | `bays/fuel-ignition/stations/03-emissions-and-check-engine.html:36` | ✅ |  |  |
| FUL-L-37 | “A rear sensor that copies the front means a failing converter (P0420).” | `bays/fuel-ignition/stations/03-emissions-and-check-engine.html:37` | ✅ |  |  |
| FUL-L-38 | “Codes point to a system. You still need tests to find the cause.” | `bays/fuel-ignition/stations/03-emissions-and-check-engine.html:38` | ✅ |  |  |

### Station 4: Final inspection

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| FUL-L-39 | “Big idea Show what you know. Ten questions from every station. Score 8 or more to pass and earn the badge on the bay overview.” | `bays/fuel-ignition/stations/04-final-inspection.html:14` | ✅ |  |  |
| FUL-L-40 | “★ Passed inspection” | `bays/fuel-ignition/stations/04-final-inspection.html:15` | ✅ |  |  |

### Fuel, Ignition & Emissions

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| FUL-L-41 | “An engine needs the right mix of air and fuel, lit at the right moment, with the exhaust cleaned afterwards. Three short stations with interactive demos and a quick inspection (quiz) after each. It helps to know the four strokes from the Engine bay first.” | `bays/fuel-ignition/index.html:14` | ✅ |  |  |

### afr-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| FUL-L-42 | “Too much fuel for the air. Black smoke, wasted fuel, and unburned fuel leaves the tailpipe. Power is highest a little on the rich side.” | `bays/fuel-ignition/rigs/afr-rig.js:10` | ✅ |  |  |
| FUL-L-43 | “Just enough air to burn all the fuel. This is what the engine computer aims for, so the catalytic converter can clean the exhaust.” | `bays/fuel-ignition/rigs/afr-rig.js:11` | ✅ |  |  |
| FUL-L-44 | “Extra air. Fuel economy can improve, but the flame burns hotter (more NOx) and, if it gets too lean, the engine hesitates and misfires.” | `bays/fuel-ignition/rigs/afr-rig.js:12` | ✅ |  |  |
| FUL-L-45 | “The mixture is too rich or too lean to light reliably. The engine stumbles or stalls.” | `bays/fuel-ignition/rigs/afr-rig.js:13` | ✅ |  |  |
| FUL-L-46 | “A scale of air-fuel ratio from 8 to 22 to 1 with rich, ideal and lean zones, a flame, and bars for power, economy and emissions.” | `bays/fuel-ignition/rigs/afr-rig.js:18` | ✅ |  |  |
| FUL-L-47 | “Air-fuel ratio (parts of air per 1 part fuel)” | `bays/fuel-ignition/rigs/afr-rig.js:22` | ✅ |  |  |
| FUL-L-48 | “Bars show engine-out amounts, before the converter.” | `bays/fuel-ignition/rigs/afr-rig.js:66` | ✅ |  |  |

### emissions-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| FUL-L-49 | “Exhaust path: engine, front oxygen sensor, catalytic converter, rear oxygen sensor, tailpipe.” | `bays/fuel-ignition/rigs/emissions-rig.js:9` | ✅ |  |  |
| FUL-L-50 | “Oscilloscope trace of the front oxygen sensor (solid line) and rear oxygen sensor (dashed line) voltage.” | `bays/fuel-ignition/rigs/emissions-rig.js:10` | ✅ |  |  |
| FUL-L-51 | “Front sensor (solid) · Rear sensor (dashed)” | `bays/fuel-ignition/rigs/emissions-rig.js:56` | ✅ |  |  |

### physics.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| FUL-L-52 | “The computer is adding the maximum extra fuel and the mixture is still lean. Often a vacuum leak, dirty airflow sensor or weak fuel pump.” | `bays/fuel-ignition/rigs/physics.js:62` | ✅ |  |  |
| FUL-L-53 | “O2 sensor circuit slow response (bank 1, sensor 1)” | `bays/fuel-ignition/rigs/physics.js:63` | ✅ |  |  |
| FUL-L-54 | “The front oxygen sensor reacts too slowly, so the computer cannot fine-tune the mixture.” | `bays/fuel-ignition/rigs/physics.js:63` | ✅ |  |  |
| FUL-L-55 | “The rear oxygen sensor sees almost the same signal as the front one, so the catalytic converter is not cleaning the exhaust well.” | `bays/fuel-ignition/rigs/physics.js:64` | ✅ |  |  |

### spark-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| FUL-L-56 | “Chart of engine torque against spark timing. Torque is best near 30 degrees before top dead centre. A shaded zone shows where the fuel would knock.” | `bays/fuel-ignition/rigs/spark-rig.js:14` | ⚠️ "Torque is best near 30° BTDC" is fixed in the model; real MBT depends strongly on rpm and load (≈ 10–15° at idle, 30–40° at high rpm light load, 15–25° at full load). Load and rpm sliders do not change it. → **Fix:** Say "about 30° in this example engine". _[sev 4]_ |  |  |
| FUL-L-57 | “Spark timing (degrees before top dead centre)” | `bays/fuel-ignition/rigs/spark-rig.js:18` | ✅ |  |  |
| FUL-L-58 | “Injector: open ${pw.toFixed(1)} ms of each ${cyc.toFixed(0)} ms cycle” | `bays/fuel-ignition/rigs/spark-rig.js:63` | ✅ |  |  |
| FUL-L-59 | “Spark timing (° before TDC; negative = after TDC)” | `bays/fuel-ignition/rigs/spark-rig.js:78` | ✅ |  |  |
| FUL-L-60 | “Spark is late. The push comes after the piston is already heading down, so power is weak and the exhaust runs hot.” | `bays/fuel-ignition/rigs/spark-rig.js:89` | ✅ |  |  |
| FUL-L-61 | “Spark is early and the burn fights the piston, wasting torque.” | `bays/fuel-ignition/rigs/spark-rig.js:90` | ✅ |  |  |
| FUL-L-62 | “Good timing: the pressure peak lands just after top dead centre, where it pushes the piston best.” | `bays/fuel-ignition/rigs/spark-rig.js:90` | ✅ |  |  |

## Formulas and constants (23)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| FUL-F-01 | `STOICH` — Stoichiometric AFR = 14.7 by mass for gasoline ✓. | `bays/fuel-ignition/rigs/physics.js:2` | ✅ |  |  |
| FUL-F-02 | `afr` — AFR = m_air ÷ m_fuel ✓. | `bays/fuel-ignition/rigs/physics.js:3` | ✅ |  |  |
| FUL-F-03 | `lambda` — λ = AFR ÷ 14.7 ✓. | `bays/fuel-ignition/rigs/physics.js:4` | ✅ |  |  |
| FUL-F-04 | `afrFromLambda` — AFR = λ × 14.7 ✓. | `bays/fuel-ignition/rigs/physics.js:5` | ✅ |  |  |
| FUL-F-05 | `MISFIRE_RICH` — Burns only for 0.65 ≤ λ ≤ 1.45 (see flag). | `bays/fuel-ignition/rigs/physics.js:7` | ⚠️ Misfire window λ 0.65–1.45 (AFR 9.6–21.3). A port-injected engine misfires around λ 1.2–1.3 (≈ 18–19:1); only lean-burn/direct-injection engines tolerate 1.45+. → **Fix:** Use 1.30 or label "stratified lean-burn". _[sev 4]_ |  |  |
| FUL-F-06 | `burns` — burns(λ). | `bays/fuel-ignition/rigs/physics.js:8` | ✅ |  |  |
| FUL-F-07 | `zone` — Zone: rich < 0.97, stoich 0.97–1.03, lean > 1.03, misfire outside the window. | `bays/fuel-ignition/rigs/physics.js:9` | ✅ |  |  |
| FUL-F-08 | `relativePower` — Power ∝ 1 − k (λ − 0.87)², k = 3 (rich side) / 2.2 (lean side): peak at AFR 12.8 ✓ (real 12.5–13.2). | `bays/fuel-ignition/rigs/physics.js:12` | ✅ |  |  |
| FUL-F-09 | `relativeEconomy` — Economy ∝ 1 − 3 (λ − 1.1)²: peak AFR 16.2 ✓ (real 16–17). | `bays/fuel-ignition/rigs/physics.js:18` | ✅ |  |  |
| FUL-F-10 | `emissions` — CO = 4(1 − λ) (rich), HC rises rich and very lean, NOx = exp(−((λ − 1.07)/0.12)²) peaks at λ 1.07 ✓. Relative curves; shapes consistent with textbook (Heywood). | `bays/fuel-ignition/rigs/physics.js:23` | ✅ |  |  |
| FUL-F-11 | `airPerCycleMg` — m_air = 1.2 mg/cc × swept cc × 0.85 × load. 500 cc, full load → 510 mg ✓. | `bays/fuel-ignition/rigs/physics.js:33` | ✅ |  |  |
| FUL-F-12 | `fuelPerCycleMg` — m_fuel = m_air ÷ AFR. | `bays/fuel-ignition/rigs/physics.js:34` | ✅ |  |  |
| FUL-F-13 | `pulseWidthMs` — PW = m_fuel ÷ 3.1 mg/ms. Injector 3.1 mg/ms ≈ 250 cc/min ✓ typical. Full load 34.7 mg → 11.2 ms. Ignores injector dead time (≈ 0.5–1.5 ms). | `bays/fuel-ignition/rigs/physics.js:36` | ✅ |  |  |
| FUL-F-14 | `cycleMs` — T_cycle = 120 000 ÷ rpm ms ✓ (2 revs). | `bays/fuel-ignition/rigs/physics.js:38` | ✅ |  |  |
| FUL-F-15 | `injectorDuty` — Duty = PW ÷ T_cycle. 11.2 ms at 6000 rpm = 56 % ✓ (real max ≈ 80 %). | `bays/fuel-ignition/rigs/physics.js:39` | ✅ |  |  |
| FUL-F-16 | `MBT` — MBT = 30° BTDC (fixed). | `bays/fuel-ignition/rigs/physics.js:42` | ✅ |  |  |
| FUL-F-17 | `knockLimit` — See flag. | `bays/fuel-ignition/rigs/physics.js:43` | ⚠️ Knock limit = 30 + (octane − 87) degrees, independent of load, rpm, temperature and compression ratio (and inconsistent with the Engine bay’s ratio-based limit). At 87 octane the knock limit equals MBT exactly. → **Fix:** Label simplified. _[sev 4]_ |  |  |
| FUL-F-18 | `timingKnocks` — Knocks if advance > limit. | `bays/fuel-ignition/rigs/physics.js:44` | ✅ |  |  |
| FUL-F-19 | `timingTorque` — Torque = 1 − 0.0009 (adv − 30)²: 15° off → −20 %. Plausible (real: −5…−10 % at 15° retard). | `bays/fuel-ignition/rigs/physics.js:46` | ✅ |  |  |
| FUL-F-20 | `peakPressureAngle` — Peak pressure angle = 12 + 0.9 (30 − adv) °ATDC: 12° ATDC at MBT ✓ (real 10–16° ATDC). | `bays/fuel-ignition/rigs/physics.js:48` | ✅ |  |  |
| FUL-F-21 | `o2Voltage` — Narrowband voltage traces: tanh square-ish 0.05–0.85 V (switching), mirror (cat failed), lean (0.12 V), lazy, steady 0.68 V ✓ (rear sensor after healthy cat ≈ 0.6–0.7 V). | `bays/fuel-ignition/rigs/physics.js:52` | ✅ |  |  |
| FUL-F-22 | `CODES` — Trouble codes P0171 (System Too Lean Bank 1 ✓ J2012), P0133 (O2 Sensor Circuit Slow Response Bank 1 Sensor 1 ✓), P0420 (Catalyst System Efficiency Below Threshold Bank 1 ✓). | `bays/fuel-ignition/rigs/physics.js:61` | ✅ |  |  |
| FUL-F-23 | `systemState` — Vacuum leak: λ 1.18, +25 % trim; failing cat: 40 % efficiency; healthy 95 %. Plausible. | `bays/fuel-ignition/rigs/physics.js:67` | ✅ |  |  |

## Defaults and presets (10)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| FUL-D-03 | `const st = { afr: 14.7 };` | `bays/fuel-ignition/rigs/afr-rig.js:20` | ✅ AFR 14.7 initial. |  |  |
| FUL-D-04 | `const sA = createSlider({ label: 'Air-fuel ratio (parts of air per 1 part fuel)', min: AMIN, max: AMAX, step: 0.1, value: st.afr, unit: ': 1', format: (v) => v.toFixed(1),` | `bays/fuel-ignition/rigs/afr-rig.js:22` | ✅ AFR 8–22 : 1. |  |  |
| FUL-D-06 | `export const STOICH = 14.7; // air-fuel ratio for gasoline that burns every molecule cleanly` | `bays/fuel-ignition/rigs/physics.js:2` | ✅ 14.7. |  |  |
| FUL-D-07 | `export const MISFIRE_RICH = 0.65, MISFIRE_LEAN = 1.45;` | `bays/fuel-ignition/rigs/physics.js:7` | ⚠️ Misfire window λ 0.65–1.45 lean limit too high for port injection. → **Fix:** See reviewer note / adjust value. _[sev 4]_ |  |  |
| FUL-D-08 | `export const MBT = 30; // timing for maximum brake torque in this model` | `bays/fuel-ignition/rigs/physics.js:42` | ⚠️ MBT fixed at 30° BTDC. → **Fix:** See reviewer note / adjust value. _[sev 4]_ |  |  |
| FUL-D-09 | `export const CODES = { P0171: { code: 'P0171', title: 'System too lean (bank 1)', meaning: 'The computer is adding the maximum extra fuel and the mixture is still lean. Often a vacuum leak, dirty airflow sensor or weak fuel pump.' }, P0133: { code: 'P0133', title: 'O2 sensor circuit slow response (bank 1, sensor 1)', meaning: '…` | `bays/fuel-ignition/rigs/physics.js:61` | ✅ Codes match SAE J2012 titles. |  |  |
| FUL-D-11 | `const st = { adv: 30, octane: 87, load: 0.6, rpm: 3000, psi: -150 };` | `bays/fuel-ignition/rigs/spark-rig.js:16` | ✅ 30° BTDC, 87 octane, 60 % load, 3000 rpm. |  |  |
| FUL-D-12 | `const sT = createSlider({ label: 'Spark timing (degrees before top dead centre)', min: -10, max: 45, step: 1, value: st.adv, unit: '° BTDC',` | `bays/fuel-ignition/rigs/spark-rig.js:18` | ✅ −10…45° BTDC. |  |  |
| FUL-D-13 | `const sL = createSlider({ label: 'Engine load', min: 0.1, max: 1, step: 0.05, value: st.load, format: (v) => Math.round(v * 100) + '%' ,` | `bays/fuel-ignition/rigs/spark-rig.js:19` | ✅ 10–100 % load. |  |  |
| FUL-D-14 | `const sR = createSlider({ label: 'Engine speed', min: 800, max: 7000, step: 100, value: st.rpm, unit: 'rpm', format: (v) => v.toLocaleString() });` | `bays/fuel-ignition/rigs/spark-rig.js:20` | ✅ 800–7000 rpm. |  |  |

## Quizzes (inspections) (22)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| FUL-Q-01 | Q1 [air-fuel-ratio] “What air-fuel ratio do gasoline engines usually aim for?” — A) 5 to 1 · B) 14.7 to 1 ✔ marked correct · C) 50 to 1 · D) 1 to 1 — Explanation: “About 14.7 parts air to 1 part fuel burns all the fuel cleanly.” | `bays/fuel-ignition/specs/inspections.js:4` | ✅ |  |  |
| FUL-Q-02 | Q2 [air-fuel-ratio] “A “rich” mixture has…” — A) Extra air · B) Extra fuel ✔ marked correct · C) Extra oil · D) Extra coolant — Explanation: “Rich means more fuel than the air can burn.” | `bays/fuel-ignition/specs/inspections.js:5` | ✅ |  |  |
| FUL-Q-03 | Q3 [air-fuel-ratio] “Which mixture usually gives the most power?” — A) A little rich of ideal ✔ marked correct · B) Very lean · C) Exactly zero fuel · D) Extremely rich — Explanation: “A slightly rich mixture burns fast and makes the most power, at the cost of fuel.” | `bays/fuel-ignition/specs/inspections.js:6` | ✅ |  |  |
| FUL-Q-04 | Q4 [air-fuel-ratio] “True or false: a slightly lean mixture can give better fuel economy.” — A) True ✔ marked correct · B) False — Explanation: “Extra air helps burn all the fuel, but go too lean and the engine misfires.” | `bays/fuel-ignition/specs/inspections.js:7` | ✅ |  |  |
| FUL-Q-05 | Q1 [spark-injection] “What does 30° BTDC mean?” — A) The spark fires 30° of crank rotation before the piston reaches the top ✔ marked correct · B) The engine is 30 degrees hot · C) The fuel is 30 octane · D) The valve opens 30 mm — Explanation: “BTDC means before top dead centre.” | `bays/fuel-ignition/specs/inspections.js:10` | ✅ |  |  |
| FUL-Q-06 | Q2 [spark-injection] “Why is the spark fired before the piston reaches the top?” — A) The fuel needs time to burn so the pressure peaks just after the top ✔ marked correct · B) To save electricity · C) To cool the plug · D) To open the valves — Explanation: “The burn takes a little time, so we start it early.” | `bays/fuel-ignition/specs/inspections.js:11` | ✅ |  |  |
| FUL-Q-07 | Q3 [spark-injection] “What happens if the spark is far too early?” — A) Knock and lost torque ✔ marked correct · B) More power than ever · C) The injector stops · D) Nothing — Explanation: “The burning pushes against the rising piston.” | `bays/fuel-ignition/specs/inspections.js:12` | ✅ |  |  |
| FUL-Q-08 | Q4 [spark-injection] “A longer injector pulse width means…” — A) Less fuel · B) More fuel ✔ marked correct · C) Colder fuel · D) A higher octane — Explanation: “The longer the injector is open, the more fuel it sprays.” | `bays/fuel-ignition/specs/inspections.js:13` | ✅ |  |  |
| FUL-Q-09 | Q1 [emissions-check-engine] “What does the catalytic converter do?” — A) Turns harmful exhaust gases into harmless ones ✔ marked correct · B) Makes the engine louder · C) Cools the fuel · D) Filters the oil — Explanation: “Special metals inside speed up chemical reactions that clean the exhaust.” | `bays/fuel-ignition/specs/inspections.js:16` | ✅ |  |  |
| FUL-Q-10 | Q2 [emissions-check-engine] “The rear oxygen sensor’s signal looks the same as the front one. What is likely wrong?” — A) The catalytic converter is failing ✔ marked correct · B) The battery is flat · C) The tires are worn · D) The oil is low — Explanation: “A working converter uses up the oxygen, so the rear signal should be steady.” | `bays/fuel-ignition/specs/inspections.js:17` | ✅ |  |  |
| FUL-Q-11 | Q3 [emissions-check-engine] “A vacuum leak lets in extra air. The mixture becomes…” — A) Rich · B) Lean ✔ marked correct · C) Frozen · D) Unchanged — Explanation: “Extra air with the same fuel makes the mixture lean.” | `bays/fuel-ignition/specs/inspections.js:18` | ✅ |  |  |
| FUL-Q-12 | Q4 [emissions-check-engine] “True or false: a fault code tells you exactly which part to replace.” — A) True · B) False ✔ marked correct — Explanation: “A code points to a system and a symptom. You still have to test to find the cause.” | `bays/fuel-ignition/specs/inspections.js:19` | ✅ |  |  |
| FUL-Q-13 | Q1 [final] “The ideal air-fuel ratio for gasoline is…” — A) 14.7 : 1 ✔ marked correct · B) 8 : 1 · C) 22 : 1 · D) 1 : 1 — Explanation: “That is the stoichiometric ratio.” | `bays/fuel-ignition/specs/inspections.js:22` | ✅ |  |  |
| FUL-Q-14 | Q2 [final] “Lambda 1.2 means the mixture is…” — A) Lean ✔ marked correct · B) Rich · C) Perfect · D) Not burning — Explanation: “Lambda above 1 means extra air.” | `bays/fuel-ignition/specs/inspections.js:23` | ✅ |  |  |
| FUL-Q-15 | Q3 [final] “A very rich mixture mostly causes…” — A) Black smoke and wasted fuel ✔ marked correct · B) Better economy · C) Cleaner exhaust · D) A colder engine — Explanation: “Unburned fuel and carbon monoxide leave the tailpipe.” | `bays/fuel-ignition/specs/inspections.js:24` | ✅ |  |  |
| FUL-Q-16 | Q4 [final] “Which pollutant is most linked to a hot, slightly lean burn?” — A) NOx ✔ marked correct · B) Water · C) Nitrogen · D) Oxygen — Explanation: “High flame temperature makes nitrogen oxides.” | `bays/fuel-ignition/specs/inspections.js:25` | ✅ |  |  |
| FUL-Q-17 | Q5 [final] “Spark timing is measured…” — A) In degrees of crankshaft rotation ✔ marked correct · B) In litres · C) In volts · D) In kilograms — Explanation: “It is the crank angle before top dead centre.” | `bays/fuel-ignition/specs/inspections.js:26` | ✅ |  |  |
| FUL-Q-18 | Q6 [final] “Higher octane fuel allows…” — A) More spark advance before knock ✔ marked correct · B) A smaller tank · C) A lower idle · D) Lower tire pressure — Explanation: “It resists knock for longer.” | `bays/fuel-ignition/specs/inspections.js:27` | ✅ |  |  |
| FUL-Q-19 | Q7 [final] “At 6000 rpm compared with 3000 rpm, the time available for each injector pulse is…” — A) Shorter ✔ marked correct · B) Longer · C) The same · D) Infinite — Explanation: “Each cycle is shorter, so the injector is open for a larger share of it.” | `bays/fuel-ignition/specs/inspections.js:28` | ✅ |  |  |
| FUL-Q-20 | Q8 [final] “The front oxygen sensor’s voltage in normal driving…” — A) Flips quickly between low and high ✔ marked correct · B) Stays at zero · C) Stays at 12 V · D) Never changes — Explanation: “The computer keeps nudging the mixture rich then lean around ideal.” | `bays/fuel-ignition/specs/inspections.js:29` | ⚠️ Same narrowband assumption as FUL-L-34: a wideband front sensor does not "flip quickly between low and high" (the ECU, not the sensor, dithers the mixture). → **Fix:** Reword to "A narrowband front sensor flips…". _[sev 4]_ |  |  |
| FUL-Q-21 | Q9 [final] “P0420 means…” — A) Catalyst efficiency below threshold ✔ marked correct · B) Brake pad worn · C) Tire pressure low · D) Oil pressure low — Explanation: “The converter is not cleaning well enough.” | `bays/fuel-ignition/specs/inspections.js:30` | ✅ |  |  |
| FUL-Q-22 | Q10 [final] “The check-engine light is on. What should you do first?” — A) Read the stored fault codes and then test ✔ marked correct · B) Ignore it · C) Replace the converter · D) Add oil — Explanation: “Codes point you toward the system to test.” | `bays/fuel-ignition/specs/inspections.js:31` | ⚠️ Good answer, but the question hides the most important triage: a flashing check-engine light means severe misfire (converter damage/fire risk) – stop driving; also check the gas cap. → **Fix:** Add a note in the explanation. _[sev 4]_ |  |  |

## Safety callouts (7)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| FUL-S-01 | “Safety: exhaust parts get extremely hot, and exhaust gas contains carbon monoxide. Never run an engine in a closed garage and let the exhaust cool before you touch it.” | `bays/fuel-ignition/stations/03-emissions-and-check-engine.html:24` | ✅ |  |  |
| FUL-S-02 | “stoich: ['Ideal (stoichiometric)', 'Just enough air to burn all the fuel. This is what the engine computer aims for, so the catalytic converter can clean the exhaust.'],” | `bays/fuel-ignition/rigs/afr-rig.js:11` | ✅ |  |  |
| FUL-S-03 | “const bars = [['Power', pw, 'var(--accent)'], ['Fuel economy', ec, 'var(--good)'], ['Carbon monoxide (CO)', em.co, 'var(--bad)'], ['Unburned fuel (HC)', em.hc, 'var(--bad)'], ['Nitrogen oxides (NOx)', em.nox, 'var(--bad)']];” | `bays/fuel-ignition/rigs/afr-rig.js:58` | ✅ |  |  |
| FUL-S-04 | “: st.adv > 36 ? 'Spark is early and the burn fights the piston, wasting torque.' : 'Good timing: the pressure peak lands just after top dead centre, where it pushes the piston best.';” | `bays/fuel-ignition/rigs/spark-rig.js:90` | ✅ |  |  |
| FUL-S-M1 | “MISSING: gasoline is flammable and fuel systems are pressurised (3–5 bar port injection, 100–350 bar direct injection). Relieve pressure, no sparks/flames, disconnect the battery before opening fuel lines; fuel under pressure can penetrate skin.” | `bays/fuel-ignition/stations/02-spark-and-injection.html:14` | ❌ The injection station never mentions fire or pressure hazards. → **Fix:** Add a Safety callout to Station 2. _[sev 2]_ |  |  |
| FUL-S-M2 | “MISSING: ignition secondary voltage is 20–40 kV – do not touch plug leads or coils with the engine running (shock; also hazard to people with pacemakers).” | `bays/fuel-ignition/stations/02-spark-and-injection.html:14` | ⚠️ The spark-timing exercise implies a live ignition system with no warning. → **Fix:** Add to the Station 2 safety callout. _[sev 2]_ |  |  |
| FUL-S-M3 | “MISSING: a flashing check-engine light means severe misfire that can overheat and ignite the catalytic converter – stop driving; do not park a hot converter over dry grass.” | `bays/fuel-ignition/stations/03-emissions-and-check-engine.html:24` | ⚠️ Check-engine station says nothing about a flashing light. → **Fix:** Add to Station 3 safety callout. _[sev 2]_ |  |  |

## Glossary (20)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| FUL-G-01 | **air-fuel-ratio**: “How many parts of air mix with one part of fuel, by weight. Gasoline engines aim for about 14.7 to 1.” | `bays/fuel-ignition/specs/glossary.js:3` | ✅ |  |  |
| FUL-G-02 | **stoichiometric**: “The perfect mixture with just enough air to burn all the fuel. For gasoline it is 14.7 parts air to 1 part fuel.” | `bays/fuel-ignition/specs/glossary.js:4` | ✅ |  |  |
| FUL-G-03 | **lambda**: “The air-fuel ratio divided by 14.7. Lambda 1.00 is ideal, below 1 is rich, above 1 is lean.” | `bays/fuel-ignition/specs/glossary.js:5` | ✅ |  |  |
| FUL-G-04 | **rich**: “More fuel than the air can burn. It makes more power but wastes fuel and makes smoke and carbon monoxide.” | `bays/fuel-ignition/specs/glossary.js:6` | ✅ |  |  |
| FUL-G-05 | **lean**: “More air than the fuel needs. It can save fuel but burns hotter and can misfire if too lean.” | `bays/fuel-ignition/specs/glossary.js:7` | ✅ |  |  |
| FUL-G-06 | **misfire**: “When a cylinder fails to burn its mixture properly. The engine stumbles or shakes.” | `bays/fuel-ignition/specs/glossary.js:8` | ✅ |  |  |
| FUL-G-07 | **fuel-injector**: “An electric valve that sprays a measured amount of fuel into the engine.” | `bays/fuel-ignition/specs/glossary.js:9` | ✅ |  |  |
| FUL-G-08 | **pulse-width**: “How long (in milliseconds) the injector stays open for each squirt. Longer means more fuel.” | `bays/fuel-ignition/specs/glossary.js:10` | ✅ |  |  |
| FUL-G-09 | **ignition-timing**: “When the spark fires, measured in degrees of crankshaft rotation before the piston reaches the top.” | `bays/fuel-ignition/specs/glossary.js:11` | ✅ |  |  |
| FUL-G-10 | **btdc**: “Before top dead centre. A spark at 30° BTDC fires while the piston is still 30° of crank rotation from the top.” | `bays/fuel-ignition/specs/glossary.js:12` | ✅ |  |  |
| FUL-G-11 | **knock**: “A metallic pinging when the fuel lights itself early from heat and pressure. It can damage the engine.” | `bays/fuel-ignition/specs/glossary.js:13` | ✅ |  |  |
| FUL-G-12 | **octane**: “A fuel rating for how well it resists knock. Higher numbers resist knock better.” | `bays/fuel-ignition/specs/glossary.js:14` | ✅ |  |  |
| FUL-G-13 | **oxygen-sensor**: “A sensor in the exhaust that measures leftover oxygen so the computer can tell if the mixture is rich or lean.” | `bays/fuel-ignition/specs/glossary.js:15` | ✅ |  |  |
| FUL-G-14 | **catalytic-converter**: “A part in the exhaust with special metals that turn harmful gases into carbon dioxide, water and nitrogen.” | `bays/fuel-ignition/specs/glossary.js:16` | ✅ |  |  |
| FUL-G-15 | **check-engine-light**: “A dashboard warning lamp (also called the MIL) that comes on when the computer finds an emissions or engine fault.” | `bays/fuel-ignition/specs/glossary.js:17` | ✅ |  |  |
| FUL-G-16 | **fault-code**: “A code like P0420 stored by the computer to say which system has a problem. It points to where to look, not the exact broken part.” | `bays/fuel-ignition/specs/glossary.js:18` | ✅ |  |  |
| FUL-G-17 | **vacuum-leak**: “Unmetered air sneaking into the engine after the airflow sensor, making the mixture lean.” | `bays/fuel-ignition/specs/glossary.js:19` | ✅ |  |  |
| FUL-G-18 | **nox**: “Nitrogen oxides. Smog-forming gases made when combustion is very hot.” | `bays/fuel-ignition/specs/glossary.js:20` | ✅ |  |  |
| FUL-G-19 | **hc**: “Hydrocarbons. Unburned fuel leaving the exhaust.” | `bays/fuel-ignition/specs/glossary.js:21` | ✅ |  |  |
| FUL-G-20 | **co**: “Carbon monoxide. A poisonous gas made when there is not enough air to burn the fuel completely.” | `bays/fuel-ignition/specs/glossary.js:22` | ✅ |  |  |

## Worked-number checks (run against the real modules)

- AFR 14.7 → λ 1.00; AFR 12.8 → best power (λ 0.87); AFR 16.2 → best economy (λ 1.10) ✅ matches textbook ranges.
- 500 cc, full load: 510 mg air, 34.7 mg fuel, 11.2 ms pulse, cycle at 6000 rpm = 20 ms → duty 56 % ✅.
- Octane 91 knock limit 34° BTDC; 93 → 36°; MBT 30° (fixed).
- DTC titles P0171/P0133/P0420 match SAE J2012 generic definitions ✅.

