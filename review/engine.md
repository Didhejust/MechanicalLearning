# Engine — review sheet (ENG)

**Live pages:** `/MechanicalLearning/bays/engine/index.html`  
`/MechanicalLearning/bays/engine/stations/01-four-strokes.html`  
`/MechanicalLearning/bays/engine/stations/02-compression-and-displacement.html`  
`/MechanicalLearning/bays/engine/stations/03-torque-and-horsepower.html`  
`/MechanicalLearning/bays/engine/stations/04-final-inspection.html`

**Items:** 134 (✅ 125 · ⚠️ 8 · ❌ 1). **Model assumptions:** Geometry-only engine model: swept volume, crank-slider piston position, simplified valve timing, hump-shaped torque curves for three engines, knock limit = linear function of US pump octane (AKI).

How to mark: write ✅ (correct), ❌ (wrong), or ✏️ (needs edit) in the *Reviewer mark* column and a note if you like. The *Your check* column is the AI reviewer's opinion, not a ruling.

## Lesson claims (56)

### Station 1: The four strokes

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| ENG-L-01 | “Big idea An engine turns tiny, controlled explosions into spinning motion. Each cylinder repeats four strokes: suck, squeeze, bang, blow.” | `bays/engine/stations/01-four-strokes.html:14` | ✅ |  |  |
| ENG-L-02 | “Inside each cylinder a piston slides up and down. A four-stroke engine repeats these steps:” | `bays/engine/stations/01-four-strokes.html:20` | ✅ |  |  |
| ENG-L-03 | “Intake: the piston moves down and the intake valve lets in air and fuel.” | `bays/engine/stations/01-four-strokes.html:22` | ⚠️ "intake valve lets in air and fuel" holds for port injection; with direct injection (most new cars) only air enters, fuel is injected later. → **Fix:** "lets in air (and fuel, in most engines)". _[sev 5]_ |  |  |
| ENG-L-04 | “Compression: both valves close and the piston squeezes the mixture.” | `bays/engine/stations/01-four-strokes.html:23` | ✅ |  |  |
| ENG-L-05 | “Power: the spark plug lights the mixture. The burning gas shoves the piston down. This is the only stroke that makes power.” | `bays/engine/stations/01-four-strokes.html:24` | ✅ |  |  |
| ENG-L-06 | “Exhaust: the exhaust valve opens and the piston pushes the burned gas out.” | `bays/engine/stations/01-four-strokes.html:25` | ✅ |  |  |
| ENG-L-07 | “The crankshaft turns the piston's up-and-down motion into spinning. The camshaft opens the valves, and it turns at half the crankshaft's speed because it only needs one turn for every full four-stroke cycle.” | `bays/engine/stations/01-four-strokes.html:27` | ✅ |  |  |
| ENG-L-08 | “Try it: drag the crank position slider, or step through each stroke. Notice that both valves are closed while the mixture burns.” | `bays/engine/stations/01-four-strokes.html:28` | ✅ |  |  |
| ENG-L-09 | “One cycle = 4 strokes × 180° = 720°, which is 2 crankshaft turns.” | `bays/engine/stations/01-four-strokes.html:33` | ✅ |  |  |
| ENG-L-10 | “Crank position now: 0° of 720°, so the crank has turned 0.00 times in this cycle.” | `bays/engine/stations/01-four-strokes.html:34` | ✅ |  |  |
| ENG-L-11 | “Piston height above the crank centre: h = r·cos θ + √(L² − r²·sin² θ), with r = half the stroke and L = rod length.” | `bays/engine/stations/01-four-strokes.html:35` | ✅ |  |  |
| ENG-L-12 | “Four strokes: intake, compression, power, exhaust.” | `bays/engine/stations/01-four-strokes.html:39` | ✅ |  |  |
| ENG-L-13 | “Only the power stroke makes power. The others use momentum to keep going.” | `bays/engine/stations/01-four-strokes.html:40` | ✅ |  |  |
| ENG-L-14 | “One four-stroke cycle takes two crankshaft turns (720°).” | `bays/engine/stations/01-four-strokes.html:41` | ✅ |  |  |
| ENG-L-15 | “The camshaft opens the valves at the right moments, turning at half crank speed.” | `bays/engine/stations/01-four-strokes.html:42` | ✅ |  |  |

### Station 2: Compression and displacement

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| ENG-L-16 | “Big idea Engine size (displacement) is how much air it can swallow. Compression ratio is how hard it squeezes that air. More of both means more power, until the fuel starts to knock.” | `bays/engine/stations/02-compression-and-displacement.html:14` | ✅ |  |  |
| ENG-L-17 | “Displacement is the volume the pistons sweep in all cylinders. A wider bore, a longer stroke or more cylinders each make it bigger. A 2.0-litre four-cylinder sweeps about 2,000 cubic centimetres (cc).” | `bays/engine/stations/02-compression-and-displacement.html:20` | ✅ |  |  |
| ENG-L-18 | “The compression ratio compares the cylinder's volume with the piston at the bottom to its volume at the top. Squeezing harder pulls more energy out of each drop of fuel.” | `bays/engine/stations/02-compression-and-displacement.html:21` | ✅ |  |  |
| ENG-L-19 | “But hot, squeezed fuel can light by itself before the spark. That is knock, a pinging sound that can damage the engine. High-octane fuel resists knock, so high-compression engines need it.” | `bays/engine/stations/02-compression-and-displacement.html:22` | ⚠️ Describes knock as fuel that "can light by itself before the spark" – that is pre-ignition. Knock (detonation) is the unburned end-gas igniting spontaneously after the spark has started the flame. Beginners learn the wrong mechanism, and ENG-G-13 repeats it ("burns too early … instead of from the spark"). → **Fix:** "…the last part of the mixture can light by itself after the spark, which causes a pinging shock wave (knock). Lighting before the spark is called pre-ignition." _[sev 1]_ |  |  |
| ENG-L-20 | “Try it: change the sizes, then shrink the combustion chamber to raise the compression ratio. Switch fuels to see the knock limit move.” | `bays/engine/stations/02-compression-and-displacement.html:23` | ✅ |  |  |
| ENG-L-21 | “Try it on the Workbench: the Engine Displacement Calculator works out displacement, piston speed and compression ratio from your own bore and stroke.” | `bays/engine/stations/02-compression-and-displacement.html:24` | ✅ |  |  |
| ENG-L-22 | “One cylinder: V = π/4 × bore² × stroke = 0.7854 × 0² × 0 ÷ 1000 = 0 cc” | `bays/engine/stations/02-compression-and-displacement.html:29` | ✅ |  |  |
| ENG-L-23 | “Engine: 0 cc × 0 cylinders = 0 cc = 0 L” | `bays/engine/stations/02-compression-and-displacement.html:30` | ✅ |  |  |
| ENG-L-24 | “Compression ratio = (swept + chamber) ÷ chamber = (0 + 0) ÷ 0 = 0 : 1” | `bays/engine/stations/02-compression-and-displacement.html:31` | ✅ |  |  |
| ENG-L-25 | “Displacement = swept volume of all cylinders.” | `bays/engine/stations/02-compression-and-displacement.html:35` | ✅ |  |  |
| ENG-L-26 | “Bigger bore, longer stroke or more cylinders all mean more displacement.” | `bays/engine/stations/02-compression-and-displacement.html:36` | ✅ |  |  |
| ENG-L-27 | “Compression ratio = (swept + chamber) ÷ chamber.” | `bays/engine/stations/02-compression-and-displacement.html:37` | ✅ |  |  |
| ENG-L-28 | “Too much squeeze for the fuel causes knock. Higher octane resists it.” | `bays/engine/stations/02-compression-and-displacement.html:38` | ✅ |  |  |

### Station 3: Torque and horsepower

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| ENG-L-29 | “Big idea Torque is the twist that gets you moving. Horsepower is how fast the engine does work. Power is torque times engine speed.” | `bays/engine/stations/03-torque-and-horsepower.html:14` | ✅ |  |  |
| ENG-L-30 | “Torque is the twisting force at the crankshaft. Horsepower measures how quickly that force does work, so it also depends on the rpm.” | `bays/engine/stations/03-torque-and-horsepower.html:20` | ✅ |  |  |
| ENG-L-31 | “An engine's torque rises, peaks, then falls as it spins faster. Horsepower keeps climbing for longer because rpm keeps going up, until torque drops too fast. The top of the power curve is usually near the redline.” | `bays/engine/stations/03-torque-and-horsepower.html:21` | ✅ |  |  |
| ENG-L-32 | “A pickup truck has big torque at low rpm for towing. A sports car makes its power high up the rev range. In lb-ft and hp the two lines always cross at 5252 rpm. That is a quirk of the units, not a magic number.” | `bays/engine/stations/03-torque-and-horsepower.html:22` | ✅ |  |  |
| ENG-L-33 | “Try it: choose an engine, then drag on the chart or use the slider to move the cursor along the rpm axis.” | `bays/engine/stations/03-torque-and-horsepower.html:23` | ✅ |  |  |
| ENG-L-34 | “Try it on the Workbench: the Torque Specs & Unit Converter converts newton metres, pound-feet, kilowatts and horsepower.” | `bays/engine/stations/03-torque-and-horsepower.html:24` | ✅ |  |  |
| ENG-L-35 | “Horsepower = torque (lb-ft) × rpm ÷ 5252” | `bays/engine/stations/03-torque-and-horsepower.html:29` | ✅ |  |  |
| ENG-L-36 | “= 0 × 0 ÷ 5252 = 0 hp” | `bays/engine/stations/03-torque-and-horsepower.html:30` | ✅ |  |  |
| ENG-L-37 | “In kilowatts: 0 hp × 0.7457 = 0 kW” | `bays/engine/stations/03-torque-and-horsepower.html:31` | ✅ |  |  |
| ENG-L-38 | “Power = torque × rpm (with a units constant of 5252 for lb-ft and hp).” | `bays/engine/stations/03-torque-and-horsepower.html:35` | ✅ |  |  |
| ENG-L-39 | “Torque and horsepower lines cross at 5252 rpm.” | `bays/engine/stations/03-torque-and-horsepower.html:36` | ⚠️ Unconditional; the lines cross at 5252 rpm only when torque is in lb-ft and power in hp (ENG-L-32 says so). In N·m and kW they cross at ≈ 9549 rpm. → **Fix:** Add "(in lb-ft and hp)". _[sev 5]_ |  |  |
| ENG-L-40 | “Low-rpm torque is good for towing. High-rpm power is good for speed.” | `bays/engine/stations/03-torque-and-horsepower.html:37` | ✅ |  |  |
| ENG-L-41 | “Peak power is at a higher rpm than peak torque.” | `bays/engine/stations/03-torque-and-horsepower.html:38` | ✅ |  |  |

### Station 4: Final inspection

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| ENG-L-42 | “Big idea Show what you know. Ten questions from every station. Score 8 or more to pass and earn the badge on the bay overview.” | `bays/engine/stations/04-final-inspection.html:14` | ✅ |  |  |
| ENG-L-43 | “★ Passed inspection” | `bays/engine/stations/04-final-inspection.html:15` | ✅ |  |  |

### Engine Basics

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| ENG-L-44 | “An engine is a machine that makes tiny, controlled explosions and turns them into spinning motion. Three short stations with interactive demos and a quick inspection (quiz) after each. Your engine runs hot, so the Cooling bay is a good partner to this one.” | `bays/engine/index.html:14` | ✅ |  |  |

### cylinder-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| ENG-L-45 | “Click or tab to a part (piston, crankshaft, camshaft, valves, spark plug) to learn what it does.” | `bays/engine/rigs/cylinder-rig.js:60` | ✅ |  |  |
| ENG-L-46 | “Intake valve: ${P.intakeOpen(a) ? 'OPEN' : 'closed'}” | `bays/engine/rigs/cylinder-rig.js:83` | ✅ |  |  |
| ENG-L-47 | “Exhaust valve: ${P.exhaustOpen(a) ? 'OPEN' : 'closed'}” | `bays/engine/rigs/cylinder-rig.js:83` | ✅ |  |  |

### power-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| ENG-L-48 | “Chart of engine torque (solid line) and horsepower (dashed line) against rpm. A vertical cursor shows the values at the chosen rpm. The lines cross at 5252 rpm.” | `bays/engine/rigs/power-rig.js:11` | ✅ |  |  |
| ENG-L-49 | “${pk.toFixed(0)} hp at ${pkR.toLocaleString()} rpm” | `bays/engine/rigs/power-rig.js:51` | ✅ |  |  |

### size-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| ENG-L-50 | “One cylinder drawn to scale. The blue band is the swept volume the piston travels through, the orange band at the top is the combustion chamber that stays when the piston is at the top.” | `bays/engine/rigs/size-rig.js:10` | ✅ |  |  |

### parts panel

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| ENG-L-51 | “PART Piston: does: Slides up and down in the cylinder. It squeezes the air-fuel mixture, then gets shoved down by the burning gas. \| analogy: Like the plunger of a bicycle pump, but pushed by an explosion instead of your hand. \| if it fails: Worn rings let gas leak past the piston, so the engine loses power and burns oil.” | `bays/engine/specs/parts.js:3` | ✅ |  |  |
| ENG-L-52 | “PART Crankshaft and connecting rod: does: The rod joins the piston to the crankshaft. Together they turn up-and-down pushes into spinning. \| analogy: Like your leg pedalling a bicycle: your knee goes up and down, the pedals go round. \| if it fails: A worn crankshaft bearing makes a deep knocking sound and can wreck the engine.” | `bays/engine/specs/parts.js:6` | ✅ |  |  |
| ENG-L-53 | “PART Camshaft: does: An egg-shaped lobe on the camshaft pushes each valve open at the right moment, then lets a spring close it. It turns once for every two turns of the crankshaft. \| analogy: Like the bumps on a music box cylinder, each bump plucks a note at exactly the right time. \| if it fails: If the timing belt or chain slips, the valves open at the wrong time and the engine runs badly or not at all.” | `bays/engine/specs/parts.js:9` | ✅ |  |  |
| ENG-L-54 | “PART Intake valve: does: Opens to let fresh air and fuel into the cylinder, then closes tightly for compression and power. \| analogy: Like a front door that opens to let guests in, then locks. \| if it fails: A valve that does not seal leaks pressure and loses compression, causing misfires.” | `bays/engine/specs/parts.js:12` | ✅ |  |  |
| ENG-L-55 | “PART Exhaust valve: does: Opens at the end of the power stroke so the piston can push the burned gas out. \| analogy: Like the back door that opens to let the smoke out. \| if it fails: Exhaust valves run very hot. A burned valve causes a misfire and weak power.” | `bays/engine/specs/parts.js:15` | ✅ |  |  |
| ENG-L-56 | “PART Spark plug: does: Makes a spark that lights the squeezed mixture near the top of the compression stroke. \| analogy: Like the match that lights a campfire. \| if it fails: A worn plug gives a weak spark, causing misfires and wasted fuel.” | `bays/engine/specs/parts.js:18` | ✅ |  |  |

## Formulas and constants (25)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| ENG-F-01 | `cylinderVolumeCc` — V = π/4 × bore² × stroke ÷ 1000 (cc, mm in). 86 × 86 mm → 499.6 cc ✓. | `bays/engine/rigs/physics.js:5` | ✅ |  |  |
| ENG-F-02 | `displacement` — Displacement = V × cylinders. 4 × 499.6 = 1998 cc ✓. | `bays/engine/rigs/physics.js:7` | ✅ |  |  |
| ENG-F-03 | `ccToLitres` — L = cc ÷ 1000. | `bays/engine/rigs/physics.js:8` | ✅ |  |  |
| ENG-F-04 | `compressionRatio` — CR = (V_swept + V_clearance) ÷ V_clearance ✓. | `bays/engine/rigs/physics.js:10` | ✅ |  |  |
| ENG-F-05 | `clearanceForRatio` — V_c = V_swept ÷ (CR − 1) ✓. | `bays/engine/rigs/physics.js:12` | ✅ |  |  |
| ENG-F-06 | `safeMaxRatio` — CR_max = 10 + 0.375 (octane − 87). Invented linear rule (see flag). | `bays/engine/rigs/physics.js:14` | ⚠️ Knock limit = 10 + 0.375 (octane − 87): 87 → 10:1, 91 → 11.5:1, 93 → 12.25:1. Too low for modern engines (see ENG-Q-21). Also "octane" is the US pump rating (R+M)/2 (AKI); Europe quotes RON (95 RON ≈ 91 AKI). → **Fix:** Label as "US pump octane; simplified" or raise by about 1.5. _[sev 4]_ |  |  |
| ENG-F-07 | `knocks` — Knock if CR > CR_max. | `bays/engine/rigs/physics.js:15` | ✅ |  |  |
| ENG-F-08 | `pistonDepth` — Piston depth below TDC = r + L − [r cos θ + √(L² − r² sin²θ)], r = stroke/2 ✓ exact crank-slider. | `bays/engine/rigs/physics.js:18` | ✅ |  |  |
| ENG-F-09 | `pistonHeight` — Pin height = r + L − depth. | `bays/engine/rigs/physics.js:24` | ✅ |  |  |
| ENG-F-10 | `STROKES` — Stroke names. | `bays/engine/rigs/physics.js:26` | ✅ |  |  |
| ENG-F-11 | `normCycle` — Cycle angle wraps at 720°. | `bays/engine/rigs/physics.js:28` | ✅ |  |  |
| ENG-F-12 | `strokeIndex` — Stroke index = floor(angle ÷ 180). | `bays/engine/rigs/physics.js:29` | ✅ |  |  |
| ENG-F-13 | `strokeName` — Stroke name lookup. | `bays/engine/rigs/physics.js:30` | ✅ |  |  |
| ENG-F-14 | `crankAngle` — Crank angle = cycle angle mod 360. | `bays/engine/rigs/physics.js:32` | ✅ |  |  |
| ENG-F-15 | `intakeOpen` — Intake open 0–200° (20° after BDC) ✓ plausible; no valve overlap (real engines open intake ≈ 10–20° BTDC and keep exhaust open past TDC). Simplified. | `bays/engine/rigs/physics.js:34` | ✅ |  |  |
| ENG-F-16 | `exhaustOpen` — Exhaust open from 520° (20° BBDC) to 720° ✓ plausible. | `bays/engine/rigs/physics.js:35` | ✅ |  |  |
| ENG-F-17 | `sparkAt` — Spark at 350° cycle (10° BTDC), window ±12°. Real spark advance 10–40° BTDC depending on load/rpm. Fine. | `bays/engine/rigs/physics.js:36` | ✅ |  |  |
| ENG-F-18 | `horsepower` — hp = T[lb-ft] × rpm ÷ 5252 ✓ (5252 = 33000/2π). | `bays/engine/rigs/physics.js:39` | ✅ |  |  |
| ENG-F-19 | `lbFtToNm` — 1 lb-ft = 1.355818 N·m ✓. | `bays/engine/rigs/physics.js:40` | ✅ |  |  |
| ENG-F-20 | `hpToKw` — 1 hp = 0.7457 kW ✓ (mechanical hp). | `bays/engine/rigs/physics.js:41` | ✅ |  |  |
| ENG-F-21 | `kw` — P[kW] = T[N·m] × rpm × 2π ÷ 60 ÷ 1000 ✓. | `bays/engine/rigs/physics.js:43` | ✅ |  |  |
| ENG-F-22 | `CROSSOVER_RPM` — Crossover 5252 rpm ✓. | `bays/engine/rigs/physics.js:45` | ✅ |  |  |
| ENG-F-23 | `torqueCurve` — T = peak × max(0.3, 1 − 0.55 ((rpm − peakRpm)/spread)²). Parabolic, plausible shape. | `bays/engine/rigs/physics.js:48` | ✅ |  |  |
| ENG-F-24 | `ENGINES` — Economy 130 lb-ft @3800, redline 6500 (≈ 120 hp at 5500 ✓); Truck 340 lb-ft @3000, redline 5500 (≈ 250 hp ✓); Sports 280 lb-ft @5500, redline 8000 (≈ 330 hp ✓). All realistic. | `bays/engine/rigs/physics.js:52` | ✅ |  |  |
| ENG-F-25 | `torqueFor` — Torque lookup. | `bays/engine/rigs/physics.js:57` | ✅ |  |  |

## Defaults and presets (9)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| ENG-D-04 | `export const CROSSOVER_RPM = 5252;` | `bays/engine/rigs/physics.js:45` | ✅ 5252. |  |  |
| ENG-D-05 | `export const ENGINES = { economy: { label: 'Small economy car', peak: 130, peakRpm: 3800, spread: 3600, redline: 6500 }, truck: { label: 'Pickup truck', peak: 340, peakRpm: 3000, spread: 3200, redline: 5500 }, sport: { label: 'Sports car', peak: 280, peakRpm: 5500, spread: 3600, redline: 8000 }, };` | `bays/engine/rigs/physics.js:52` | ✅ Realistic engine families (see ENG-F-24). |  |  |
| ENG-D-07 | `const st = { engine: 'truck', rpm: 3000 };` | `bays/engine/rigs/power-rig.js:13` | ✅ Truck at 3000 rpm. |  |  |
| ENG-D-08 | `const sR = createSlider({ label: 'Engine speed (cursor)', min: 1000, max: 8000, step: 100, value: st.rpm, unit: 'rpm', format: (v) => v.toLocaleString() });` | `bays/engine/rigs/power-rig.js:19` | ✅ 1000–8000 rpm. |  |  |
| ENG-D-10 | `const st = { bore: 86, stroke: 86, cyl: 4, clear: 58, octane: 87 };` | `bays/engine/rigs/size-rig.js:12` | ✅ Default 86 × 86 mm, 4 cyl, 58 cc, 87 octane = 2.0 L at 9.6:1; realistic for a port-injected 2.0 L. |  |  |
| ENG-D-11 | `const sB = createSlider({ label: 'Bore (cylinder width)', min: 60, max: 110, step: 1, value: st.bore, unit: 'mm' });` | `bays/engine/rigs/size-rig.js:14` | ✅ Bore 60–110 mm. |  |  |
| ENG-D-12 | `const sS = createSlider({ label: 'Stroke (piston travel)', min: 60, max: 110, step: 1, value: st.stroke, unit: 'mm' });` | `bays/engine/rigs/size-rig.js:15` | ✅ Stroke 60–110 mm. |  |  |
| ENG-D-13 | `const sC = createSlider({ label: 'Number of cylinders', min: 1, max: 8, step: 1, value: st.cyl,` | `bays/engine/rigs/size-rig.js:16` | ✅ 1–8 cylinders (6+ common, 12 exist; fine). |  |  |
| ENG-D-14 | `const sV = createSlider({ label: 'Combustion chamber volume', min: 25, max: 90, step: 1, value: st.clear, unit: 'cc' });` | `bays/engine/rigs/size-rig.js:17` | ✅ Chamber 25–90 cc: allows 5.5–20:1 for a 500 cc cylinder; diesels reach 20:1. |  |  |

## Quizzes (inspections) (24)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| ENG-Q-01 | Q1 [four-strokes] “What is the correct order of the four strokes?” — A) Power, intake, exhaust, compression · B) Intake, compression, power, exhaust ✔ marked correct · C) Compression, intake, exhaust, power · D) Exhaust, power, compression, intake — Explanation: “Suck, squeeze, bang, blow: intake, compression, power, exhaust.” | `bays/engine/specs/inspections.js:4` | ✅ |  |  |
| ENG-Q-02 | Q2 [four-strokes] “During which stroke does the spark plug fire?” — A) Intake · B) At the end of compression, just before the power stroke ✔ marked correct · C) Exhaust · D) It fires all the time — Explanation: “The spark lights the squeezed mixture so the burn pushes the piston down in the power stroke.” | `bays/engine/specs/inspections.js:5` | ✅ |  |  |
| ENG-Q-03 | Q3 [four-strokes] “How many times does the crankshaft turn for one complete four-stroke cycle?” — A) Once · B) Twice ✔ marked correct · C) Four times · D) Half a turn — Explanation: “Four strokes of 180° each add up to 720°, which is two full turns.” | `bays/engine/specs/inspections.js:6` | ✅ |  |  |
| ENG-Q-04 | Q4 [four-strokes] “What does the camshaft do?” — A) Makes the spark · B) Opens the valves at the right time ✔ marked correct · C) Pumps the fuel · D) Cools the piston — Explanation: “Cam lobes push the valves open.” | `bays/engine/specs/inspections.js:7` | ✅ |  |  |
| ENG-Q-05 | Q5 [four-strokes] “True or false: both valves are closed during the power stroke.” — A) True ✔ marked correct · B) False — Explanation: “The sealed cylinder lets the burning gas push the piston down with full force.” | `bays/engine/specs/inspections.js:8` | ⚠️ Exhaust valve opens before the end of the power stroke (the model itself opens it at 520° = 20° before BDC; ENG-Q-18 says "end of the power stroke"). "Both closed during the power stroke" is true for most of it. → **Fix:** "…closed during most of the power stroke". _[sev 5]_ |  |  |
| ENG-Q-06 | Q1 [compression-displacement] “Displacement is…” — A) The weight of the engine · B) The total volume the pistons sweep in all cylinders ✔ marked correct · C) The size of the fuel tank · D) How much fuel is burned — Explanation: “It is the swept volume of every cylinder added together, usually in litres.” | `bays/engine/specs/inspections.js:11` | ✅ |  |  |
| ENG-Q-07 | Q2 [compression-displacement] “You make the bore wider and keep everything else the same. What happens to displacement?” — A) It goes down · B) It stays the same · C) It goes up ✔ marked correct · D) It becomes zero — Explanation: “A wider cylinder holds more volume, so displacement rises.” | `bays/engine/specs/inspections.js:12` | ✅ |  |  |
| ENG-Q-08 | Q3 [compression-displacement] “A compression ratio of 10:1 means…” — A) The engine has 10 cylinders · B) The mixture is squeezed to one tenth of its starting volume ✔ marked correct · C) The engine makes 10 horsepower · D) The fuel is 10% ethanol — Explanation: “Cylinder volume at the bottom divided by volume at the top is 10.” | `bays/engine/specs/inspections.js:13` | ✅ |  |  |
| ENG-Q-09 | Q4 [compression-displacement] “What can happen if the compression ratio is too high for the fuel?” — A) Engine knock ✔ marked correct · B) Better tire grip · C) A louder horn · D) Nothing at all — Explanation: “Hot, squeezed fuel can light by itself, causing knock.” | `bays/engine/specs/inspections.js:14` | ✅ |  |  |
| ENG-Q-10 | Q5 [compression-displacement] “Higher octane fuel is mainly better at…” — A) Resisting knock ✔ marked correct · B) Making more heat per litre · C) Lasting longer in the tank · D) Making the engine quieter at idle — Explanation: “Octane measures how well fuel resists igniting too early.” | `bays/engine/specs/inspections.js:15` | ✅ |  |  |
| ENG-Q-11 | Q1 [torque-power] “Which is the right formula for horsepower?” — A) Torque × rpm ÷ 5252 ✔ marked correct · B) Torque + rpm · C) Torque ÷ rpm · D) rpm × weight — Explanation: “Torque in lb-ft times rpm, divided by 5252.” | `bays/engine/specs/inspections.js:18` | ✅ |  |  |
| ENG-Q-12 | Q2 [torque-power] “At 5252 rpm, how do torque (lb-ft) and horsepower compare?” — A) Torque is double · B) They are equal ✔ marked correct · C) Horsepower is zero · D) Horsepower is double — Explanation: “Put 5252 into the formula and the rpm cancels the divisor.” | `bays/engine/specs/inspections.js:19` | ✅ |  |  |
| ENG-Q-13 | Q3 [torque-power] “An engine makes the same torque at 3000 and 6000 rpm. What about power?” — A) The same · B) Twice as much at 6000 ✔ marked correct · C) Half as much at 6000 · D) Zero at 6000 — Explanation: “Power is torque times rpm, so doubling rpm doubles power.” | `bays/engine/specs/inspections.js:20` | ✅ |  |  |
| ENG-Q-14 | Q4 [torque-power] “Which feels like strong pulling power at low speed, such as towing?” — A) High torque at low rpm ✔ marked correct · B) A high redline · C) A high compression ratio only · D) A light flywheel — Explanation: “Torque at low rpm gets heavy loads moving.” | `bays/engine/specs/inspections.js:21` | ✅ |  |  |
| ENG-Q-15 | Q1 [final] “Suck, squeeze, bang, blow matches which strokes?” — A) Intake, compression, power, exhaust ✔ marked correct · B) Power, intake, exhaust, compression · C) Exhaust, power, intake, compression · D) Compression, exhaust, intake, power — Explanation: “Intake, compression, power, exhaust.” | `bays/engine/specs/inspections.js:24` | ✅ |  |  |
| ENG-Q-16 | Q2 [final] “How many crank turns are in one four-stroke cycle?” — A) 1 · B) 2 ✔ marked correct · C) 3 · D) 4 — Explanation: “720 degrees is two turns.” | `bays/engine/specs/inspections.js:25` | ✅ |  |  |
| ENG-Q-17 | Q3 [final] “Which part turns the piston’s up-and-down motion into spinning?” — A) Camshaft · B) Crankshaft ✔ marked correct · C) Valve · D) Spark plug — Explanation: “The crankshaft, via the connecting rod.” | `bays/engine/specs/inspections.js:26` | ✅ |  |  |
| ENG-Q-18 | Q4 [final] “The exhaust valve opens…” — A) At the start of intake · B) At the end of the power stroke ✔ marked correct · C) During compression · D) Never — Explanation: “It lets burned gas out as the piston rises.” | `bays/engine/specs/inspections.js:27` | ✅ |  |  |
| ENG-Q-19 | Q5 [final] “Which part opens the valves?” — A) Piston · B) Camshaft ✔ marked correct · C) Flywheel · D) Radiator — Explanation: “Lobes on the camshaft push the valves open.” | `bays/engine/specs/inspections.js:28` | ✅ |  |  |
| ENG-Q-20 | Q6 [final] “Displacement is…” — A) The total swept volume of the pistons ✔ marked correct · B) The engine’s weight · C) The fuel burned each hour · D) The size of the intake — Explanation: “Swept volume of all the cylinders.” | `bays/engine/specs/inspections.js:29` | ✅ |  |  |
| ENG-Q-21 | Q7 [final] “A 12:1 compression ratio on 87 octane fuel will likely…” — A) Knock ✔ marked correct · B) Make less heat · C) Have no effect · D) Run on water — Explanation: “The fuel cannot resist that much squeezing.” | `bays/engine/specs/inspections.js:30` | ⚠️ "12:1 on 87 octane will likely knock" – many current direct-injection engines run 12–13:1 on 87 AKI (with knock sensors, cooled EGR, high turbulence). True for a simple carburetted/port engine. → **Fix:** "…an older-design engine with a 12:1 ratio would knock on 87 octane". _[sev 4]_ |  |  |
| ENG-Q-22 | Q8 [final] “To raise the compression ratio you could…” — A) Make the combustion chamber smaller ✔ marked correct · B) Make the combustion chamber bigger · C) Use a smaller fuel tank · D) Wash the pistons — Explanation: “A smaller clearance volume squeezes the mixture more.” | `bays/engine/specs/inspections.js:31` | ✅ |  |  |
| ENG-Q-23 | Q9 [final] “Horsepower equals…” — A) Torque × rpm ÷ 5252 ✔ marked correct · B) Torque ÷ rpm · C) Torque + 5252 · D) rpm × 5252 — Explanation: “Using torque in lb-ft.” | `bays/engine/specs/inspections.js:32` | ✅ |  |  |
| ENG-Q-24 | Q10 [final] “Where do the torque and horsepower lines cross (in lb-ft and hp)?” — A) At 5252 rpm ✔ marked correct · B) At 1000 rpm · C) At the redline · D) They never cross — Explanation: “That is where rpm ÷ 5252 equals one.” | `bays/engine/specs/inspections.js:33` | ✅ |  |  |

## Safety callouts (2)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| ENG-S-M1 | “MISSING: no safety callout in the bay. Running engines: keep hands, hair and loose clothing away from belts and fans; never run an engine in a closed garage (carbon monoxide); hot exhaust and manifolds cause burns; relieve fuel pressure and disconnect the battery before opening fuel lines.” | `bays/engine/stations/01-four-strokes.html:14` | ❌ The bay is the entry point for engine knowledge and has zero safety guidance; other bays (fuel, diesel, maintenance) each add partial notes. → **Fix:** Add a Safety callout to Station 1 and 3 (dynamometer/torque). _[sev 2]_ |  |  |
| ENG-S-M2 | “MISSING: when the camshaft timing belt/chain slips on an interference engine, valves hit pistons – do not turn the engine by hand against resistance; always set timing with the maker’s tools.” | `bays/engine/specs/parts.js:9` | ⚠️ Part text mentions slipped timing but not the consequence or caution for the home mechanic. → **Fix:** Add to the camshaft part description. _[sev 2]_ |  |  |

## Glossary (18)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| ENG-G-01 | **cylinder**: “A round tube in the engine block. The piston slides up and down inside it.” | `bays/engine/specs/glossary.js:3` | ✅ |  |  |
| ENG-G-02 | **piston**: “A metal plug that moves up and down in the cylinder. Burning fuel pushes it down.” | `bays/engine/specs/glossary.js:4` | ✅ |  |  |
| ENG-G-03 | **crankshaft**: “A bent shaft that turns the piston’s up-and-down motion into spinning motion.” | `bays/engine/specs/glossary.js:5` | ✅ |  |  |
| ENG-G-04 | **camshaft**: “A shaft with egg-shaped lobes that push the valves open at the right moments.” | `bays/engine/specs/glossary.js:6` | ✅ |  |  |
| ENG-G-05 | **valve**: “A plug-shaped door that opens to let air in (intake) or exhaust out (exhaust).” | `bays/engine/specs/glossary.js:7` | ✅ |  |  |
| ENG-G-06 | **four-stroke**: “An engine cycle with four piston strokes: intake, compression, power, exhaust.” | `bays/engine/specs/glossary.js:8` | ✅ |  |  |
| ENG-G-07 | **tdc**: “Top dead centre. The highest point of the piston’s travel.” | `bays/engine/specs/glossary.js:9` | ✅ |  |  |
| ENG-G-08 | **bdc**: “Bottom dead centre. The lowest point of the piston’s travel.” | `bays/engine/specs/glossary.js:10` | ✅ |  |  |
| ENG-G-09 | **stroke**: “One trip of the piston from the top of the cylinder to the bottom, or back. Also the length of that trip.” | `bays/engine/specs/glossary.js:11` | ✅ |  |  |
| ENG-G-10 | **bore**: “The width (diameter) of the cylinder.” | `bays/engine/specs/glossary.js:12` | ✅ |  |  |
| ENG-G-11 | **displacement**: “The total volume the pistons sweep in all cylinders, usually in litres. A bigger number means a bigger engine.” | `bays/engine/specs/glossary.js:13` | ✅ |  |  |
| ENG-G-12 | **compression-ratio**: “How much the air-fuel mixture is squeezed. 10:1 means it is squeezed to one tenth of its original volume.” | `bays/engine/specs/glossary.js:14` | ✅ |  |  |
| ENG-G-13 | **knock**: “A metallic pinging sound when fuel burns too early from heat and pressure instead of from the spark. It can damage the engine.” | `bays/engine/specs/glossary.js:15` | ⚠️ Same knock vs pre-ignition conflation as ENG-L-19. → **Fix:** See ENG-L-19. _[sev 1]_ |  |  |
| ENG-G-14 | **octane**: “A fuel rating for how well it resists knock. Higher octane resists squeezing better.” | `bays/engine/specs/glossary.js:16` | ✅ |  |  |
| ENG-G-15 | **torque**: “A twisting force. It is what gets the car moving and what you feel as push.” | `bays/engine/specs/glossary.js:17` | ✅ |  |  |
| ENG-G-16 | **horsepower**: “A measure of how fast an engine does work. Horsepower = torque × rpm ÷ 5252 (torque in lb-ft).” | `bays/engine/specs/glossary.js:18` | ✅ |  |  |
| ENG-G-17 | **rpm**: “Revolutions per minute: how many times the crankshaft turns in a minute.” | `bays/engine/specs/glossary.js:19` | ✅ |  |  |
| ENG-G-18 | **redline**: “The highest rpm the maker says is safe for the engine.” | `bays/engine/specs/glossary.js:20` | ✅ |  |  |

## Worked-number checks (run against the real modules)

- Default engine: 499.6 cc/cyl, 1998 cc total, CR = (499.6 + 58)/58 = 9.61:1 ✅; knock limit 10:1 at 87, 11.5 at 91 ✅ (as coded).
- Truck at 5000 rpm: T ≈ 267 lb-ft → 254 hp; at 3000 rpm 340 lb-ft = 194 hp ✅. Sports at 7500: 232 lb-ft → 331 hp. Peak hp always at higher rpm than peak torque ✅.
- 5252 crossover: 200 lb-ft × 5252 ÷ 5252 = 200 hp ✅; 1 hp = 0.7457 kW ✅.

