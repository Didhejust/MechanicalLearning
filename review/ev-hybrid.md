# EV and hybrid — review sheet (EVH)

**Live pages:** `/MechanicalLearning/bays/ev-hybrid/index.html`  
`/MechanicalLearning/bays/ev-hybrid/stations/01-battery-pack.html`  
`/MechanicalLearning/bays/ev-hybrid/stations/02-electric-motor.html`  
`/MechanicalLearning/bays/ev-hybrid/stations/03-regen-and-hybrids.html`  
`/MechanicalLearning/bays/ev-hybrid/stations/04-final-inspection.html`

**Items:** 190 (✅ 179 · ⚠️ 10 · ❌ 1). **Model assumptions:** Cell-count pack model (3.7 V, 5 Ah, 70 g cells, +35 % pack mass), steady-speed consumption from rolling + drag + aux, ideal constant-torque/constant-power motor (320 N·m, 150 kW, ×9 reduction), regen blend with speed and SoC limits, series/parallel hybrid power-flow table with 90 % per conversion.

How to mark: write ✅ (correct), ❌ (wrong), or ✏️ (needs edit) in the *Reviewer mark* column and a note if you like. The *Your check* column is the AI reviewer's opinion, not a ruling.

## Lesson claims (74)

### Station 1: The battery pack

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| EVH-L-01 | “Big idea An EV battery pack is thousands of small cells wired together. Cells in series add voltage and strings in parallel add energy, and the pack carries high voltage that needs special respect.” | `bays/ev-hybrid/stations/01-battery-pack.html:14` | ✅ |  |  |
| EVH-L-02 | “A battery pack is built from small cells of about 3.7 volts. Wiring cells end to end in series adds their voltages, so about 108 of them make roughly 400 V. Wiring strings side by side in parallel adds capacity without changing the voltage.” | `bays/ev-hybrid/stations/01-battery-pack.html:20` | ✅ |  |  |
| EVH-L-03 | “More energy means more range, but the extra cells also add weight, and consumption rises with speed and weight. That is why doubling the battery does not quite double the range.” | `bays/ev-hybrid/stations/01-battery-pack.html:21` | ✅ |  |  |
| EVH-L-04 | “A battery management system watches every group of cells. Contactors connect the pack to the car and open when the car is off or after a crash. The cables are coloured orange, because anything above about 60 V is high voltage.” | `bays/ev-hybrid/stations/01-battery-pack.html:22` | ✅ |  |  |
| EVH-L-05 | “Try it: change the series and parallel cell counts, the highway speed and the charger power. Click the parts in the diagram to learn about them.” | `bays/ev-hybrid/stations/01-battery-pack.html:23` | ✅ |  |  |
| EVH-L-06 | “Pack voltage = cells in series × 3.7 V = 0 × 3.7 = 0 V” | `bays/ev-hybrid/stations/01-battery-pack.html:29` | ✅ |  |  |
| EVH-L-07 | “Energy = series × parallel × 3.7 V × 5 Ah ÷ 1000 = 0 × 0 × 3.7 × 5 ÷ 1000 = 0 kWh” | `bays/ev-hybrid/stations/01-battery-pack.html:30` | ✅ |  |  |
| EVH-L-08 | “Range = energy × 90% usable ÷ consumption = 0 × 0.9 ÷ 0 kWh per 1000 km = 0 km” | `bays/ev-hybrid/stations/01-battery-pack.html:31` | ✅ |  |  |
| EVH-L-09 | “Cells in series add voltage. Cells in parallel add capacity.” | `bays/ev-hybrid/stations/01-battery-pack.html:35` | ✅ |  |  |
| EVH-L-10 | “Energy in kWh sets the range, but extra weight and speed use it up faster.” | `bays/ev-hybrid/stations/01-battery-pack.html:36` | ✅ |  |  |
| EVH-L-11 | “Above about 60 volts DC counts as high voltage. In an EV the cables are orange.” | `bays/ev-hybrid/stations/01-battery-pack.html:37` | ✅ |  |  |
| EVH-L-12 | “Only trained people should work on the high-voltage system, with it locked out.” | `bays/ev-hybrid/stations/01-battery-pack.html:38` | ✅ |  |  |

### Station 2: The electric motor

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| EVH-L-13 | “Big idea An electric motor has no explosions. Three alternating currents make a magnetic field that rotates, and a magnet inside follows it. It gives full torque from zero rpm.” | `bays/ev-hybrid/stations/02-electric-motor.html:14` | ✅ |  |  |
| EVH-L-14 | “Inside the stator are coils. The inverter turns the battery's DC into three-phase AC, three currents each a third of a cycle apart. Together they create a magnetic field that rotates around the stator. The magnet in the rotor follows the field, and the faster the supply frequency, the faster the motor spins.” | `bays/ev-hybrid/stations/02-electric-motor.html:20` | ✅ |  |  |
| EVH-L-15 | “A torque curve shows what the motor can deliver at each speed. An electric motor gives its maximum torque right from zero rpm and holds it up to the base speed. After that it is limited by power, so torque falls as speed rises. A combustion engine has to rev up before it makes its best torque and cannot idle below a few hundred rpm.” | `bays/ev-hybrid/stations/02-electric-motor.html:21` | ⚠️ Torque "held" up to base speed is the ideal curve; real motors also derate with temperature and battery state, and induction/PM motors differ. → **Fix:** Optional label "ideal curve". _[sev 4]_ |  |  |
| EVH-L-16 | “Because the motor works over such a wide speed range, most EVs use a single-speed reduction gear and no gear changes. Compare the curves with the engines from the Engine bay.” | `bays/ev-hybrid/stations/02-electric-motor.html:22` | ⚠️ Most but not all EVs use a single speed (e.g. Porsche Taycan rear axle has two). → **Fix:** "most EVs". _[sev 5]_ |  |  |
| EVH-L-17 | “Try it: move the motor speed slider, press Play on the animation, and pick different engines to compare.” | `bays/ev-hybrid/stations/02-electric-motor.html:23` | ✅ |  |  |
| EVH-L-18 | “Power = torque × speed. Motor: 0 N·m × 0 rpm × 2π ÷ 60 = 0 kW” | `bays/ev-hybrid/stations/02-electric-motor.html:28` | ✅ |  |  |
| EVH-L-19 | “Field speed = 120 × frequency ÷ poles. With 4 poles at 0 Hz that is 0 rpm.” | `bays/ev-hybrid/stations/02-electric-motor.html:29` | ✅ |  |  |
| EVH-L-20 | “Road speed = motor rpm ÷ 9 × tire circumference. Here: 0 km/h.” | `bays/ev-hybrid/stations/02-electric-motor.html:30` | ✅ |  |  |
| EVH-L-21 | “Three-phase currents make a rotating magnetic field, and the rotor follows it.” | `bays/ev-hybrid/stations/02-electric-motor.html:34` | ✅ |  |  |
| EVH-L-22 | “An electric motor gives full torque from zero rpm.” | `bays/ev-hybrid/stations/02-electric-motor.html:35` | ✅ |  |  |
| EVH-L-23 | “Above the base speed, power is the limit and torque falls.” | `bays/ev-hybrid/stations/02-electric-motor.html:36` | ✅ |  |  |
| EVH-L-24 | “A wide speed range means one fixed gear is enough.” | `bays/ev-hybrid/stations/02-electric-motor.html:37` | ✅ |  |  |

### Station 3: Regeneration and hybrids

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| EVH-L-25 | “Big idea When you slow down, an electric motor can run backwards as a generator and put energy back in the battery. Hybrids combine an engine and a motor in different ways to save fuel.” | `bays/ev-hybrid/stations/03-regen-and-hybrids.html:14` | ✅ |  |  |
| EVH-L-26 | “Regenerative braking uses the motor as a generator. It resists the car's motion, slows the car and sends power back to the battery. It works best at moderate braking and speed. It fades at very low speeds, and a full battery (state of charge near 100%) cannot take any more.” | `bays/ev-hybrid/stations/03-regen-and-hybrids.html:20` | ✅ |  |  |
| EVH-L-27 | “For stronger braking the car uses its friction brakes too. The computer does this blended braking so the pedal always feels the same. Read more about friction brakes in the Braking bay.” | `bays/ev-hybrid/stations/03-regen-and-hybrids.html:21` | ✅ |  |  |
| EVH-L-28 | “A hybrid adds a battery and motor to an engine. In a series hybrid the engine only turns a generator, and the motor alone drives the wheels. In a parallel hybrid both the engine and the motor can drive the wheels, together or separately.” | `bays/ev-hybrid/stations/03-regen-and-hybrids.html:22` | ✅ |  |  |
| EVH-L-29 | “Try it: on the first tab, accelerate, coast and brake with regen on and off. On the second tab, compare the two hybrid types in each driving mode.” | `bays/ev-hybrid/stations/03-regen-and-hybrids.html:23` | ✅ |  |  |
| EVH-L-30 | “Energy in the moving car = ½ × mass × speed². For a 1600 kg car at 100 km/h that is about 0.17 kWh.” | `bays/ev-hybrid/stations/03-regen-and-hybrids.html:29` | ✅ |  |  |
| EVH-L-31 | “Energy recovered ≈ 70% of the speed energy lost, because of losses in the motor, inverter and battery. Now: 0 Wh recovered so far.” | `bays/ev-hybrid/stations/03-regen-and-hybrids.html:30` | ⚠️ "Energy recovered ≈ 70 % of the speed energy lost" is an upper figure for a single deceleration; over a real drive cycle regen recovers ≈ 10–25 % of the traction energy because of speed limits, friction-brake use and aero/rolling losses taking part of the kinetic energy anyway. → **Fix:** Add "at best". _[sev 4]_ |  |  |
| EVH-L-32 | “Power flows in a hybrid: wheel power = engine power sent directly + motor power × 90%.” | `bays/ev-hybrid/stations/03-regen-and-hybrids.html:31` | ✅ |  |  |
| EVH-L-33 | “Regeneration turns braking energy back into battery charge.” | `bays/ev-hybrid/stations/03-regen-and-hybrids.html:35` | ✅ |  |  |
| EVH-L-34 | “Friction brakes blend in for hard braking, low speed and a full battery.” | `bays/ev-hybrid/stations/03-regen-and-hybrids.html:36` | ✅ |  |  |
| EVH-L-35 | “A series hybrid drives the wheels only with the motor. A parallel hybrid can use the engine, the motor, or both.” | `bays/ev-hybrid/stations/03-regen-and-hybrids.html:37` | ✅ |  |  |
| EVH-L-36 | “Hybrids save fuel by switching the engine off at low load and recovering braking energy.” | `bays/ev-hybrid/stations/03-regen-and-hybrids.html:38` | ✅ |  |  |

### Station 4: Final inspection

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| EVH-L-37 | “Big idea Show what you know. Ten questions from every station. Score 8 or more to pass and earn the badge on the bay overview.” | `bays/ev-hybrid/stations/04-final-inspection.html:14` | ✅ |  |  |
| EVH-L-38 | “★ Passed inspection” | `bays/ev-hybrid/stations/04-final-inspection.html:15` | ✅ |  |  |

### EV & Hybrid

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| EVH-L-39 | “Electric and hybrid vehicles store energy in a big battery, drive with electric motors, and win back energy when braking. Three short stations with interactive demos and a quick inspection (quiz) after each. It helps to know the batteries and wiring from the Electrical bay and the friction brakes in the Braking bay.” | `bays/ev-hybrid/index.html:14` | ✅ |  |  |

### motor-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| EVH-L-40 | “Currents add up to zero, but their field turns” | `bays/ev-hybrid/rigs/motor-rig.js:49` | ✅ |  |  |
| EVH-L-41 | “At ${st.rpm} rpm the motor already delivers ${mt.toFixed(0)} N·m, its full torque. The engine can barely idle here. That is why electric cars feel so quick from a standstill.” | `bays/ev-hybrid/rigs/motor-rig.js:68` | ✅ |  |  |
| EVH-L-42 | “Below the base speed (${Math.round(P.motorBaseRpm()).toLocaleString()} rpm) the motor gives its maximum torque, ${mt.toFixed(0)} N·m, and power rises with speed.” | `bays/ev-hybrid/rigs/motor-rig.js:69` | ✅ |  |  |
| EVH-L-43 | “Above the base speed the motor is limited by power (${P.MOTOR.peakKw} kW), so torque falls as speed rises. It can still spin to 12,000 rpm, so one fixed gear is enough: at ${st.rpm.toLocaleString()} rpm the car does about ${P.roadSpeedKmh(st.rpm).toFixed(0)} km/h.” | `bays/ev-hybrid/rigs/motor-rig.js:70` | ✅ |  |  |

### pack-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| EVH-L-44 | “A battery pack drawn as a grid of cells. Columns are cells in series, rows are cells in parallel. An orange high-voltage cable leaves the pack through a contactor. Bars below compare the pack voltage with a 12 volt car battery and the 60 volt high-voltage limit.” | `bays/ev-hybrid/rigs/pack-rig.js:13` | ✅ |  |  |
| EVH-L-45 | “${v} cells in series, ${Math.round(v * 3.7)} volts” | `bays/ev-hybrid/rigs/pack-rig.js:17` | ✅ |  |  |
| EVH-L-46 | “Click or tab to a part of the pack in the diagram to learn about it.” | `bays/ev-hybrid/rigs/pack-rig.js:30` | ✅ |  |  |
| EVH-L-47 | “Battery pack: ${st.s} in series × ${st.p} in parallel (not all cells drawn)” | `bays/ev-hybrid/rigs/pack-rig.js:41` | ✅ |  |  |
| EVH-L-48 | “Pack voltage compared with a 12 V car battery” | `bays/ev-hybrid/rigs/pack-rig.js:50` | ✅ |  |  |
| EVH-L-49 | “${st.s} cells in series add up to ${Math.round(volts)} V, and ${st.p} parallel strings give ${(P.packCapacityAh(st.p)).toFixed(0)} Ah, so the pack stores ${kwh.toFixed(1)} kWh. The car weighs ${Math.round(mass)} kg with the pack and uses about ${Math.round(wh)} Wh per km at ${st.speed} km/h, so the range is about ${Math.round(range)} km. ${hv ? 'At this voltage the cables are orange and the system” | `bays/ev-hybrid/rigs/pack-rig.js:61` | ✅ |  |  |

### regen-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| EVH-L-50 | “An electric car on a road with bars showing battery power, state of charge, and how the braking force is split between regeneration and friction brakes.” | `bays/ev-hybrid/rigs/regen-rig.js:17` | ✅ |  |  |
| EVH-L-51 | “Friction brakes are covered in the <a href="../../brakes/index.html">Braking bay</a>, and the battery and wiring in the <a href="../../electrical/index.html">Electrical bay</a>.” | `bays/ev-hybrid/rigs/regen-rig.js:30` | ✅ |  |  |
| EVH-L-52 | “Braking force: regen (green) + friction (grey)” | `bays/ev-hybrid/rigs/regen-rig.js:47` | ✅ |  |  |
| EVH-L-53 | “Driving: the battery sends power to the motor and the car speeds up.” | `bays/ev-hybrid/rigs/regen-rig.js:55` | ✅ |  |  |
| EVH-L-54 | “Coasting: the motor is not driving, so no battery power is used. Drag and rolling resistance slow the car slowly.” | `bays/ev-hybrid/rigs/regen-rig.js:55` | ✅ |  |  |
| EVH-L-55 | “Braking with regeneration: the motor acts as a generator, slows the car and charges the battery. The friction brakes are barely needed.” | `bays/ev-hybrid/rigs/regen-rig.js:56` | ✅ |  |  |
| EVH-L-56 | “Hard braking: regeneration is limited by the motor and power limit, so the friction brakes make up the rest. The driver feels one smooth pedal.” | `bays/ev-hybrid/rigs/regen-rig.js:57` | ✅ |  |  |
| EVH-L-57 | “Regeneration is off, so all the braking is done by the friction brakes and the energy becomes heat.” | `bays/ev-hybrid/rigs/regen-rig.js:58` | ✅ |  |  |
| EVH-L-58 | “Stopped. Press the accelerator to drive, then the brake to see regeneration. Regeneration fades away at very low speed, so friction brakes do the last bit.” | `bays/ev-hybrid/rigs/regen-rig.js:58` | ✅ |  |  |
| EVH-L-59 | “Power flow diagram for a hybrid car with an engine, battery, electric motor and wheels. Arrows show where power flows and how much, in kilowatts.” | `bays/ev-hybrid/rigs/regen-rig.js:70` | ✅ |  |  |
| EVH-L-60 | “Series: engine → generator → electricity → motor → wheels” | `bays/ev-hybrid/rigs/regen-rig.js:103` | ✅ |  |  |
| EVH-L-61 | “Parallel: engine and motor can both turn the wheels” | `bays/ev-hybrid/rigs/regen-rig.js:103` | ✅ |  |  |
| EVH-L-62 | “Pulling away: the battery powers the motor and the engine stays off. This saves fuel in town.” | `bays/ev-hybrid/rigs/regen-rig.js:109` | ✅ |  |  |
| EVH-L-63 | “Highway cruise: the engine runs at its most efficient point, making electricity for the motor and topping up the battery. The wheels are still turned only by the motor.” | `bays/ev-hybrid/rigs/regen-rig.js:109` | ✅ |  |  |
| EVH-L-64 | “Hard acceleration: the generator and the battery both feed the motor for extra power.” | `bays/ev-hybrid/rigs/regen-rig.js:109` | ✅ |  |  |
| EVH-L-65 | “Braking: the motor works as a generator and charges the battery.” | `bays/ev-hybrid/rigs/regen-rig.js:109` | ✅ |  |  |
| EVH-L-66 | “Pulling away: the motor drives the wheels alone and the engine is off.” | `bays/ev-hybrid/rigs/regen-rig.js:110` | ✅ |  |  |
| EVH-L-67 | “Highway cruise: the engine drives the wheels directly through the gearbox. This avoids converting energy to electricity and back.” | `bays/ev-hybrid/rigs/regen-rig.js:110` | ✅ |  |  |
| EVH-L-68 | “Hard acceleration: the engine and the electric motor both turn the wheels together.” | `bays/ev-hybrid/rigs/regen-rig.js:110` | ✅ |  |  |
| EVH-L-69 | “Braking: the motor works as a generator and charges the battery.” | `bays/ev-hybrid/rigs/regen-rig.js:110` | ✅ |  |  |

### parts panel

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| EVH-L-70 | “PART Battery cells: does: Thousands of small cells store the energy. Wiring them in series raises the voltage, and wiring strings of them in parallel raises the capacity. \| analogy: Like a huge box of AA batteries, wired up in rows and columns. \| if it fails: One weak cell drags down its whole string and can shorten the pack’s range.” | `bays/ev-hybrid/specs/parts.js:3` | ✅ |  |  |
| EVH-L-71 | “PART Battery management system (BMS): does: A small computer that watches the voltage and temperature of every group of cells, balances them and tells the car how much energy is left. \| analogy: Like a teacher keeping an eye on every student in the class. \| if it fails: A faulty BMS can show the wrong range or switch the car off to protect the pack.” | `bays/ev-hybrid/specs/parts.js:6` | ✅ |  |  |
| EVH-L-72 | “PART Contactors (main switches): does: Heavy relays that connect the pack to the car. They open when the car is off, and automatically after a crash or fault. \| analogy: Like the main breaker in a house. \| if it fails: A stuck contactor can leave the high-voltage system live, so technicians always verify it is dead before working.” | `bays/ev-hybrid/specs/parts.js:9` | ✅ |  |  |
| EVH-L-73 | “PART Orange high-voltage cable: does: Carries hundreds of volts and big currents from the pack to the inverter and motor. The orange colour warns that it is dangerous. \| analogy: Like a power line in your car, not a normal wire. \| if it fails: Damaged insulation can be deadly. Never touch, cut or probe orange cables unless you are trained and the system is locked out.” | `bays/ev-hybrid/specs/parts.js:12` | ✅ |  |  |
| EVH-L-74 | “PART Cooling plate: does: A plate with liquid coolant flowing through it that carries heat away from the cells so the pack stays at a safe temperature while charging and driving. \| analogy: Like a tiny radiator under the battery. \| if it fails: A cooling leak or failed pump can overheat cells and limit power or charging.” | `bays/ev-hybrid/specs/parts.js:15` | ✅ |  |  |

## Formulas and constants (34)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| EVH-F-01 | `G` — g = 9.80665. | `bays/ev-hybrid/rigs/physics.js:2` | ✅ |  |  |
| EVH-F-02 | `CELL_V` — Cell: 3.7 V, 5 Ah (18.5 Wh), 70 g → 264 Wh/kg at cell level ✓ (21700 NMC cells 250–270). | `bays/ev-hybrid/rigs/physics.js:6` | ✅ |  |  |
| EVH-F-03 | `cellCount` — cells = S × P. | `bays/ev-hybrid/rigs/physics.js:7` | ✅ |  |  |
| EVH-F-04 | `packVoltage` — V_pack = S × 3.7 ✓. | `bays/ev-hybrid/rigs/physics.js:8` | ✅ |  |  |
| EVH-F-05 | `packCapacityAh` — Ah_pack = P × 5 ✓. | `bays/ev-hybrid/rigs/physics.js:9` | ✅ |  |  |
| EVH-F-06 | `packKwh` — kWh = S·P·V·Ah ÷ 1000 ✓. 108 × 36 → 71.9 kWh. | `bays/ev-hybrid/rigs/physics.js:11` | ✅ |  |  |
| EVH-F-07 | `packMassKg` — Mass = cells × 0.07 × 1.35 (see flag). | `bays/ev-hybrid/rigs/physics.js:13` | ⚠️ Pack mass = cells × 0.07 kg × 1.35 gives ≈ 196 Wh/kg at pack level (72 kWh = 367 kg); real 2024 packs are ≈ 140–180 Wh/kg, so mass and range are slightly optimistic. → **Fix:** Use ×1.6 overhead, or say "approximate". _[sev 5]_ |  |  |
| EVH-F-08 | `HV_THRESHOLD` — High-voltage limit 60 V DC ✓ (ECE R100 class B: > 60 V DC or > 30 V AC rms). | `bays/ev-hybrid/rigs/physics.js:15` | ✅ |  |  |
| EVH-F-09 | `isHighVoltage` — HV if volts > 60. | `bays/ev-hybrid/rigs/physics.js:16` | ✅ |  |  |
| EVH-F-10 | `BODY_KG` — Body mass 1200 kg without pack (typical glider ≈ 900–1300 kg). | `bays/ev-hybrid/rigs/physics.js:17` | ✅ |  |  |
| EVH-F-11 | `vehicleMassKg` — Vehicle = body + pack = 1567 kg for the default pack. | `bays/ev-hybrid/rigs/physics.js:18` | ✅ |  |  |
| EVH-F-12 | `consumptionWhPerKm` — Wh/km = [C_rr m g + ½ ρ C_dA v²] ÷ 3.6 ÷ η + P_aux ÷ v; C_rr 0.011, C_dA 0.7 m², η 0.85, aux 800 W, ρ 1.2. 90 km/h → 150 Wh/km ✓ plausible (real 150–180). | `bays/ev-hybrid/rigs/physics.js:20` | ✅ |  |  |
| EVH-F-13 | `rangeKm` — Range = kWh × 1000 × 0.9 ÷ Wh/km: 432 km at 90 km/h, 269 km at 130 km/h ✓ plausible. | `bays/ev-hybrid/rigs/physics.js:27` | ✅ |  |  |
| EVH-F-14 | `chargeTimeMin` — Time = kWh (0.8 − 0.1) ÷ (kW × 0.92) × 60 (see flag). | `bays/ev-hybrid/rigs/physics.js:28` | ⚠️ Charge time assumes constant charger power: 10–80 % of 71.9 kWh at 150 kW = 21.9 min. Real DC fast charging tapers (power falls above ≈ 50–60 % SoC and with cold/hot cells), so 10–80 % typically takes 25–40 min on a 150 kW charger. → **Fix:** Label "best case, no taper" or add a taper. _[sev 4]_ |  |  |
| EVH-F-15 | `motorPowerKw` — P[kW] = T × rpm × 2π ÷ 60 ÷ 1000 ✓. | `bays/ev-hybrid/rigs/physics.js:31` | ✅ |  |  |
| EVH-F-16 | `MOTOR` — Motor 320 N·m, 150 kW, 12 000 rpm: realistic mid-size EV (e.g. 150 kW/320 N·m). | `bays/ev-hybrid/rigs/physics.js:32` | ✅ |  |  |
| EVH-F-17 | `motorTorque` — T = min(T_peak, P_peak ÷ ω): flat to base speed, then 1/ω ✓ ideal. | `bays/ev-hybrid/rigs/physics.js:34` | ✅ |  |  |
| EVH-F-18 | `motorBaseRpm` — Base rpm = P × 60 ÷ (2π T) = 4476 rpm ✓. | `bays/ev-hybrid/rigs/physics.js:39` | ✅ |  |  |
| EVH-F-19 | `syncRpm` — n_sync = 120 f ÷ poles ✓ (poles = pole count, e.g. 4 → 3000 rpm at 100 Hz). | `bays/ev-hybrid/rigs/physics.js:41` | ✅ |  |  |
| EVH-F-20 | `supplyFreqHz` — f = rpm × poles ÷ 120. | `bays/ev-hybrid/rigs/physics.js:42` | ✅ |  |  |
| EVH-F-21 | `threePhase` — Three phases 0°, −120°, +120°, sum 0 ✓. | `bays/ev-hybrid/rigs/physics.js:44` | ✅ |  |  |
| EVH-F-22 | `REDUCTION` — Reduction 9:1 ✓ typical (8–10). | `bays/ev-hybrid/rigs/physics.js:48` | ✅ |  |  |
| EVH-F-23 | `roadSpeedKmh` — v = (rpm ÷ 9) × 2π r × 60/1000, r = 0.33 m: 12 000 rpm → 166 km/h ✓. | `bays/ev-hybrid/rigs/physics.js:49` | ✅ |  |  |
| EVH-F-24 | `kineticKwh` — E = ½ m v² in kWh: 1600 kg @ 100 km/h = 0.171 kWh ✓. | `bays/ev-hybrid/rigs/physics.js:52` | ✅ |  |  |
| EVH-F-25 | `regenEnergyKwh` — Recovered = 0.7 × ΔKE: 100 → 0 = 0.120 kWh ✓. | `bays/ev-hybrid/rigs/physics.js:54` | ✅ |  |  |
| EVH-F-26 | `REGEN` — Regen limits 4000 N and 60 kW (≈ 0.25 g, realistic). | `bays/ev-hybrid/rigs/physics.js:55` | ✅ |  |  |
| EVH-F-27 | `blendBraking` — Regen share = min(demand, 4000 N, 60 kW ÷ v) × speed fade (linear to 12 km/h) × SoC factor (full taper 90→98 %). 3000 N at 50 km/h → all regen; at 5 km/h 1250 N regen; at 95 % SoC 1125 N regen ✓ plausible. | `bays/ev-hybrid/rigs/physics.js:57` | ✅ |  |  |
| EVH-F-28 | `CAR` — Car: 1600 kg, 60 kWh, 6000 N drive, 150 kW, 10 kN max braking, C_dA 0.7, C_rr 0.011, η 0.9. | `bays/ev-hybrid/rigs/physics.js:66` | ✅ |  |  |
| EVH-F-29 | `evStep` — One-step integration of drive/drag/blended-brake with energy accounting. | `bays/ev-hybrid/rigs/physics.js:70` | ✅ |  |  |
| EVH-F-30 | `initialState` — Initial state, SoC 60 %. | `bays/ev-hybrid/rigs/physics.js:81` | ✅ |  |  |
| EVH-F-31 | `HYBRID_TYPES` — Hybrid types. | `bays/ev-hybrid/rigs/physics.js:84` | ✅ |  |  |
| EVH-F-32 | `HYBRID_MODES` — Demand: launch 15 kW, cruise 25 kW, accelerate 90 kW, brake −30 kW (road-load at ≈ 100 km/h is typically 15–25 kW ✓). | `bays/ev-hybrid/rigs/physics.js:85` | ✅ |  |  |
| EVH-F-33 | `hybridFlows` — See flag. Driving cases ✓: series cruise engine 40 kW → gen 36 → motor 27.8 → wheels 25, battery −8.2 (charging); parallel accelerate 60 kW engine + 30 kW motor ✓. | `bays/ev-hybrid/rigs/physics.js:97` | ❌ Braking branch uses motorKw = demand ÷ 0.9 (−33.3 kW for −30 kW at the wheels), i.e. the generator produces more electrical power (33 kW) than the mechanical power absorbed (30 kW). Regeneration loses energy: electrical = mechanical × 0.9 = 27 kW. The battery arrow in the braking diagram and EVH-L-65/69 numbers are therefore 11 % too high, and the "check" wheelPowerKw() hides it by using the same wrong factor. → **Fix:** For demand < 0: motorKw = demand × EF (−27 kW); update wheelPowerKw check (wheel = motorKw ÷ EF when regenerating) and the unit tests. _[sev 3]_ |  |  |
| EVH-F-34 | `wheelPowerKw` — Check function: wheels = mech + 0.9 × motor; for braking uses motor × 0.9 (hides the regen error). | `bays/ev-hybrid/rigs/physics.js:113` | ✅ |  |  |

## Defaults and presets (20)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| EVH-D-03 | `const st = { rpm: 3000, engine: 'sport', ang: 30 };` | `bays/ev-hybrid/rigs/motor-rig.js:17` | ✅ Motor demo 3000 rpm, "sport" engine compared. |  |  |
| EVH-D-04 | `const sR = createSlider({ label: 'Motor speed', min: 0, max: 12000, step: 250, value: st.rpm, unit: 'rpm', format: (v) => v.toLocaleString() });` | `bays/ev-hybrid/rigs/motor-rig.js:19` | ✅ 0–12 000 rpm. |  |  |
| EVH-D-06 | `const st = { s: 108, p: 36, speed: 90, charger: 150 };` | `bays/ev-hybrid/rigs/pack-rig.js:15` | ✅ 108S × 36P (400 V, 72 kWh), 90 km/h, 150 kW charger: realistic 2020s EV. |  |  |
| EVH-D-07 | `const sS = createSlider({ label: 'Cells in series (adds voltage)', min: 60, max: 220, step: 4, value: st.s,` | `bays/ev-hybrid/rigs/pack-rig.js:17` | ✅ 60–220 cells in series (≈ 220–810 V) covers 400 V and 800 V platforms. |  |  |
| EVH-D-08 | `const sP = createSlider({ label: 'Cells in parallel (adds capacity)', min: 10, max: 100, step: 2, value: st.p,` | `bays/ev-hybrid/rigs/pack-rig.js:18` | ✅ 10–100 parallel strings (≈ 9–93 kWh at 108S). |  |  |
| EVH-D-09 | `const sV = createSlider({ label: 'Highway speed', min: 50, max: 130, step: 5, value: st.speed, unit: 'km/h' });` | `bays/ev-hybrid/rigs/pack-rig.js:19` | ✅ 50–130 km/h. |  |  |
| EVH-D-10 | `export const G = 9.80665;` | `bays/ev-hybrid/rigs/physics.js:2` | ✅ 9.80665. |  |  |
| EVH-D-11 | `const RHO = 1.2; // air density, kg/m³` | `bays/ev-hybrid/rigs/physics.js:3` | ✅ 1.2 kg/m³. |  |  |
| EVH-D-12 | `export const CELL_V = 3.7, CELL_AH = 5, CELL_KG = 0.07;` | `bays/ev-hybrid/rigs/physics.js:6` | ✅ See EVH-F-02. |  |  |
| EVH-D-13 | `export const HV_THRESHOLD = 60;` | `bays/ev-hybrid/rigs/physics.js:15` | ✅ 60 V. |  |  |
| EVH-D-14 | `export const BODY_KG = 1200;` | `bays/ev-hybrid/rigs/physics.js:17` | ✅ 1200 kg body. |  |  |
| EVH-D-15 | `export const MOTOR = { peakNm: 320, peakKw: 150, maxRpm: 12000 };` | `bays/ev-hybrid/rigs/physics.js:32` | ✅ 320 N·m / 150 kW / 12 000 rpm. |  |  |
| EVH-D-16 | `export const REDUCTION = 9; // fixed gear reduction between motor and wheels` | `bays/ev-hybrid/rigs/physics.js:48` | ✅ 9:1. |  |  |
| EVH-D-17 | `export const REGEN = { maxForceN: 4000, maxKw: 60 };` | `bays/ev-hybrid/rigs/physics.js:55` | ✅ Regen 4000 N / 60 kW. |  |  |
| EVH-D-18 | `export const CAR = { massKg: 1600, capacityKwh: 60, driveMaxN: 6000, maxKw: 150, brakeMaxN: 10000, cdA: 0.7, crr: 0.011, eff: 0.9 };` | `bays/ev-hybrid/rigs/physics.js:66` | ✅ Car 1600 kg, 60 kWh (note: pack rig default 72 kWh – different cars, unlabelled). |  |  |
| EVH-D-19 | `export const HYBRID_MODES = [ { id: 'launch', label: 'Pulling away', demandKw: 15 }, { id: 'cruise', label: 'Highway cruise', demandKw: 25 }, { id: 'accelerate', label: 'Hard acceleration', demandKw: 90 }, { id: 'brake', label: 'Braking', demandKw: -30 }, ];` | `bays/ev-hybrid/rigs/physics.js:85` | ✅ Hybrid modes 15/25/90/−30 kW (scale plausible). |  |  |
| EVH-D-20 | `const EF = 0.9; // each electrical conversion step` | `bays/ev-hybrid/rigs/physics.js:91` | ✅ 90 % per conversion step (motor/inverter/generator ≈ 90–95 % each). |  |  |
| EVH-D-21 | `const st = { throttle: 0, brake: 0, regenOn: true, car: { ...P.initialState(0.6), v: 0 }, road: 0 };` | `bays/ev-hybrid/rigs/regen-rig.js:18` | ✅ Regen on, SoC 60 %, standing. |  |  |
| EVH-D-22 | `const sT = createSlider({ label: 'Accelerator pedal', min: 0, max: 100, step: 5, value: 0, unit: '%' });` | `bays/ev-hybrid/rigs/regen-rig.js:19` | ✅ 0–100 %. |  |  |
| EVH-D-23 | `const sB = createSlider({ label: 'Brake pedal', min: 0, max: 100, step: 5, value: 0, unit: '%' });` | `bays/ev-hybrid/rigs/regen-rig.js:20` | ✅ 0–100 %. |  |  |

## Quizzes (inspections) (22)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| EVH-Q-01 | Q1 [battery-pack] “What happens to pack voltage when you add more cells in series?” — A) It goes up ✔ marked correct · B) It goes down · C) It stays the same · D) It becomes AC — Explanation: “Series voltages add: each cell adds about 3.7 V.” | `bays/ev-hybrid/specs/inspections.js:4` | ✅ |  |  |
| EVH-Q-02 | Q2 [battery-pack] “What does adding strings of cells in parallel increase?” — A) Capacity (energy), at the same voltage ✔ marked correct · B) Voltage only · C) The car’s weight only · D) Nothing — Explanation: “Parallel strings add capacity (amp-hours) without changing voltage.” | `bays/ev-hybrid/specs/inspections.js:5` | ✅ |  |  |
| EVH-Q-03 | Q3 [battery-pack] “What colour are high-voltage cables in an electric car?” — A) Orange ✔ marked correct · B) Green · C) White · D) Black — Explanation: “Orange warns of high voltage. Treat them as dangerous.” | `bays/ev-hybrid/specs/inspections.js:6` | ✅ |  |  |
| EVH-Q-04 | Q4 [battery-pack] “True or false: a car with a bigger battery always goes twice as far, because the extra weight does not matter.” — A) True · B) False ✔ marked correct — Explanation: “Extra weight uses more energy per km, so the gain is less than proportional.” | `bays/ev-hybrid/specs/inspections.js:7` | ✅ |  |  |
| EVH-Q-05 | Q1 [electric-motor] “What makes the rotor of an AC motor spin?” — A) A rotating magnetic field from the stator ✔ marked correct · B) A fuel explosion · C) A belt · D) A spark — Explanation: “Three-phase currents create a magnetic field that rotates and drags the rotor with it.” | `bays/ev-hybrid/specs/inspections.js:10` | ✅ |  |  |
| EVH-Q-06 | Q2 [electric-motor] “Why can electric cars manage with one gear?” — A) A motor delivers torque over a very wide speed range ✔ marked correct · B) They are slow · C) They have no wheels · D) The battery is heavy — Explanation: “Torque is high from zero rpm and the motor can spin to 12,000 rpm or more.” | `bays/ev-hybrid/specs/inspections.js:11` | ✅ |  |  |
| EVH-Q-07 | Q3 [electric-motor] “Compared with a combustion engine, an electric motor gives its maximum torque…” — A) From zero rpm ✔ marked correct · B) Only at high rpm · C) Only at the redline · D) Only when warm — Explanation: “That is why electric cars feel so quick off the line.” | `bays/ev-hybrid/specs/inspections.js:12` | ✅ |  |  |
| EVH-Q-08 | Q4 [electric-motor] “Above the motor’s base speed, torque…” — A) Falls, because power is the limit ✔ marked correct · B) Rises · C) Stays flat · D) Reverses — Explanation: “Power is torque × speed. At constant power, torque falls as speed rises.” | `bays/ev-hybrid/specs/inspections.js:13` | ✅ |  |  |
| EVH-Q-09 | Q1 [regen-hybrids] “How does regenerative braking work?” — A) The motor acts as a generator and charges the battery ✔ marked correct · B) The brakes make electricity directly · C) The tires store energy · D) The engine starts — Explanation: “The motor resists the car’s motion and sends the energy back to the battery.” | `bays/ev-hybrid/specs/inspections.js:16` | ✅ |  |  |
| EVH-Q-10 | Q2 [regen-hybrids] “Why do EVs still need friction brakes?” — A) Regen is limited at low speed, high demand and a full battery ✔ marked correct · B) Regen never works · C) They look better · D) Friction brakes charge the battery — Explanation: “The computer blends regen and friction so the stop is always strong enough.” | `bays/ev-hybrid/specs/inspections.js:17` | ✅ |  |  |
| EVH-Q-11 | Q3 [regen-hybrids] “In a series hybrid, what drives the wheels?” — A) Only the electric motor ✔ marked correct · B) Only the engine · C) Both always · D) Neither — Explanation: “The engine only turns a generator.” | `bays/ev-hybrid/specs/inspections.js:18` | ✅ |  |  |
| EVH-Q-12 | Q4 [regen-hybrids] “In a parallel hybrid, at highway cruise the car often…” — A) Runs mostly on the engine ✔ marked correct · B) Runs only on the battery · C) Switches the engine off and rolls · D) Needs no energy — Explanation: “The engine is efficient at steady load, so it drives the wheels directly.” | `bays/ev-hybrid/specs/inspections.js:19` | ✅ |  |  |
| EVH-Q-13 | Q1 [final] “More cells in series gives…” — A) Higher voltage ✔ marked correct · B) Lower voltage · C) Less energy only · D) AC power — Explanation: “Voltages add in series.” | `bays/ev-hybrid/specs/inspections.js:22` | ✅ |  |  |
| EVH-Q-14 | Q2 [final] “Pack energy (kWh) depends on…” — A) Voltage and capacity together ✔ marked correct · B) Colour · C) Tire size · D) Only the cable length — Explanation: “Energy = voltage × amp-hours.” | `bays/ev-hybrid/specs/inspections.js:23` | ✅ |  |  |
| EVH-Q-15 | Q3 [final] “Before working near the high-voltage system you should…” — A) Follow the shutdown procedure and use trained, insulated methods ✔ marked correct · B) Cut the orange cable to test it · C) Assume it is safe because the car is off · D) Touch the cable quickly — Explanation: “High voltage can kill. Only trained people should work on it, with the system locked out.” | `bays/ev-hybrid/specs/inspections.js:24` | ✅ |  |  |
| EVH-Q-16 | Q4 [final] “Which makes range worse?” — A) Higher speed ✔ marked correct · B) Lower speed · C) Smoother driving · D) A lighter car — Explanation: “Air drag grows with the square of speed.” | `bays/ev-hybrid/specs/inspections.js:25` | ✅ |  |  |
| EVH-Q-17 | Q5 [final] “The stator’s job is to…” — A) Create a rotating magnetic field ✔ marked correct · B) Spin as the output shaft · C) Store energy · D) Cool the battery — Explanation: “The rotor then follows the field.” | `bays/ev-hybrid/specs/inspections.js:26` | ✅ |  |  |
| EVH-Q-18 | Q6 [final] “An electric motor’s torque curve is flat up to…” — A) The base speed ✔ marked correct · B) The redline · C) Zero rpm only · D) 100 rpm — Explanation: “Then constant power takes over.” | `bays/ev-hybrid/specs/inspections.js:27` | ✅ |  |  |
| EVH-Q-19 | Q7 [final] “The inverter…” — A) Turns battery DC into three-phase AC for the motor ✔ marked correct · B) Cools the pack · C) Charges the 12 V battery only · D) Opens the doors — Explanation: “It also controls the motor’s speed and torque.” | `bays/ev-hybrid/specs/inspections.js:28` | ✅ |  |  |
| EVH-Q-20 | Q8 [final] “Regen works best…” — A) In moderate braking at moderate speed with room in the battery ✔ marked correct · B) With a full battery · C) Right at a standstill · D) Only in reverse — Explanation: “A full battery or a near-stopped car limits regen.” | `bays/ev-hybrid/specs/inspections.js:29` | ✅ |  |  |
| EVH-Q-21 | Q9 [final] “A parallel hybrid differs from a series hybrid because…” — A) The engine can drive the wheels directly ✔ marked correct · B) It has no battery · C) It has no motor · D) It has no wheels — Explanation: “In a series hybrid the engine only turns a generator.” | `bays/ev-hybrid/specs/inspections.js:30` | ✅ |  |  |
| EVH-Q-22 | Q10 [final] “During braking a hybrid’s battery is…” — A) Charged by regen ✔ marked correct · B) Always discharged · C) Disconnected · D) Replaced — Explanation: “Regen puts motion energy back into the battery.” | `bays/ev-hybrid/specs/inspections.js:31` | ✅ |  |  |

## Safety callouts (14)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| EVH-S-01 | “Safety: the orange cables in an EV or hybrid carry hundreds of volts and can kill. Never touch, cut or probe them. Only trained technicians should work on the high-voltage system, using a lockout, insulated gloves and a service disconnect. After a crash, treat the car as live even if it is switched off.” | `bays/ev-hybrid/stations/01-battery-pack.html:24` | ✅ |  |  |
| EVH-S-02 | “Safety: a hybrid can start its engine at any moment and its orange cables carry high voltage, so never assume a quiet car is off.” | `bays/ev-hybrid/stations/03-regen-and-hybrids.html:24` | ✅ |  |  |
| EVH-S-03 | “wrong: 'A stuck contactor can leave the high-voltage system live, so technicians always verify it is dead before working.' },” | `bays/ev-hybrid/specs/parts.js:11` | ✅ |  |  |
| EVH-S-04 | “cable: { name: 'Orange high-voltage cable', does: 'Carries hundreds of volts and big currents from the pack to the inverter and motor. The orange colour warns that it is dangerous.',” | `bays/ev-hybrid/specs/parts.js:12` | ✅ |  |  |
| EVH-S-05 | “wrong: 'Damaged insulation can be deadly. Never touch, cut or probe orange cables unless you are trained and the system is locked out.' },” | `bays/ev-hybrid/specs/parts.js:14` | ✅ |  |  |
| EVH-S-06 | “const svg = el('svg', { viewBox: '0 0 640 456', role: 'group', 'aria-label': 'A battery pack drawn as a grid of cells. Columns are cells in series, rows are cells in parallel. An orange high-voltage cable leaves the pack through a contactor. Bars below compare the pack voltage with a 12 volt car bat” | `bays/ev-hybrid/rigs/pack-rig.js:13` | ✅ |  |  |
| EVH-S-07 | “ro.innerHTML = [['volts', 'Pack voltage'], ['hv', 'Safety class'], ['kwh', 'Energy stored'], ['cells', 'Cells in the pack'], ['mass', 'Pack mass'], ['range', 'Range at this speed'], ['charge', 'Charge 10 to 80%']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).j” | `bays/ev-hybrid/rigs/pack-rig.js:26` | ✅ |  |  |
| EVH-S-08 | “kids.push(bms, cooling, cable, cont, lbl(px + 90, py - 14, 'to inverter', 'middle', 11, false), lbl(px + 50, py - 28, hv ? '⚠ HIGH VOLTAGE (orange)' : 'low voltage', 'middle', 11));” | `bays/ev-hybrid/rigs/pack-rig.js:47` | ✅ |  |  |
| EVH-S-09 | “el('line', { x1: sx(60), y1: by - 6, x2: sx(60), y2: by + 26, stroke: 'var(--bad)', 'stroke-width': 3, 'stroke-dasharray': '4 3' }), lbl(sx(60) + 4, by + 52, '60 V: high-voltage limit', 'start', 11),” | `bays/ev-hybrid/rigs/pack-rig.js:52` | ✅ |  |  |
| EVH-S-10 | “$('volts').textContent = `${Math.round(volts)} V`; $('hv').textContent = hv ? 'HIGH VOLTAGE' : 'Low voltage'; $('kwh').textContent = `${kwh.toFixed(1)} kWh`; $('cells').textContent = P.cellCount(st.s, st.p).toLocaleString(); $('mass').textContent = `${Math.round(P.packMassKg(st.s, st.p))} kg`;” | `bays/ev-hybrid/rigs/pack-rig.js:59` | ✅ |  |  |
| EVH-S-11 | “if (lastHv !== hv) { lastHv = hv; announce(hv ? 'High voltage pack' : 'Low voltage'); }” | `bays/ev-hybrid/rigs/pack-rig.js:63` | ✅ |  |  |
| EVH-S-M1 | “MISSING: battery fire / thermal runaway (can reignite hours later; needs large amounts of water and fire-service involvement). Damaged packs must be quarantined away from buildings.” | `bays/ev-hybrid/stations/01-battery-pack.html:24` | ⚠️ Safety note covers shock but not the second major EV hazard. → **Fix:** Add a sentence to the Station 1 safety callout. _[sev 2]_ |  |  |
| EVH-S-M2 | “MISSING: lifting an EV/hybrid – use only the maker’s jacking points (the battery pack sits under the floor); and charging safety (do not use damaged cables, plugs or wet connectors).” | `bays/ev-hybrid/stations/01-battery-pack.html:24` | ⚠️ Jacking on the pack or a damaged charging cable is a realistic beginner mistake. → **Fix:** Add to Station 1 safety callout. _[sev 2]_ |  |  |
| EVH-S-M3 | “MISSING: waiting time for stored energy in HV capacitors after shutdown and the "ready" light/silent-start hazard; the bay says "never assume a quiet car is off" for hybrids only.” | `bays/ev-hybrid/stations/03-regen-and-hybrids.html:24` | ⚠️ The EV (not just hybrid) can be "ready" in silence; capacitors stay charged for minutes. → **Fix:** Add to the Station 3 safety callout. _[sev 2]_ |  |  |

## Glossary (26)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| EVH-G-01 | **battery-pack**: “The large battery under an electric car’s floor, made of hundreds or thousands of small cells wired together.” | `bays/ev-hybrid/specs/glossary.js:3` | ✅ |  |  |
| EVH-G-02 | **cell**: “One small battery unit, about 3.7 volts. Packs are built from thousands of them.” | `bays/ev-hybrid/specs/glossary.js:4` | ⚠️ 3.7 V is NMC/NCA lithium-ion; LFP cells (used in many EVs) are 3.2 V. → **Fix:** "about 3.2–3.7 volts". _[sev 5]_ |  |  |
| EVH-G-03 | **series**: “Cells connected end to end so their voltages add up. More cells in series means higher voltage.” | `bays/ev-hybrid/specs/glossary.js:5` | ✅ |  |  |
| EVH-G-04 | **parallel**: “Cells connected side by side so their capacities add up. More cells in parallel means more energy at the same voltage.” | `bays/ev-hybrid/specs/glossary.js:6` | ✅ |  |  |
| EVH-G-05 | **voltage**: “The electrical push, measured in volts. Most EV packs run at about 400 volts, some at 800.” | `bays/ev-hybrid/specs/glossary.js:7` | ✅ |  |  |
| EVH-G-06 | **capacity-kwh**: “How much energy the pack stores, in kilowatt-hours. A bigger number means more range.” | `bays/ev-hybrid/specs/glossary.js:8` | ✅ |  |  |
| EVH-G-07 | **range**: “How far the car can go on a full charge.” | `bays/ev-hybrid/specs/glossary.js:9` | ✅ |  |  |
| EVH-G-08 | **consumption**: “How much energy the car uses per kilometre, in watt-hours per km. Speed, weight and wind all matter.” | `bays/ev-hybrid/specs/glossary.js:10` | ✅ |  |  |
| EVH-G-09 | **high-voltage**: “Anything above about 60 volts DC. At these voltages electricity can seriously injure or kill.” | `bays/ev-hybrid/specs/glossary.js:11` | ✅ |  |  |
| EVH-G-10 | **orange-cable**: “High-voltage cables in electric and hybrid vehicles are coloured orange as a warning. Never touch or cut them.” | `bays/ev-hybrid/specs/glossary.js:12` | ✅ |  |  |
| EVH-G-11 | **contactor**: “A heavy-duty switch that connects the battery to the car’s high-voltage system. It opens when the car is off or after a crash.” | `bays/ev-hybrid/specs/glossary.js:13` | ✅ |  |  |
| EVH-G-12 | **bms**: “Battery management system. A computer that monitors every cell’s voltage and temperature and protects the pack.” | `bays/ev-hybrid/specs/glossary.js:14` | ✅ |  |  |
| EVH-G-13 | **service-disconnect**: “A plug or switch technicians use to break the pack into safe, lower-voltage sections before work.” | `bays/ev-hybrid/specs/glossary.js:15` | ⚠️ "break the pack into safe, lower-voltage sections" – the sections are lower but still hazardous (typically 200–400 V DC each side of a 400–800 V pack). A service disconnect is one step in the procedure (followed by testing for zero volts), not a guarantee of safety. → **Fix:** "…splits the pack into lower-voltage sections; technicians still test that everything is dead before touching it." _[sev 2]_ |  |  |
| EVH-G-14 | **inverter**: “Electronics that turn the battery’s DC into the three-phase AC an electric motor needs, and control its speed and torque.” | `bays/ev-hybrid/specs/glossary.js:16` | ✅ |  |  |
| EVH-G-15 | **stator**: “The fixed outer part of an electric motor. Its coils create a magnetic field that rotates.” | `bays/ev-hybrid/specs/glossary.js:17` | ✅ |  |  |
| EVH-G-16 | **rotor**: “The spinning part of an electric motor. It follows the rotating magnetic field.” | `bays/ev-hybrid/specs/glossary.js:18` | ✅ |  |  |
| EVH-G-17 | **three-phase**: “Three alternating currents, each a third of a cycle apart, that together make a smooth rotating magnetic field.” | `bays/ev-hybrid/specs/glossary.js:19` | ✅ |  |  |
| EVH-G-18 | **torque-curve**: “A graph of how much twisting force a motor or engine gives at each speed.” | `bays/ev-hybrid/specs/glossary.js:20` | ✅ |  |  |
| EVH-G-19 | **base-speed**: “The motor speed up to which torque stays at its maximum. Above it the motor is limited by power, so torque falls.” | `bays/ev-hybrid/specs/glossary.js:21` | ✅ |  |  |
| EVH-G-20 | **single-speed**: “A fixed gear reduction between the motor and wheels. Electric motors work over such a wide speed range that they usually need no gearbox shifts.” | `bays/ev-hybrid/specs/glossary.js:22` | ✅ |  |  |
| EVH-G-21 | **regenerative-braking**: “Using the motor as a generator while slowing down, so some of the car’s motion energy goes back into the battery.” | `bays/ev-hybrid/specs/glossary.js:23` | ✅ |  |  |
| EVH-G-22 | **blended-braking**: “The car’s computer mixing regenerative braking and friction brakes so the pedal feels the same.” | `bays/ev-hybrid/specs/glossary.js:24` | ✅ |  |  |
| EVH-G-23 | **soc**: “State of charge: how full the battery is, in percent.” | `bays/ev-hybrid/specs/glossary.js:25` | ✅ |  |  |
| EVH-G-24 | **hybrid**: “A vehicle that combines a combustion engine with an electric motor and a battery.” | `bays/ev-hybrid/specs/glossary.js:26` | ✅ |  |  |
| EVH-G-25 | **series-hybrid**: “A hybrid where the engine only turns a generator. The electric motor alone drives the wheels.” | `bays/ev-hybrid/specs/glossary.js:27` | ✅ |  |  |
| EVH-G-26 | **parallel-hybrid**: “A hybrid where both the engine and the electric motor can turn the wheels, together or separately.” | `bays/ev-hybrid/specs/glossary.js:28` | ✅ |  |  |

## Worked-number checks (run against the real modules)

- Default pack 108S36P: 399.6 V, 71.9 kWh, 367 kg pack, 1567 kg vehicle; consumption 98 / 150 / 240 Wh/km at 50 / 90 / 130 km/h; range 662 / 432 / 269 km ✅ plausible.
- Motor: base speed 4476 rpm; torque at 8000 rpm = 179 N·m; 12 000 rpm = 166 km/h ✅. Sync speed 4 poles, 100 Hz = 3000 rpm ✅.
- Regen: KE 1600 kg @ 100 km/h = 0.171 kWh ✅; recovered 0.120 kWh (70 %) ✅.
- Hybrid braking flows: demand −30 kW → motorKw −33.3 kW, battery −33.3 kW: ❌ more electrical than mechanical power (should be −27 kW).
- DC fast charging 10–80 % of 71.9 kWh at 150 kW: 21.9 min (constant power, no taper).

