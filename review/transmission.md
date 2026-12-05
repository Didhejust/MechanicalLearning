# Transmission — review sheet (TRN)

**Live pages:** `/MechanicalLearning/bays/transmission/index.html`  
`/MechanicalLearning/bays/transmission/stations/01-gears-and-ratios.html`  
`/MechanicalLearning/bays/transmission/stations/02-the-gearbox.html`  
`/MechanicalLearning/bays/transmission/stations/03-clutch-and-converter.html`  
`/MechanicalLearning/bays/transmission/stations/04-final-inspection.html`

**Items:** 137 (✅ 127 · ⚠️ 9 · ❌ 1). **Model assumptions:** Ideal gear trains with 97 % efficiency per pair, a 5-speed 3.6/2.1/1.4/1.0/0.8 gearbox with 3.9 final drive, parabolic engine torque (200 N·m at 3500 rpm), friction-clutch capacity μ F r n, torque converter 2:1 at stall falling linearly to 1:1 at speed ratio 0.85.

How to mark: write ✅ (correct), ❌ (wrong), or ✏️ (needs edit) in the *Reviewer mark* column and a note if you like. The *Your check* column is the AI reviewer's opinion, not a ruling.

## Lesson claims (67)

### Station 1: Gears and ratios

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TRN-L-01 | “Big idea Gears trade speed for twisting force. A big driven gear turns slowly with lots of torque, a small one turns fast with less. Power stays the same.” | `bays/transmission/stations/01-gears-and-ratios.html:14` | ✅ |  |  |
| TRN-L-02 | “A gear is a wheel with teeth. When two gears mesh, the first (the driver) turns the second (the driven gear) the other way round.” | `bays/transmission/stations/01-gears-and-ratios.html:20` | ✅ |  |  |
| TRN-L-03 | “The gear ratio is the driven teeth divided by the driver teeth. With 12 teeth driving 24, the ratio is 2: the output turns half as fast, but with about twice the torque.” | `bays/transmission/stations/01-gears-and-ratios.html:21` | ✅ |  |  |
| TRN-L-04 | “Think of a bicycle. A low gear lets you climb a hill with little effort, but you pedal a lot. A high gear is fast on the flat but hard to start.” | `bays/transmission/stations/01-gears-and-ratios.html:22` | ⚠️ Same low-gear/high-ratio wording issue as TRN-Q-04. → **Fix:** Add "(a big ratio)". _[sev 5]_ |  |  |
| TRN-L-05 | “The catch: power (torque × speed) does not grow. You trade one for the other, and lose a little to friction. Check the power readout.” | `bays/transmission/stations/01-gears-and-ratios.html:23` | ✅ |  |  |
| TRN-L-06 | “Try it: give the driven gear more teeth and watch the output speed fall while the torque rises. Spin speed is shown in rpm.” | `bays/transmission/stations/01-gears-and-ratios.html:24` | ✅ |  |  |
| TRN-L-07 | “Try it on the Workbench: the Gear Ratio Calculator shows engine speed in every gear for a real tire size and axle ratio.” | `bays/transmission/stations/01-gears-and-ratios.html:25` | ✅ |  |  |
| TRN-L-08 | “Ratio = driven teeth ÷ driver teeth = ÷ =” | `bays/transmission/stations/01-gears-and-ratios.html:30` | ✅ |  |  |
| TRN-L-09 | “Output speed = input speed ÷ ratio = ÷ = rpm” | `bays/transmission/stations/01-gears-and-ratios.html:31` | ✅ |  |  |
| TRN-L-10 | “Output torque = input torque × ratio × 0.97 = × × 0.97 = N·m” | `bays/transmission/stations/01-gears-and-ratios.html:32` | ✅ |  |  |
| TRN-L-11 | “Power = torque × angular speed: W in, W out (3% lost as friction).” | `bays/transmission/stations/01-gears-and-ratios.html:33` | ✅ |  |  |
| TRN-L-12 | “Gear ratio = driven teeth ÷ driver teeth.” | `bays/transmission/stations/01-gears-and-ratios.html:37` | ✅ |  |  |
| TRN-L-13 | “A ratio above 1 slows the output and multiplies torque.” | `bays/transmission/stations/01-gears-and-ratios.html:38` | ✅ |  |  |
| TRN-L-14 | “A ratio below 1 speeds it up with less torque.” | `bays/transmission/stations/01-gears-and-ratios.html:39` | ✅ |  |  |
| TRN-L-15 | “Gears trade speed for torque; they do not create power.” | `bays/transmission/stations/01-gears-and-ratios.html:40` | ✅ |  |  |

### Station 2: The gearbox

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TRN-L-16 | “Big idea An engine only makes good power in a middle range of speeds. A gearbox changes the ratio so the engine can stay there while the car goes from crawling to cruising.” | `bays/transmission/stations/02-the-gearbox.html:14` | ✅ |  |  |
| TRN-L-17 | “The transmission (gearbox) holds several gear pairs. The engine's torque is strongest in the middle of its rev range and falls off at both ends.” | `bays/transmission/stations/02-the-gearbox.html:20` | ✅ |  |  |
| TRN-L-18 | “Low gears (1st, 2nd) have a big ratio: lots of force at the wheels for pulling away and climbing hills, but a low top speed.” | `bays/transmission/stations/02-the-gearbox.html:22` | ✅ |  |  |
| TRN-L-19 | “High gears (4th, 5th) have a small ratio: the engine turns slowly at high road speed, saving fuel.” | `bays/transmission/stations/02-the-gearbox.html:23` | ✅ |  |  |
| TRN-L-20 | “After the gearbox, the final drive adds one more fixed ratio. Ratios multiply: gearbox ratio × final drive.” | `bays/transmission/stations/02-the-gearbox.html:25` | ✅ |  |  |
| TRN-L-21 | “Two limits to watch: the redline (too many revs) and lugging (too few). The chart shows the engine rpm for each gear at every road speed.” | `bays/transmission/stations/02-the-gearbox.html:26` | ✅ |  |  |
| TRN-L-22 | “Press Floor it in 1st gear. Shift up before the rev limiter hits.” | `bays/transmission/stations/02-the-gearbox.html:28` | ✅ |  |  |
| TRN-L-23 | “Back to a standstill, then try starting in 5th gear. Why is it so slow?” | `bays/transmission/stations/02-the-gearbox.html:29` | ✅ |  |  |
| TRN-L-24 | “Total ratio = gearbox ratio × final drive = × 3.9 =” | `bays/transmission/stations/02-the-gearbox.html:34` | ✅ |  |  |
| TRN-L-25 | “Force at the wheels = engine torque × total ratio × 0.9 ÷ tire radius= N·m × × 0.9 ÷ 0.3 m = N” | `bays/transmission/stations/02-the-gearbox.html:35` | ✅ |  |  |
| TRN-L-26 | “Road speed = engine speed in rad/s ÷ total ratio × tire radius.” | `bays/transmission/stations/02-the-gearbox.html:36` | ✅ |  |  |
| TRN-L-27 | “Acceleration = (wheel force − drag) ÷ mass (1300 kg).” | `bays/transmission/stations/02-the-gearbox.html:37` | ✅ |  |  |
| TRN-L-28 | “A gearbox lets the engine stay in its good rpm range at different road speeds.” | `bays/transmission/stations/02-the-gearbox.html:41` | ✅ |  |  |
| TRN-L-29 | “Low gears give lots of wheel force; high gears give low engine rpm at speed.” | `bays/transmission/stations/02-the-gearbox.html:42` | ✅ |  |  |
| TRN-L-30 | “Shift up before the redline and down before the engine starts lugging.” | `bays/transmission/stations/02-the-gearbox.html:43` | ✅ |  |  |
| TRN-L-31 | “Ratios multiply: gearbox ratio × final drive.” | `bays/transmission/stations/02-the-gearbox.html:44` | ✅ |  |  |

### Station 3: Clutch and converter

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TRN-L-32 | “Big idea To pull away smoothly, something has to let the engine keep turning while the wheels are still. A manual car uses a slipping friction clutch; an automatic uses oil in a torque converter.” | `bays/transmission/stations/03-clutch-and-converter.html:14` | ✅ |  |  |
| TRN-L-33 | “An engine never stops turning while you drive, but the wheels must be able to stand still. The clutch sits between them.” | `bays/transmission/stations/03-clutch-and-converter.html:20` | ✅ |  |  |
| TRN-L-34 | “A friction plate on the gearbox shaft is clamped against the engine's flywheel by a spring. Press the pedal and the plates part: no drive. Release it and they grip.” | `bays/transmission/stations/03-clutch-and-converter.html:22` | ✅ |  |  |
| TRN-L-35 | “In between, the plates slip: they rub at different speeds, pass torque and make heat. Release it too fast at low revs and the engine can stall.” | `bays/transmission/stations/03-clutch-and-converter.html:23` | ✅ |  |  |
| TRN-L-36 | “An automatic uses a torque converter. A pump wheel on the engine flings oil at a turbine wheel on the gearbox. No parts touch. At a standstill it can double the engine torque, and as the turbine catches up the multiplication fades to 1:1.” | `bays/transmission/stations/03-clutch-and-converter.html:25` | ⚠️ Explains the converter as a pump and a turbine only. Pump + turbine alone is a fluid coupling and cannot multiply torque; the multiplication comes from the stator (reactor) that redirects the returning oil. A beginner will conclude that two fans facing each other double torque. → **Fix:** Add "A third wheel, the stator, redirects the oil so that the turbine gets extra push – that is where the torque multiplication comes from." _[sev 4]_ |  |  |
| TRN-L-37 | “Manual mode, car speed 0, engagement at 30%: watch the heat.” | `bays/transmission/stations/03-clutch-and-converter.html:27` | ✅ |  |  |
| TRN-L-38 | “Drop the revs to 700 and set engagement to 100%: stall!” | `bays/transmission/stations/03-clutch-and-converter.html:28` | ✅ |  |  |
| TRN-L-39 | “Switch to the torque converter and compare torque multiplication at 0 and 30 km/h.” | `bays/transmission/stations/03-clutch-and-converter.html:29` | ✅ |  |  |
| TRN-L-40 | “Clutch capacity = μ × clamp force × radius × 2 friction faces = N·m (at the current engagement)” | `bays/transmission/stations/03-clutch-and-converter.html:34` | ✅ |  |  |
| TRN-L-41 | “Torque passed = the smaller of capacity and engine torque ( N·m)” | `bays/transmission/stations/03-clutch-and-converter.html:35` | ✅ |  |  |
| TRN-L-42 | “Heat power = torque passed × slip speed = N·m × rad/s = W” | `bays/transmission/stations/03-clutch-and-converter.html:36` | ✅ |  |  |
| TRN-L-43 | “Torque converter: output torque = engine torque × torque ratio (2.0 at stall, falling to 1.0 at a speed ratio of 0.85).” | `bays/transmission/stations/03-clutch-and-converter.html:37` | ✅ |  |  |
| TRN-L-44 | “A clutch connects and disconnects the engine from the gearbox using friction.” | `bays/transmission/stations/03-clutch-and-converter.html:41` | ✅ |  |  |
| TRN-L-45 | “A slipping clutch passes torque but turns energy into heat.” | `bays/transmission/stations/03-clutch-and-converter.html:42` | ✅ |  |  |
| TRN-L-46 | “Engaging a clutch at very low revs can stall the engine.” | `bays/transmission/stations/03-clutch-and-converter.html:43` | ✅ |  |  |
| TRN-L-47 | “A torque converter uses oil instead of plates, and multiplies torque at low speed.” | `bays/transmission/stations/03-clutch-and-converter.html:44` | ✅ |  |  |

### Station 4: Final inspection

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TRN-L-48 | “Big idea Show what you know. Ten questions from every station. Score 8 or more to pass and earn the badge on the bay overview.” | `bays/transmission/stations/04-final-inspection.html:14` | ✅ |  |  |
| TRN-L-49 | “★ Passed inspection” | `bays/transmission/stations/04-final-inspection.html:15` | ✅ |  |  |

### Transmissions

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TRN-L-50 | “An engine only works well over a narrow range of speeds, but a car must crawl, cruise and climb. The transmission solves that with gears. Four short stations with interactive demos and a quick inspection (quiz) after each.” | `bays/transmission/index.html:14` | ✅ |  |  |

### clutch-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TRN-L-51 | “Engine stall! The clutch is fully engaged while the car is stopped and the engine is at low revs, so the engine cannot keep turning. Raise the revs or ease the clutch in slowly.” | `bays/transmission/rigs/clutch-rig.js:77` | ✅ |  |  |
| TRN-L-52 | “Pedal down: the plates are apart, so no torque reaches the gearbox. This is how you change gear or sit still in gear.” | `bays/transmission/rigs/clutch-rig.js:78` | ✅ |  |  |
| TRN-L-53 | “Clutch locked: both sides turn together, no slip, no heat, and all the engine torque passes through.” | `bays/transmission/rigs/clutch-rig.js:79` | ✅ |  |  |
| TRN-L-54 | “Slipping: the plates rub at different speeds, passing ${Math.round(c.passed)} N·m and turning ${(c.heatW / 1000).toFixed(1)} kW into heat. That is how you pull away smoothly, but do not slip it for long.” | `bays/transmission/rigs/clutch-rig.js:80` | ✅ |  |  |
| TRN-L-55 | “Near stall: the pump spins but the turbine barely moves. The converter multiplies engine torque by about ${tr.toFixed(1)}×, so the car pulls away without a clutch pedal.” | `bays/transmission/rigs/clutch-rig.js:86` | ✅ |  |  |
| TRN-L-56 | “Torque multiplication is fading (${tr.toFixed(2)}×) as the turbine speeds up.” | `bays/transmission/rigs/clutch-rig.js:87` | ✅ |  |  |
| TRN-L-57 | “Coupling point: the turbine nearly matches the pump, torque is 1:1 and efficiency is high. Many converters then lock up with a small clutch.” | `bays/transmission/rigs/clutch-rig.js:87` | ✅ |  |  |

### gear-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TRN-L-58 | “Two meshing gears. The left gear is the driver and the right gear is driven. Teeth counts decide the output speed and torque.” | `bays/transmission/rigs/gear-rig.js:25` | ✅ |  |  |
| TRN-L-59 | “The driven gear is bigger, so it turns ${ratio.toFixed(1)} times slower but pushes about ${ratio.toFixed(1)} times harder. Good for climbing and pulling away.” | `bays/transmission/rigs/gear-rig.js:73` | ✅ |  |  |
| TRN-L-60 | “The driven gear is smaller, so it turns ${(1 / ratio).toFixed(1)} times faster with less torque. Good for cruising at speed.” | `bays/transmission/rigs/gear-rig.js:74` | ✅ |  |  |
| TRN-L-61 | “The spinning is slowed down so you can watch it.” | `bays/transmission/rigs/gear-rig.js:84` | ✅ |  |  |

### gearbox-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TRN-L-62 | “Car dashboard with an engine rpm gauge, a speedometer, the current gear, and a chart of engine rpm against road speed for each gear.” | `bays/transmission/rigs/gearbox-rig.js:27` | ✅ |  |  |
| TRN-L-63 | “Engine rpm against road speed, one line per gear” | `bays/transmission/rigs/gearbox-rig.js:40` | ✅ |  |  |
| TRN-L-64 | “Rev limiter: the engine is at its redline and power is cut. Shift up!” | `bays/transmission/rigs/gearbox-rig.js:101` | ✅ |  |  |
| TRN-L-65 | “Engine lugging: the gear is too tall for this speed, so power is weak. Shift down.” | `bays/transmission/rigs/gearbox-rig.js:102` | ✅ |  |  |
| TRN-L-66 | “In the engine\'s sweet spot: good torque and room to rev.” | `bays/transmission/rigs/gearbox-rig.js:104` | ✅ |  |  |
| TRN-L-67 | “Floor it from a standstill, shift up before the redline, and see how quickly you reach 100 km/h. Try starting in 5th gear!” | `bays/transmission/rigs/gearbox-rig.js:105` | ✅ |  |  |

## Formulas and constants (22)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TRN-F-01 | `G` — g = 9.80665. | `bays/transmission/rigs/physics.js:2` | ✅ |  |  |
| TRN-F-02 | `TAU` — τ = 2π. | `bays/transmission/rigs/physics.js:3` | ✅ |  |  |
| TRN-F-03 | `rpmToRadS` — ω = rpm × 2π/60 ✓. | `bays/transmission/rigs/physics.js:5` | ✅ |  |  |
| TRN-F-04 | `radSToRpm` — rpm = ω × 60/2π ✓. | `bays/transmission/rigs/physics.js:6` | ✅ |  |  |
| TRN-F-05 | `msToKmh` — km/h = m/s × 3.6 ✓. | `bays/transmission/rigs/physics.js:7` | ✅ |  |  |
| TRN-F-06 | `kmhToMs` — m/s = km/h ÷ 3.6 ✓. | `bays/transmission/rigs/physics.js:8` | ✅ |  |  |
| TRN-F-07 | `gearRatio` — Ratio = driven ÷ driver ✓. | `bays/transmission/rigs/physics.js:12` | ✅ |  |  |
| TRN-F-08 | `outputRpm` — n_out = n_in ÷ ratio ✓. | `bays/transmission/rigs/physics.js:13` | ✅ |  |  |
| TRN-F-09 | `outputTorque` — T_out = T_in × ratio × 0.97 ✓ (1–3 % loss per mesh). | `bays/transmission/rigs/physics.js:14` | ✅ |  |  |
| TRN-F-10 | `overallRatio` — Overall ratio = product ✓. | `bays/transmission/rigs/physics.js:16` | ✅ |  |  |
| TRN-F-11 | `power` — P = T ω ✓. | `bays/transmission/rigs/physics.js:18` | ✅ |  |  |
| TRN-F-12 | `CAR` — Car: gears 3.6/2.1/1.4/1.0/0.8, final 3.9, tire radius 0.3 m, 1300 kg, redline 6500, idle 800, drivetrain efficiency 0.9, C_dA 0.8 m², C_rr 0.012. Realistic mid-size petrol car (C_dA a bit high; typical 0.6–0.7). | `bays/transmission/rigs/physics.js:21` | ✅ |  |  |
| TRN-F-13 | `engineTorque` — T(rpm) = max(40, 200(1 − 0.6 ((rpm − 3500)/3500)²)) N·m (see flag). | `bays/transmission/rigs/physics.js:34` | ⚠️ Torque curve 200·(1 − 0.6x²) gives 129 N·m at 800 rpm and 112 N·m at the 6500 rpm redline, so the engine would still make 56 % of its peak torque at idle: high; real idle full-throttle torque ≈ 40–60 % of peak and falls steeply above peak power. Acceptable simplification (peak power 92 kW at 5500 rpm ✓). → **Fix:** Label "typical shape". _[sev 4]_ |  |  |
| TRN-F-14 | `speedFromRpm` — v = rpm ÷ (gear × final) × 2π r/60. | `bays/transmission/rigs/physics.js:38` | ✅ |  |  |
| TRN-F-15 | `rpmFromSpeed` — Inverse. | `bays/transmission/rigs/physics.js:40` | ✅ |  |  |
| TRN-F-16 | `wheelForce` — F = T × gear × final × 0.9 ÷ r ✓. | `bays/transmission/rigs/physics.js:42` | ✅ |  |  |
| TRN-F-17 | `resistance` — Drag = ½ ρ C_dA v² + C_rr m g (aerodynamic + rolling). | `bays/transmission/rigs/physics.js:44` | ✅ |  |  |
| TRN-F-18 | `driveStep` — Time step: engine torque by rpm, limiter at 6500, lugging < 1200 rpm halves torque, coasting engine braking torque −(20 + 0.01 rpm). Heuristic. | `bays/transmission/rigs/physics.js:51` | ⚠️ Drive model ignores rotational inertia of the engine/wheels (≈ 5–10 % in low gears) and clutch slip during upshifts. → **Fix:** Label simplified. _[sev 5]_ |  |  |
| TRN-F-19 | `clutchCapacity` — Clutch capacity = μ F r_mean × faces, μ 0.35, r 0.1 m, 2 faces ✓ standard. | `bays/transmission/rigs/physics.js:68` | ✅ |  |  |
| TRN-F-20 | `clutchState` — Slip = engine − plate rpm; locked if slip < 30 rpm and capacity ≥ engine torque; heat = passed torque × slip speed ✓; stalls if engagement > 90 %, plate < 300 rpm, engine < 1000 rpm. | `bays/transmission/rigs/physics.js:73` | ✅ |  |  |
| TRN-F-21 | `converterTorqueRatio` — Converter torque ratio = 2 − sr/0.85 up to 0.85, then 1 ✓ (stall ratio 1.8–2.5 typical). | `bays/transmission/rigs/physics.js:84` | ✅ |  |  |
| TRN-F-22 | `converterEfficiency` — Efficiency = sr × torque ratio ✓ (output power ÷ input power). At sr 0.85 = 85 % ✓. | `bays/transmission/rigs/physics.js:85` | ✅ |  |  |

## Defaults and presets (7)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TRN-D-02 | `const st = { mode: 'clutch', rpm: 2500, kmh: 0, eng: 0.3, a1: 0, a2: 0 };` | `bays/transmission/rigs/clutch-rig.js:38` | ✅ Clutch demo: 2500 rpm, 0 km/h, 30 % engagement. |  |  |
| TRN-D-03 | `const sRpm = createSlider({ label: 'Engine speed', min: 700, max: 6000, step: 100, value: st.rpm, unit: 'rpm' });` | `bays/transmission/rigs/clutch-rig.js:46` | ✅ 700–6000 rpm. |  |  |
| TRN-D-04 | `const sSpd = createSlider({ label: 'Car speed (in 1st gear)', min: 0, max: 40, step: 1, value: st.kmh, unit: 'km/h' });` | `bays/transmission/rigs/clutch-rig.js:47` | ✅ 0–40 km/h in 1st gear. |  |  |
| TRN-D-05 | `const sEng = createSlider({ label: 'Clutch engagement (pedal released)', min: 0, max: 100, step: 5, value: st.eng * 100, unit: '%',` | `bays/transmission/rigs/clutch-rig.js:48` | ✅ 0–100 % engagement. |  |  |
| TRN-D-08 | `const st = { n1: 12, n2: 24, rpm: 120, torque: 40, th1: 0 };` | `bays/transmission/rigs/gear-rig.js:27` | ✅ 12 → 24 teeth, 120 rpm, 40 N·m. |  |  |
| TRN-D-11 | `export const G = 9.80665;` | `bays/transmission/rigs/physics.js:2` | ✅ 9.80665. |  |  |
| TRN-D-13 | `export const CAR = { gears: [3.6, 2.1, 1.4, 1.0, 0.8], finalDrive: 3.9, tireRadiusM: 0.3, massKg: 1300, redlineRpm: 6500, idleRpm: 800, driveEfficiency: 0.9, cdA: 0.8, // drag coefficient × frontal area (m²) rollingCoeff: 0.012, };` | `bays/transmission/rigs/physics.js:21` | ✅ Gear table realistic (1st 14.0:1 overall, 5th 3.1:1; 100 km/h in 5th = 2760 rpm ✓; 1st at redline = 52 km/h ✓). |  |  |

## Quizzes (inspections) (22)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TRN-Q-01 | Q1 [gears] “A 12-tooth gear drives a 36-tooth gear. What is the gear ratio?” — A) 1/3 · B) 1 · C) 3 ✔ marked correct · D) 36 — Explanation: “Ratio = driven teeth ÷ driver teeth = 36 ÷ 12 = 3.” | `bays/transmission/specs/inspections.js:4` | ✅ |  |  |
| TRN-Q-02 | Q2 [gears] “With that 3:1 ratio, the output gear turns…” — A) 3 times faster with 3 times less torque · B) 3 times slower with about 3 times more torque ✔ marked correct · C) At the same speed · D) Twice as fast — Explanation: “A ratio above 1 trades speed for torque.” | `bays/transmission/specs/inspections.js:5` | ✅ |  |  |
| TRN-Q-03 | Q3 [gears] “True or false: gears can make more power than they receive.” — A) True · B) False ✔ marked correct — Explanation: “Gears trade speed for torque. Power out is the same as power in, minus a little lost to friction.” | `bays/transmission/specs/inspections.js:6` | ✅ |  |  |
| TRN-Q-04 | Q4 [gears] “You want a bicycle to climb a steep hill with less effort. Choose…” — A) A high ratio (big driven gear) ✔ marked correct · B) A very low ratio · C) No gears · D) A smaller wheel — Explanation: “A big ratio multiplies your push, though you pedal more turns per metre.” | `bays/transmission/specs/inspections.js:7` | ⚠️ Wording clash: "choose a high ratio" but the lesson says a bicycle uses a "low gear" to climb. High ratio (driven/driver) = low gear in everyday language. → **Fix:** Say "a low gear (big ratio)". _[sev 5]_ |  |  |
| TRN-Q-05 | Q1 [gearbox] “Why does a car need several gears?” — A) To look sporty · B) So the engine can stay in its best rpm range at different speeds ✔ marked correct · C) To save oil · D) Because wheels are heavy — Explanation: “Engines only work well over a range of rpm, so we change the ratio as the car speeds up.” | `bays/transmission/specs/inspections.js:10` | ✅ |  |  |
| TRN-Q-06 | Q2 [gearbox] “Which gear gives the most force at the wheels?” — A) 1st gear ✔ marked correct · B) 3rd gear · C) 5th gear · D) All the same — Explanation: “The lowest gear has the biggest ratio, so the most torque to the wheels.” | `bays/transmission/specs/inspections.js:11` | ✅ |  |  |
| TRN-Q-07 | Q3 [gearbox] “You are at 6500 rpm, the redline, in 2nd gear. What should you do?” — A) Stay there · B) Shift to a higher gear ✔ marked correct · C) Shift to 1st · D) Turn off the engine — Explanation: “A higher gear lowers the engine rpm for the same road speed.” | `bays/transmission/specs/inspections.js:12` | ✅ |  |  |
| TRN-Q-08 | Q4 [gearbox] “True or false: a high gear is good for pulling away from a standstill.” — A) True · B) False ✔ marked correct — Explanation: “A high gear gives little wheel force, so the engine strains. Start in a low gear.” | `bays/transmission/specs/inspections.js:13` | ✅ |  |  |
| TRN-Q-09 | Q1 [clutch] “What does the clutch do?” — A) Cools the engine · B) Connects and disconnects engine power to the gearbox ✔ marked correct · C) Makes power · D) Steers the car — Explanation: “It lets you pull away smoothly and change gears.” | `bays/transmission/specs/inspections.js:16` | ✅ |  |  |
| TRN-Q-10 | Q2 [clutch] “A slipping clutch is…” — A) Passing torque with the plates spinning at different speeds, making heat ✔ marked correct · B) Perfectly efficient · C) Disconnected · D) Frozen — Explanation: “Sliding friction turns energy into heat, which is why you should not slip a clutch for long.” | `bays/transmission/specs/inspections.js:17` | ✅ |  |  |
| TRN-Q-11 | Q3 [clutch] “What replaces the clutch in an automatic car?” — A) A bigger engine · B) A torque converter ✔ marked correct · C) A chain · D) Nothing — Explanation: “Oil in the converter carries the drive without plates touching.” | `bays/transmission/specs/inspections.js:18` | ✅ |  |  |
| TRN-Q-12 | Q4 [clutch] “True or false: a torque converter multiplies torque when the car starts moving from a stop.” — A) True ✔ marked correct · B) False — Explanation: “At stall it can double the torque, then it settles to about 1:1 as the turbine catches up.” | `bays/transmission/specs/inspections.js:19` | ✅ |  |  |
| TRN-Q-13 | Q1 [final] “Gear ratio is…” — A) Driver ÷ driven teeth · B) Driven ÷ driver teeth ✔ marked correct · C) Teeth × teeth · D) Speed × torque — Explanation: “Driven teeth ÷ driver teeth.” | `bays/transmission/specs/inspections.js:22` | ✅ |  |  |
| TRN-Q-14 | Q2 [final] “A ratio of 4 gives output speed that is…” — A) 4× faster · B) 4× slower ✔ marked correct · C) The same · D) 16× slower — Explanation: “Output rpm = input rpm ÷ ratio.” | `bays/transmission/specs/inspections.js:23` | ✅ |  |  |
| TRN-Q-15 | Q3 [final] “True or false: gears give you free power.” — A) True · B) False ✔ marked correct — Explanation: “They only trade speed for torque.” | `bays/transmission/specs/inspections.js:24` | ✅ |  |  |
| TRN-Q-16 | Q4 [final] “Which gear is best for climbing a steep hill from a stop?” — A) 1st ✔ marked correct · B) 5th · C) Neutral · D) Reverse — Explanation: “Low gear means more wheel force.” | `bays/transmission/specs/inspections.js:25` | ✅ |  |  |
| TRN-Q-17 | Q5 [final] “The redline is…” — A) A safety limit on engine speed ✔ marked correct · B) A fuel level · C) A tire mark · D) A gear ratio — Explanation: “Past it, the engine can be damaged.” | `bays/transmission/specs/inspections.js:26` | ✅ |  |  |
| TRN-Q-18 | Q6 [final] “Highway cruising is usually in a high gear because…” — A) It keeps engine rpm low at high road speed ✔ marked correct · B) It adds torque · C) It cools the tires · D) It is required by law — Explanation: “A low ratio spins the engine slower for the same road speed.” | `bays/transmission/specs/inspections.js:27` | ✅ |  |  |
| TRN-Q-19 | Q7 [final] “The part that smooths pulling away in a manual car is the…” — A) Clutch ✔ marked correct · B) Radiator · C) Alternator · D) Tire — Explanation: “Partly engaging it lets the plates slip and speed up gradually.” | `bays/transmission/specs/inspections.js:28` | ✅ |  |  |
| TRN-Q-20 | Q8 [final] “Slipping a clutch creates…” — A) Heat ✔ marked correct · B) Extra power · C) More fuel · D) Cold — Explanation: “Friction between sliding surfaces makes heat.” | `bays/transmission/specs/inspections.js:29` | ✅ |  |  |
| TRN-Q-21 | Q9 [final] “Automatic cars usually use a…” — A) Torque converter ✔ marked correct · B) Brake drum · C) Radiator · D) Alternator — Explanation: “A fluid coupling with no clutch pedal.” | `bays/transmission/specs/inspections.js:30` | ⚠️ Explanation "A fluid coupling with no clutch pedal" – a fluid coupling does not multiply torque, a torque converter does (TRN-Q-22 says it doubles torque). Contradicts itself; also many modern automatics are dual-clutch or CVT, not torque-converter. → **Fix:** "A torque converter (a fluid coupling with a stator)…" and "usually" for converters. _[sev 4]_ |  |  |
| TRN-Q-22 | Q10 [final] “True or false: a torque converter can double torque at a standstill.” — A) True ✔ marked correct · B) False — Explanation: “About 2 times at stall, 1 times at coupling.” | `bays/transmission/specs/inspections.js:31` | ✅ |  |  |

## Safety callouts (2)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TRN-S-M1 | “MISSING: no safety callout in the bay. Never work near the driveline with the engine running or the vehicle in gear; apply the parking brake and chock the wheels; support the car on stands (not a jack); clutch pressure plates and diaphragm springs store energy; old clutch linings may contain asbestos dust.” | `bays/transmission/stations/03-clutch-and-converter.html:14` | ❌ Transmission/clutch work is a major source of crushing injuries; the bay (4 stations) has no safety note. → **Fix:** Add Safety callouts to Stations 2 and 3. _[sev 2]_ |  |  |
| TRN-S-M2 | “MISSING: automatic-transmission fluid is hot (> 90 °C) and checked with the engine running (see Maintenance); the "start in 5th gear" and slipping-clutch exercises should state that doing it on a real car overheats and wears the clutch.” | `bays/transmission/stations/02-the-gearbox.html:29` | ⚠️ Exercise invites real-world misuse; no caution. → **Fix:** Add a line to Stations 2 and 3. _[sev 2]_ |  |  |

## Glossary (17)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TRN-G-01 | **gear**: “A wheel with teeth around its edge. Two gears with meshing teeth pass spinning motion from one to the other.” | `bays/transmission/specs/glossary.js:3` | ✅ |  |  |
| TRN-G-02 | **gear-ratio**: “Driven gear teeth divided by driver gear teeth. A ratio of 3 means the output turns 3 times slower but with 3 times the twisting force.” | `bays/transmission/specs/glossary.js:4` | ✅ |  |  |
| TRN-G-03 | **torque**: “A twisting force, measured in newton-metres (N·m). It is what turns a wheel or a bolt.” | `bays/transmission/specs/glossary.js:5` | ✅ |  |  |
| TRN-G-04 | **rpm**: “Revolutions per minute: how many full turns something makes each minute.” | `bays/transmission/specs/glossary.js:6` | ✅ |  |  |
| TRN-G-05 | **power**: “How fast work is done. For spinning things, power = torque × rotation speed. Gears can trade torque for speed but cannot make more power.” | `bays/transmission/specs/glossary.js:7` | ✅ |  |  |
| TRN-G-06 | **transmission**: “The gearbox between the engine and the wheels. It lets the engine run at a good speed whatever the car speed.” | `bays/transmission/specs/glossary.js:8` | ✅ |  |  |
| TRN-G-07 | **final-drive**: “The last gear pair between the gearbox and the wheels. It adds a fixed extra ratio in every gear.” | `bays/transmission/specs/glossary.js:9` | ✅ |  |  |
| TRN-G-08 | **engine-torque**: “The twisting force the engine makes. It changes with engine rpm and is strongest in the middle of the rev range.” | `bays/transmission/specs/glossary.js:10` | ✅ |  |  |
| TRN-G-09 | **redline**: “The highest engine speed that is safe to use. Past it the engine can be damaged, so a rev limiter cuts power.” | `bays/transmission/specs/glossary.js:11` | ✅ |  |  |
| TRN-G-10 | **lugging**: “Running the engine at very low rpm in too high a gear. It shakes, strains and has little power.” | `bays/transmission/specs/glossary.js:12` | ✅ |  |  |
| TRN-G-11 | **clutch**: “A friction connection between the engine and the gearbox. Pressing the pedal separates the plates so you can change gear or stop.” | `bays/transmission/specs/glossary.js:13` | ✅ |  |  |
| TRN-G-12 | **friction-plate**: “A disc with friction lining on both sides. The clutch clamps it between the flywheel and the pressure plate.” | `bays/transmission/specs/glossary.js:14` | ✅ |  |  |
| TRN-G-13 | **slip**: “When the two sides of a clutch spin at different speeds while rubbing. Slipping makes heat.” | `bays/transmission/specs/glossary.js:15` | ✅ |  |  |
| TRN-G-14 | **stall**: “When the engine is slowed so much by the load that it stops running.” | `bays/transmission/specs/glossary.js:16` | ✅ |  |  |
| TRN-G-15 | **torque-converter**: “A fluid coupling used in automatic cars. Oil flung by a pump wheel spins a turbine wheel, with no plates touching.” | `bays/transmission/specs/glossary.js:17` | ⚠️ Glossary: "A fluid coupling … no plates touching" – again omits the stator; "no plates touching" also ignores the lock-up clutch inside most converters. → **Fix:** "…with a stator that multiplies torque; most lock up with a small clutch at cruise". _[sev 4]_ |  |  |
| TRN-G-16 | **automatic**: “A transmission that chooses gears for you, usually with a torque converter instead of a clutch pedal.” | `bays/transmission/specs/glossary.js:18` | ⚠️ "automatic … usually with a torque converter" fine, but CVTs and dual-clutch automatics are common and use no (or a different) converter. → **Fix:** Optional mention. _[sev 5]_ |  |  |
| TRN-G-17 | **flywheel**: “A heavy disc on the engine that smooths its pulses and gives the clutch something to grip.” | `bays/transmission/specs/glossary.js:19` | ✅ |  |  |

## Worked-number checks (run against the real modules)

- Overall ratios: 1st 14.04, 2nd 8.19, 3rd 5.46, 4th 3.90, 5th 3.12. At 100 km/h in 5th: 884 wheel rpm × 3.12 = 2759 rpm ✅. 1st at 6500 rpm = 52 km/h ✅.
- Engine: 200 N·m at 3500; 92.6 kW (124 hp) at 5500 rpm ✅ plausible 2.0 L.
- Wheel force in 1st at 3500 rpm: 200 × 14.04 × 0.9 ÷ 0.3 = 8.4 kN ✅ (≈ 0.65 g on 1300 kg before drag).
- Clutch capacity at full engagement 4000 N: 0.35 × 4000 × 0.1 × 2 = 280 N·m ≥ 200 ✅ locks. Converter: 2.0 at 0, 1.53 at sr 0.4, 1.0 at ≥ 0.85 ✅.
- Quiz arithmetic: 36/12 = 3 ✅; ratio 4 → ÷4 ✅.

