# Cooling — review sheet (COO)

**Live pages:** `/MechanicalLearning/bays/cooling/index.html`  
`/MechanicalLearning/bays/cooling/stations/01-heat-and-cooling.html`  
`/MechanicalLearning/bays/cooling/stations/02-the-coolant-loop.html`  
`/MechanicalLearning/bays/cooling/stations/03-coolant-and-pressure.html`  
`/MechanicalLearning/bays/cooling/stations/04-final-inspection.html`

**Items:** 147 (✅ 133 · ⚠️ 13 · ❌ 1). **Model assumptions:** Lumped single-node thermal model: fixed energy split (30/30/35/5), 30 kJ/K thermal mass, thermostat ramp 86–96 °C, radiator conductance from road speed and fan. Steam-table boiling points; ethylene-glycol freezing table.

How to mark: write ✅ (correct), ❌ (wrong), or ✏️ (needs edit) in the *Reviewer mark* column and a note if you like. The *Your check* column is the AI reviewer's opinion, not a ruling.

## Lesson claims (74)

### Station 1: Heat and cooling

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| COO-L-01 | “Big idea An engine burns fuel, but only about a third of that energy moves the car. Most of the rest is heat, and about a third of the total goes into the coolant, which the cooling system has to get rid of.” | `bays/cooling/stations/01-heat-and-cooling.html:14` | ✅ |  |  |
| COO-L-02 | “Burning fuel makes a lot of energy, but an engine is not very good at turning it into motion. Roughly:” | `bays/cooling/stations/01-heat-and-cooling.html:20` | ✅ |  |  |
| COO-L-03 | “30% moves the car (useful work).” | `bays/cooling/stations/01-heat-and-cooling.html:22` | ⚠️ The 30/30/35/5 split is a full-load, warm-engine rule of thumb. At idle and light load nearly all fuel energy becomes heat (shaft share → 0), and the model keeps 30 % shaft at every load (SPLIT constant). → **Fix:** Say "roughly, at working load" and vary the split with load, or label as average. _[sev 4]_ |  |  |
| COO-L-04 | “35% leaves as hot exhaust gas.” | `bays/cooling/stations/01-heat-and-cooling.html:23` | ✅ |  |  |
| COO-L-05 | “30% heats the engine, carried off by the coolant.” | `bays/cooling/stations/01-heat-and-cooling.html:24` | ✅ |  |  |
| COO-L-06 | “5% is lost in other ways (friction, radiated heat).” | `bays/cooling/stations/01-heat-and-cooling.html:25` | ✅ |  |  |
| COO-L-07 | “All of that unused energy is waste heat. A busy engine can make 40 kilowatts of it, about as much as 40 hair dryers running at once.” | `bays/cooling/stations/01-heat-and-cooling.html:27` | ⚠️ "40 kW ≈ 40 hair dryers" implies 1 kW per dryer; a typical hair dryer draws 1.5–2 kW, so 40 kW ≈ 20–27 dryers. → **Fix:** "about 20 hair dryers" (or "about 25 kettles at 1.7 kW"). _[sev 3]_ |  |  |
| COO-L-08 | “The metal and coolant have a large heat capacity, so they heat up slowly, but not slowly enough. Without a cooling system, a hard-working engine would be at boiling point within a minute or two. That is overheating, and it can warp the engine and blow its head gasket.” | `bays/cooling/stations/01-heat-and-cooling.html:28` | ⚠️ "Boiling point within a minute or two" contradicts the rig: at full load the model heats from 90 °C to 120 °C in 22 s (7 s to 100 °C) because thermal mass is only 30 kJ/K. Real engines take minutes, and coolant circulation, not only the radiator, matters. → **Fix:** Make text and model agree (e.g. raise capacity to ≈ 60–80 kJ/K, or say "within a minute"). _[sev 3]_ |  |  |
| COO-L-09 | “Try it: raise the load, then press Switch the cooling system OFF.” | `bays/cooling/stations/01-heat-and-cooling.html:29` | ✅ |  |  |
| COO-L-10 | “Fuel power = kW. Heat into coolant = 30% × fuel power = kW.” | `bays/cooling/stations/01-heat-and-cooling.html:34` | ✅ |  |  |
| COO-L-11 | “Time to heat = heat capacity × temperature rise ÷ power= 30 kJ/K × (120 − 90) K ÷ kW = s” | `bays/cooling/stations/01-heat-and-cooling.html:35` | ✅ |  |  |
| COO-L-12 | “These are rounded numbers for teaching; real engines vary.” | `bays/cooling/stations/01-heat-and-cooling.html:36` | ✅ |  |  |
| COO-L-13 | “Only about a third of the fuel energy moves the car; the rest is heat.” | `bays/cooling/stations/01-heat-and-cooling.html:40` | ✅ |  |  |
| COO-L-14 | “About 30% of the fuel energy goes into the coolant.” | `bays/cooling/stations/01-heat-and-cooling.html:41` | ✅ |  |  |
| COO-L-15 | “The harder the engine works, the more heat it makes.” | `bays/cooling/stations/01-heat-and-cooling.html:42` | ✅ |  |  |
| COO-L-16 | “Without cooling, the engine would overheat in a minute or two.” | `bays/cooling/stations/01-heat-and-cooling.html:43` | ✅ |  |  |

### Station 2: The coolant loop

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| COO-L-17 | “Big idea Coolant is pumped through the engine to pick up heat, then through the radiator to drop it into the air. A thermostat decides when to use the radiator, and a fan helps when the car is slow.” | `bays/cooling/stations/02-the-coolant-loop.html:14` | ✅ |  |  |
| COO-L-18 | “The cooling system is a loop. The water pump pushes coolant through passages in the engine, where it picks up heat. The hot coolant then goes to the radiator, where air flowing past thin fins carries the heat away. The cooled liquid returns to the pump.” | `bays/cooling/stations/02-the-coolant-loop.html:20` | ✅ |  |  |
| COO-L-19 | “The thermostat stays shut while the engine is cold. Coolant then takes the bypass so the engine warms up fast. Once hot, it opens and sends coolant to the radiator.” | `bays/cooling/stations/02-the-coolant-loop.html:22` | ✅ |  |  |
| COO-L-20 | “At speed, air rushes through the radiator by itself. When you are slow or stopped, the fan pulls air through instead.” | `bays/cooling/stations/02-the-coolant-loop.html:23` | ✅ |  |  |
| COO-L-21 | “Press Cold start and watch the thermostat open as the engine warms up.” | `bays/cooling/stations/02-the-coolant-loop.html:27` | ✅ |  |  |
| COO-L-22 | “Set speed to 0 and load to 90%, then turn the fan off. Overheating!” | `bays/cooling/stations/02-the-coolant-loop.html:28` | ✅ |  |  |
| COO-L-23 | “Pick a problem from the list (stuck thermostat, failed fan, leak) and see how the engine reacts.” | `bays/cooling/stations/02-the-coolant-loop.html:29` | ✅ |  |  |
| COO-L-24 | “The lines are labeled so you do not need color: HOT, COOLED and BYPASS, plus dashes that move in the direction of flow.” | `bays/cooling/stations/02-the-coolant-loop.html:31` | ✅ |  |  |
| COO-L-25 | “Heat in (coolant) = 30% × fuel power = kW” | `bays/cooling/stations/02-the-coolant-loop.html:36` | ✅ |  |  |
| COO-L-26 | “Heat out through the radiator = thermostat open () × conductance × (coolant − air temperature)= × UA × ( − 20) °C = kW” | `bays/cooling/stations/02-the-coolant-loop.html:37` | ✅ |  |  |
| COO-L-27 | “Temperature changes by (heat in − heat out) ÷ 30 kJ/K every second, so it settles where heat in = heat out.” | `bays/cooling/stations/02-the-coolant-loop.html:38` | ✅ |  |  |
| COO-L-28 | “Coolant picks up heat in the engine and drops it in the radiator.” | `bays/cooling/stations/02-the-coolant-loop.html:42` | ✅ |  |  |
| COO-L-29 | “The thermostat keeps the engine warm and steady by controlling the radiator flow.” | `bays/cooling/stations/02-the-coolant-loop.html:43` | ✅ |  |  |
| COO-L-30 | “The fan matters most when the car is slow or stopped.” | `bays/cooling/stations/02-the-coolant-loop.html:44` | ✅ |  |  |
| COO-L-31 | “A stuck thermostat, a failed fan, a leak or a clogged radiator can all cause overheating.” | `bays/cooling/stations/02-the-coolant-loop.html:45` | ✅ |  |  |

### Station 3: Coolant and pressure

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| COO-L-32 | “Big idea Plain water freezes at 0 °C and boils at 100 °C. Mixing in antifreeze and sealing the system under pressure widens the safe temperature range.” | `bays/cooling/stations/03-coolant-and-pressure.html:14` | ✅ |  |  |
| COO-L-33 | “Water alone makes poor engine coolant. In winter it freezes and expands, which can crack the engine. In a hot engine it can boil away. So cars use coolant: water mixed with antifreeze.” | `bays/cooling/stations/03-coolant-and-pressure.html:20` | ✅ |  |  |
| COO-L-34 | “Antifreeze lowers the freezing point, so the liquid stays liquid when it is very cold.” | `bays/cooling/stations/03-coolant-and-pressure.html:22` | ✅ |  |  |
| COO-L-35 | “It also raises the boiling point a little, and it protects the metal from rust.” | `bays/cooling/stations/03-coolant-and-pressure.html:23` | ✅ |  |  |
| COO-L-36 | “The radiator cap does the other half. It seals the system and holds extra pressure, around 1 bar (about 15 psi). Higher pressure raises the boiling point a lot: at 2 bar absolute, water boils at 120 °C instead of 100 °C.” | `bays/cooling/stations/03-coolant-and-pressure.html:25` | ✅ |  |  |
| COO-L-37 | “Set antifreeze to 0% and slide the temperature down below 0 °C.” | `bays/cooling/stations/03-coolant-and-pressure.html:28` | ✅ |  |  |
| COO-L-38 | “Set the cap to 0 bar, then up to 1.5 bar, and watch the boiling point move.” | `bays/cooling/stations/03-coolant-and-pressure.html:29` | ✅ |  |  |
| COO-L-39 | “Try 70% antifreeze versus 50%. Why is more not always better?” | `bays/cooling/stations/03-coolant-and-pressure.html:30` | ⚠️ "Try 70 % vs 50 %. Why is more not always better?" The simulator shows 70 % as better on both freezing and boiling and never shows the downside (lower heat capacity/heat transfer, higher viscosity, freezing point rising past the eutectic). → **Fix:** Add a note or a heat-transfer penalty, or reword. _[sev 4]_ |  |  |
| COO-L-40 | “Absolute pressure = cap rating (gauge) + atmospheric = + 1.013 = bar” | `bays/cooling/stations/03-coolant-and-pressure.html:35` | ✅ |  |  |
| COO-L-41 | “Boiling point of the water at that pressure (from a steam table) + about 0.15 °C per 1% antifreeze = °C” | `bays/cooling/stations/03-coolant-and-pressure.html:36` | ✅ |  |  |
| COO-L-42 | “Freezing point from the antifreeze share (%) = °C. Protection is best at about 60–70%; more than that, it gets worse again.” | `bays/cooling/stations/03-coolant-and-pressure.html:37` | ⚠️ Says best protection at 60–70 % but the quiz says 50–70 %. Sources disagree on 60–70 % (EngineeringToolbox −57 °C at 60 %, Wikipedia −45 °C at 60 %; freezing point rises again only above ≈ 75 %, per Alliance/Dow sheets). The table’s −52/−55 °C at 60/70 % is within that spread; reviewer please confirm against a maker table. Sources: engineeringtoolbox.com/ethylene-glycol-d_146.html, en.wikipedia.org/wiki/Ethylene_glycol_(data_page). → **Fix:** Use one range ("about 50–60 %; most makers say never above 70 %") in text and quiz. _[sev 5]_ |  |  |
| COO-L-43 | “Antifreeze lowers the freezing point and raises the boiling point.” | `bays/cooling/stations/03-coolant-and-pressure.html:41` | ✅ |  |  |
| COO-L-44 | “A pressure cap raises the boiling point by holding the system above atmospheric pressure.” | `bays/cooling/stations/03-coolant-and-pressure.html:42` | ✅ |  |  |
| COO-L-45 | “Frozen coolant can crack the engine; boiling coolant causes overheating.” | `bays/cooling/stations/03-coolant-and-pressure.html:43` | ✅ |  |  |
| COO-L-46 | “Never open a hot radiator cap.” | `bays/cooling/stations/03-coolant-and-pressure.html:44` | ✅ |  |  |

### Station 4: Final inspection

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| COO-L-47 | “Big idea Show what you know. Ten questions from every station. Score 8 or more to pass and earn the badge on the bay overview.” | `bays/cooling/stations/04-final-inspection.html:14` | ✅ |  |  |
| COO-L-48 | “★ Passed inspection” | `bays/cooling/stations/04-final-inspection.html:15` | ✅ |  |  |

### Engine Cooling

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| COO-L-49 | “An engine turns fuel into motion, but most of the energy comes out as heat. The cooling system moves that heat away before the engine is damaged. Four short stations with interactive demos and a quick inspection (quiz) after each.” | `bays/cooling/index.html:14` | ✅ |  |  |

### coolant-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| COO-L-50 | “A thermometer scale showing the temperature range where the coolant stays liquid. Below the freezing point it is frozen; above the boiling point it boils.” | `bays/cooling/rigs/coolant-rig.js:14` | ✅ |  |  |
| COO-L-51 | “${v.toFixed(1)} bar, about ${Math.round(P.barToPsi(v))} psi” | `bays/cooling/rigs/coolant-rig.js:35` | ✅ |  |  |
| COO-L-52 | “At ${st.temp} °C this coolant is frozen. Water expands as it turns to ice, which can crack the engine block and radiator. More antifreeze would protect it down to ${P.freezingPointC(50).toFixed(0)} °C (at 50%).” | `bays/cooling/rigs/coolant-rig.js:68` | ✅ |  |  |
| COO-L-53 | “Still liquid, but plain water leaves little margin: it boils at only” | `bays/cooling/rigs/coolant-rig.js:69` | ✅ |  |  |
| COO-L-54 | “Liquid and safe. Freezing is ${fz.toFixed(0)} °C and boiling is ${bp.toFixed(0)} °C, so the coolant has a wide safe range.” | `bays/cooling/rigs/coolant-rig.js:69` | ✅ |  |  |
| COO-L-55 | “At ${st.temp} °C this coolant is boiling. Steam bubbles carry heat badly and push coolant out. A higher cap pressure or more antifreeze raises the boiling point.” | `bays/cooling/rigs/coolant-rig.js:70` | ✅ |  |  |

### heat-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| COO-L-56 | “A bar showing how fuel energy is split between useful motion, coolant, exhaust and other losses, and a thermometer showing coolant temperature.” | `bays/cooling/rigs/heat-rig.js:17` | ✅ |  |  |
| COO-L-57 | “Where the fuel energy goes (bar length = fuel burned per second)” | `bays/cooling/rigs/heat-rig.js:27` | ✅ |  |  |
| COO-L-58 | “About a third of the fuel energy (${split.coolant.toFixed(0)} kW) ends up in the coolant. The cooling system carries it to the radiator and into the air, which keeps the engine near 90 °C.” | `bays/cooling/rigs/heat-rig.js:63` | ✅ |  |  |
| COO-L-59 | “Cooling is off: ${split.coolant.toFixed(0)} kW of heat keeps going into the coolant with nowhere to go. In real time it would reach boiling in about ${t.toFixed(0)} seconds (the animation is sped up ${TIME_LAPSE}×).” | `bays/cooling/rigs/heat-rig.js:64` | ✅ |  |  |
| COO-L-60 | “Cooling system off. Coolant temperature will climb.” | `bays/cooling/rigs/heat-rig.js:76` | ✅ |  |  |

### loop-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| COO-L-61 | “Engine cooling loop: the water pump pushes coolant through the engine, past the thermostat, and either through the radiator or straight back through a bypass.” | `bays/cooling/rigs/loop-rig.js:26` | ✅ |  |  |
| COO-L-62 | “Time is sped up ${TIME_LAPSE}× so you can watch the engine warm up.” | `bays/cooling/rigs/loop-rig.js:91` | ✅ |  |  |
| COO-L-63 | “Boiling over! Steam is escaping. Pull over and switch off. The engine can be badly damaged.” | `bays/cooling/rigs/loop-rig.js:126` | ✅ |  |  |
| COO-L-64 | “The stuck-closed thermostat never lets coolant reach the radiator.” | `bays/cooling/rigs/loop-rig.js:127` | ✅ |  |  |
| COO-L-65 | “With the fan dead and no airflow, the radiator cannot shed the heat.” | `bays/cooling/rigs/loop-rig.js:127` | ✅ |  |  |
| COO-L-66 | “With too little coolant, less heat is carried to the radiator.” | `bays/cooling/rigs/loop-rig.js:127` | ✅ |  |  |
| COO-L-67 | “A clogged radiator cannot pass enough heat to the air.” | `bays/cooling/rigs/loop-rig.js:127` | ✅ |  |  |
| COO-L-68 | “Heat is being made faster than it is removed. Raise the road speed, lower the load, or let the fan help.” | `bays/cooling/rigs/loop-rig.js:127` | ✅ |  |  |
| COO-L-69 | “Stuck-open thermostat: coolant always goes through the radiator, so the engine struggles to warm up.” | `bays/cooling/rigs/loop-rig.js:128` | ✅ |  |  |
| COO-L-70 | “Cold engine: the thermostat is closed, so coolant takes the bypass and skips the radiator. That helps the engine warm up quickly.” | `bays/cooling/rigs/loop-rig.js:128` | ✅ |  |  |
| COO-L-71 | “The thermostat is stuck closed: no coolant reaches the radiator, so the temperature will keep climbing.” | `bays/cooling/rigs/loop-rig.js:129` | ✅ |  |  |
| COO-L-72 | “Almost warm: the thermostat is still closed, so coolant keeps taking the bypass. It starts to open at about 86 °C.” | `bays/cooling/rigs/loop-rig.js:130` | ✅ |  |  |
| COO-L-73 | “The engine is warm, but a stuck-open thermostat means it runs cooler than it should and wastes fuel.” | `bays/cooling/rigs/loop-rig.js:131` | ✅ |  |  |
| COO-L-74 | “Warm and steady: the thermostat opens just enough for the radiator to remove exactly the heat the engine makes.” | `bays/cooling/rigs/loop-rig.js:132` | ✅ |  |  |

## Formulas and constants (15)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| COO-F-01 | `SPLIT` — SPLIT: shaft 30 %, coolant 30 %, exhaust 35 %, other 5 % of fuel energy, independent of load/rpm. Typical for a warm gasoline engine at moderate-to-high load (coolant 25–35 %, exhaust 30–40 %). | `bays/cooling/rigs/physics.js:5` | ✅ |  |  |
| COO-F-02 | `fuelPowerKw` — P_fuel[kW] = 5 + 130 × load × (0.4 + 0.6 × rpm/6000). Idle ≈ 5 kW, full load 6000 rpm = 135 kW (≈ 40 kW shaft, i.e. about a 1.0–1.2 L car engine). Invented but plausible. | `bays/cooling/rigs/physics.js:8` | ✅ |  |  |
| COO-F-03 | `energySplit` — Each share = P_fuel × SPLIT fraction. | `bays/cooling/rigs/physics.js:9` | ✅ |  |  |
| COO-F-04 | `coolantHeatKw` — Q_coolant = 0.30 × P_fuel. | `bays/cooling/rigs/physics.js:12` | ✅ |  |  |
| COO-F-05 | `ENGINE` — ENGINE: thermal mass 30 kJ/K, ambient loss 0.04 kW/K, thermostat 86→96 °C, fan on 100 / off 94 °C, warning 110 °C. Thermostat and fan values realistic; thermal mass low (see flag). | `bays/cooling/rigs/physics.js:14` | ⚠️ Thermal mass 30 kJ/K is low: 6 L coolant ≈ 21 kJ/K, plus aluminium head/block ≈ 25–40 kJ/K, total ≈ 50–80 kJ/K. Makes overheating about 2× too fast. → **Fix:** Use ≈ 60 kJ/K or state "small engine". _[sev 4]_ |  |  |
| COO-F-06 | `thermostatOpen` — Open fraction = clamp((T − 86)/(96 − 86), 0..1); faults force 0 or 1. Real wax thermostats start opening ≈ 82–90 °C and are fully open ≈ 10–15 °C higher ✓. | `bays/cooling/rigs/physics.js:23` | ✅ |  |  |
| COO-F-07 | `radiatorUA` — UA[kW/K] = 0.15 + 0.5 × min(1.2, airflow); airflow = max(v/50, fan ? 1 : 0). Low coolant ×0.4, clogged ×0.35. Fan alone ≈ equivalent of 50 km/h ram air. Plausible (40 kW at 70 K ΔT needs 0.57 kW/K). | `bays/cooling/rigs/physics.js:30` | ✅ |  |  |
| COO-F-08 | `fanState` — Fan ON ≥ 100 °C, OFF ≤ 94 °C (hysteresis). Typical electric-fan switch-on 95–105 °C ✓. | `bays/cooling/rigs/physics.js:39` | ✅ |  |  |
| COO-F-09 | `stepEngine` — dT/dt = (Q_in − Q_out) ÷ 30 kJ/K, with Q_out = open × UA × (T − T_air) + 0.04 × (T − T_air). Forward Euler, air 20 °C. | `bays/cooling/rigs/physics.js:52` | ✅ |  |  |
| COO-F-10 | `timeToHeat` — t = C × ΔT ÷ P (no cooling at all). | `bays/cooling/rigs/physics.js:64` | ✅ |  |  |
| COO-F-11 | `boilingPointC` — T_boil = steam-table(p_abs) + 0.15 °C × antifreeze %. Steam table points (0.5 bar 81.3 °C … 3 bar 133.5 °C) match standard tables ✓; glycol effect ≈ +7.5 °C at 50 % ✓ (real ≈ +6–9 °C). | `bays/cooling/rigs/physics.js:75` | ✅ |  |  |
| COO-F-12 | `freezingPointC` — Linear interpolation of table [0 %,0 °C; 20,−8; 30,−15; 40,−24; 50,−37; 60,−52; 70,−55]. Matches common ethylene-glycol (by volume) charts up to 60 %. | `bays/cooling/rigs/physics.js:77` | ✅ |  |  |
| COO-F-13 | `barGaugeToAbs` — p_abs = gauge + 1.013 bar ✓. | `bays/cooling/rigs/physics.js:78` | ✅ |  |  |
| COO-F-14 | `barToPsi` — psi = bar × 14.5038 ✓. | `bays/cooling/rigs/physics.js:80` | ✅ |  |  |
| COO-F-15 | `coolantPhase` — frozen if T ≤ T_freeze; boiling if T ≥ T_boil(cap, %); else liquid. | `bays/cooling/rigs/physics.js:82` | ✅ |  |  |

## Defaults and presets (15)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| COO-D-02 | `const st = { pct: 50, cap: 1.0, temp: 90 };` | `bays/cooling/rigs/coolant-rig.js:16` | ✅ 50 % antifreeze, 1.0 bar cap, 90 °C. The standard 50/50 mix and a typical cap. |  |  |
| COO-D-03 | `const sPct = createSlider({ label: 'Antifreeze in the mix', min: 0, max: 70, step: 5, value: st.pct, unit: '%',` | `bays/cooling/rigs/coolant-rig.js:34` | ✅ 0–70 % antifreeze. Makers advise 40–60 % (never above 70 %). |  |  |
| COO-D-04 | `const sCap = createSlider({ label: 'Pressure cap rating', min: 0, max: 1.6, step: 0.1, value: st.cap, unit: 'bar', format: (v) => v.toFixed(1),` | `bays/cooling/rigs/coolant-rig.js:35` | ✅ 0–1.6 bar cap. Typical caps 0.9–1.4 bar (13–20 psi), some 1.6. |  |  |
| COO-D-05 | `const sT = createSlider({ label: 'Coolant temperature', min: -40, max: 140, step: 5, value: st.temp, unit: '°C',` | `bays/cooling/rigs/coolant-rig.js:36` | ✅ −40…140 °C. |  |  |
| COO-D-08 | `const st = { load: 0.5, rpm: 3000, cooling: true, temp: 90 };` | `bays/cooling/rigs/heat-rig.js:19` | ✅ 50 % load, 3000 rpm, 90 °C. |  |  |
| COO-D-09 | `const sLoad = createSlider({ label: 'Engine load', min: 0, max: 100, step: 5, value: st.load * 100, unit: '%',` | `bays/cooling/rigs/heat-rig.js:31` | ✅ 0–100 % load. |  |  |
| COO-D-10 | `const sRpm = createSlider({ label: 'Engine speed', min: 800, max: 6000, step: 100, value: st.rpm, unit: 'rpm' });` | `bays/cooling/rigs/heat-rig.js:32` | ✅ 800–6000 rpm. Idle ≈ 800 rpm ✓. |  |  |
| COO-D-11 | `const TIME_LAPSE = 10;` | `bays/cooling/rigs/loop-rig.js:8` | ✅ Time-lapse 10× (loop rig) and 6× (heat rig): not the same; both only visual, make sure the on-screen note says it. |  |  |
| COO-D-15 | `const st = { load: 0.3, speed: 0, fanMode: 'auto', fault: 'none', temp: 88, fanOn: false, spin: 0 };` | `bays/cooling/rigs/loop-rig.js:28` | ✅ Start: 30 % load, 0 km/h, 88 °C. |  |  |
| COO-D-16 | `const sLoad = createSlider({ label: 'Engine load (how hard it works)', min: 0, max: 100, step: 5, value: st.load * 100, unit: '%' });` | `bays/cooling/rigs/loop-rig.js:66` | ✅ 0–100 % load. |  |  |
| COO-D-17 | `const sSpeed = createSlider({ label: 'Road speed', min: 0, max: 120, step: 10, value: st.speed, unit: 'km/h',` | `bays/cooling/rigs/loop-rig.js:67` | ✅ 0–120 km/h. |  |  |
| COO-D-18 | `export const SPLIT = { shaft: 0.30, coolant: 0.30, exhaust: 0.35, other: 0.05 };` | `bays/cooling/rigs/physics.js:5` | ⚠️ Constant 30/30/35/5 split at every load; see COO-L-03. → **Fix:** See reviewer note / adjust value. _[sev 4]_ |  |  |
| COO-D-19 | `export const ENGINE = { capacityKjK: 30, // thermal mass of block + coolant ambientLossKwK: 0.04, // heat lost from the hot engine bay per K above air temp thermostatStart: 86, thermostatFull: 96, fanOn: 100, fanOff: 94, warnC: 110, };` | `bays/cooling/rigs/physics.js:14` | ⚠️ Thermal mass 30 kJ/K low; thermostat/fan values plausible. → **Fix:** See reviewer note / adjust value. _[sev 4]_ |  |  |
| COO-D-20 | `const WATER_BP = [[0.5, 81.3], [1, 99.6], [1.5, 111.4], [2, 120.2], [2.5, 127.4], [3, 133.5]]; // [bar abs, °C]` | `bays/cooling/rigs/physics.js:67` | ✅ Matches IAPWS steam tables (99.6 °C at 1 bar, 120.2 °C at 2 bar). |  |  |
| COO-D-21 | `const FREEZE = [[0, 0], [20, -8], [30, -15], [40, -24], [50, -37], [60, -52], [70, -55]]; // [% antifreeze, °C]` | `bays/cooling/rigs/physics.js:68` | ⚠️ Up to 50 % matches charts (−37 °C); 60–70 % values vary by source (−45…−57 °C at 60 %). Reviewer to confirm. → **Fix:** See reviewer note / adjust value. _[sev 4]_ |  |  |

## Quizzes (inspections) (21)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| COO-Q-01 | Q1 [heat] “About how much of the fuel energy actually moves the car?” — A) Almost all of it · B) About a third ✔ marked correct · C) About 5% · D) None — Explanation: “Roughly 30% becomes motion. The rest leaves as heat in the exhaust, the coolant and elsewhere.” | `bays/cooling/specs/inspections.js:4` | ✅ |  |  |
| COO-Q-02 | Q2 [heat] “If the cooling system stopped, what would happen?” — A) Nothing, engines like heat · B) The coolant would heat up quickly and the engine would overheat ✔ marked correct · C) The engine would get colder · D) The car would go faster — Explanation: “The coolant takes about a third of the fuel energy as heat. With nowhere to put it, the temperature climbs fast.” | `bays/cooling/specs/inspections.js:5` | ✅ |  |  |
| COO-Q-03 | Q3 [heat] “True or false: a harder-working engine makes more waste heat.” — A) True ✔ marked correct · B) False — Explanation: “More fuel burned means more heat for the cooling system to remove.” | `bays/cooling/specs/inspections.js:6` | ✅ |  |  |
| COO-Q-04 | Q1 [loop] “What does the thermostat do?” — A) Pumps the coolant · B) Stays closed when cold, then opens to send coolant to the radiator ✔ marked correct · C) Cleans the coolant · D) Cools the air — Explanation: “It lets the engine warm up quickly, then holds the temperature steady.” | `bays/cooling/specs/inspections.js:9` | ✅ |  |  |
| COO-Q-05 | Q2 [loop] “Why does the fan matter most when you are stopped in traffic?” — A) Air no longer rushes through the radiator, so the fan has to move it ✔ marked correct · B) It makes noise · C) It warms the cabin · D) It cools the tires — Explanation: “At speed the car’s motion pushes air through the radiator. Stopped, you need the fan.” | `bays/cooling/specs/inspections.js:10` | ✅ |  |  |
| COO-Q-06 | Q3 [loop] “A thermostat stuck closed will cause…” — A) Overheating ✔ marked correct · B) A cold engine · C) Better fuel economy · D) Nothing — Explanation: “Coolant never reaches the radiator, so the heat has nowhere to go.” | `bays/cooling/specs/inspections.js:11` | ✅ |  |  |
| COO-Q-07 | Q4 [loop] “True or false: with the thermostat closed, coolant skips the radiator through the bypass.” — A) True ✔ marked correct · B) False — Explanation: “The bypass keeps coolant moving inside the engine while it warms up.” | `bays/cooling/specs/inspections.js:12` | ✅ |  |  |
| COO-Q-08 | Q1 [coolant] “What does antifreeze do besides stopping freezing?” — A) Raises the boiling point ✔ marked correct · B) Lowers the boiling point · C) Makes the coolant thicker than oil · D) Nothing — Explanation: “The mix boils at a higher temperature than plain water.” | `bays/cooling/specs/inspections.js:15` | ✅ |  |  |
| COO-Q-09 | Q2 [coolant] “What does a pressure cap do?” — A) Raises the coolant boiling point by holding pressure ✔ marked correct · B) Lowers the pressure to zero · C) Filters the coolant · D) Measures temperature — Explanation: “Higher pressure means the coolant must get hotter before it boils.” | `bays/cooling/specs/inspections.js:16` | ✅ |  |  |
| COO-Q-10 | Q3 [coolant] “Plain water coolant in a very cold winter can…” — A) Freeze and crack the engine block ✔ marked correct · B) Run better · C) Get hotter · D) Turn to oil — Explanation: “Water expands when it freezes, which can split metal.” | `bays/cooling/specs/inspections.js:17` | ✅ |  |  |
| COO-Q-11 | Q4 [coolant] “True or false: you should open a hot radiator cap right after a boil-over.” — A) True · B) False ✔ marked correct — Explanation: “Never. The system is under pressure and scalding coolant can spray out. Let it cool first.” | `bays/cooling/specs/inspections.js:18` | ✅ |  |  |
| COO-Q-12 | Q1 [final] “Most of the fuel energy ends up as…” — A) Motion · B) Heat ✔ marked correct · C) Light · D) Sound — Explanation: “Roughly two thirds is waste heat.” | `bays/cooling/specs/inspections.js:21` | ✅ |  |  |
| COO-Q-13 | Q2 [final] “Which carries the most heat away besides the exhaust?” — A) The coolant ✔ marked correct · B) The tires · C) The seats · D) The battery — Explanation: “About 30% of fuel energy goes into the coolant.” | `bays/cooling/specs/inspections.js:22` | ✅ |  |  |
| COO-Q-14 | Q3 [final] “True or false: engines run best when kept as cold as possible.” — A) True · B) False ✔ marked correct — Explanation: “They run best warm, which the thermostat helps maintain.” | `bays/cooling/specs/inspections.js:23` | ✅ |  |  |
| COO-Q-15 | Q4 [final] “The part pushing coolant around the loop is the…” — A) Water pump ✔ marked correct · B) Thermostat · C) Cap · D) Fan — Explanation: “The water pump is driven by the engine.” | `bays/cooling/specs/inspections.js:24` | ✅ |  |  |
| COO-Q-16 | Q5 [final] “Where is the heat finally released?” — A) In the radiator, into the air ✔ marked correct · B) In the tank · C) In the pump · D) Into the oil — Explanation: “Air flowing through the radiator carries it away.” | `bays/cooling/specs/inspections.js:25` | ⚠️ "Where is the heat finally released?" – the exhaust also releases ≈ 35 % of the fuel energy to the air; the answer should say "heat from the coolant". → **Fix:** Reword: "Where does the coolant finally drop its heat?" _[sev 5]_ |  |  |
| COO-Q-17 | Q6 [final] “A thermostat stuck open usually makes the engine…” — A) Run too cold ✔ marked correct · B) Overheat · C) Louder · D) Faster — Explanation: “Coolant always goes through the radiator, so the engine struggles to warm up.” | `bays/cooling/specs/inspections.js:26` | ✅ |  |  |
| COO-Q-18 | Q7 [final] “Antifreeze mixed with water…” — A) Lowers freezing point and raises boiling point ✔ marked correct · B) Raises both · C) Lowers both · D) Changes nothing — Explanation: “It protects in both hot and cold weather.” | `bays/cooling/specs/inspections.js:27` | ✅ |  |  |
| COO-Q-19 | Q8 [final] “Higher system pressure means a…” — A) Higher boiling point ✔ marked correct · B) Lower boiling point · C) Lower freezing point only · D) Lower coolant level — Explanation: “Pressure keeps the liquid from boiling until it is hotter.” | `bays/cooling/specs/inspections.js:28` | ✅ |  |  |
| COO-Q-20 | Q9 [final] “True or false: a stronger antifreeze share is always better, up to 100%.” — A) True · B) False ✔ marked correct — Explanation: “Protection is best around 50–70% and gets worse beyond that, and pure antifreeze cools poorly.” | `bays/cooling/specs/inspections.js:29` | ✅ |  |  |
| COO-Q-21 | Q10 [final] “Low coolant level makes the cooling system…” — A) Less effective ✔ marked correct · B) More effective · C) Quieter · D) Unchanged — Explanation: “Less coolant means less heat carried to the radiator.” | `bays/cooling/specs/inspections.js:30` | ✅ |  |  |

## Safety callouts (7)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| COO-S-01 | “Safety: never open a hot radiator cap. The coolant can be well above 100 °C and under pressure, and it will spray out.” | `bays/cooling/stations/03-coolant-and-pressure.html:26` | ✅ |  |  |
| COO-S-02 | “const ticks = [[90, 'normal 90', 'middle'], [110, 'warning 110', 'end'], [120, 'boils 120', 'start']].map(([t, l, a]) => el('g', {}, [” | `bays/cooling/rigs/heat-rig.js:23` | ✅ |  |  |
| COO-S-03 | “else if (st.temp >= P.ENGINE.warnC) text = 'Overheating: the warning light is on. ' + ({ 'thermostat-closed': 'The stuck-closed thermostat never lets coolant reach the radiator.', 'fan-failed': 'With the fan dead and no airflow, the radiator cannot shed the heat.', 'low-coolant': 'With too little co” | `bays/cooling/rigs/loop-rig.js:127` | ✅ |  |  |
| COO-S-04 | “if (st.temp >= P.ENGINE.warnC && !warned) { warned = true; announce('Overheating warning.'); } else if (st.temp < 105) warned = false;” | `bays/cooling/rigs/loop-rig.js:134` | ✅ |  |  |
| COO-S-M1 | “MISSING: ethylene-glycol coolant is poisonous (sweet taste attracts children and pets); clean up spills and recycle used coolant.” | `bays/cooling/stations/03-coolant-and-pressure.html:20` | ❌ Not mentioned in the bay; glossary calls antifreeze "often ethylene glycol" with no hazard. → **Fix:** Add to Station 3 Safety note. _[sev 2]_ |  |  |
| COO-S-M2 | “MISSING: electric cooling fans can start without warning, even with the ignition off – keep hands, tools and hair clear.” | `bays/cooling/stations/02-the-coolant-loop.html:20` | ⚠️ Station 2 puts the fan on/off in the learner’s hands without hazard note. → **Fix:** Add a Safety callout to Station 2. _[sev 2]_ |  |  |
| COO-S-M3 | “MISSING: hot-engine burns and never adding cold water to an overheated hot engine (cracked block/head).” | `bays/cooling/stations/02-the-coolant-loop.html:28` | ⚠️ The overheating exercise ends with "pull over and switch off" but not what to do next. → **Fix:** One sentence in Station 2. _[sev 2]_ |  |  |

## Glossary (15)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| COO-G-01 | **waste-heat**: “Heat the engine makes but cannot turn into motion. Only about a third of the fuel energy moves the car.” | `bays/cooling/specs/glossary.js:3` | ✅ |  |  |
| COO-G-02 | **coolant**: “The liquid that carries heat away from the engine: usually water mixed with antifreeze.” | `bays/cooling/specs/glossary.js:4` | ✅ |  |  |
| COO-G-03 | **antifreeze**: “A liquid (often ethylene glycol) mixed with water. It stops the coolant freezing in winter and boiling in summer, and protects metal from rust.” | `bays/cooling/specs/glossary.js:5` | ⚠️ "stops the coolant … boiling in summer" overstates: 50 % glycol raises the boiling point only ≈ 6–8 °C at atmospheric pressure; the cap does most of the work. Does not warn that ethylene glycol is poisonous. → **Fix:** "raises the boiling point a little … Ethylene glycol is poisonous." _[sev 5]_ |  |  |
| COO-G-04 | **radiator**: “A grid of thin tubes and fins at the front of the car. Hot coolant flows through it and air carries the heat away.” | `bays/cooling/specs/glossary.js:6` | ✅ |  |  |
| COO-G-05 | **thermostat**: “A temperature-controlled valve. It stays closed while the engine is cold so it warms up fast, then opens to let coolant flow to the radiator.” | `bays/cooling/specs/glossary.js:7` | ✅ |  |  |
| COO-G-06 | **water-pump**: “A pump, driven by the engine, that pushes coolant round the loop.” | `bays/cooling/specs/glossary.js:8` | ✅ |  |  |
| COO-G-07 | **fan**: “A fan behind the radiator that pulls air through it when the car is slow or stopped.” | `bays/cooling/specs/glossary.js:9` | ✅ |  |  |
| COO-G-08 | **bypass**: “A short route that lets coolant circle inside the engine without going through the radiator while the thermostat is closed.” | `bays/cooling/specs/glossary.js:10` | ✅ |  |  |
| COO-G-09 | **overheating**: “When the coolant gets too hot, which can warp the engine and blow its seals. The temperature warning light comes on.” | `bays/cooling/specs/glossary.js:11` | ✅ |  |  |
| COO-G-10 | **boiling-point**: “The temperature at which a liquid turns to gas. It goes up when pressure goes up and when antifreeze is added.” | `bays/cooling/specs/glossary.js:12` | ✅ |  |  |
| COO-G-11 | **freezing-point**: “The temperature at which a liquid turns solid. Antifreeze lowers it, so the coolant does not freeze and crack the engine.” | `bays/cooling/specs/glossary.js:13` | ✅ |  |  |
| COO-G-12 | **pressure-cap**: “The radiator cap. It holds the system at a higher pressure, which raises the coolant boiling point. A valve releases extra pressure.” | `bays/cooling/specs/glossary.js:14` | ✅ |  |  |
| COO-G-13 | **heat-capacity**: “How much energy it takes to raise something one degree. Big or watery things heat up slowly.” | `bays/cooling/specs/glossary.js:15` | ✅ |  |  |
| COO-G-14 | **kilowatt**: “A unit of power. 1 kW is 1000 joules of energy per second.” | `bays/cooling/specs/glossary.js:16` | ✅ |  |  |
| COO-G-15 | **head-gasket**: “The seal between the engine block and the cylinder head. Overheating can blow it.” | `bays/cooling/specs/glossary.js:17` | ✅ |  |  |

## Worked-number checks (run against the real modules)

- Fuel power: idle 5.0 kW, 50 % / 3000 rpm 50.5 kW, full load 135 kW. Coolant heat = 40.5 kW at full load ✅ matches text "40 kW".
- No-cooling heat-up (timeToHeat): full load 90→100 °C = 7 s, 90→120 °C = 22 s; half load/3000 rpm 20 s / 59 s; 20 % load 49 s / 146 s. Contradicts "a minute or two" (COO-L-08) at working loads.
- Boiling at 1.0 bar gauge + 50 % antifreeze = 127.9 °C; plain water at 1.013 bar abs = 99.9 °C ✅. Freezing: 0 / 30 / 50 / 60 / 70 % → 0 / −15 / −37 / −52 / −55 °C.
- Steady-state: 100 km/h at 50 % load settles at 88.4 °C ✅; stopped at 90 % load with auto fan 100.2 °C (fan cycling at its 100 °C setpoint) ✅ plausible.

