# Brakes — review sheet (BRK)

**Live pages:** `/MechanicalLearning/bays/brakes/index.html`  
`/MechanicalLearning/bays/brakes/stations/01-stopping-power.html`  
`/MechanicalLearning/bays/brakes/stations/02-discs-and-drums.html`  
`/MechanicalLearning/bays/brakes/stations/03-abs.html`  
`/MechanicalLearning/bays/brakes/stations/04-final-inspection.html`

**Items:** 129 (✅ 114 · ⚠️ 13 · ❌ 2). **Model assumptions:** Constant-μ stopping model on a flat road (no aerodynamic drag, no brake lag, no weight transfer). Disc/drum torque from clamp force and a brake-factor model. ABS is a 1-wheel (quarter-car, 400 kg) slip-hysteresis simulation.

How to mark: write ✅ (correct), ❌ (wrong), or ✏️ (needs edit) in the *Reviewer mark* column and a note if you like. The *Your check* column is the AI reviewer's opinion, not a ruling.

## Lesson claims (57)

### Station 1: Stopping power

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| BRK-L-01 | “Big idea Brakes turn a car's motion energy into heat. Double the speed and you have four times the energy to get rid of, so the braking distance is four times longer.” | `bays/brakes/stations/01-stopping-power.html:14` | ✅ |  |  |
| BRK-L-02 | “A moving car has kinetic energy. To stop, the brakes use friction to turn that energy into heat in the pads and discs.” | `bays/brakes/stations/01-stopping-power.html:20` | ✅ |  |  |
| BRK-L-03 | “Energy depends on the car's mass and on its speed squared. That is why speed matters so much: going twice as fast needs four times the distance.” | `bays/brakes/stations/01-stopping-power.html:21` | ✅ |  |  |
| BRK-L-04 | “Your total stopping distance has two parts:” | `bays/brakes/stations/01-stopping-power.html:22` | ✅ |  |  |
| BRK-L-05 | “Reaction distance (reaction distance): how far you travel before your foot reaches the pedal.” | `bays/brakes/stations/01-stopping-power.html:24` | ⚠️ Doubled wording "Reaction distance (reaction distance)" – the definition marker repeats the term. → **Fix:** Reword: "Reaction distance: how far you travel before…". _[sev 5]_ |  |  |
| BRK-L-06 | “Braking distance (braking distance): how far the car travels while the brakes slow it down. It depends on the grip of the tires on the road.” | `bays/brakes/stations/01-stopping-power.html:25` | ⚠️ Same doubled wording "Braking distance (braking distance)". → **Fix:** Reword as above. _[sev 5]_ |  |  |
| BRK-L-07 | “Try it: pick a road surface, raise the speed, and press Hazard! Brake!. Watch how the orange braking zone grows.” | `bays/brakes/stations/01-stopping-power.html:27` | ✅ |  |  |
| BRK-L-08 | “Motion energy: E = ½ × m × v²= ½ × kg × ( m/s)² = kJ” | `bays/brakes/stations/01-stopping-power.html:32` | ✅ |  |  |
| BRK-L-09 | “Reaction distance: d = v × t = × s = m” | `bays/brakes/stations/01-stopping-power.html:33` | ✅ |  |  |
| BRK-L-10 | “Braking distance: d = v² ÷ (2 × μ × g)= ² ÷ (2 × × 9.81) = m” | `bays/brakes/stations/01-stopping-power.html:34` | ⚠️ Gives the best-case braking distance: constant peak μ, flat road, no aero drag/brake-system lag, no weight transfer. Real stops from 100 km/h on dry asphalt are ≈ 36–45 m for a good car; the formula gives 43.7 m at μ 0.9. → **Fix:** Label "ideal / minimum distance". _[sev 4]_ |  |  |
| BRK-L-11 | “μ (mu) is the tire grip: about 0.9 dry, 0.6 wet, 0.15 on ice.” | `bays/brakes/stations/01-stopping-power.html:35` | ✅ |  |  |
| BRK-L-12 | “Brakes turn motion energy into heat using friction.” | `bays/brakes/stations/01-stopping-power.html:39` | ✅ |  |  |
| BRK-L-13 | “Energy grows with the square of speed, so braking distance does too.” | `bays/brakes/stations/01-stopping-power.html:40` | ✅ |  |  |
| BRK-L-14 | “Stopping distance = reaction distance + braking distance.” | `bays/brakes/stations/01-stopping-power.html:41` | ✅ |  |  |
| BRK-L-15 | “Wet and icy roads have less grip, so the braking distance is much longer.” | `bays/brakes/stations/01-stopping-power.html:42` | ✅ |  |  |

### Station 2: Discs and drums

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| BRK-L-16 | “Big idea Both brake types press friction material against something spinning. Discs clamp from the sides. Drums push outward from the inside, and the turning drum even helps the shoe press harder.” | `bays/brakes/stations/02-discs-and-drums.html:14` | ✅ |  |  |
| BRK-L-17 | “Brake fluid pressure from the pedal (see the Hydraulics bay) has to become friction at the wheel. Cars do that in two main ways.” | `bays/brakes/stations/02-discs-and-drums.html:20` | ✅ |  |  |
| BRK-L-18 | “A metal rotor spins with the wheel. A caliper squeezes two pads against it. They shed heat well because the rotor sits in the open air.” | `bays/brakes/stations/02-discs-and-drums.html:22` | ✅ |  |  |
| BRK-L-19 | “Inside a drum, two curved shoes are pushed outward. The spinning drum drags the leading shoe tighter, which is self-energizing. That gives a lot of braking for little push. Drums are common on the rear wheels of small cars.” | `bays/brakes/stations/02-discs-and-drums.html:24` | ✅ |  |  |
| BRK-L-20 | “All that braking makes heat. If the brakes get too hot, the pads lose grip. This is brake fade. Move the temperature slider up and watch the braking torque fall. Drums swing more than discs because of the self-energizing effect.” | `bays/brakes/stations/02-discs-and-drums.html:26` | ⚠️ Only pad fade is described. Hard use also boils the brake fluid (soft pedal, much more dangerous) and expands drums. A beginner will assume "hot brakes" only means weaker pads. → **Fix:** Add "Very hot brake fluid can boil and make the pedal go soft too (fluid fade)." _[sev 4]_ |  |  |
| BRK-L-21 | “Disc torque = 2 × μ × clamp force × radiusclamp = pressure × piston area = bar × 19.2 cm² = Ntorque = 2 × × × 0.12 m = N·m” | `bays/brakes/stations/02-discs-and-drums.html:31` | ✅ |  |  |
| BRK-L-22 | “Drum torque = brake factor × push × radiusbrake factor (μ = ) = (a disc has 2μ = )torque = × N × 0.10 m = N·m” | `bays/brakes/stations/02-discs-and-drums.html:32` | ✅ |  |  |
| BRK-L-23 | “These are simplified teaching models.” | `bays/brakes/stations/02-discs-and-drums.html:33` | ✅ |  |  |
| BRK-L-24 | “Discs clamp a rotor between two pads; drums push shoes outward inside a drum.” | `bays/brakes/stations/02-discs-and-drums.html:37` | ✅ |  |  |
| BRK-L-25 | “Drums are self-energizing: the spinning drum drags the shoe in tighter.” | `bays/brakes/stations/02-discs-and-drums.html:38` | ✅ |  |  |
| BRK-L-26 | “Hot brakes lose friction. This is brake fade.” | `bays/brakes/stations/02-discs-and-drums.html:39` | ✅ |  |  |
| BRK-L-27 | “Self-energizing helps when cold but makes drums swing more when friction changes.” | `bays/brakes/stations/02-discs-and-drums.html:40` | ✅ |  |  |

### Station 3: Anti-lock brakes

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| BRK-L-28 | “Big idea A tire grips best when it is slipping just a little. ABS eases off and re-applies the brake many times a second to keep each wheel in that sweet spot, so you stop shorter and can still steer.” | `bays/brakes/stations/03-abs.html:14` | ⚠️ "you stop shorter" is true on dry/wet/ice but not on loose gravel or deep snow, where a locked wheel builds a wedge and can stop shorter than ABS. The main benefit is steering control. → **Fix:** Say "usually stop shorter, and can still steer". _[sev 4]_ |  |  |
| BRK-L-29 | “When you stamp on the brakes on a slippery road, a wheel can stop turning while the car is still moving. That is wheel lock. The tire skids, and a skidding tire has less grip than a tire rolling a little.” | `bays/brakes/stations/03-abs.html:20` | ✅ |  |  |
| BRK-L-30 | “Engineers measure this with slip: 0% is rolling freely and 100% is locked. Grip peaks at around 15% slip.” | `bays/brakes/stations/03-abs.html:21` | ⚠️ Peak slip is not universal: roughly 8–15 % on dry/wet asphalt, 15–30 % on snow. The model uses 15 % for every surface. → **Fix:** Say "about 10–20 % on pavement". _[sev 4]_ |  |  |
| BRK-L-31 | “ABS uses a wheel-speed sensor at each wheel. If a wheel is slowing too fast, the computer briefly lets the brake pressure drop, then applies it again, many times a second. You feel it as a buzzing in the pedal.” | `bays/brakes/stations/03-abs.html:22` | ✅ |  |  |
| BRK-L-32 | “Choose Icy road and slam the brakes. Compare the two cars and the slip chart.” | `bays/brakes/stations/03-abs.html:24` | ✅ |  |  |
| BRK-L-33 | “Switch to Dry road. The gap shrinks, but the ABS car can still steer.” | `bays/brakes/stations/03-abs.html:25` | ✅ |  |  |
| BRK-L-34 | “Tip: with ABS, press the pedal firmly and keep it pressed. Do not pump it.” | `bays/brakes/stations/03-abs.html:26` | ✅ |  |  |
| BRK-L-35 | “Slip = (car speed − wheel rim speed) ÷ car speed.” | `bays/brakes/stations/03-abs.html:31` | ✅ |  |  |
| BRK-L-36 | “Braking force = μ(slip) × weight on the tire. μ peaks near 15% slip: on this surface, and drops to about when locked.” | `bays/brakes/stations/03-abs.html:32` | ✅ |  |  |
| BRK-L-37 | “ABS result: m versus m locked (simulated quarter-car model).” | `bays/brakes/stations/03-abs.html:33` | ✅ |  |  |
| BRK-L-38 | “Tires grip best at a little slip (about 15%), not when locked.” | `bays/brakes/stations/03-abs.html:37` | ✅ |  |  |
| BRK-L-39 | “Locked wheels skid, lose grip and cannot steer.” | `bays/brakes/stations/03-abs.html:38` | ✅ |  |  |
| BRK-L-40 | “ABS releases and re-applies brake pressure many times a second using wheel-speed sensors.” | `bays/brakes/stations/03-abs.html:39` | ✅ |  |  |
| BRK-L-41 | “ABS helps you use the grip you have; it cannot create more grip.” | `bays/brakes/stations/03-abs.html:40` | ✅ |  |  |

### Station 4: Final inspection

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| BRK-L-42 | “Big idea Show what you know. Ten questions from every station. Score 8 or more to pass and earn the badge on the bay overview.” | `bays/brakes/stations/04-final-inspection.html:14` | ✅ |  |  |
| BRK-L-43 | “★ Passed inspection” | `bays/brakes/stations/04-final-inspection.html:15` | ✅ |  |  |

### Braking Systems

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| BRK-L-44 | “Every time you press the brake pedal, hydraulics and friction turn a moving car's energy into heat. Four short stations with interactive demos and a quick inspection (quiz) after each. New to hydraulics? Start with the Hydraulics bay first, but it is not required.” | `bays/brakes/index.html:14` | ✅ |  |  |

### abs-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| BRK-L-45 | “Two cars braking hard at the same speed. The car with ABS stops in a shorter distance than the car with locked wheels. A chart below shows tire slip.” | `bays/brakes/rigs/abs-rig.js:18` | ✅ |  |  |
| BRK-L-46 | “${(runs.locked.distance - runs.abs.distance).toFixed(0)} m shorter with ABS” | `bays/brakes/rigs/abs-rig.js:68` | ✅ |  |  |
| BRK-L-47 | “Tire slip over time (0% = rolling, 100% = locked)” | `bays/brakes/rigs/abs-rig.js:74` | ✅ |  |  |
| BRK-L-48 | “Solid line: with ABS. Dashed line: wheels locked.” | `bays/brakes/rigs/abs-rig.js:82` | ✅ |  |  |
| BRK-L-49 | “Press "Slam the brakes" to compare the two cars on a ${P.SURFACES[st.surface].label.toLowerCase()} from ${st.kmh} km/h.” | `bays/brakes/rigs/abs-rig.js:98` | ✅ |  |  |
| BRK-L-50 | “Brakes slammed. Both cars brake at the same time.” | `bays/brakes/rigs/abs-rig.js:101` | ✅ |  |  |
| BRK-L-51 | “The ABS car stopped ${gain.toFixed(0)} m shorter, and its tires kept rolling so the driver could still steer. The locked car skidded with less grip.” | `bays/brakes/rigs/abs-rig.js:108` | ✅ |  |  |
| BRK-L-52 | “ABS stopped ${gain.toFixed(0)} metres shorter.” | `bays/brakes/rigs/abs-rig.js:109` | ✅ |  |  |

### disc-drum-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| BRK-L-53 | “A disc brake on the left and a drum brake on the right, both pressed by the same hydraulic pressure.” | `bays/brakes/rigs/disc-drum-rig.js:17` | ✅ |  |  |
| BRK-L-54 | “Brake fade: the pads are hot (${st.temp} °C) and have less grip. The same pedal push now brakes less. The drum loses ${dr.toFixed(0)}% against ${dd.toFixed(0)}% for the disc.” | `bays/brakes/rigs/disc-drum-rig.js:78` | ✅ |  |  |
| BRK-L-55 | “Cold brakes: the pads grip well. The drum gets extra help from self-energizing, so a small wheel cylinder can still make a strong brake. Heat the brakes up to see fade.” | `bays/brakes/rigs/disc-drum-rig.js:79` | ✅ |  |  |

### stopping-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| BRK-L-56 | “A road showing how far a car travels while the driver reacts and then while the brakes slow it to a stop.” | `bays/brakes/rigs/stopping-rig.js:13` | ✅ |  |  |
| BRK-L-57 | “At ${st.kmh} km/h on a ${P.SURFACES[st.surface].label.toLowerCase()}, the car needs ${m.bd.toFixed(0)} m just to brake. Try doubling the speed: the braking distance goes up four times.” | `bays/brakes/rigs/stopping-rig.js:85` | ✅ |  |  |

## Formulas and constants (17)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| BRK-F-01 | `G` — g = 9.80665 m/s². | `bays/brakes/rigs/physics.js:2` | ✅ |  |  |
| BRK-F-02 | `kmhToMs` — m/s = km/h ÷ 3.6 (exact). | `bays/brakes/rigs/physics.js:4` | ✅ |  |  |
| BRK-F-03 | `msToKmh` — km/h = m/s × 3.6 (exact). | `bays/brakes/rigs/physics.js:5` | ✅ |  |  |
| BRK-F-04 | `kineticEnergy` — E = ½ m v². Translational only (ignores wheel rotational energy ≈ +2–3 %). | `bays/brakes/rigs/physics.js:6` | ✅ |  |  |
| BRK-F-05 | `reactionDistance` — d_react = v × t_react (car keeps constant speed). | `bays/brakes/rigs/physics.js:7` | ✅ |  |  |
| BRK-F-06 | `brakingDistance` — d_brake = v² ÷ (2 μ g). Constant deceleration μg; flat road; no drag, no brake lag. | `bays/brakes/rigs/physics.js:9` | ✅ |  |  |
| BRK-F-07 | `stoppingTime` — t = v ÷ (μ g). | `bays/brakes/rigs/physics.js:10` | ✅ |  |  |
| BRK-F-08 | `rotorTempRise` — ΔT = E ÷ (m_rotor c); m = 8 kg, c = 460 J/(kg·K). Cast iron c ≈ 460–500 ✓. Adiabatic: no cooling during the stop. | `bays/brakes/rigs/physics.js:12` | ⚠️ Used as heat = energy ÷ 4 rotors. Front brakes take ≈ 60–70 % of braking and rear drums are not rotors, and some heat goes to pads, fluid and air. Also assumes 100 % of energy goes to rotor. → **Fix:** Use front-axle share (≈ 0.65) or say "per rotor, rough". _[sev 4]_ |  |  |
| BRK-F-09 | `discTorque` — T = 2 μ F_clamp r_eff (two pads, floating caliper clamp force equal on both sides). | `bays/brakes/rigs/physics.js:15` | ✅ |  |  |
| BRK-F-10 | `discBrakeFactor` — Brake factor (disc) = 2 μ. | `bays/brakes/rigs/physics.js:17` | ✅ |  |  |
| BRK-F-11 | `drumBrakeFactor` — Leading–trailing drum: BF = kμ-term: k = μ·g; BF = k/(1−k) + k/(1+k), g = 1.2 (shoe geometry). Valid while k < 1 (otherwise the shoe self-locks; at μ 0.8 BF = 24). Standard textbook form (leading shoe self-energising, trailing de-energising). Typical real LT-drum BF ≈ 1.2–2.5. | `bays/brakes/rigs/physics.js:23` | ✅ |  |  |
| BRK-F-12 | `drumTorque` — T = BF × F_actuation × r_drum. | `bays/brakes/rigs/physics.js:27` | ✅ |  |  |
| BRK-F-13 | `padMuAtTemp` — μ_pad = 0.4 up to 300 °C, linear fall to 0.2 at 650 °C. Plausible for organic/semi-metallic street pads (fade onset 250–400 °C). | `bays/brakes/rigs/physics.js:30` | ✅ |  |  |
| BRK-F-14 | `SURFACES` — Peak μ: dry 0.9, wet 0.6, ice 0.15; locked-wheel fraction 0.75/0.70/0.80 of peak. Dry/wet plausible; ice 0.15 slightly high (0.05–0.15 on pure ice). | `bays/brakes/rigs/physics.js:36` | ✅ |  |  |
| BRK-F-15 | `PEAK_SLIP` — Peak slip = 0.15, same for every surface. | `bays/brakes/rigs/physics.js:41` | ✅ |  |  |
| BRK-F-16 | `tireMu` — μ(s) rises as peak·sin(90° · s/0.15) up to 15 % slip, then falls linearly to lockFrac·peak at 100 % slip. A sine+linear curve, not a Pacejka magic formula; shape only. | `bays/brakes/rigs/physics.js:44` | ✅ |  |  |
| BRK-F-17 | `simulateStop` — Quarter-car time-stepping: 400 kg on one wheel, r = 0.3 m, wheel inertia 1.2 kg·m², max brake torque 1800 N·m, torque slew 30 kN·m/s. ABS releases above 20 % slip, re-applies below 12 %. No weight transfer, no hydraulic delay beyond slew. | `bays/brakes/rigs/physics.js:55` | ✅ |  |  |

## Defaults and presets (13)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| BRK-D-03 | `const st = { kmh: 80, surface: 'ice' };` | `bays/brakes/rigs/abs-rig.js:20` | ✅ 80 km/h on ice default. Dramatic and slightly unsafe-looking but a teaching choice. |  |  |
| BRK-D-04 | `const sSpeed = createSlider({ label: 'Starting speed', min: 40, max: 120, step: 10, value: st.kmh, unit: 'km/h',` | `bays/brakes/rigs/abs-rig.js:35` | ✅ 40–120 km/h. |  |  |
| BRK-D-06 | `const CAL_AREA = 19.2e-4, DISC_R = 0.12, WC_AREA = 4.5e-4, DRUM_R = 0.10;` | `bays/brakes/rigs/disc-drum-rig.js:7` | ✅ Caliper 19.2 cm² (≈ 50 mm piston), disc effective radius 0.12 m (300 mm rotor), wheel cylinder 4.5 cm² (≈ 24 mm bore), drum radius 0.10 m (200 mm drum). Realistic. |  |  |
| BRK-D-07 | `const st = { bar: 50, temp: 25 };` | `bays/brakes/rigs/disc-drum-rig.js:19` | ✅ 50 bar, 25 °C. Typical hard braking line pressure 40–100 bar. |  |  |
| BRK-D-08 | `const sBar = createSlider({ label: 'Brake line pressure', min: 0, max: 100, step: 5, value: st.bar, unit: 'bar',` | `bays/brakes/rigs/disc-drum-rig.js:45` | ✅ 0–100 bar. Hard stops ≈ 80–150 bar; fine. |  |  |
| BRK-D-09 | `const sTemp = createSlider({ label: 'Brake temperature', min: 25, max: 700, step: 25, value: st.temp, unit: '°C',` | `bays/brakes/rigs/disc-drum-rig.js:46` | ✅ 25–700 °C. Street-car brakes see 300–600 °C under hard use; OK. |  |  |
| BRK-D-10 | `export const G = 9.80665;` | `bays/brakes/rigs/physics.js:2` | ✅ 9.80665. |  |  |
| BRK-D-11 | `export const SURFACES = { dry: { label: 'Dry road', peak: 0.9, lockFrac: 0.75 }, wet: { label: 'Wet road', peak: 0.6, lockFrac: 0.7 }, ice: { label: 'Icy road', peak: 0.15, lockFrac: 0.8 }, };` | `bays/brakes/rigs/physics.js:36` | ⚠️ μ 0.9 / 0.6 / 0.15. Dry and wet fine for good tires; ice 0.15 on the high side (0.05–0.1 on smooth ice). → **Fix:** See reviewer note / adjust value. _[sev 4]_ |  |  |
| BRK-D-12 | `export const PEAK_SLIP = 0.15;` | `bays/brakes/rigs/physics.js:41` | ✅ 15 %: ok for pavement (see BRK-L-30). |  |  |
| BRK-D-14 | `const st = { kmh: 80, mass: 1500, surface: 'dry', react: 1.0, t: -1 }; // t<0: idle, else seconds since hazard` | `bays/brakes/rigs/stopping-rig.js:15` | ✅ 80 km/h, 1500 kg, dry, 1.0 s. Mass changes energy but not braking distance in this model; make sure text says so. |  |  |
| BRK-D-15 | `const sSpeed = createSlider({ label: 'Speed', min: 20, max: 130, step: 5, value: st.kmh, unit: 'km/h',` | `bays/brakes/rigs/stopping-rig.js:27` | ✅ 20–130 km/h. |  |  |
| BRK-D-16 | `const sMass = createSlider({ label: 'Car mass', min: 800, max: 2500, step: 100, value: st.mass, unit: 'kg' });` | `bays/brakes/rigs/stopping-rig.js:28` | ✅ 800–2500 kg (kei car to large SUV). Braking distance does not depend on mass in the model (physically right when μ is constant; real brakes fade sooner when heavy). |  |  |
| BRK-D-17 | `const sReact = createSlider({ label: 'Driver reaction time', min: 0.5, max: 2, step: 0.1, value: st.react, unit: 's', format: (v) => v.toFixed(1) });` | `bays/brakes/rigs/stopping-rig.js:29` | ⚠️ Default 1.0 s (range 0.5–2.0 s) is optimistic. Road-design standards use 1.5–2.5 s; alert drivers average ≈ 0.7–1.5 s. → **Fix:** Default 1.5 s. _[sev 4]_ |  |  |

## Quizzes (inspections) (22)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| BRK-Q-01 | Q1 [stopping] “What do brakes do with the car’s motion energy?” — A) Destroy it · B) Turn it into heat ✔ marked correct · C) Store it in the tires · D) Turn it into fuel — Explanation: “Friction converts the kinetic energy into heat in the pads and rotors.” | `bays/brakes/specs/inspections.js:4` | ⚠️ Distractor and explanation ignore regenerative braking (EV/hybrid bay) where energy becomes electricity. Correct for friction brakes only. → **Fix:** Ask "What do friction brakes do…". _[sev 4]_ |  |  |
| BRK-Q-02 | Q2 [stopping] “You double your speed. About how much longer is the braking distance?” — A) The same · B) 2 times · C) 4 times ✔ marked correct · D) 8 times — Explanation: “Distance grows with the square of speed, so 2 × speed means 4 × the braking distance.” | `bays/brakes/specs/inspections.js:5` | ✅ |  |  |
| BRK-Q-03 | Q3 [stopping] “True or false: the total stopping distance includes the distance travelled while you react.” — A) True ✔ marked correct · B) False — Explanation: “Stopping distance = reaction distance + braking distance.” | `bays/brakes/specs/inspections.js:6` | ✅ |  |  |
| BRK-Q-04 | Q4 [stopping] “Which road gives the longest braking distance at the same speed?” — A) Dry · B) Wet · C) Icy ✔ marked correct · D) They are all equal — Explanation: “Less grip means less braking force, so the car needs much more road.” | `bays/brakes/specs/inspections.js:7` | ✅ |  |  |
| BRK-Q-05 | Q1 [discs-drums] “In a disc brake, what squeezes the pads onto the rotor?” — A) A spring · B) Hydraulic pistons in the caliper ✔ marked correct · C) The engine · D) Air — Explanation: “Brake fluid pressure pushes the caliper pistons, which clamp the pads.” | `bays/brakes/specs/inspections.js:10` | ✅ |  |  |
| BRK-Q-06 | Q2 [discs-drums] “What does “self-energizing” mean for a drum brake?” — A) It makes its own electricity · B) The spinning drum drags a shoe harder into itself, boosting the braking ✔ marked correct · C) It cools itself · D) It never wears out — Explanation: “The leading shoe is pulled into the drum, so the brake helps apply itself.” | `bays/brakes/specs/inspections.js:11` | ✅ |  |  |
| BRK-Q-07 | Q3 [discs-drums] “Brake fade happens when…” — A) The brakes are too cold · B) The brakes get so hot that the pads lose grip ✔ marked correct · C) The fluid runs out · D) The tires are worn — Explanation: “Past a certain temperature the pad friction drops, so the same pedal push brakes less.” | `bays/brakes/specs/inspections.js:12` | ✅ |  |  |
| BRK-Q-08 | Q4 [discs-drums] “True or false: drum brakes are more sensitive to a drop in pad friction than disc brakes.” — A) True ✔ marked correct · B) False — Explanation: “The self-energizing effect swings strongly with friction, so drums can go from grabby to weak quickly.” | `bays/brakes/specs/inspections.js:13` | ✅ |  |  |
| BRK-Q-09 | Q1 [abs] “What problem does ABS prevent?” — A) Engine overheating · B) Wheels locking up and skidding ✔ marked correct · C) Flat tires · D) Brake pads wearing — Explanation: “It stops the wheels from locking so you keep steering control and grip.” | `bays/brakes/specs/inspections.js:16` | ✅ |  |  |
| BRK-Q-10 | Q2 [abs] “A locked, skidding tire has…” — A) More grip than a rolling tire at its best · B) Less grip than a tire rolling at a little slip ✔ marked correct · C) Exactly zero grip always · D) Infinite grip — Explanation: “Grip peaks when the tire is slipping just a little (around 15%), and falls when it skids.” | `bays/brakes/specs/inspections.js:17` | ✅ |  |  |
| BRK-Q-11 | Q3 [abs] “How does ABS know a wheel is about to lock?” — A) It listens for squealing · B) Wheel-speed sensors ✔ marked correct · C) The driver tells it · D) The fuel gauge — Explanation: “A wheel-speed sensor reports each wheel’s speed so the computer can spot one slowing too fast.” | `bays/brakes/specs/inspections.js:18` | ✅ |  |  |
| BRK-Q-12 | Q4 [abs] “True or false: with ABS you should pump the brake pedal yourself.” — A) True · B) False ✔ marked correct — Explanation: “Press firmly and hold. The ABS pumps the brakes for you, much faster than a foot can.” | `bays/brakes/specs/inspections.js:19` | ✅ |  |  |
| BRK-Q-13 | Q1 [final] “Braking turns kinetic energy into…” — A) Light · B) Heat ✔ marked correct · C) Sound only · D) Electricity — Explanation: “Friction makes heat.” | `bays/brakes/specs/inspections.js:22` | ⚠️ "Electricity" is a distractor but is the right answer for regenerative braking taught in the EV bay. → **Fix:** Ask "Friction brakes turn kinetic energy into…". _[sev 4]_ |  |  |
| BRK-Q-14 | Q2 [final] “Going from 50 to 100 km/h makes the braking distance about…” — A) 2× · B) 3× · C) 4× ✔ marked correct · D) 10× — Explanation: “Distance goes with speed squared.” | `bays/brakes/specs/inspections.js:23` | ✅ |  |  |
| BRK-Q-15 | Q3 [final] “Stopping distance is…” — A) Braking distance only · B) Reaction distance + braking distance ✔ marked correct · C) Reaction distance only · D) Twice the braking distance — Explanation: “You travel during your reaction time too.” | `bays/brakes/specs/inspections.js:24` | ✅ |  |  |
| BRK-Q-16 | Q4 [final] “Which part clamps the pads in a disc brake?” — A) Drum · B) Shoe · C) Caliper ✔ marked correct · D) Alternator — Explanation: “The caliper holds the pistons and pads.” | `bays/brakes/specs/inspections.js:25` | ✅ |  |  |
| BRK-Q-17 | Q5 [final] “Drum brakes get extra force from…” — A) Self-energizing action ✔ marked correct · B) A bigger pedal · C) Extra fluid · D) Cooling fins — Explanation: “The turning drum drags the leading shoe in tighter.” | `bays/brakes/specs/inspections.js:26` | ✅ |  |  |
| BRK-Q-18 | Q6 [final] “Very hot brakes that stop poorly show…” — A) Brake fade ✔ marked correct · B) ABS · C) Low tire pressure · D) A full tank — Explanation: “Pad friction drops at high temperature.” | `bays/brakes/specs/inspections.js:27` | ✅ |  |  |
| BRK-Q-19 | Q7 [final] “ABS keeps the tire slipping at about…” — A) 0% · B) 15–20% ✔ marked correct · C) 50% · D) 100% — Explanation: “That is near the peak of tire grip.” | `bays/brakes/specs/inspections.js:28` | ⚠️ ABS targets roughly 10–30 % slip depending on surface and system; "15–20 %" is a good teaching value but simplified. → **Fix:** Keep, label "about". _[sev 4]_ |  |  |
| BRK-Q-20 | Q8 [final] “On ice, an ABS stop compared with locked wheels is generally…” — A) Shorter and steerable ✔ marked correct · B) Longer · C) Identical · D) Impossible — Explanation: “The rolling-ish tire grips better than a skidding one, and you can steer.” | `bays/brakes/specs/inspections.js:29` | ✅ |  |  |
| BRK-Q-21 | Q9 [final] “True or false: ABS lets you brake harder than the tires can grip.” — A) True · B) False ✔ marked correct — Explanation: “It cannot beat grip. It helps you use the grip you have.” | `bays/brakes/specs/inspections.js:30` | ✅ |  |  |
| BRK-Q-22 | Q10 [final] “Brake hydraulics (from the Hydraulics bay) pushes on…” — A) Caliper pistons or wheel cylinders ✔ marked correct · B) The fuel pump · C) The radiator · D) The battery — Explanation: “Fluid pressure moves the pistons that apply the pads or shoes.” | `bays/brakes/specs/inspections.js:31` | ✅ |  |  |

## Safety callouts (3)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| BRK-S-M1 | “MISSING: no safety callout in the whole bay. Brake dust (older pads/shoes may contain asbestos) – never blow it off with compressed air; wear a mask and use wet-cleaning.” | `bays/brakes/stations/02-discs-and-drums.html:14` | ❌ Brake dust hazard is a standard part of any brake-work lesson. → **Fix:** Add Safety callout to Station 2. _[sev 2]_ |  |  |
| BRK-S-M2 | “MISSING: brake fluid is toxic/corrosive to paint; after any brake work pump the pedal and test before driving; never drive with a soft or sinking pedal.” | `bays/brakes/stations/03-abs.html:14` | ❌ Brake failure is a life-safety issue; the bay discusses spongy/fade but never says what to do. → **Fix:** Add Safety callout to Station 3 (or 1). _[sev 2]_ |  |  |
| BRK-S-M3 | “MISSING: hot brakes (rotor can exceed 500 °C) cause burns; support vehicle on jack stands (never a jack alone) before removing wheels.” | `bays/brakes/stations/02-discs-and-drums.html:26` | ⚠️ Station invites the learner to "heat up" brakes; real rotors stay dangerously hot for 30+ min. Jack-stand rule appears in suspension/maintenance bays but not here. → **Fix:** Add one line. _[sev 2]_ |  |  |

## Glossary (17)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| BRK-G-01 | **friction**: “The grip between two surfaces rubbing together. Brakes use friction to turn motion into heat.” | `bays/brakes/specs/glossary.js:3` | ✅ |  |  |
| BRK-G-02 | **kinetic-energy**: “The energy something has because it is moving. It grows with mass and with the square of speed.” | `bays/brakes/specs/glossary.js:4` | ✅ |  |  |
| BRK-G-03 | **reaction-distance**: “How far the car travels while the driver notices a hazard and moves a foot to the brake pedal.” | `bays/brakes/specs/glossary.js:5` | ✅ |  |  |
| BRK-G-04 | **braking-distance**: “How far the car travels after the brakes are applied until it stops.” | `bays/brakes/specs/glossary.js:6` | ✅ |  |  |
| BRK-G-05 | **grip**: “How well the tires hold on to the road. Dry roads give lots of grip, wet roads less, ice very little.” | `bays/brakes/specs/glossary.js:7` | ✅ |  |  |
| BRK-G-06 | **brake-pad**: “A block of high-friction material that gets squeezed against a disc.” | `bays/brakes/specs/glossary.js:8` | ✅ |  |  |
| BRK-G-07 | **rotor**: “The metal disc that spins with the wheel. Pads clamp on it. Also called a brake disc.” | `bays/brakes/specs/glossary.js:9` | ✅ |  |  |
| BRK-G-08 | **caliper**: “The clamp that holds the pads on either side of the rotor. Hydraulic pistons push the pads inwards.” | `bays/brakes/specs/glossary.js:10` | ✅ |  |  |
| BRK-G-09 | **drum**: “A hollow metal bowl that spins with the wheel. Brake shoes push outwards against its inside.” | `bays/brakes/specs/glossary.js:11` | ✅ |  |  |
| BRK-G-10 | **shoe**: “A curved brake lining inside a drum brake that presses outwards on the drum.” | `bays/brakes/specs/glossary.js:12` | ✅ |  |  |
| BRK-G-11 | **self-energizing**: “When the spinning drum drags a shoe harder into itself, so the brake helps apply itself.” | `bays/brakes/specs/glossary.js:13` | ✅ |  |  |
| BRK-G-12 | **brake-fade**: “Brakes weakening because they are too hot. The pads lose grip on the rotor or drum.” | `bays/brakes/specs/glossary.js:14` | ✅ |  |  |
| BRK-G-13 | **torque**: “A twisting force. Braking torque is the twist the brake puts against the spinning wheel.” | `bays/brakes/specs/glossary.js:15` | ✅ |  |  |
| BRK-G-14 | **slip**: “How much the tire is sliding compared with the road. 0% means rolling freely, 100% means locked.” | `bays/brakes/specs/glossary.js:16` | ✅ |  |  |
| BRK-G-15 | **wheel-lock**: “When a wheel stops turning while the car is still moving, so the tire skids.” | `bays/brakes/specs/glossary.js:17` | ✅ |  |  |
| BRK-G-16 | **abs**: “Anti-lock Braking System. It rapidly eases and re-applies a brake so the wheel never locks.” | `bays/brakes/specs/glossary.js:18` | ✅ |  |  |
| BRK-G-17 | **wheel-speed-sensor**: “A sensor at each wheel that tells the ABS computer how fast the wheel is turning.” | `bays/brakes/specs/glossary.js:19` | ✅ |  |  |

## Worked-number checks (run against the real modules)

- Braking distance from 100 km/h: dry 43.7 m, wet 65.6 m, ice 262.3 m at μ 0.9/0.6/0.15 ✅ (formula v²/2μg).
- Quarter-car simulation at 80 km/h: dry ABS 32.5 m vs locked 37.3 m; wet 48.5 vs 59.9 m; ice 172.8 vs 209.9 m. ABS is ≈ 16 % better (dry) → 18 % (wet) → 18 % (ice), and 16 % over theoretical peak on dry (28.0 m). Believable (real ABS achieves ≈ 90–95 % of the peak) ✅.
- E at 100 km/h, 1500 kg = 578.7 kJ ✅. Rotor temperature rise from one stop (¼ of energy, 8 kg) = 39 °C ✅ arithmetic.
- Disc torque at 50 bar, μ 0.4: 2 × 0.4 × (50e5 × 19.2e-4) × 0.12 = 921.6 N·m ✅. Drum torque (same pressure, 4.5 cm² cylinder): 280.7 N·m (BF 1.247). Drum BF at μ = 0.2 → 0.509 vs disc 0.4, so drum is more sensitive: ✅ consistent with Q-08.

