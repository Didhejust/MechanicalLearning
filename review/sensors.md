# Sensors — review sheet (SEN)

**Live pages:** `/MechanicalLearning/bays/sensors/index.html`  
`/MechanicalLearning/bays/sensors/stations/01-sensors-and-signals.html`  
`/MechanicalLearning/bays/sensors/stations/02-closed-loop-fuel.html`  
`/MechanicalLearning/bays/sensors/stations/03-live-data-detective.html`  
`/MechanicalLearning/bays/sensors/stations/04-final-inspection.html`

**Items:** 169 (✅ 161 · ⚠️ 8 · ❌ 0). **Model assumptions:** Voltage-divider sensor models (NTC thermistor R25 = 2252 Ω, β = 3500 K, 2490 Ω pull-up; linear TPS/MAP; √-law MAF), valid window 0.2–4.8 V, airflow for a 2.0 L engine at 85 % VE, simple STFT/LTFT controller with ±25 % limit, scripted live-data scenarios.

How to mark: write ✅ (correct), ❌ (wrong), or ✏️ (needs edit) in the *Reviewer mark* column and a note if you like. The *Your check* column is the AI reviewer's opinion, not a ruling.

## Lesson claims (58)

### Station 1: Sensors and signals

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SEN-L-01 | “Big idea The engine computer cannot feel heat or pressure. It reads voltages. Each sensor turns a real quantity into a voltage between about 0.5 and 4.5 volts, and anything outside the valid window tells the computer something is wrong with the wiring.” | `bays/sensors/stations/01-sensors-and-signals.html:14` | ⚠️ Says sensor signals sit "between about 0.5 and 4.5 volts" while the valid window used everywhere else (SEN-L-06, SEN-Q-15) is 0.2–4.8 V. Both are true (normal operating span vs diagnostic limits) but the page does not say so. → **Fix:** Add "(normal readings; the computer’s fault limits are slightly wider, about 0.2–4.8 V)". _[sev 5]_ |  |  |
| SEN-L-02 | “A sensor turns something physical into an electrical signal. The engine computer gives most sensors a steady 5 volt reference. The sensor and a fixed resistor form a voltage divider, and the middle voltage is the signal.” | `bays/sensors/stations/01-sensors-and-signals.html:20` | ✅ |  |  |
| SEN-L-03 | “The coolant sensor is a thermistor: its resistance falls as it gets hot, so the voltage falls.” | `bays/sensors/stations/01-sensors-and-signals.html:22` | ✅ |  |  |
| SEN-L-04 | “The throttle position sensor is a potentiometer: the voltage rises as the throttle opens.” | `bays/sensors/stations/01-sensors-and-signals.html:23` | ✅ |  |  |
| SEN-L-05 | “The manifold pressure sensor and the airflow sensor turn pressure and airflow into voltages.” | `bays/sensors/stations/01-sensors-and-signals.html:24` | ✅ |  |  |
| SEN-L-06 | “A real reading always lands inside the valid window, about 0.2 to 4.8 volts. A broken wire (open circuit) pushes the signal to 5 volts, and a short to ground pulls it to 0 volts. Both are outside the window, so the computer ignores the sensor and stores a code. A corroded connector adds resistance, which gives a wrong but believable reading, often with no code at all.” | `bays/sensors/stations/01-sensors-and-signals.html:26` | ✅ |  |  |
| SEN-L-07 | “Try it: pick a sensor, move the real value, then add each wiring fault and read the computer's conclusion.” | `bays/sensors/stations/01-sensors-and-signals.html:27` | ✅ |  |  |
| SEN-L-08 | “Voltage divider: signal = 5 V × Rsensor ÷ (Rsensor + Rfixed)” | `bays/sensors/stations/01-sensors-and-signals.html:33` | ✅ |  |  |
| SEN-L-09 | “Now the signal is 0 V, which the computer converts back to –.” | `bays/sensors/stations/01-sensors-and-signals.html:34` | ✅ |  |  |
| SEN-L-10 | “Valid window: 0.2 V to 4.8 V. Outside it the computer assumes a wiring fault: –.” | `bays/sensors/stations/01-sensors-and-signals.html:35` | ✅ |  |  |
| SEN-L-11 | “Sensors turn heat, position, pressure and airflow into voltages.” | `bays/sensors/stations/01-sensors-and-signals.html:39` | ✅ |  |  |
| SEN-L-12 | “A valid signal sits inside about 0.2 to 4.8 volts.” | `bays/sensors/stations/01-sensors-and-signals.html:40` | ✅ |  |  |
| SEN-L-13 | “An open circuit reads 5 volts and a short to ground reads 0 volts. Both set a code.” | `bays/sensors/stations/01-sensors-and-signals.html:41` | ✅ |  |  |
| SEN-L-14 | “A corroded connector can give a wrong but believable reading with no code.” | `bays/sensors/stations/01-sensors-and-signals.html:42` | ✅ |  |  |

### Station 2: Closed-loop fuel control

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SEN-L-15 | “Big idea The computer measures the exhaust with the oxygen sensor and keeps adjusting the fuel to hold the mixture ideal. How hard it has to adjust, the fuel trim, is a powerful clue to what is wrong.” | `bays/sensors/stations/02-closed-loop-fuel.html:14` | ✅ |  |  |
| SEN-L-16 | “In closed loop the computer calculates fuel from the airflow sensor, then checks the result with the front oxygen sensor. If the exhaust is lean it adds fuel, and if it is rich it removes fuel. That correction is the fuel trim, shown as a percentage.” | `bays/sensors/stations/02-closed-loop-fuel.html:20` | ✅ |  |  |
| SEN-L-17 | “Short-term trim reacts within seconds. Long-term trim slowly learns the average, so the short-term trim can swing back toward zero. In open loop (on a cold engine, or when a sensor fails) the computer ignores the oxygen sensor.” | `bays/sensors/stations/02-closed-loop-fuel.html:21` | ✅ |  |  |
| SEN-L-18 | “Different faults leave different fingerprints:” | `bays/sensors/stations/02-closed-loop-fuel.html:22` | ✅ |  |  |
| SEN-L-19 | “Vacuum leak: adds a steady amount of unmetered air. That is a big share of the small airflow at idle but a small share at cruise, so trims are high at idle and drop at higher rpm.” | `bays/sensors/stations/02-closed-loop-fuel.html:24` | ✅ |  |  |
| SEN-L-20 | “Dirty airflow sensor: reads a fixed percentage low, so the trims are about the same at every speed.” | `bays/sensors/stations/02-closed-loop-fuel.html:25` | ⚠️ "Dirty airflow sensor reads a fixed percentage low, trims about the same at every speed" – a contaminated hot-wire usually under-reads more at low flow and the pattern varies; idealised. → **Fix:** Add "roughly". _[sev 4]_ |  |  |
| SEN-L-21 | “Weak fuel pump: gets worse with load.” | `bays/sensors/stations/02-closed-loop-fuel.html:26` | ✅ |  |  |
| SEN-L-22 | “Leaking injector: adds fuel, so the trims go negative.” | `bays/sensors/stations/02-closed-loop-fuel.html:27` | ✅ |  |  |
| SEN-L-23 | “If the needed correction is beyond about ±25%, the trims run out of range and the computer stores a lean or rich code.” | `bays/sensors/stations/02-closed-loop-fuel.html:29` | ⚠️ "Beyond about ±25 %" – the actual limit is calibration-specific (typically ±20–35 %, codes set after a delay and for ≥ 1 trip). → **Fix:** Say "typically". _[sev 5]_ |  |  |
| SEN-L-24 | “Try it: pick a fault, then compare idle with cruise. Use the skip button to see where the trims end up.” | `bays/sensors/stations/02-closed-loop-fuel.html:30` | ✅ |  |  |
| SEN-L-25 | “True air ÷ (measured air × fuel delivered) − 1 = the trim the computer needs. Now: 0%.” | `bays/sensors/stations/02-closed-loop-fuel.html:35` | ✅ |  |  |
| SEN-L-26 | “A vacuum leak of 0 g/s at 0 g/s of metered air is 0% extra air.” | `bays/sensors/stations/02-closed-loop-fuel.html:36` | ✅ |  |  |
| SEN-L-27 | “Total trim = short-term + long-term = 0%. Beyond ±25% the computer cannot correct and sets a code.” | `bays/sensors/stations/02-closed-loop-fuel.html:37` | ✅ |  |  |
| SEN-L-28 | “The computer adds or removes fuel to keep the mixture ideal. That correction is the fuel trim.” | `bays/sensors/stations/02-closed-loop-fuel.html:41` | ✅ |  |  |
| SEN-L-29 | “Short-term trim is quick. Long-term trim learns the average.” | `bays/sensors/stations/02-closed-loop-fuel.html:42` | ✅ |  |  |
| SEN-L-30 | “High trims at idle that fade at cruise point to a vacuum leak. The same trim everywhere points to a sensor or fuel problem.” | `bays/sensors/stations/02-closed-loop-fuel.html:43` | ✅ |  |  |
| SEN-L-31 | “Past about ±25% the trims run out and a code is stored.” | `bays/sensors/stations/02-closed-loop-fuel.html:44` | ✅ |  |  |

### Station 3: Live-data detective

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SEN-L-32 | “Big idea A scan tool can show what the computer sees while the engine runs. A good technician compares each reading with what is normal and looks for the pattern that gives the fault away.” | `bays/sensors/stations/03-live-data-detective.html:14` | ✅ |  |  |
| SEN-L-33 | “Live data shows the readings the computer is using right now. Each item is a PID: engine speed, coolant temperature, manifold pressure, airflow, throttle position, fuel trims, oxygen sensor, fuel pressure and more.” | `bays/sensors/stations/03-live-data-detective.html:20` | ✅ |  |  |
| SEN-L-34 | “One reading rarely tells the story. Look at the pattern: compare the readings with the normal ranges, check whether they change between idle and cruise, and ask whether they make sense together. For example, airflow should rise as the throttle opens and the manifold pressure rises, so an airflow sensor that disagrees with them is suspect.” | `bays/sensors/stations/03-live-data-detective.html:21` | ✅ |  |  |
| SEN-L-35 | “Try it: start with the healthy reference car so you know what normal looks like. Then pick each faulty car, switch between idle, cruise and acceleration, and choose your diagnosis.” | `bays/sensors/stations/03-live-data-detective.html:22` | ✅ |  |  |
| SEN-L-36 | “Live data shows what the computer sees. Compare it with normal ranges.” | `bays/sensors/stations/03-live-data-detective.html:29` | ✅ |  |  |
| SEN-L-37 | “Check more than one driving condition. Some faults appear at idle only, or only under load.” | `bays/sensors/stations/03-live-data-detective.html:30` | ✅ |  |  |
| SEN-L-38 | “Look for the pattern across readings, not one number.” | `bays/sensors/stations/03-live-data-detective.html:31` | ✅ |  |  |
| SEN-L-39 | “A healthy reference shows you what normal looks like.” | `bays/sensors/stations/03-live-data-detective.html:32` | ✅ |  |  |

### Station 4: Final inspection

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SEN-L-40 | “Big idea Show what you know. Ten questions from every station. Score 8 or more to pass and earn the badge on the bay overview.” | `bays/sensors/stations/04-final-inspection.html:14` | ✅ |  |  |
| SEN-L-41 | “★ Passed inspection” | `bays/sensors/stations/04-final-inspection.html:15` | ✅ |  |  |

### Sensors & Engine Computers

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SEN-L-42 | “A modern engine runs on information: sensors tell the computer what is happening, and the computer decides how much fuel and spark to give. Three short stations with interactive demos and a quick inspection (quiz) after each. It helps to know air and fuel from the Fuel, Ignition & Emissions bay, and this bay pairs well with Diagnostics.” | `bays/sensors/index.html:14` | ✅ |  |  |

### live-data-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SEN-L-43 | “Tip: switch between idle, cruise and acceleration. Some faults only show in one condition.” | `bays/sensors/rigs/live-data-rig.js:26` | ✅ |  |  |

### physics.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SEN-L-44 | “A thermistor: its resistance falls as it gets hot, so the voltage falls.” | `bays/sensors/rigs/physics.js:17` | ✅ |  |  |
| SEN-L-45 | “A potentiometer on the throttle shaft: the wiper moves, so the voltage rises as the throttle opens.” | `bays/sensors/rigs/physics.js:18` | ✅ |  |  |
| SEN-L-46 | “A small chip that bends with pressure. Higher pressure (less vacuum) gives higher voltage.” | `bays/sensors/rigs/physics.js:19` | ✅ |  |  |
| SEN-L-47 | “A heated wire in the intake. More air cools it faster, so more current is needed, which is turned into a voltage.” | `bays/sensors/rigs/physics.js:20` | ✅ |  |  |
| SEN-L-48 | “Out of range: the mixture stays LEAN. Code P0171.” | `bays/sensors/rigs/physics.js:76` | ✅ |  |  |
| SEN-L-49 | “Out of range: the mixture stays RICH. Code P0172.” | `bays/sensors/rigs/physics.js:76` | ✅ |  |  |
| SEN-L-50 | “Working hard: the computer is compensating for a fault. No code yet, but the trims are a clue.” | `bays/sensors/rigs/physics.js:77` | ✅ |  |  |
| SEN-L-51 | “Healthy: the trims are small and the mixture is ideal.” | `bays/sensors/rigs/physics.js:78` | ✅ |  |  |

### sensor-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SEN-L-52 | “Left: a wiring diagram with a 5 volt supply, a fixed resistor and a sensor forming a voltage divider, with the signal wire going to the computer. Right: a chart of signal voltage against the measured quantity with the valid window shaded.” | `bays/sensors/rigs/sensor-rig.js:11` | ✅ |  |  |
| SEN-L-53 | “An open circuit lets the computer's pull-up push the signal to 5 V, which is outside the valid window, so it stores ${r.code} and ignores the sensor.” | `bays/sensors/rigs/sensor-rig.js:66` | ✅ |  |  |
| SEN-L-54 | “A short to ground drags the signal to 0 V, which is outside the valid window, so it stores ${r.code} and ignores the sensor.” | `bays/sensors/rigs/sensor-rig.js:67` | ✅ |  |  |
| SEN-L-55 | “A corroded connector adds resistance and shifts the signal.${off \|\| ' The reading is only a little off here.'} Wiring faults like this are hard to find from codes alone.” | `bays/sensors/rigs/sensor-rig.js:68` | ✅ |  |  |

### trim-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SEN-L-56 | “Top: the engine with airflow sensor, injectors, exhaust and oxygen sensor, and a feedback loop to the computer. Bottom: a chart of short-term and long-term fuel trim over time, with the 10 percent and 25 percent limits marked.” | `bays/sensors/rigs/trim-rig.js:12` | ✅ |  |  |
| SEN-L-57 | “Time runs fast: 1 second here is 10 seconds of driving.” | `bays/sensors/rigs/trim-rig.js:34` | ✅ |  |  |
| SEN-L-58 | “Air through the sensor: ${P.airFlowGps(st.rpm, st.load).toFixed(1)} g/s” | `bays/sensors/rigs/trim-rig.js:49` | ✅ |  |  |

## Formulas and constants (32)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SEN-F-01 | `V_REF` — V_ref 5 V; fault window 0.2–4.8 V. | `bays/sensors/rigs/physics.js:4` | ✅ |  |  |
| SEN-F-02 | `thermistorOhms` — R_NTC = R25 exp[β (1/T − 1/298.15)], R25 = 2252 Ω, β = 3500 K ✓ typical for GM-style ECT (≈ 185 Ω at 100 °C: model gives 190 Ω ✓). | `bays/sensors/rigs/physics.js:6` | ✅ |  |  |
| SEN-F-03 | `ectVoltage` — V = 5 × R_NTC/(R_NTC + 2490) (thermistor to ground, 2.49 kΩ pull-up) ✓ standard ECU divider. 90 °C ≈ 0.4 V, 25 °C ≈ 2.4 V. | `bays/sensors/rigs/physics.js:7` | ✅ |  |  |
| SEN-F-04 | `ectFromVoltage` — Inverse of the above. | `bays/sensors/rigs/physics.js:8` | ✅ |  |  |
| SEN-F-05 | `tpsVoltage` — TPS V = 0.5 + 4 × pct ✓ (0.5–4.5 V). | `bays/sensors/rigs/physics.js:9` | ✅ |  |  |
| SEN-F-06 | `tpsFromVoltage` — Inverse. | `bays/sensors/rigs/physics.js:10` | ✅ |  |  |
| SEN-F-07 | `mapVoltage` — MAP V = 0.5 + 4 (kPa − 20)/85 (20–105 kPa) ✓ typical 1-bar sensor. | `bays/sensors/rigs/physics.js:11` | ✅ |  |  |
| SEN-F-08 | `mapFromVoltage` — Inverse. | `bays/sensors/rigs/physics.js:12` | ✅ |  |  |
| SEN-F-09 | `mafVoltage` — MAF V = 0.8 + 3.7 √(g/s ÷ 250) (King’s-law style) ✓ idle 3 g/s = 1.2 V (typical 1.0–1.5 V). | `bays/sensors/rigs/physics.js:13` | ✅ |  |  |
| SEN-F-10 | `mafFromVoltage` — Inverse. | `bays/sensors/rigs/physics.js:14` | ✅ |  |  |
| SEN-F-11 | `SENSORS` — Sensor table (ECT −30…120 °C, TPS, MAP 20–105 kPa, MAF 0–250 g/s) with DTCs P0117/P0118 (ECT low/high), P0122/P0123 (TPS), P0107/P0108 (MAP), P0102/P0103 (MAF) – titles match J2012 ✅. | `bays/sensors/rigs/physics.js:16` | ✅ |  |  |
| SEN-F-12 | `FAULTS` — Fault modes: ok, open, ground, drift. | `bays/sensors/rigs/physics.js:22` | ✅ |  |  |
| SEN-F-13 | `sensorState` — Open → 5 V, ground → 0 V, drift: ECT +1200 Ω, others × 0.88; status low/high outside 0.2–4.8 V; ECU value from inverse; code per sensor ✓. | `bays/sensors/rigs/physics.js:24` | ✅ |  |  |
| SEN-F-14 | `airFlowGps` — ṁ_air = rpm/120 × 2.0 L × 1.2 g/L × 0.85 × load: 800 rpm, 22 % → 3.0 g/s ✓ (idle 2.0 L typical 2.5–4 g/s). | `bays/sensors/rigs/physics.js:40` | ✅ |  |  |
| SEN-F-15 | `STOICH` — Stoichiometric 14.7. | `bays/sensors/rigs/physics.js:41` | ✅ |  |  |
| SEN-F-16 | `TRIM_LIMIT` — Trim limit ±25 %. | `bays/sensors/rigs/physics.js:42` | ✅ |  |  |
| SEN-F-17 | `FUEL_FAULTS` — Faults: vacuum, MAF dirty, injector, pump. | `bays/sensors/rigs/physics.js:43` | ✅ |  |  |
| SEN-F-18 | `MAF_READS` — MAF under-reads to 85 %, injector +8 %, pump delivers 87 %. | `bays/sensors/rigs/physics.js:50` | ✅ |  |  |
| SEN-F-19 | `requiredTrimPct` — Trim needed = true air ÷ (measured air × delivery × extra) − 1. Vacuum leak 0.7 g/s at idle 3 g/s = +23 % ✓ consistent with Q-06; at cruise 14.9 g/s = +4.7 % ✓. | `bays/sensors/rigs/physics.js:52` | ✅ |  |  |
| SEN-F-20 | `clampTrim` — clamp ±25 %. | `bays/sensors/rigs/physics.js:61` | ✅ |  |  |
| SEN-F-21 | `initialTrims` — Initial trims 0. | `bays/sensors/rigs/physics.js:62` | ✅ |  |  |
| SEN-F-22 | `stepTrims` — STFT integrates error at 0.9/s; 8 %/s of STFT migrates to LTFT. Controller toy-model, qualitatively right (short-term returns toward 0 as long-term learns). | `bays/sensors/rigs/physics.js:64` | ✅ |  |  |
| SEN-F-23 | `totalTrim` — Total = STFT + LTFT. | `bays/sensors/rigs/physics.js:71` | ✅ |  |  |
| SEN-F-24 | `residualPct` — Residual = required − total. | `bays/sensors/rigs/physics.js:73` | ✅ |  |  |
| SEN-F-25 | `trimStatus` — See flag. | `bays/sensors/rigs/physics.js:74` | ⚠️ DTC logic sets P0171/P0172 when the residual error > 3 % once trims saturate at ±25 %; real systems set the code from the trim value itself crossing a threshold for a time, not from a residual. → **Fix:** Label simplified. _[sev 4]_ |  |  |
| SEN-F-26 | `o2Volts` — Front O2: stuck 0.12 V if lean, 0.82 V if rich, else switching 0.05–0.85 V. | `bays/sensors/rigs/physics.js:81` | ✅ |  |  |
| SEN-F-27 | `settleTrims` — Settles trims for tests. | `bays/sensors/rigs/physics.js:87` | ✅ |  |  |
| SEN-F-28 | `CONDITIONS` — Conditions: idle, cruise 2500 rpm, accelerating. | `bays/sensors/rigs/physics.js:92` | ✅ |  |  |
| SEN-F-29 | `normalRange` — Normal range lookup. | `bays/sensors/rigs/physics.js:94` | ✅ |  |  |
| SEN-F-30 | `flagPid` — Flag low/high/ok. | `bays/sensors/rigs/physics.js:98` | ✅ |  |  |
| SEN-F-31 | `flagsFor` — Flags per scenario. | `bays/sensors/rigs/physics.js:103` | ✅ |  |  |
| SEN-F-32 | `abnormal` — Abnormal list. | `bays/sensors/rigs/physics.js:108` | ✅ |  |  |

## Defaults and presets (13)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SEN-D-01 | `export const V_REF = 5, V_LOW = 0.2, V_HIGH = 4.8; // the computer treats anything outside this window as a wiring fault` | `bays/sensors/rigs/physics.js:4` | ✅ 5 V reference, 0.2–4.8 V window. |  |  |
| SEN-D-02 | `const R25 = 2252, BETA = 3500, R_PULLUP = 2490;` | `bays/sensors/rigs/physics.js:5` | ✅ R25 2252 Ω, β 3500, pull-up 2490 Ω – realistic GM-type values. |  |  |
| SEN-D-03 | `export const SENSORS = { ect: { label: 'Coolant temperature sensor (ECT)', short: 'Coolant temperature', unit: '°C', min: -30, max: 120, def: 90, toV: ectVoltage, fromV: ectFromVoltage, low: 'P0117', high: 'P0118', how: 'A thermistor: its resistance falls as it gets hot, so the voltage falls.' }, tps: { label: 'Throttle positio…` | `bays/sensors/rigs/physics.js:16` | ✅ Sensor ranges and default values (ECT 90 °C, TPS 15 %, MAP 35 kPa) plausible at idle. |  |  |
| SEN-D-04 | `export const STOICH = 14.7;` | `bays/sensors/rigs/physics.js:41` | ✅ 14.7. |  |  |
| SEN-D-05 | `export const TRIM_LIMIT = 25;` | `bays/sensors/rigs/physics.js:42` | ✅ ±25 %. |  |  |
| SEN-D-06 | `export const FUEL_FAULTS = { none: { label: 'No fault' }, vacuum: { label: 'Vacuum leak' }, maf: { label: 'Dirty airflow sensor (reads low)' }, injector: { label: 'Leaking injector (extra fuel)' }, pump: { label: 'Weak fuel pump (low pressure)' }, };` | `bays/sensors/rigs/physics.js:43` | ✅ Fault list. |  |  |
| SEN-D-07 | `export const MAF_READS = 0.85, INJECTOR_EXTRA = 0.08, PUMP_DELIVERY = 0.87;` | `bays/sensors/rigs/physics.js:50` | ✅ 85 % / +8 % / 87 %. |  |  |
| SEN-D-08 | `export const CONDITIONS = [{ id: 'idle', label: 'Idle' }, { id: 'cruise', label: 'Cruise 2,500 rpm' }, { id: 'accel', label: 'Accelerating' }];` | `bays/sensors/rigs/physics.js:92` | ✅ Idle, cruise 2500 rpm, accel. |  |  |
| SEN-D-09 | `slider = createSlider({ label: `${s.short} (the real value)`, min: s.min, max: s.max, step, value: st.input, unit: s.unit,` | `bays/sensors/rigs/sensor-rig.js:22` | ✅ Slider spans sensor range. |  |  |
| SEN-D-12 | `const st = { fault: 'none', rpm: 800, load: 0.22, leak: 0.7, trims: P.initialTrims(), t: 0, hist: [] };` | `bays/sensors/rigs/trim-rig.js:14` | ✅ 800 rpm, 22 % load, 0.7 g/s leak. |  |  |
| SEN-D-13 | `const sR = createSlider({ label: 'Engine speed', min: 800, max: 4000, step: 100, value: st.rpm, unit: 'rpm', format: (v) => v.toLocaleString() });` | `bays/sensors/rigs/trim-rig.js:19` | ✅ 800–4000 rpm. |  |  |
| SEN-D-14 | `const sL = createSlider({ label: 'Engine load', min: 0.15, max: 0.8, step: 0.01, value: st.load, format: (v) => `${Math.round(v * 100)}%`,` | `bays/sensors/rigs/trim-rig.js:20` | ✅ 15–80 % load. |  |  |
| SEN-D-15 | `const sK = createSlider({ label: 'Vacuum leak size', min: 0, max: 1.6, step: 0.1, value: st.leak, unit: 'g/s', format: (v) => v.toFixed(1) });` | `bays/sensors/rigs/trim-rig.js:21` | ✅ 0–1.6 g/s leak (a 3–4 mm hose hole ≈ 0.5–1 g/s). |  |  |

## Quizzes (inspections) (22)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SEN-Q-01 | Q1 [sensors] “Why does the computer supply 5 volts to most sensors?” — A) So the sensor has a reference voltage to vary ✔ marked correct · B) To charge the battery · C) To power the starter · D) To warm the sensor up — Explanation: “The sensor changes how much of the 5 volts comes back as its signal.” | `bays/sensors/specs/inspections.js:4` | ✅ |  |  |
| SEN-Q-02 | Q2 [sensors] “A coolant sensor wire breaks. The signal reads 5 volts. What does the computer conclude?” — A) A wiring fault, and it stores a high-input code ✔ marked correct · B) The engine is extremely hot · C) The engine is perfectly fine · D) The battery is dead — Explanation: “Readings outside the valid window (about 0.2 to 4.8 volts) are treated as a fault.” | `bays/sensors/specs/inspections.js:5` | ✅ |  |  |
| SEN-Q-03 | Q3 [sensors] “A corroded connector adds resistance to a sensor circuit. What is most likely?” — A) A wrong but believable reading, perhaps with no code ✔ marked correct · B) An immediate big code · C) No change at all · D) The sensor becomes more accurate — Explanation: “Resistance shifts the signal while keeping it inside the valid window.” | `bays/sensors/specs/inspections.js:6` | ✅ |  |  |
| SEN-Q-04 | Q4 [sensors] “As an engine warms up, the voltage from a thermistor coolant sensor…” — A) Falls ✔ marked correct · B) Rises · C) Stays the same · D) Reverses — Explanation: “The resistance drops as it gets hot, so the divided voltage drops.” | `bays/sensors/specs/inspections.js:7` | ✅ |  |  |
| SEN-Q-05 | Q1 [closed-loop] “What does the computer use to decide whether to add or remove fuel in closed loop?” — A) The front oxygen sensor ✔ marked correct · B) The radio · C) The tire pressure · D) The wipers — Explanation: “The oxygen sensor shows whether the exhaust is rich or lean.” | `bays/sensors/specs/inspections.js:10` | ✅ |  |  |
| SEN-Q-06 | Q2 [closed-loop] “Both fuel trims are +20% at idle and +4% at 2,500 rpm. What is the most likely cause?” — A) A vacuum leak ✔ marked correct · B) A weak fuel pump · C) A dirty airflow sensor · D) A worn tire — Explanation: “A leak adds a steady amount of air, which matters most when the metered airflow is small.” | `bays/sensors/specs/inspections.js:11` | ✅ |  |  |
| SEN-Q-07 | Q3 [closed-loop] “Both trims are about +17% at every speed. What is more likely?” — A) An airflow sensor reading low ✔ marked correct · B) A vacuum leak · C) A leaking injector · D) A stuck thermostat — Explanation: “A fixed percentage error does not change with engine speed.” | `bays/sensors/specs/inspections.js:12` | ✅ |  |  |
| SEN-Q-08 | Q4 [closed-loop] “What is the difference between short-term and long-term trim?” — A) Short-term reacts in seconds, long-term learns slowly ✔ marked correct · B) Short-term is bigger always · C) Long-term is only for diesel · D) They are the same thing — Explanation: “Short-term trims make quick corrections, and long-term trims hold the average.” | `bays/sensors/specs/inspections.js:13` | ✅ |  |  |
| SEN-Q-09 | Q1 [live-data] “What is live data?” — A) Sensor readings shown by the scan tool as the engine runs ✔ marked correct · B) The owner’s manual · C) A list of stored codes only · D) The service history — Explanation: “It shows what the computer sees right now.” | `bays/sensors/specs/inspections.js:16` | ✅ |  |  |
| SEN-Q-10 | Q2 [live-data] “Why look at live data at both idle and cruise?” — A) Some faults show up in only one condition ✔ marked correct · B) To use more fuel · C) Because idle readings are wrong · D) It makes no difference — Explanation: “A vacuum leak, for example, shows at idle and fades at cruise.” | `bays/sensors/specs/inspections.js:17` | ✅ |  |  |
| SEN-Q-11 | Q3 [live-data] “The computer stays in open loop on a warm engine. What should you suspect?” — A) The coolant temperature reading is too low (stuck-open thermostat or bad sensor) ✔ marked correct · B) The tires are worn · C) The horn is broken · D) The windshield is dirty — Explanation: “Closed loop starts only after the engine is warm.” | `bays/sensors/specs/inspections.js:18` | ✅ |  |  |
| SEN-Q-12 | Q4 [live-data] “True or false: normal ranges let you spot a reading that does not make sense.” — A) True ✔ marked correct · B) False — Explanation: “Comparing readings with expected values is the heart of live-data diagnosis.” | `bays/sensors/specs/inspections.js:19` | ✅ |  |  |
| SEN-Q-13 | Q1 [final] “Which sensor tells the computer how far open the throttle is?” — A) TPS ✔ marked correct · B) ECT · C) MAF · D) O2 — Explanation: “The throttle position sensor.” | `bays/sensors/specs/inspections.js:22` | ✅ |  |  |
| SEN-Q-14 | Q2 [final] “A signal that reads 0 volts is probably…” — A) Shorted to ground ✔ marked correct · B) Perfect · C) An open circuit pulled up to 5 volts · D) A drift — Explanation: “A short to ground forces the signal to 0 V.” | `bays/sensors/specs/inspections.js:23` | ⚠️ "A signal that reads 0 V is probably shorted to ground" – a lost 5 V reference or an open sensor ground can also read 0 V (and lost reference affects several sensors at once). → **Fix:** Add "or lost 5 V supply (check other sensors)". _[sev 5]_ |  |  |
| SEN-Q-15 | Q3 [final] “The valid signal window for most sensors is about…” — A) 0.2 to 4.8 volts ✔ marked correct · B) 0 to 12 volts · C) 10 to 15 volts · D) 100 to 200 volts — Explanation: “Outside that window the computer sets a code.” | `bays/sensors/specs/inspections.js:24` | ⚠️ "The valid window for most sensors is about 0.2 to 4.8 V" – maker limits vary (commonly 0.1–0.25 V and 4.75–4.9 V); fine as "about". → **Fix:** Optional. _[sev 5]_ |  |  |
| SEN-Q-16 | Q4 [final] “An airflow sensor reading is too low. What will the computer do?” — A) Add too little fuel until the trims correct it ✔ marked correct · B) Shut the engine off · C) Add too much spark · D) Nothing at all — Explanation: “The oxygen sensor sees a lean mixture and the trims add fuel.” | `bays/sensors/specs/inspections.js:25` | ✅ |  |  |
| SEN-Q-17 | Q5 [final] “Fuel trims of +25% or more can no longer correct a lean condition, so the computer sets…” — A) A lean code such as P0171 ✔ marked correct · B) No code ever · C) A tire code · D) A battery code — Explanation: “The trims have run out of range.” | `bays/sensors/specs/inspections.js:26` | ✅ |  |  |
| SEN-Q-18 | Q6 [final] “A leaking injector gives…” — A) Negative fuel trims ✔ marked correct · B) Positive fuel trims · C) No trim change · D) Higher airflow readings — Explanation: “The computer removes fuel to cancel the extra.” | `bays/sensors/specs/inspections.js:27` | ✅ |  |  |
| SEN-Q-19 | Q7 [final] “Which trim learns slowly?” — A) Long-term ✔ marked correct · B) Short-term · C) Both react instantly · D) Neither learns — Explanation: “The long-term trim holds the average correction.” | `bays/sensors/specs/inspections.js:28` | ✅ |  |  |
| SEN-Q-20 | Q8 [final] “Fuel pressure falls from 330 to 210 kPa as load rises. This points to…” — A) A weak fuel pump or clogged filter ✔ marked correct · B) A vacuum leak · C) A thermostat fault · D) A bad tire — Explanation: “Demand rises with load, and a weak pump cannot keep up.” | `bays/sensors/specs/inspections.js:29` | ✅ |  |  |
| SEN-Q-21 | Q9 [final] “Coolant stays at 62 °C, the computer is in open loop and the heater is weak. What do you suspect?” — A) A thermostat stuck open ✔ marked correct · B) A vacuum leak · C) A weak pump · D) A dirty MAF — Explanation: “The engine never warms up.” | `bays/sensors/specs/inspections.js:30` | ✅ |  |  |
| SEN-Q-22 | Q10 [final] “Why is a healthy reference car useful?” — A) It shows what normal values look like ✔ marked correct · B) It is always faster · C) It never needs fuel · D) It does not use a computer — Explanation: “You need to know normal before you can spot abnormal.” | `bays/sensors/specs/inspections.js:31` | ✅ |  |  |

## Diagnostic data tables (16)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SEN-X-01 | **PIDS.rpm** {"id":"rpm","label":"Engine speed","unit":"rpm","normal":{"idle":[700,850],"cruise":[2400,2600],"accel":[3400,3700]}} | `bays/sensors/specs/pids.js:3` | ✅ |  |  |
| SEN-X-02 | **PIDS.ect** {"id":"ect","label":"Coolant temperature","unit":"°C","normal":[85,100]} | `bays/sensors/specs/pids.js:4` | ✅ |  |  |
| SEN-X-03 | **PIDS.map** {"id":"map","label":"Manifold pressure (MAP)","unit":"kPa","normal":{"idle":[28,42],"cruise":[40,62],"accel":[75,100]}} | `bays/sensors/specs/pids.js:5` | ✅ |  |  |
| SEN-X-04 | **PIDS.maf** {"id":"maf","label":"Airflow (MAF)","unit":"g/s","normal":{"idle":[2.5,3.5],"cruise":[12.5,17],"accel":[33,45]}} | `bays/sensors/specs/pids.js:6` | ✅ |  |  |
| SEN-X-05 | **PIDS.tps** {"id":"tps","label":"Throttle position","unit":"%","normal":{"idle":[8,18],"cruise":[14,26],"accel":[35,70]}} | `bays/sensors/specs/pids.js:7` | ✅ |  |  |
| SEN-X-06 | **PIDS.stft** {"id":"stft","label":"Short-term fuel trim","unit":"%","normal":[-8,8]} | `bays/sensors/specs/pids.js:8` | ✅ |  |  |
| SEN-X-07 | **PIDS.ltft** {"id":"ltft","label":"Long-term fuel trim","unit":"%","normal":[-8,8]} | `bays/sensors/specs/pids.js:9` | ✅ |  |  |
| SEN-X-08 | **PIDS.o2** {"id":"o2","label":"Front oxygen sensor","unit":"","text":"Switching"} | `bays/sensors/specs/pids.js:10` | ⚠️ PID "Front oxygen sensor: Switching" assumes a narrowband sensor; wideband front sensors report an air-fuel ratio/lambda/current that does not "switch" (see FUL-L-34). → **Fix:** Label "(narrowband type)". _[sev 4]_ |  |  |
| SEN-X-09 | **PIDS.loop** {"id":"loop","label":"Fuel control mode","unit":"","text":"Closed loop"} | `bays/sensors/specs/pids.js:11` | ✅ |  |  |
| SEN-X-10 | **PIDS.fuelp** {"id":"fuelp","label":"Fuel rail pressure","unit":"kPa","normal":[340,420]} | `bays/sensors/specs/pids.js:12` | ✅ |  |  |
| SEN-X-11 | **SCENARIOS.healthy** {"id":"healthy","title":"Healthy reference","symptom":"A car with nothing wrong, so you know what normal looks like.","reference":true,"data":{"idle":{"rpm":780,"ect":92,"map":35,"maf":3,"tps":12,"stft":2,"ltft":1,"o2":"Switching","loop":"Closed loop","fuelp":380},"cruise":{"rpm":2500,"ect":92,"map":48,"maf":14.9,"tps":20,"stft":-1,"ltft":1,"o2":"Switching","loop":"Closed loop","fuelp":380},"accel":{"rpm":3500,"ect":93,"map":88,"maf":38.7,"tps":55,"stft":3,"ltft":1,"o2":"Switching","loop":"Closed loop","fuelp":380}},"expect":{"idle":[],"cruise":[],"accel":[]},"options":[],"answer":null,"explain":"All values sit inside their normal ranges. Both fuel trims stay close to zero in every conditio… | `bays/sensors/specs/scenarios.js:5` | ✅ |  |  |
| SEN-X-12 | **SCENARIOS.vacuum** {"id":"vacuum","title":"Rough, surging idle","symptom":"The idle surges and feels rough, but the car drives fine once it is moving. The check-engine light is on.","data":{"idle":{"rpm":920,"ect":91,"map":46,"maf":3.1,"tps":12,"stft":11,"ltft":14,"o2":"Stuck lean","loop":"Closed loop","fuelp":380},"cruise":{"rpm":2500,"ect":92,"map":49,"maf":14.8,"tps":20,"stft":2,"ltft":5,"o2":"Switching","loop":"Closed loop","fuelp":380},"accel":{"rpm":3500,"ect":93,"map":88,"maf":38.6,"tps":55,"stft":1,"ltft":2,"o2":"Switching","loop":"Closed loop","fuelp":380}},"expect":{"idle":["rpm","map","stft","ltft","o2"],"cruise":[],"accel":[]},"options":[{"id":"vacuum","label":"A vacuum leak"},{"id":"maf","label":… | `bays/sensors/specs/scenarios.js:8` | ✅ |  |  |
| SEN-X-13 | **SCENARIOS.thermostat** {"id":"thermostat","title":"Weak heater, poor economy","symptom":"The heater only blows lukewarm air and the fuel economy has dropped. The temperature gauge never gets to the middle.","data":{"idle":{"rpm":780,"ect":62,"map":35,"maf":3,"tps":12,"stft":0,"ltft":3,"o2":"Switching","loop":"Open loop","fuelp":380},"cruise":{"rpm":2500,"ect":62,"map":48,"maf":14.9,"tps":20,"stft":0,"ltft":3,"o2":"Switching","loop":"Open loop","fuelp":380},"accel":{"rpm":3500,"ect":66,"map":88,"maf":38.7,"tps":55,"stft":0,"ltft":3,"o2":"Switching","loop":"Open loop","fuelp":380}},"expect":{"idle":["ect","loop"],"cruise":["ect","loop"],"accel":["ect","loop"]},"options":[{"id":"thermo","label":"A thermostat stuck o… | `bays/sensors/specs/scenarios.js:14` | ✅ |  |  |
| SEN-X-14 | **SCENARIOS.maf** {"id":"maf","title":"Hesitation when accelerating","symptom":"The car hesitates and feels flat. The fuel economy is down but it idles smoothly.","data":{"idle":{"rpm":780,"ect":92,"map":35,"maf":2.4,"tps":12,"stft":9,"ltft":16,"o2":"Switching","loop":"Closed loop","fuelp":380},"cruise":{"rpm":2500,"ect":92,"map":48,"maf":11.9,"tps":20,"stft":9,"ltft":16,"o2":"Switching","loop":"Closed loop","fuelp":380},"accel":{"rpm":3500,"ect":93,"map":88,"maf":31,"tps":55,"stft":10,"ltft":15,"o2":"Switching","loop":"Closed loop","fuelp":380}},"expect":{"idle":["maf","stft","ltft"],"cruise":["maf","stft","ltft"],"accel":["maf","stft","ltft"]},"options":[{"id":"maf","label":"A dirty airflow sensor reading… | `bays/sensors/specs/scenarios.js:11` | ✅ |  |  |
| SEN-X-15 | **SCENARIOS.pump** {"id":"pump","title":"Loses power under load","symptom":"The car runs fine around town but bogs down when you accelerate hard or climb a hill.","data":{"idle":{"rpm":780,"ect":92,"map":35,"maf":3,"tps":12,"stft":5,"ltft":9,"o2":"Switching","loop":"Closed loop","fuelp":330},"cruise":{"rpm":2500,"ect":92,"map":48,"maf":14.9,"tps":20,"stft":9,"ltft":10,"o2":"Switching","loop":"Closed loop","fuelp":290},"accel":{"rpm":3500,"ect":93,"map":88,"maf":38.7,"tps":55,"stft":12,"ltft":13,"o2":"Stuck lean","loop":"Closed loop","fuelp":210}},"expect":{"idle":["fuelp","ltft"],"cruise":["fuelp","stft","ltft"],"accel":["fuelp","stft","ltft","o2"]},"options":[{"id":"pump","label":"A weak fuel pump or clogged… | `bays/sensors/specs/scenarios.js:11` | ✅ |  |  |
| SEN-X-16 | **SCENARIOS.injector** {"id":"injector","title":"Smells of fuel, poor economy","symptom":"There is a raw fuel smell from the exhaust, the economy is poor and the spark plugs look black and sooty.","data":{"idle":{"rpm":780,"ect":92,"map":35,"maf":3,"tps":12,"stft":-4,"ltft":-10,"o2":"Switching","loop":"Closed loop","fuelp":400},"cruise":{"rpm":2500,"ect":92,"map":48,"maf":14.9,"tps":20,"stft":-3,"ltft":-9,"o2":"Switching","loop":"Closed loop","fuelp":400},"accel":{"rpm":3500,"ect":93,"map":88,"maf":38.7,"tps":55,"stft":-2,"ltft":-9,"o2":"Switching","loop":"Closed loop","fuelp":400}},"expect":{"idle":["ltft"],"cruise":["ltft"],"accel":["ltft"]},"options":[{"id":"injector","label":"A leaking injector adding extra f… | `bays/sensors/specs/scenarios.js:11` | ✅ |  |  |

## Safety callouts (5)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SEN-S-01 | “Safety: unplugging sensors or probing connectors on a running engine can be dangerous near belts, fans and hot parts. Switch the ignition off before disconnecting a connector, and use proper back-probes.” | `bays/sensors/stations/01-sensors-and-signals.html:28` | ✅ |  |  |
| SEN-S-02 | “Safety: when you drive a car to check live data, a second person should read the scan tool. Never watch a screen while driving.” | `bays/sensors/stations/03-live-data-detective.html:23` | ✅ |  |  |
| SEN-S-03 | “{ id: 'thermostat', title: 'Weak heater, poor economy', symptom: 'The heater only blows lukewarm air and the fuel economy has dropped. The temperature gauge never gets to the middle.',” | `bays/sensors/specs/scenarios.js:14` | ✅ |  |  |
| SEN-S-04 | “explain: 'The coolant never gets hot enough, so the computer stays in open loop and adds extra fuel. That explains the poor economy, and the cool coolant explains the weak heater. The airflow and fuel readings are all normal, so the fault is in the cooling system.',” | `bays/sensors/specs/scenarios.js:18` | ✅ |  |  |
| SEN-S-M1 | “MISSING: live-data checks need a running engine – park with the parking brake on and wheels chocked, ventilate exhaust (carbon monoxide), keep hands and the scan-tool cable clear of fans and belts.” | `bays/sensors/stations/03-live-data-detective.html:23` | ⚠️ The existing safety note only covers reading the tool while driving. → **Fix:** Add to the Station 3 safety callout. _[sev 2]_ |  |  |

## Glossary (23)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SEN-G-01 | **sensor**: “A device that turns something physical, like temperature or pressure, into an electrical signal the computer can read.” | `bays/sensors/specs/glossary.js:3` | ✅ |  |  |
| SEN-G-02 | **ecu**: “Engine control unit. The computer that reads sensors, decides how much fuel and spark the engine needs, and controls actuators.” | `bays/sensors/specs/glossary.js:4` | ✅ |  |  |
| SEN-G-03 | **actuator**: “A part the computer controls, such as an injector, a fuel pump relay or a cooling fan.” | `bays/sensors/specs/glossary.js:5` | ✅ |  |  |
| SEN-G-04 | **reference-voltage**: “A steady 5 volts the computer supplies to a sensor so the sensor has something to vary.” | `bays/sensors/specs/glossary.js:6` | ✅ |  |  |
| SEN-G-05 | **thermistor**: “A resistor whose resistance changes with temperature. The coolant sensor is usually one.” | `bays/sensors/specs/glossary.js:7` | ✅ |  |  |
| SEN-G-06 | **potentiometer**: “A variable resistor with a sliding contact. The throttle position sensor is one.” | `bays/sensors/specs/glossary.js:8` | ✅ |  |  |
| SEN-G-07 | **voltage-divider**: “Two resistors in series that split a voltage. A sensor and a fixed resistor make a divider whose middle voltage tells the computer what the sensor is reading.” | `bays/sensors/specs/glossary.js:9` | ✅ |  |  |
| SEN-G-08 | **signal-range**: “The window of voltage (about 0.2 to 4.8 volts) that counts as a real reading. Outside it, the computer assumes a wiring fault.” | `bays/sensors/specs/glossary.js:10` | ✅ |  |  |
| SEN-G-09 | **open-circuit**: “A broken wire or connection, so no current can flow. The computer’s pull-up often makes the signal read 5 volts.” | `bays/sensors/specs/glossary.js:11` | ✅ |  |  |
| SEN-G-10 | **short-to-ground**: “A wire that touches ground, forcing its signal down to 0 volts.” | `bays/sensors/specs/glossary.js:12` | ✅ |  |  |
| SEN-G-11 | **high-resistance**: “A bad connection, such as a corroded plug, that adds resistance and shifts the signal without breaking it. It can cause a wrong reading with no code.” | `bays/sensors/specs/glossary.js:13` | ✅ |  |  |
| SEN-G-12 | **maf**: “Mass airflow sensor. It measures how much air enters the engine so the computer can add the right fuel.” | `bays/sensors/specs/glossary.js:14` | ✅ |  |  |
| SEN-G-13 | **map**: “Manifold absolute pressure sensor. It measures the pressure in the intake manifold, which shows engine load.” | `bays/sensors/specs/glossary.js:15` | ✅ |  |  |
| SEN-G-14 | **tps**: “Throttle position sensor. It tells the computer how far open the throttle is.” | `bays/sensors/specs/glossary.js:16` | ✅ |  |  |
| SEN-G-15 | **ect**: “Engine coolant temperature sensor. It tells the computer how hot the engine is.” | `bays/sensors/specs/glossary.js:17` | ✅ |  |  |
| SEN-G-16 | **closed-loop**: “The computer measures the exhaust with the oxygen sensor and keeps adjusting the fuel to hold the mixture ideal.” | `bays/sensors/specs/glossary.js:18` | ✅ |  |  |
| SEN-G-17 | **open-loop**: “The computer ignores the oxygen sensor and uses stored fuel tables. It does this on a cold engine or when a sensor fails.” | `bays/sensors/specs/glossary.js:19` | ✅ |  |  |
| SEN-G-18 | **fuel-trim**: “The extra fuel (plus) or reduced fuel (minus) the computer adds to keep the mixture ideal, shown as a percentage.” | `bays/sensors/specs/glossary.js:20` | ✅ |  |  |
| SEN-G-19 | **stft**: “Short-term fuel trim. A quick adjustment that reacts to the oxygen sensor within seconds.” | `bays/sensors/specs/glossary.js:21` | ✅ |  |  |
| SEN-G-20 | **ltft**: “Long-term fuel trim. A slow learned correction that holds the average of the short-term trim.” | `bays/sensors/specs/glossary.js:22` | ✅ |  |  |
| SEN-G-21 | **pid**: “Parameter ID. One item of live data that a scan tool can show, such as engine speed or coolant temperature.” | `bays/sensors/specs/glossary.js:23` | ✅ |  |  |
| SEN-G-22 | **live-data**: “Sensor readings and computer values shown by a scan tool while the engine runs.” | `bays/sensors/specs/glossary.js:24` | ✅ |  |  |
| SEN-G-23 | **unmetered-air**: “Air that enters the engine without passing through the airflow sensor, for example through a vacuum leak.” | `bays/sensors/specs/glossary.js:25` | ✅ |  |  |

## Worked-number checks (run against the real modules)

- Thermistor: 25 °C → 2252 Ω → 2.36 V; 90 °C ≈ 0.4 V (inside the 0.2–4.8 window ✅); open circuit 5 V → ECT "high input" P0118 ✅; short to ground 0 V → P0117 ✅ (J2012 titles match).
- Airflow model 800 rpm, 22 % load = 3.0 g/s ✅; vacuum leak 0.7 g/s → +23 % trim at idle, ≈ +4.7 % at 2500 rpm/cruise load ✅ (matches the lesson/Q-06).
- Scenario PID values all fall inside normal ranges for the healthy car ✅; thermostat scenario ECT 62 °C → open loop ✅ plausible (closed loop usually starts ≈ 60–70 °C…).

