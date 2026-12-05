# Lighting — review sheet (LIT)

**Live pages:** `/MechanicalLearning/bays/lighting/index.html`  
`/MechanicalLearning/bays/lighting/stations/01-lamps-wiring-and-relays.html`  
`/MechanicalLearning/bays/lighting/stations/02-beams-aim-and-seeing-distance.html`  
`/MechanicalLearning/bays/lighting/stations/03-finding-the-fault.html`  
`/MechanicalLearning/bays/lighting/stations/04-final-inspection.html`

**Items:** 167 (✅ 157 · ⚠️ 9 · ❌ 1). **Model assumptions:** Halogen = resistor rated 55 W at 13.2 V (3.17 Ω) with light ∝ V^3.4; HID/LED = constant-power drivers; seeing distance = √(candela × reflectance ÷ 0.375); stopping with 1.5 s reaction and μ 0.7; headlamp circuit solved as a series chain with 6 test points.

How to mark: write ✅ (correct), ❌ (wrong), or ✏️ (needs edit) in the *Reviewer mark* column and a note if you like. The *Your check* column is the AI reviewer's opinion, not a ruling.

## Lesson claims (73)

### Station 1: Lamps, wiring and relays

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| LIT-L-01 | “Big idea A headlamp is only as bright as the voltage that reaches it. Wiring that wastes voltage dims the lamp, and halogen bulbs lose light very quickly when the voltage falls.” | `bays/lighting/stations/01-lamps-wiring-and-relays.html:14` | ✅ |  |  |
| LIT-L-02 | “A headlamp circuit starts at the battery, passes a fuse and a relay, runs through the lamp and returns by the ground (the car body). The headlight switch only tells the relay when to close.” | `bays/lighting/stations/01-lamps-wiring-and-relays.html:20` | ✅ |  |  |
| LIT-L-03 | “Three kinds of lamp are common. A halogen bulb is cheap but wastes most of its energy as heat. HID and LED lamps make about three to four times as much light for each watt (their luminous efficacy) and last far longer. Total light is measured in lumens.” | `bays/lighting/stations/01-lamps-wiring-and-relays.html:21` | ⚠️ Efficacy ratio "three to four times" matches the table (27 lm/W halogen vs 91 HID, 100 LED), but "last far longer" and the lm/W figures are for the bare lamp; whole-headlamp (optics) efficiency is lower. → **Fix:** Optional "at the lamp". _[sev 5]_ |  |  |
| LIT-L-04 | “Any resistance in the wiring takes some of the voltage before it reaches the lamp. That loss is the voltage drop, and the lost power turns to heat in the wire. Corrosion in a connector is a common cause. A halogen bulb is very sensitive: its light falls with about the 3.4th power of the voltage. HID and LED lamps have drivers that hold the light steady until the voltage is very low, but they draw more current to do…” | `bays/lighting/stations/01-lamps-wiring-and-relays.html:22` | ✅ |  |  |
| LIT-L-05 | “Try it: choose Old car: no relay, corroded connector, then switch the wiring to a relay and remove the corrosion.” | `bays/lighting/stations/01-lamps-wiring-and-relays.html:23` | ✅ |  |  |
| LIT-L-06 | “Lamp resistance = rated voltage² ÷ watts. A 55 W halogen at 13.2 V has about 3.2 Ω.” | `bays/lighting/stations/01-lamps-wiring-and-relays.html:29` | ⚠️ Fine and correct: 55 W is the rating at 13.2 V test voltage (ECE R37). The Electrical bay uses 2.6 Ω = 12²/55, i.e. 55 W at 12 V – inconsistent (see ELC-L-27). → **Fix:** Align both bays on 13.2 V / 3.2 Ω. _[sev 5]_ |  |  |
| LIT-L-07 | “Current = supply voltage ÷ (lamp resistance + wiring resistance) = 0 A. Voltage at the lamp = current × lamp resistance = 0 V.” | `bays/lighting/stations/01-lamps-wiring-and-relays.html:30` | ✅ |  |  |
| LIT-L-08 | “Halogen light ∝ (lamp voltage ÷ 13.2)3.4 = 0% of rated. Heat wasted in the wiring = current² × wiring resistance = 0 W.” | `bays/lighting/stations/01-lamps-wiring-and-relays.html:31` | ✅ |  |  |
| LIT-L-09 | “The lamp only gets the voltage that is left after the wiring takes its share.” | `bays/lighting/stations/01-lamps-wiring-and-relays.html:35` | ✅ |  |  |
| LIT-L-10 | “Halogen light falls with about the 3.4th power of voltage, so small losses dim it a lot.” | `bays/lighting/stations/01-lamps-wiring-and-relays.html:36` | ✅ |  |  |
| LIT-L-11 | “A relay lets short, thick wires carry the heavy current, so the voltage drop is small.” | `bays/lighting/stations/01-lamps-wiring-and-relays.html:37` | ✅ |  |  |
| LIT-L-12 | “LED and HID lamps make three to four times as much light per watt as halogen.” | `bays/lighting/stations/01-lamps-wiring-and-relays.html:38` | ✅ |  |  |

### Station 2: Beams, aim and seeing distance

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| LIT-L-13 | “Big idea At night you can only stop for what you can see. If your stopping distance is longer than your seeing distance, you are driving faster than your headlights allow.” | `bays/lighting/stations/02-beams-aim-and-seeing-distance.html:14` | ✅ |  |  |
| LIT-L-14 | “The low beam is aimed down and has a sharp cutoff so it does not dazzle oncoming drivers. The high beam lights the road much farther but must be dipped when other traffic is near.” | `bays/lighting/stations/02-beams-aim-and-seeing-distance.html:20` | ✅ |  |  |
| LIT-L-15 | “Light on a target falls with the square of the distance, and a dark target reflects very little. That sets the seeing distance: about 40 m for a pedestrian in dark clothes with halogen low beams, but much farther for a retroreflective road sign. A cloudy lens cuts the light, a heavy load tips the nose up and shifts the aim, and a beam aimed too high causes glare for other drivers.” | `bays/lighting/stations/02-beams-aim-and-seeing-distance.html:21` | ⚠️ Seeing distance model uses illumination on the target ∝ I·ρ/d² with a fixed threshold; a real detection also depends on glare, contrast and the return path (1/d⁴ for the light reaching the eye). The "about 40 m" figure for a dark-clothed pedestrian with halogen low beams is in the published range (≈ 25–55 m), so the number is fine; the statement "falls with the square of the distance" is only half of the story. → **Fix:** Keep, label "simple model". _[sev 4]_ |  |  |
| LIT-L-16 | “Your stopping distance is the distance covered during your reaction time plus the braking distance. At 80 km/h it is about 70 m. If that is longer than your seeing distance you are overdriving your headlights, and a hazard you notice will be hit before you can stop.” | `bays/lighting/stations/02-beams-aim-and-seeing-distance.html:22` | ✅ |  |  |
| LIT-L-17 | “Try it: choose Fast on a dark road, then switch to high beam, then try a different lamp.” | `bays/lighting/stations/02-beams-aim-and-seeing-distance.html:23` | ✅ |  |  |
| LIT-L-18 | “Light on a target ∝ intensity × reflectance ÷ distance². You notice the target when this passes a threshold, so seeing distance = √(intensity × reflectance ÷ threshold) = 0 m.” | `bays/lighting/stations/02-beams-aim-and-seeing-distance.html:29` | ✅ |  |  |
| LIT-L-19 | “Stopping distance = speed × reaction time + speed² ÷ (2 × 0.7 × 9.81) = 0 m at the speed you chose. The fastest speed that still fits in the seeing distance is 0 km/h.” | `bays/lighting/stations/02-beams-aim-and-seeing-distance.html:30` | ✅ |  |  |
| LIT-L-20 | “Seeing distance falls with the square root of the beam intensity: halve the light and you lose about 30% of your view.” | `bays/lighting/stations/02-beams-aim-and-seeing-distance.html:34` | ✅ |  |  |
| LIT-L-21 | “You are overdriving your headlights when stopping distance is longer than seeing distance.” | `bays/lighting/stations/02-beams-aim-and-seeing-distance.html:35` | ✅ |  |  |
| LIT-L-22 | “Keep lenses clean and the aim correct, and re-check the aim after loading the car.” | `bays/lighting/stations/02-beams-aim-and-seeing-distance.html:36` | ✅ |  |  |
| LIT-L-23 | “Use high beams when the road is empty and dip them for other traffic.” | `bays/lighting/stations/02-beams-aim-and-seeing-distance.html:37` | ✅ |  |  |

### Station 3: Finding the fault

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| LIT-L-24 | “Big idea A fault shows up as a change in voltage. Move a voltmeter along the circuit and look for where the voltage disappears or drops.” | `bays/lighting/stations/03-finding-the-fault.html:14` | ✅ |  |  |
| LIT-L-25 | “When a lamp is dark or dim, a multimeter set to volts tells you where the problem is. Put the black probe on the car body and move the red probe along the circuit with the lamp switched on.” | `bays/lighting/stations/03-finding-the-fault.html:20` | ✅ |  |  |
| LIT-L-26 | “Battery voltage up to a point and 0 V after it is an open circuit at that point: a blown fuse, a worn switch or a failed relay.” | `bays/lighting/stations/03-finding-the-fault.html:22` | ✅ |  |  |
| LIT-L-27 | “Voltage that falls by several volts across a connector or wire is a voltage drop test result: that connection has too much resistance.” | `bays/lighting/stations/03-finding-the-fault.html:23` | ✅ |  |  |
| LIT-L-28 | “A ground side that reads several volts instead of near 0 V means a bad ground.” | `bays/lighting/stations/03-finding-the-fault.html:24` | ✅ |  |  |
| LIT-L-29 | “Full voltage at the lamp with a good ground and no light means the bulb has failed.” | `bays/lighting/stations/03-finding-the-fault.html:25` | ✅ |  |  |
| LIT-L-30 | “Try it: probe each point from B to G and note where the reading changes. Then press Show the fault to check, or choose a diagnosis. Press New mystery fault for another round.” | `bays/lighting/stations/03-finding-the-fault.html:27` | ✅ |  |  |
| LIT-L-31 | “Voltage drop across a part = current × its resistance. With 0 A flowing and 0 V at the probe, the lamp has 0 V across it.” | `bays/lighting/stations/03-finding-the-fault.html:33` | ✅ |  |  |
| LIT-L-32 | “A good connector drops less than about 0.2 V. A drop of more than a volt shows high resistance.” | `bays/lighting/stations/03-finding-the-fault.html:34` | ✅ |  |  |
| LIT-L-33 | “Probe along the circuit with the lamp on: the fault is where the voltage vanishes or falls.” | `bays/lighting/stations/03-finding-the-fault.html:38` | ✅ |  |  |
| LIT-L-34 | “Battery voltage then 0 V means an open circuit at that part.” | `bays/lighting/stations/03-finding-the-fault.html:39` | ✅ |  |  |
| LIT-L-35 | “A big drop across a connector means corrosion or a bad connection.” | `bays/lighting/stations/03-finding-the-fault.html:40` | ✅ |  |  |
| LIT-L-36 | “A ground side that reads high instead of near 0 V means a bad ground.” | `bays/lighting/stations/03-finding-the-fault.html:41` | ✅ |  |  |

### Station 4: Final inspection

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| LIT-L-37 | “Big idea Show what you know. Ten questions from every station. Score 8 or more to pass and earn the badge on the bay overview.” | `bays/lighting/stations/04-final-inspection.html:14` | ✅ |  |  |
| LIT-L-38 | “★ Passed inspection” | `bays/lighting/stations/04-final-inspection.html:15` | ✅ |  |  |

### Lighting & Visibility

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| LIT-L-39 | “You can only avoid what you can see. Three short stations with interactive demos and a quick inspection (quiz) after each: how a headlamp circuit works, how far a beam lets you see, and how to find a fault with a voltmeter. This bay builds on the Electrical bay.” | `bays/lighting/index.html:14` | ✅ |  |  |

### beam-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| LIT-L-40 | “A road seen from above at night. A car on the left shines its beam. A blue marker shows how far you can see a target, a red marker shows where the car would stop, and a scale below shows distance in metres.” | `bays/lighting/rigs/beam-rig.js:10` | ✅ |  |  |
| LIT-L-41 | “Overdriving the headlights: you stop ${Math.round(stop - see)} m after you see the target.” | `bays/lighting/rigs/beam-rig.js:50` | ✅ |  |  |
| LIT-L-42 | “You can stop ${Math.round(see - stop)} m before the target.” | `bays/lighting/rigs/beam-rig.js:50` | ✅ |  |  |
| LIT-L-43 | “With ${st.beam} beams you first notice a ${P.TARGETS[st.target].name.toLowerCase()} at ${Math.round(see)} m.” | `bays/lighting/rigs/beam-rig.js:53` | ✅ |  |  |
| LIT-L-44 | “At ${st.speed} km/h it takes ${Math.round(stop)} m to stop, so you would hit it. The fastest safe speed is about ${Math.round(safe)} km/h.” | `bays/lighting/rigs/beam-rig.js:54` | ✅ |  |  |
| LIT-L-45 | “At ${st.speed} km/h you need ${Math.round(stop)} m to stop, which fits.” | `bays/lighting/rigs/beam-rig.js:54` | ✅ |  |  |
| LIT-L-46 | “The beam is aimed high, so you see farther but oncoming drivers are dazzled.” | `bays/lighting/rigs/beam-rig.js:55` | ✅ |  |  |
| LIT-L-47 | “The beam is aimed low and lights the road close to the car but not far ahead.” | `bays/lighting/rigs/beam-rig.js:56` | ✅ |  |  |
| LIT-L-48 | “A cloudy lens scatters light, so less of it reaches the road.” | `bays/lighting/rigs/beam-rig.js:57` | ✅ |  |  |
| LIT-L-49 | “Weight in the rear tips the nose up and raises the beam.” | `bays/lighting/rigs/beam-rig.js:58` | ✅ |  |  |

### fault-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| LIT-L-50 | “Voltage is present at the battery and stops at the fuse. Everything after it reads 0 V.” | `bays/lighting/rigs/fault-rig.js:9` | ✅ |  |  |
| LIT-L-51 | “The fuse is fine but the relay coil feed reads 0 V even with the switch on. The break is in the switch circuit.” | `bays/lighting/rigs/fault-rig.js:10` | ✅ |  |  |
| LIT-L-52 | “The coil gets its voltage, but the relay output reads 0 V. The contacts did not close.” | `bays/lighting/rigs/fault-rig.js:11` | ✅ |  |  |
| LIT-L-53 | “Voltage is good up to the connector and falls by several volts across it. That lost voltage is the voltage drop. The lamp is dim.” | `bays/lighting/rigs/fault-rig.js:12` | ✅ |  |  |
| LIT-L-54 | “Voltage reaches the lamp but the ground side reads several volts instead of near 0 V. A bad ground leaves the lamp with less than the full voltage.” | `bays/lighting/rigs/fault-rig.js:13` | ✅ |  |  |
| LIT-L-55 | “The full battery voltage reaches the lamp and the ground side reads 0 V, yet the lamp is dark. The filament has broken.” | `bays/lighting/rigs/fault-rig.js:14` | ✅ |  |  |
| LIT-L-56 | “A headlamp circuit from the battery through the fuse, relay and a connector to the lamp and ground. Six test points are marked B, F, S, K, L and G.” | `bays/lighting/rigs/fault-rig.js:18` | ✅ |  |  |
| LIT-L-57 | “Black probe on the car body (ground). Readings are against ground.” | `bays/lighting/rigs/fault-rig.js:52` | ✅ |  |  |
| LIT-L-58 | “Not ${P.FAULTS[st.answered].toLowerCase()}. Compare the voltages at neighbouring points and find where they change.” | `bays/lighting/rigs/fault-rig.js:58` | ✅ |  |  |
| LIT-L-59 | “Move the probe along the circuit. The fault is between the last point that reads battery voltage and the first that does not, or where the voltage falls.” | `bays/lighting/rigs/fault-rig.js:60` | ✅ |  |  |

### lamp-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| LIT-L-60 | “Wiring diagram of a headlamp circuit: battery, fuse, relay, headlight switch and lamp. Select a part for details. The lamp glows brighter as more voltage reaches it.” | `bays/lighting/rigs/lamp-rig.js:12` | ✅ |  |  |
| LIT-L-61 | “Heavy current uses short thick wires through the relay.” | `bays/lighting/rigs/lamp-rig.js:55` | ✅ |  |  |
| LIT-L-62 | “No relay: the full lamp current goes through the long wires and the dash switch.” | `bays/lighting/rigs/lamp-rig.js:55` | ✅ |  |  |
| LIT-L-63 | “Resistance in the lamp path: ${(ohms * 1000).toFixed(0)} mΩ” | `bays/lighting/rigs/lamp-rig.js:56` | ✅ |  |  |
| LIT-L-64 | “The ${P.LAMPS[st.lamp].name} lamp gets ${s.lampV.toFixed(1)} V and gives ${Math.round(s.brightness * 100)}% of its rated light.” | `bays/lighting/rigs/lamp-rig.js:61` | ✅ |  |  |
| LIT-L-65 | “Halogen light falls steeply with voltage: it goes with roughly the 3.4th power. A small loss in the wiring costs a lot of light.” | `bays/lighting/rigs/lamp-rig.js:62` | ✅ |  |  |
| LIT-L-66 | “The HID or LED driver holds the light steady down to a low voltage. The driver draws more current as the voltage falls, so the wiring loss is higher.” | `bays/lighting/rigs/lamp-rig.js:63` | ✅ |  |  |
| LIT-L-67 | “The wiring wastes ${s.wastedW.toFixed(1)} W as heat, which can warm and melt a connector.” | `bays/lighting/rigs/lamp-rig.js:64` | ✅ |  |  |
| LIT-L-68 | “Without a relay, thin wires and the dash switch carry the whole current. Fitting a relay uses short thick wires and cuts that loss.” | `bays/lighting/rigs/lamp-rig.js:65` | ✅ |  |  |

### parts panel

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| LIT-L-69 | “PART Battery and alternator: does: Provide the 12 to 14 volts that push current through the circuit. The alternator raises the voltage to about 14 volts while the engine runs. \| analogy: Like the pump that pushes water around a heating system. \| if it fails: A weak battery or failing alternator lowers the voltage and dims every light, especially halogens, whose light falls steeply as voltage drops.” | `bays/lighting/specs/parts.js:3` | ✅ |  |  |
| LIT-L-70 | “PART Fuse: does: A thin strip of metal that melts if too much current flows, so a short circuit cannot overheat the wires and start a fire. \| analogy: Like the safety valve on a pressure cooker. \| if it fails: A blown fuse means something drew too much current. Replace it with the same rating, and if it keeps blowing, look for a short.” | `bays/lighting/specs/parts.js:6` | ✅ |  |  |
| LIT-L-71 | “PART Headlight switch: does: The driver’s control. In a modern car it only carries a tiny current to tell the relay when to turn the lamps on. \| analogy: Like a light switch that controls a big machine through a smaller one. \| if it fails: Worn contacts give flickering or no lights. If the switch carried the full lamp current directly, it would burn out and the wires behind the dash would heat up.” | `bays/lighting/specs/parts.js:9` | ✅ |  |  |
| LIT-L-72 | “PART Relay: does: A small current through a coil pulls a heavy contact closed. The short, thick wires of the relay circuit carry the big lamp current with very little voltage loss. \| analogy: Like a light-touch button that starts a big motor. \| if it fails: A failed relay makes the lamps go out although the fuse and switch are fine. You may hear it click without the lights coming on.” | `bays/lighting/specs/parts.js:12` | ✅ |  |  |
| LIT-L-73 | “PART Headlamp bulb: does: Turns electricity into light. Halogen bulbs heat a wire until it glows, while HID and LED lamps make light much more efficiently. \| analogy: Like a small heater that happens to glow. \| if it fails: A burnt-out filament breaks the circuit. Dim light from a good bulb usually means low voltage reaching it, from a corroded connector or ground.” | `bays/lighting/specs/parts.js:15` | ✅ |  |  |

## Formulas and constants (21)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| LIT-F-01 | `clamp` — clamp helper. | `bays/lighting/rigs/physics.js:2` | ✅ |  |  |
| LIT-F-02 | `NOMINAL_V` — Rated voltage 13.2 V ✓ (ECE R37 test voltage for 12 V lamps). | `bays/lighting/rigs/physics.js:3` | ✅ |  |  |
| LIT-F-03 | `LAMPS` — Halogen 55 W / 1500 lm / 1000 h; HID 35 W / 3200 lm / 2500 h; LED 25 W / 2500 lm / 10 000 h – realistic figures. | `bays/lighting/rigs/physics.js:4` | ⚠️ LED lamp 25 W / 2500 lm is high-end (typical LED headlamp 1500–2500 lm at 15–30 W); lifetime 10 000 h is a lower bound (often 15–30 000 h). → **Fix:** Label as typical. _[sev 5]_ |  |  |
| LIT-F-04 | `efficacy` — Efficacy = lm ÷ W: 27 / 91 / 100 lm/W ✓. | `bays/lighting/rigs/physics.js:9` | ✅ |  |  |
| LIT-F-05 | `WIRING` — Wiring resistance: through dash switch 0.45 Ω, through relay 0.06 Ω (plausible for 3–5 m of thin vs 0.5 m of thick wire plus contacts). | `bays/lighting/rigs/physics.js:10` | ✅ |  |  |
| LIT-F-06 | `lampState` — Halogen: R = 13.2²/55 = 3.17 Ω, I = V ÷ (R + R_wire), lumens = rated × (V_lamp/13.2)^3.4 ✓. HID/LED: constant power P: solves V I = P with series drop (current rises as voltage falls) ✓. | `bays/lighting/rigs/physics.js:13` | ✅ |  |  |
| LIT-F-07 | `lifeYears` — Life (years) = hours ÷ 300 h/yr. | `bays/lighting/rigs/physics.js:28` | ✅ |  |  |
| LIT-F-08 | `BEAMS` — Candela toward the road: low 12/22/20 kcd, high 30/55/45 kcd. | `bays/lighting/rigs/physics.js:31` | ⚠️ Beam intensities: halogen low 12 kcd, high 30 kcd. Real H7 low-beam hot spot ≈ 15–25 kcd and high beam ≈ 40–70 kcd per lamp; values low but self-consistent (40 m result). → **Fix:** Label as example values. _[sev 4]_ |  |  |
| LIT-F-09 | `TARGETS` — Reflectance: dark-clothed pedestrian 0.05, unlit car 0.2, sign 0.5 (retroreflective in reality is far higher). | `bays/lighting/rigs/physics.js:32` | ✅ |  |  |
| LIT-F-10 | `DETECT` — Detection threshold 0.375 (lux × ρ). | `bays/lighting/rigs/physics.js:33` | ✅ |  |  |
| LIT-F-11 | `aimFactor` — Aim factor = 1 + 0.35 × (error °), clamp 0.3–1.8. | `bays/lighting/rigs/physics.js:34` | ✅ |  |  |
| LIT-F-12 | `glarePct` — Glare % = 10 + 45 × error° (low beam), 100 for high beam. | `bays/lighting/rigs/physics.js:35` | ✅ |  |  |
| LIT-F-13 | `aimError` — Aim error = aim + 0.4° per 100 kg rear load ✓ plausible. | `bays/lighting/rigs/physics.js:36` | ✅ |  |  |
| LIT-F-14 | `seeingDistanceM` — Seeing distance = √(I × ρ ÷ 0.375). Pedestrian, halogen low: 40 m ✓. | `bays/lighting/rigs/physics.js:37` | ✅ |  |  |
| LIT-F-15 | `stoppingDistanceM` — Stopping = v t + v²/(2 μ g), t = 1.5 s, μ = 0.7. 80 km/h → 69.4 m ✓. | `bays/lighting/rigs/physics.js:41` | ⚠️ Stopping uses μ = 0.7, reaction 1.5 s. The Braking bay uses μ 0.9/0.6/0.15 and a 1.0 s default reaction; same quantity, different numbers across bays. → **Fix:** Share one set of road/reaction constants. _[sev 5]_ |  |  |
| LIT-F-16 | `safeSpeedKmh` — Quadratic solution of the above for the safe speed. | `bays/lighting/rigs/physics.js:43` | ✅ |  |  |
| LIT-F-17 | `overdriving` — Overdriving if stopping > seeing. | `bays/lighting/rigs/physics.js:47` | ✅ |  |  |
| LIT-F-18 | `FAULTS` — Faults: fuse, switch, relay, connector, ground, bulb. | `bays/lighting/rigs/physics.js:50` | ✅ |  |  |
| LIT-F-19 | `POINTS` — Test points B, F, S, K, L, G. | `bays/lighting/rigs/physics.js:51` | ✅ |  |  |
| LIT-F-20 | `lampCircuit` — Series chain: fuse 0.01 Ω, relay 0.03 Ω (open if relay/switch fails), connector 0.02 Ω (1.0 Ω corroded), lamp 3.17 Ω, ground 0.02 Ω (0.9 Ω corroded) from 12.6 V. Voltages follow Ohm’s law ✓. Connector 1.0 Ω ≈ 2.7 V drop; ground 0.9 Ω ≈ 2.4 V. | `bays/lighting/rigs/physics.js:53` | ✅ |  |  |
| LIT-F-21 | `reads` — Reading classifier: zero if < 0.3 V, battery if within 0.3 V, else partial. | `bays/lighting/rigs/physics.js:75` | ✅ |  |  |

## Defaults and presets (8)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| LIT-D-01 | `const st = { lamp: 'halogen', beam: 'low', target: 'pedestrian', aim: 0, load: 0, clarity: 100, speed: 80 };` | `bays/lighting/rigs/beam-rig.js:12` | ✅ Halogen, low beam, pedestrian, 80 km/h. |  |  |
| LIT-D-03 | `const st = { lamp: 'halogen', route: 'relay', supply: 13.8, extra: 0 };` | `bays/lighting/rigs/lamp-rig.js:14` | ✅ Halogen via relay at 13.8 V supply (alternator running) ✓. |  |  |
| LIT-D-04 | `export const NOMINAL_V = 13.2; // the voltage lamps are rated at (a running car)` | `bays/lighting/rigs/physics.js:3` | ✅ 13.2 V. |  |  |
| LIT-D-05 | `export const LAMPS = { halogen: { name: 'Halogen', watts: 55, lumens: 1500, hours: 1000, kind: 'resistive' }, hid: { name: 'HID (xenon)', watts: 35, lumens: 3200, hours: 2500, kind: 'regulated' }, led: { name: 'LED', watts: 25, lumens: 2500, hours: 10000, kind: 'regulated' }, };` | `bays/lighting/rigs/physics.js:4` | ✅ Lamp table realistic (see LIT-F-03). |  |  |
| LIT-D-06 | `export const WIRING = { direct: { name: 'Through the dash switch', ohms: 0.45 }, relay: { name: 'Through a relay', ohms: 0.06 } };` | `bays/lighting/rigs/physics.js:10` | ✅ 0.45 Ω vs 0.06 Ω. |  |  |
| LIT-D-07 | `export const BEAMS = { low: { halogen: 12000, hid: 22000, led: 20000 }, high: { halogen: 30000, hid: 55000, led: 45000 } }; // candela toward the road` | `bays/lighting/rigs/physics.js:31` | ⚠️ Candela values low vs real beam hot spots, self-consistent (see flag). → **Fix:** See reviewer note / adjust value. _[sev 4]_ |  |  |
| LIT-D-08 | `export const TARGETS = { pedestrian: { name: 'Pedestrian in dark clothes', rho: 0.05 }, car: { name: 'Unlit car', rho: 0.2 }, sign: { name: 'Road sign', rho: 0.5 } };` | `bays/lighting/rigs/physics.js:32` | ✅ ρ 0.05 / 0.2 / 0.5. |  |  |
| LIT-D-09 | `export const DETECT = 0.375; // illumination on a target (lux x reflectance) needed to notice it` | `bays/lighting/rigs/physics.js:33` | ✅ Calibrated to give 40 m. |  |  |

## Quizzes (inspections) (26)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| LIT-Q-01 | Q1 [lamps] “Which lamp type makes the most light for each watt?” — A) LED or HID ✔ marked correct · B) Halogen · C) They are all the same · D) An old filament bulb — Explanation: “LED and HID lamps make about three to four times as much light per watt as halogen.” | `bays/lighting/specs/inspections.js:4` | ✅ |  |  |
| LIT-Q-02 | Q2 [lamps] “A halogen headlight gets 10% less voltage. Roughly how much light is lost?” — A) About a third ✔ marked correct · B) About 10% · C) Almost none · D) All of it — Explanation: “Halogen light falls with about the 3.4th power of the voltage, so a 10% drop loses roughly a third.” | `bays/lighting/specs/inspections.js:5` | ✅ |  |  |
| LIT-Q-03 | Q3 [lamps] “Why do headlights use a relay?” — A) So the thin switch wires do not carry the big lamp current ✔ marked correct · B) To make the bulbs brighter than rated · C) To save fuel · D) To cool the bulbs — Explanation: “The relay uses short thick wires for the heavy current and the dash switch only carries a small control current.” | `bays/lighting/specs/inspections.js:6` | ✅ |  |  |
| LIT-Q-04 | Q4 [lamps] “Headlights are dim and the wires near a connector feel hot. The likely cause is…” — A) A corroded connector with high resistance ✔ marked correct · B) Too high a battery voltage · C) A new bulb · D) A stuck relay that is too cold — Explanation: “The resistance wastes power as heat and leaves less voltage for the lamp.” | `bays/lighting/specs/inspections.js:7` | ✅ |  |  |
| LIT-Q-05 | Q5 [lamps] “True or false: a blown fuse should be replaced with a bigger one if it keeps blowing.” — A) True · B) False ✔ marked correct — Explanation: “Never fit a bigger fuse. A fuse that keeps blowing means a short or overload that must be found and fixed.” | `bays/lighting/specs/inspections.js:8` | ✅ |  |  |
| LIT-Q-06 | Q1 [beams] “You can see a dark-clothed pedestrian at 40 m with low beams. Driving at 80 km/h is…” — A) Too fast: you cannot stop in the distance you can see ✔ marked correct · B) Perfectly safe · C) Safe if you honk · D) Safe on dry roads only — Explanation: “Stopping from 80 km/h takes about 70 m, farther than you can see, which is called overdriving the headlights.” | `bays/lighting/specs/inspections.js:11` | ✅ |  |  |
| LIT-Q-07 | Q2 [beams] “Headlights aimed too high mostly cause…” — A) Glare for oncoming drivers ✔ marked correct · B) A shorter view of the road · C) A dead battery · D) Lower fuel use — Explanation: “Light goes into other drivers’ eyes. It can also make low beams look brighter to you while still dazzling others.” | `bays/lighting/specs/inspections.js:12` | ✅ |  |  |
| LIT-Q-08 | Q3 [beams] “You load the boot heavily and the nose rises. What should you do?” — A) Check the headlamp aim or use the leveling control ✔ marked correct · B) Nothing · C) Switch to high beams · D) Fit brighter bulbs — Explanation: “A raised nose aims the beams upward. Use the leveling control or adjust the aim.” | `bays/lighting/specs/inspections.js:13` | ✅ |  |  |
| LIT-Q-09 | Q4 [beams] “A cloudy, yellowed headlamp lens…” — A) Cuts the light reaching the road and shortens your seeing distance ✔ marked correct · B) Has no effect · C) Makes the bulb last longer · D) Improves the cutoff — Explanation: “Less light gets through, and seeing distance falls with the square root of the intensity.” | `bays/lighting/specs/inspections.js:14` | ✅ |  |  |
| LIT-Q-10 | Q5 [beams] “If the light on a target is a quarter as strong, the distance has…” — A) Doubled ✔ marked correct · B) Halved · C) Stayed the same · D) Quadrupled — Explanation: “Light falls with the square of the distance, so double the distance means a quarter of the light.” | `bays/lighting/specs/inspections.js:15` | ✅ |  |  |
| LIT-Q-11 | Q6 [beams] “When should you switch from high beams to low beams?” — A) When you meet or follow another vehicle ✔ marked correct · B) Never · C) Only in fog · D) Only in towns — Explanation: “High beams dazzle other drivers.” | `bays/lighting/specs/inspections.js:16` | ✅ |  |  |
| LIT-Q-12 | Q1 [circuit] “Both headlamps are dark. You measure battery voltage at the fuse input but 0 V after it. What failed?” — A) The fuse ✔ marked correct · B) The bulb · C) The ground · D) The alternator — Explanation: “Voltage stops at the fuse, so the fuse is open.” | `bays/lighting/specs/inspections.js:19` | ✅ |  |  |
| LIT-Q-13 | Q2 [circuit] “You measure 12.6 V at the lamp connector, the ground side reads 0 V and the lamp is dark. What is likely?” — A) A burnt-out bulb ✔ marked correct · B) A blown fuse · C) A dead battery · D) A bad relay — Explanation: “Voltage reaches the lamp and the ground is good, so the break is the filament.” | `bays/lighting/specs/inspections.js:20` | ✅ |  |  |
| LIT-Q-14 | Q3 [circuit] “The ground side of a dim lamp reads 3 V instead of near 0 V. This points to…” — A) A corroded ground connection ✔ marked correct · B) A good circuit · C) A blown fuse · D) An overcharging alternator — Explanation: “Current through a resistive ground raises the voltage on the ground side.” | `bays/lighting/specs/inspections.js:21` | ✅ |  |  |
| LIT-Q-15 | Q4 [circuit] “A voltage drop test is done…” — A) With the circuit working and current flowing ✔ marked correct · B) With everything unplugged and the battery out · C) Only on the battery · D) With the key off — Explanation: “Resistance only shows up as lost voltage while current flows.” | `bays/lighting/specs/inspections.js:22` | ✅ |  |  |
| LIT-Q-16 | Q5 [circuit] “The relay clicks but the lamps stay dark and the fuse is good. The relay output reads 0 V. Likely cause?” — A) The relay contacts have failed ✔ marked correct · B) The headlight switch · C) The battery · D) The bulbs are both fine — Explanation: “The coil is working (it clicks) but the output is dead.” | `bays/lighting/specs/inspections.js:23` | ✅ |  |  |
| LIT-Q-17 | Q1 [final] “Which lamp is least efficient?” — A) Halogen ✔ marked correct · B) LED · C) HID · D) They are equal — Explanation: “Halogen makes mostly heat.” | `bays/lighting/specs/inspections.js:26` | ✅ |  |  |
| LIT-Q-18 | Q2 [final] “Where does a relay carry the heavy current?” — A) Through short thick wires to the lamps ✔ marked correct · B) Through the dash switch · C) Through the fuse only · D) Through the radio — Explanation: “That keeps voltage loss low.” | `bays/lighting/specs/inspections.js:27` | ✅ |  |  |
| LIT-Q-19 | Q3 [final] “Dim halogen lights with 10.7 V at the lamp when the supply is 13.8 V show…” — A) A big voltage drop in the wiring ✔ marked correct · B) A perfect circuit · C) A too-strong bulb · D) A full battery — Explanation: “About 3 V is lost on the way to the lamp.” | `bays/lighting/specs/inspections.js:28` | ✅ |  |  |
| LIT-Q-20 | Q4 [final] “The right fuse for a circuit is…” — A) The rating the car maker specifies ✔ marked correct · B) Any larger one · C) A piece of wire · D) None — Explanation: “The fuse protects the wire.” | `bays/lighting/specs/inspections.js:29` | ✅ |  |  |
| LIT-Q-21 | Q5 [final] “Overdriving headlights means…” — A) Going too fast to stop within the distance you can see ✔ marked correct · B) Using bulbs that are too bright · C) Leaving lights on all day · D) Driving with the lamps unclean — Explanation: “That is the definition.” | `bays/lighting/specs/inspections.js:30` | ✅ |  |  |
| LIT-Q-22 | Q6 [final] “What helps you see farther at night?” — A) Clean, clear lenses and correct aim ✔ marked correct · B) Slower tires · C) Tinted lenses · D) A dirty windshield — Explanation: “More light on the road means a longer seeing distance.” | `bays/lighting/specs/inspections.js:31` | ✅ |  |  |
| LIT-Q-23 | Q7 [final] “High beams should be turned off…” — A) When other drivers are ahead or coming toward you ✔ marked correct · B) In the rain only · C) Never · D) Only on bridges — Explanation: “They dazzle other drivers.” | `bays/lighting/specs/inspections.js:32` | ✅ |  |  |
| LIT-Q-24 | Q8 [final] “Light falling on a target at twice the distance is…” — A) A quarter as strong ✔ marked correct · B) Half as strong · C) The same · D) Double — Explanation: “Inverse square law.” | `bays/lighting/specs/inspections.js:33` | ✅ |  |  |
| LIT-Q-25 | Q9 [final] “Where in a circuit do you look first for a voltage drop?” — A) Across each connector and the ground while the lamp is on ✔ marked correct · B) At the battery with the lights off · C) In the trunk · D) On the radio — Explanation: “A big drop across one part points to the fault.” | `bays/lighting/specs/inspections.js:34` | ✅ |  |  |
| LIT-Q-26 | Q10 [final] “What causes dim lights with a voltage of 12.5 V at the lamp+ and 3 V on the lamp ground side?” — A) A bad ground ✔ marked correct · B) A bad fuse · C) A bad battery · D) A bad horn — Explanation: “The lamp only gets the difference, about 9.5 V.” | `bays/lighting/specs/inspections.js:35` | ✅ |  |  |

## Safety callouts (7)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| LIT-S-01 | “Safety: disconnect the battery before working on wiring. Never replace a fuse with a bigger one, and never splice thin wire into a heavy-current circuit. A hot or discoloured connector is a fire risk: have it repaired.” | `bays/lighting/stations/01-lamps-wiring-and-relays.html:24` | ✅ |  |  |
| LIT-S-02 | “Safety: slow down at night to a speed where you can stop inside the distance you can see. Keep lenses and the windshield clean, dip your high beams for oncoming and followed vehicles, and have the aim checked after a repair or when the car is heavily loaded.” | `bays/lighting/stations/02-beams-aim-and-seeing-distance.html:24` | ✅ |  |  |
| LIT-S-03 | “Safety: measure only with the correct meter range, keep your hands away from moving parts and hot connectors and never probe a high-voltage hybrid or EV circuit. Replace a fuse only with the same rating, and look for what made it blow.” | `bays/lighting/stations/03-finding-the-fault.html:28` | ✅ |  |  |
| LIT-S-04 | “analogy: 'Like the safety valve on a pressure cooker.',” | `bays/lighting/specs/parts.js:7` | ✅ |  |  |
| LIT-S-05 | “wrong: 'Worn contacts give flickering or no lights. If the switch carried the full lamp current directly, it would burn out and the wires behind the dash would heat up.' },” | `bays/lighting/specs/parts.js:11` | ✅ |  |  |
| LIT-S-M1 | “MISSING: HID (xenon) ballasts and igniters produce 20–30 kV at start-up and ≈ 85 V on the running lamp – never touch an HID lamp or wiring with the lights on; wait after switching off.” | `bays/lighting/stations/01-lamps-wiring-and-relays.html:24` | ❌ The bay explains HID but its safety note covers only battery disconnect, fuses and connectors. → **Fix:** Add to the Station 1 safety callout. _[sev 2]_ |  |  |
| LIT-S-M2 | “MISSING: halogen bulbs run at ≈ 500–600 °C at the glass and can shatter if touched with bare fingers (skin oil causes hot spots); let them cool and wear eye protection when replacing.” | `bays/lighting/stations/01-lamps-wiring-and-relays.html:24` | ⚠️ A common bulb-change injury and failure cause; not mentioned. → **Fix:** Add to the Station 1 safety callout. _[sev 2]_ |  |  |

## Glossary (32)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| LIT-G-01 | **headlamp**: “The lamp at the front of the car that lights the road ahead. It is also called a headlight.” | `bays/lighting/specs/glossary.js:3` | ✅ |  |  |
| LIT-G-02 | **halogen**: “A bulb with a glowing tungsten wire inside a gas-filled glass capsule. It is cheap but makes a lot of heat for the light it gives.” | `bays/lighting/specs/glossary.js:4` | ✅ |  |  |
| LIT-G-03 | **hid**: “High-intensity discharge lamp, also called xenon. It makes light with an electric arc through gas and needs a ballast to start and run it.” | `bays/lighting/specs/glossary.js:5` | ✅ |  |  |
| LIT-G-04 | **led**: “Light-emitting diode. A tiny chip that turns electricity directly into light. It is efficient and lasts very long, and it needs a driver circuit to control the current.” | `bays/lighting/specs/glossary.js:6` | ✅ |  |  |
| LIT-G-05 | **lumen**: “The unit for the total amount of visible light a lamp gives out.” | `bays/lighting/specs/glossary.js:7` | ✅ |  |  |
| LIT-G-06 | **candela**: “The unit for how bright a lamp is in one particular direction. A headlamp throws most of its light in a narrow beam, so its candela rating toward the road matters.” | `bays/lighting/specs/glossary.js:8` | ✅ |  |  |
| LIT-G-07 | **lux**: “The unit for how much light lands on a surface. It falls with the square of the distance: twice as far gives a quarter of the light.” | `bays/lighting/specs/glossary.js:9` | ✅ |  |  |
| LIT-G-08 | **luminous-efficacy**: “How much light a lamp makes for each watt it uses, in lumens per watt. Higher is better.” | `bays/lighting/specs/glossary.js:10` | ✅ |  |  |
| LIT-G-09 | **voltage**: “The electrical push, measured in volts. A car runs on about 12 volts with the engine off and around 14 volts when the alternator is charging.” | `bays/lighting/specs/glossary.js:11` | ✅ |  |  |
| LIT-G-10 | **current**: “How much electricity flows, measured in amps. A 55 watt halogen headlamp draws about 4 amps.” | `bays/lighting/specs/glossary.js:12` | ✅ |  |  |
| LIT-G-11 | **resistance**: “How much a part opposes electric current, measured in ohms. Corrosion adds unwanted resistance.” | `bays/lighting/specs/glossary.js:13` | ✅ |  |  |
| LIT-G-12 | **relay**: “An electromagnetic switch. A small current through a coil closes a heavy contact that carries the big current to the lamps, so the dash switch and its thin wires never carry it.” | `bays/lighting/specs/glossary.js:14` | ✅ |  |  |
| LIT-G-13 | **fuse**: “A thin strip of metal that melts and cuts the circuit if the current is too high, protecting the wires from overheating.” | `bays/lighting/specs/glossary.js:15` | ✅ |  |  |
| LIT-G-14 | **switch**: “A device that opens and closes a circuit. The headlight switch tells the relay to turn the lamps on.” | `bays/lighting/specs/glossary.js:16` | ✅ |  |  |
| LIT-G-15 | **ground**: “The return path for current, usually the metal body and frame of the car. A bad ground connection makes lights dim or flicker.” | `bays/lighting/specs/glossary.js:17` | ✅ |  |  |
| LIT-G-16 | **voltage-drop**: “The voltage lost along a wire or connection while current flows through it. A big drop across a connector means it has too much resistance.” | `bays/lighting/specs/glossary.js:18` | ✅ |  |  |
| LIT-G-17 | **open-circuit**: “A break in a circuit so no current can flow, such as a blown fuse or a burnt-out filament.” | `bays/lighting/specs/glossary.js:19` | ✅ |  |  |
| LIT-G-18 | **corrosion**: “The green or white crust that forms on metal connectors when moisture gets in. It resists current and causes dim lights and heat.” | `bays/lighting/specs/glossary.js:20` | ✅ |  |  |
| LIT-G-19 | **multimeter**: “A test instrument that reads volts, amps and ohms. Technicians use it to find where voltage is lost in a circuit.” | `bays/lighting/specs/glossary.js:21` | ✅ |  |  |
| LIT-G-20 | **low-beam**: “The dipped headlight beam for normal night driving. It is aimed down and has a sharp cutoff so it does not dazzle oncoming drivers.” | `bays/lighting/specs/glossary.js:22` | ✅ |  |  |
| LIT-G-21 | **high-beam**: “The main beam. It lights the road much farther ahead but dazzles other drivers, so it is switched off when traffic is near.” | `bays/lighting/specs/glossary.js:23` | ✅ |  |  |
| LIT-G-22 | **cutoff**: “The sharp upper edge of a low-beam pattern. It keeps light out of the eyes of oncoming drivers.” | `bays/lighting/specs/glossary.js:24` | ✅ |  |  |
| LIT-G-23 | **aim**: “Which way the headlamp points. It is set with adjusting screws and must be checked after a repair or when the car carries a heavy load.” | `bays/lighting/specs/glossary.js:25` | ✅ |  |  |
| LIT-G-24 | **glare**: “Bright light that makes it hard for someone to see. A headlamp aimed too high gives glare to oncoming drivers.” | `bays/lighting/specs/glossary.js:26` | ✅ |  |  |
| LIT-G-25 | **seeing-distance**: “The distance at which a driver can first notice an object in the headlight beam.” | `bays/lighting/specs/glossary.js:27` | ✅ |  |  |
| LIT-G-26 | **overdriving**: “Driving so fast that you cannot stop within the distance you can see. At night with low beams it happens at quite moderate speeds.” | `bays/lighting/specs/glossary.js:28` | ✅ |  |  |
| LIT-G-27 | **stopping-distance**: “The distance covered while the driver reacts and then the car brakes to a halt.” | `bays/lighting/specs/glossary.js:29` | ✅ |  |  |
| LIT-G-28 | **reaction-time**: “The time a driver needs to notice a hazard and start braking. About one and a half seconds is typical.” | `bays/lighting/specs/glossary.js:30` | ⚠️ "About one and a half seconds is typical" vs the Braking bay default of 1.0 s (BRK-D-17). → **Fix:** Use 1.5 s in the Braking bay. _[sev 5]_ |  |  |
| LIT-G-29 | **lens**: “The clear cover over the headlamp. Yellowed, cloudy or dirty lenses let less light through.” | `bays/lighting/specs/glossary.js:31` | ✅ |  |  |
| LIT-G-30 | **daytime-running-lamps**: “Lights that come on automatically in the day so other road users see you sooner. They are usually dimmed low beams or LEDs.” | `bays/lighting/specs/glossary.js:32` | ✅ |  |  |
| LIT-G-31 | **retroreflective**: “A surface, like a road sign or a cyclist’s vest, that sends light straight back toward its source so it shines brightly in headlights.” | `bays/lighting/specs/glossary.js:33` | ✅ |  |  |
| LIT-G-32 | **ballast**: “An electronic unit that starts and controls a HID lamp.” | `bays/lighting/specs/glossary.js:34` | ✅ |  |  |

## Worked-number checks (run against the real modules)

- Seeing distance, halogen low beam: pedestrian √(12000×0.05/0.375) = 40.0 m ✅ (quiz Q-06); stopping from 80 km/h = 69.4 m ✅; safe speed for 40 m ≈ 52 km/h.
- Halogen at 90 % voltage: 0.9^3.4 = 69.9 % light (−30 %) ✅ matches Q-02 "about a third".
- 55 W halogen at 13.2 V: R = 3.17 Ω, I = 4.17 A ✅ (glossary "about 4 amps").
- Fault circuit: bad connector 1.0 Ω, ground 0.9 Ω with 12.6 V battery drops ≈ 2.7 V / ≈ 2.4 V; Q-26 example (12.5 V, 3 V ground, ≈ 9.5 V across the lamp) ✅ consistent.

