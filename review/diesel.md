# Diesel — review sheet (DSL)

**Live pages:** `/MechanicalLearning/bays/diesel/index.html`  
`/MechanicalLearning/bays/diesel/stations/01-compression-ignition.html`  
`/MechanicalLearning/bays/diesel/stations/02-turbocharger.html`  
`/MechanicalLearning/bays/diesel/stations/03-heavy-duty-systems.html`  
`/MechanicalLearning/bays/diesel/stations/04-final-inspection.html`

**Items:** 173 (✅ 153 · ⚠️ 18 · ❌ 2). **Model assumptions:** Air-standard compression heating T = T0·r^0.354 (heat loss from walls), fixed ignition thresholds (diesel 350 °C, gasoline knock 420 °C, glow plug +90 °C), turbo as a first-order lag with PR up to 2.6, 70 % compressor efficiency, simple SCR window and DPF soot-load models, PTO hydraulic power.

How to mark: write ✅ (correct), ❌ (wrong), or ✏️ (needs edit) in the *Reviewer mark* column and a note if you like. The *Your check* column is the AI reviewer's opinion, not a ruling.

## Lesson claims (64)

### Station 1: Compression ignition

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DSL-L-01 | “Big idea A diesel engine has no spark plug. It squeezes air so hard that the air gets hot enough to light the fuel the moment it is sprayed in.” | `bays/diesel/stations/01-compression-ignition.html:14` | ✅ |  |  |
| DSL-L-02 | “Squeezing air heats it, just like a bicycle pump gets warm when you pump the tyre. A gasoline engine squeezes a mix of fuel and air, so it must squeeze gently or the mix lights too early (knock). A spark plug lights it at the right time.” | `bays/diesel/stations/01-compression-ignition.html:20` | ✅ |  |  |
| DSL-L-03 | “A diesel engine squeezes only air, with a much higher compression ratio (around 15 to 20 to 1). At the top of the stroke a high-pressure injector sprays fuel into air hot enough to light it by itself. This is compression ignition.” | `bays/diesel/stations/01-compression-ignition.html:21` | ✅ |  |  |
| DSL-L-04 | “The higher squeeze also wrings more work out of each drop of fuel, which is why diesels are efficient. On a very cold day the engine walls steal heat and the air may not get hot enough. A glow plug gives it extra heat.” | `bays/diesel/stations/01-compression-ignition.html:22` | ✅ |  |  |
| DSL-L-05 | “Try it: change the compression ratios, the outside temperature and whether the engine is warm. Then switch on the glow plug in the cold.” | `bays/diesel/stations/01-compression-ignition.html:23` | ✅ |  |  |
| DSL-L-06 | “Air temperature at the top ≈ starting temperature × (compression ratio)0.35, measured in kelvin (°C + 273).” | `bays/diesel/stations/01-compression-ignition.html:28` | ✅ |  |  |
| DSL-L-07 | “Diesel: 0 °C. Fuel lights by itself above 350 °C.” | `bays/diesel/stations/01-compression-ignition.html:29` | ⚠️ 350 °C is a model threshold for sprayed diesel to light (includes ignition delay). Real diesel auto-ignition temperature ≈ 210–260 °C, and engines need end-of-compression air of ≈ 400–500 °C to start reliably when cold. → **Fix:** Label as "a rough threshold in this model". _[sev 4]_ |  |  |
| DSL-L-08 | “Gasoline: 0 °C. It would knock above 420 °C.” | `bays/diesel/stations/01-compression-ignition.html:30` | ⚠️ Says gasoline "would knock above 420 °C", and the rig then declares gasoline above ≈ 10.5:1 will knock (12:1 → 445 °C). Modern gasoline engines run 11–14:1 (glossary says 9–12), so the demo contradicts the lesson and reality. Real auto-ignition depends on pressure, time and fuel; one fixed temperature is a crude rule. → **Fix:** Raise GAS_KNOCK_C to ≈ 480–500 °C or say "about 10:1 for older engines, higher with knock control". _[sev 3]_ |  |  |
| DSL-L-09 | “Squeezing air heats it.” | `bays/diesel/stations/01-compression-ignition.html:34` | ✅ |  |  |
| DSL-L-10 | “Diesels squeeze only air, to a much higher ratio, and the fuel lights by itself.” | `bays/diesel/stations/01-compression-ignition.html:35` | ✅ |  |  |
| DSL-L-11 | “Gasoline engines squeeze fuel and air gently and need a spark.” | `bays/diesel/stations/01-compression-ignition.html:36` | ✅ |  |  |
| DSL-L-12 | “Cold engines may need glow plugs to start.” | `bays/diesel/stations/01-compression-ignition.html:37` | ✅ |  |  |

### Station 2: The turbocharger

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DSL-L-13 | “Big idea A turbocharger uses the exhaust to spin a fan that squeezes extra air into the engine. More air means more fuel can burn, so the engine makes more power.” | `bays/diesel/stations/02-turbocharger.html:14` | ✅ |  |  |
| DSL-L-14 | “An engine's power is limited by how much air it can swallow. A turbocharger forces extra air in. Hot exhaust spins the turbine, a shaft passes the spin to the compressor, and the compressor pushes air into the cylinders. The extra pressure is called boost.” | `bays/diesel/stations/02-turbocharger.html:20` | ✅ |  |  |
| DSL-L-15 | “The turbo needs exhaust energy to spin, so at low rpm and light throttle there is little boost. When you floor the pedal, it takes a moment to spin up. That delay is turbo lag.” | `bays/diesel/stations/02-turbocharger.html:21` | ✅ |  |  |
| DSL-L-16 | “Too much boost is dangerous. The wastegate opens at the limit and lets exhaust go around the turbine. Compressing air also heats it, and hot air is thin. An intercooler cools the air again so more fits in.” | `bays/diesel/stations/02-turbocharger.html:22` | ✅ |  |  |
| DSL-L-17 | “Try it: set the engine speed, press Floor it!, and watch the boost chart. Then change the wastegate limit and the intercooler.” | `bays/diesel/stations/02-turbocharger.html:23` | ✅ |  |  |
| DSL-L-18 | “Boost = (pressure ratio − 1) × 1.013 bar = 0 bar” | `bays/diesel/stations/02-turbocharger.html:28` | ✅ |  |  |
| DSL-L-19 | “Air density gain = pressure ratio × (outside temperature ÷ air temperature after the compressor). Now: 0×” | `bays/diesel/stations/02-turbocharger.html:29` | ✅ |  |  |
| DSL-L-20 | “More air allows about that much more fuel, so power rises by roughly 0%.” | `bays/diesel/stations/02-turbocharger.html:30` | ⚠️ "Power rises by roughly X %" equals the air-mass gain (up to +148 %) – ignores exhaust back-pressure, lower efficiency, mechanical limits; real turbo gains with 1.6 bar boost are ≈ +80–120 %. → **Fix:** Say "up to" and note real gains are smaller. _[sev 4]_ |  |  |
| DSL-L-21 | “Exhaust spins the turbine. The shaft spins the compressor. The compressor packs more air in.” | `bays/diesel/stations/02-turbocharger.html:34` | ✅ |  |  |
| DSL-L-22 | “More air means more fuel can burn, so more power.” | `bays/diesel/stations/02-turbocharger.html:35` | ✅ |  |  |
| DSL-L-23 | “Turbo lag is the delay while the turbo spins up.” | `bays/diesel/stations/02-turbocharger.html:36` | ✅ |  |  |
| DSL-L-24 | “The wastegate limits boost. An intercooler makes the boosted air denser.” | `bays/diesel/stations/02-turbocharger.html:37` | ✅ |  |  |

### Station 3: Heavy-duty systems

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DSL-L-25 | “Big idea Big diesel trucks clean their exhaust with DEF and a soot filter, and they can lend engine power to hydraulic equipment through a PTO.” | `bays/diesel/stations/03-heavy-duty-systems.html:14` | ✅ |  |  |
| DSL-L-26 | “Use the tabs to explore three systems on a heavy truck.” | `bays/diesel/stations/03-heavy-duty-systems.html:20` | ✅ |  |  |
| DSL-L-27 | “DEF and SCR. Diesel exhaust contains NOx. Diesel exhaust fluid (DEF) is sprayed into the exhaust, and the SCR catalyst uses it to turn NOx into nitrogen and water. It only works in a temperature window, and the truck must not run without DEF.” | `bays/diesel/stations/03-heavy-duty-systems.html:21` | ✅ |  |  |
| DSL-L-28 | “Soot filter. The DPF traps soot. When it fills, hot exhaust burns the soot off (regeneration). Slow, cold trips do not get the exhaust hot enough.” | `bays/diesel/stations/03-heavy-duty-systems.html:22` | ✅ |  |  |
| DSL-L-29 | “PTO. A power take-off lets the engine drive a hydraulic pump to lift a dump bed or run a crane.” | `bays/diesel/stations/03-heavy-duty-systems.html:23` | ✅ |  |  |
| DSL-L-30 | “SCR: NOx out = NOx in × (1 − reduction). DEF used is about 4% of the diesel burned: 100 L of diesel needs about 4 L of DEF.” | `bays/diesel/stations/03-heavy-duty-systems.html:29` | ⚠️ Quoted DEF use of 4 % of diesel is high; typical on-road SCR trucks use ≈ 2–3 %, off-road Tier 4 up to ≈ 4–6 %. → **Fix:** "about 2–5 % depending on the engine". _[sev 4]_ |  |  |
| DSL-L-31 | “Hydraulic power (kW) = pressure (bar) × flow (L/min) ÷ 600” | `bays/diesel/stations/03-heavy-duty-systems.html:30` | ✅ |  |  |
| DSL-L-32 | “Pump flow (L/min) = pump size (cc per rev) × rpm × 0.92 ÷ 1000” | `bays/diesel/stations/03-heavy-duty-systems.html:31` | ✅ |  |  |
| DSL-L-33 | “Torque at the PTO (N·m) = power (kW) ÷ 0.88 × 9549 ÷ rpm” | `bays/diesel/stations/03-heavy-duty-systems.html:32` | ✅ |  |  |
| DSL-L-34 | “DEF lets the SCR catalyst remove NOx, but only in the right temperature range.” | `bays/diesel/stations/03-heavy-duty-systems.html:36` | ✅ |  |  |
| DSL-L-35 | “A DPF traps soot and burns it off in regeneration, which needs hot exhaust.” | `bays/diesel/stations/03-heavy-duty-systems.html:37` | ✅ |  |  |
| DSL-L-36 | “A PTO lets the engine drive a hydraulic pump.” | `bays/diesel/stations/03-heavy-duty-systems.html:38` | ✅ |  |  |
| DSL-L-37 | “Hydraulic power is pressure times flow, so more pressure takes more engine torque.” | `bays/diesel/stations/03-heavy-duty-systems.html:39` | ✅ |  |  |

### Station 4: Final inspection

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DSL-L-38 | “Big idea Show what you know. Ten questions from every station. Score 8 or more to pass and earn the badge on the bay overview.” | `bays/diesel/stations/04-final-inspection.html:14` | ✅ |  |  |
| DSL-L-39 | “★ Passed inspection” | `bays/diesel/stations/04-final-inspection.html:15` | ✅ |  |  |

### Diesel & Turbochargers

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DSL-L-40 | “Diesels light their fuel with squeezed air, and turbochargers recycle exhaust energy to pack in more air. Three short stations with interactive demos and a quick inspection (quiz) after each. It helps to know the four strokes from the Engine bay first.” | `bays/diesel/index.html:14` | ✅ |  |  |

### heavy-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DSL-L-41 | “Diesel exhaust pipe with a DEF fluid tank and injector feeding the SCR catalyst, with bars showing nitrogen oxides before and after.” | `bays/diesel/rigs/heavy-rig.js:23` | ✅ |  |  |
| DSL-L-42 | “The exhaust is too cold for the catalyst. It needs about 200 °C or more. Short, cold trips pollute more.” | `bays/diesel/rigs/heavy-rig.js:45` | ✅ |  |  |
| DSL-L-43 | “Very hot exhaust reduces how well the catalyst works.” | `bays/diesel/rigs/heavy-rig.js:46` | ✅ |  |  |
| DSL-L-44 | “In the working window (200 to 450 °C) with DEF, the SCR removes about 95% of the NOx by turning it into nitrogen and water.” | `bays/diesel/rigs/heavy-rig.js:47` | ⚠️ SCR window is given as 200–450 °C with a hard 95 % efficiency. Real catalysts work from ≈ 180–200 °C to ≈ 500–550 °C and efficiency varies; OK as a teaching window. → **Fix:** Label as typical. _[sev 4]_ |  |  |
| DSL-L-45 | “Time runs fast: 1 second here is 20 seconds of driving.” | `bays/diesel/rigs/heavy-rig.js:71` | ✅ |  |  |
| DSL-L-46 | “The filter is nearly full. The engine is cut back to protect it, and it needs a service regeneration or a cleaning at the shop.” | `bays/diesel/rigs/heavy-rig.js:86` | ✅ |  |  |
| DSL-L-47 | “Dash warning: the filter is full of soot. Park safely and run a parked regeneration, or drive at highway speed so the exhaust gets hot enough.” | `bays/diesel/rigs/heavy-rig.js:87` | ⚠️ "Soot cannot burn off below about 550 °C" ignores passive regeneration with NO₂ in catalysed filters at ≈ 250–400 °C. Parked (active) regeneration needs ≈ 550–650 °C ✓. → **Fix:** "Active regeneration needs ≈ 550 °C or more; some soot also burns slowly at lower temperatures (passive regeneration)." _[sev 4]_ |  |  |
| DSL-L-48 | “The exhaust is hot enough that soot is burning off into harmless ash and gas. This is called regeneration.” | `bays/diesel/rigs/heavy-rig.js:89` | ⚠️ Soot (carbon) burns to CO₂ gas. Ash (from engine-oil additives) is what stays in the filter and eventually needs cleaning; it is not "harmless ash". → **Fix:** "soot burns off into gas; leftover ash builds up slowly". _[sev 5]_ |  |  |
| DSL-L-49 | “Truck engine driving a hydraulic pump through a power take-off, with hoses to a cylinder that raises a dump bed.” | `bays/diesel/rigs/heavy-rig.js:104` | ✅ |  |  |
| DSL-L-50 | “See how the pump, valve and cylinder fit together in <a href="../../hydraulics/stations/03-the-circuit.html">Hydraulics, station 3: The circuit</a>.” | `bays/diesel/rigs/heavy-rig.js:118` | ✅ |  |  |
| DSL-L-51 | “Pump turning at ${c.rpm.toLocaleString()} rpm” | `bays/diesel/rigs/heavy-rig.js:133` | ✅ |  |  |
| DSL-L-52 | “The power take-off (PTO) is a gearbox output that borrows engine power. Disengaged, the pump does not turn and nothing lifts. Engage it to use the engine to run the hydraulics.” | `bays/diesel/rigs/heavy-rig.js:136` | ✅ |  |  |
| DSL-L-53 | “The engine is now driving the pump: ${c.flow.toFixed(0)} L/min at ${st.bar} bar is ${c.kw.toFixed(1)} kW of hydraulic power, which takes ${c.tq.toFixed(0)} N·m of torque from the engine. Raise the pressure and the engine works harder.” | `bays/diesel/rigs/heavy-rig.js:137` | ✅ |  |  |

### ignition-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DSL-L-54 | “Two cylinders side by side. In the gasoline cylinder the piston squeezes a fuel and air mix and a spark plug lights it. In the diesel cylinder the piston squeezes air only, the air gets hot, and sprayed fuel lights by itself. A temperature bar under each cylinder shows how hot the air gets compared with the limit.” | `bays/diesel/rigs/ignition-rig.js:12` | ✅ |  |  |
| DSL-L-55 | “${kind === 'diesel' ? 'Fuel lights by itself' : 'Self-ignition (knock)'}: ${limit} °C” | `bays/diesel/rigs/ignition-rig.js:60` | ✅ |  |  |
| DSL-L-56 | “Diesel: the air reaches ${Math.round(td + (st.glow ? 90 : 0))} °C, hotter than the ${P.DIESEL_IGNITES_C} °C needed, so the spray ignites with no spark.” | `bays/diesel/rigs/ignition-rig.js:77` | ✅ |  |  |
| DSL-L-57 | “Diesel: the air only reaches ${Math.round(td + (st.glow ? 90 : 0))} °C, below ${P.DIESEL_IGNITES_C} °C, so the engine will not start. ${st.glow ? '' : 'Try the glow plug or a warm engine. '}” | `bays/diesel/rigs/ignition-rig.js:77` | ✅ |  |  |
| DSL-L-58 | “Gasoline at ${st.crGas}:1 reaches ${Math.round(tg)} °C, so the fuel would light itself early (knock). That is why gasoline engines keep the ratio lower.” | `bays/diesel/rigs/ignition-rig.js:78` | ✅ |  |  |
| DSL-L-59 | “Gasoline at ${st.crGas}:1 stays below its ${P.GAS_KNOCK_C} °C limit, so it waits for the spark.” | `bays/diesel/rigs/ignition-rig.js:78` | ✅ |  |  |

### turbo-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DSL-L-60 | “Turbocharger. Exhaust from the engine spins a turbine on the right. A shaft spins a compressor on the left, which pushes extra air into the engine. A wastegate bypass opens to limit boost. A gauge and a chart show boost pressure over time.” | `bays/diesel/rigs/turbo-rig.js:11` | ✅ |  |  |
| DSL-L-61 | “Little exhaust energy, so the turbine barely spins and there is almost no boost. This is why turbo engines can feel weak at low rpm and light throttle.” | `bays/diesel/rigs/turbo-rig.js:83` | ✅ |  |  |
| DSL-L-62 | “Boost has hit the limit you set, so the wastegate opens and lets exhaust bypass the turbine. This protects the engine.” | `bays/diesel/rigs/turbo-rig.js:84` | ✅ |  |  |
| DSL-L-63 | “Turbo lag: the exhaust is already pushing, but the turbo still needs time to spin up. Watch the chart climb.” | `bays/diesel/rigs/turbo-rig.js:85` | ✅ |  |  |
| DSL-L-64 | “The turbo is up to speed. The compressor packs more air into each cylinder, so the engine can burn more fuel and make more power.” | `bays/diesel/rigs/turbo-rig.js:86` | ✅ |  |  |

## Formulas and constants (31)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DSL-F-01 | `GAMMA_HOT` — γ−1 ≈ 0.354 for a warm engine (ideal air = 0.4); the reduction mimics heat loss to the walls. | `bays/diesel/rigs/physics.js:3` | ✅ |  |  |
| DSL-F-02 | `compressionTempC` — T2 = (T_intake + 273.15) × r^(0.30 + 0.0006·T_block) − 273.15. At 25 °C, r = 16, block 90 °C: 522 °C. Real end-of-compression ≈ 550–750 °C for r 16–18, so a bit low but plausible. Cold start (−20 °C, r 16) = 289 °C → no start without glow plug (+90 → 379 °C) ✓. | `bays/diesel/rigs/physics.js:5` | ✅ |  |  |
| DSL-F-03 | `tempAtSqueeze` — Same relation at an intermediate squeeze (for animation). | `bays/diesel/rigs/physics.js:10` | ✅ |  |  |
| DSL-F-04 | `DIESEL_IGNITES_C` — 350 °C: air that lights sprayed diesel (includes ignition delay). Rough. | `bays/diesel/rigs/physics.js:14` | ✅ |  |  |
| DSL-F-05 | `GAS_KNOCK_C` — 420 °C: gasoline self-ignition (knock) threshold. Too low (see flag). | `bays/diesel/rigs/physics.js:15` | ⚠️ Knock limit 420 °C is too low for the 11–14:1 gasoline engines sold today (see DSL-L-08). → **Fix:** ≈ 480–500 °C, or make it depend on octane. _[sev 3]_ |  |  |
| DSL-F-06 | `GLOW_PLUG_BOOST_C` — Glow plug adds 90 °C to charge air. Rough but plausible (plug tip 800–1000 °C heats a small volume locally). | `bays/diesel/rigs/physics.js:16` | ✅ |  |  |
| DSL-F-07 | `dieselIgnites` — Starts if T + (glow ? 90 : 0) ≥ 350. | `bays/diesel/rigs/physics.js:17` | ✅ |  |  |
| DSL-F-08 | `gasKnocks` — Knock if T ≥ 420. | `bays/diesel/rigs/physics.js:18` | ✅ |  |  |
| DSL-F-09 | `idealEfficiency` — η_ideal = 1 − r^(1−γ), γ = 1.4 (air-standard Otto cycle). | `bays/diesel/rigs/physics.js:20` | ✅ |  |  |
| DSL-F-10 | `realEfficiency` — η_real = 0.65 × η_ideal (see flag). | `bays/diesel/rigs/physics.js:21` | ⚠️ realEfficiency = 0.65 × air-standard Otto efficiency. Gives 39 % for gasoline at 10:1 (real peak ≈ 33–37 %, average 20–25 %, cooling bay uses 30 %) and uses the Otto formula for diesels (ignores cut-off ratio). Shown as "%" on the demo. → **Fix:** Label "best-case" or use ≈ 0.55–0.6 for gasoline; mention diesel formula differs. _[sev 4]_ |  |  |
| DSL-F-11 | `MAX_PR` — MAX_PR = 2.6 absolute (≈ 1.6 bar boost). Realistic for light and heavy diesels. | `bays/diesel/rigs/physics.js:24` | ✅ |  |  |
| DSL-F-12 | `BAR` — Atmosphere = 1.013 bar. | `bays/diesel/rigs/physics.js:25` | ✅ |  |  |
| DSL-F-13 | `exhaustEnergy` — Exhaust energy fraction = min(1, rpm/4000 × load). | `bays/diesel/rigs/physics.js:27` | ✅ |  |  |
| DSL-F-14 | `turboTarget` — Turbo target speed = clamp((E − 0.15)/0.65, 0..1). | `bays/diesel/rigs/physics.js:29` | ✅ |  |  |
| DSL-F-15 | `stepTurbo` — First-order lag: n += (target − n)(1 − e^(−dt/0.9 s)). | `bays/diesel/rigs/physics.js:31` | ✅ |  |  |
| DSL-F-16 | `boostPressureRatio` — PR = 1 + 1.6 × n², capped by wastegate: PR ≤ 1 + limit/1.013. | `bays/diesel/rigs/physics.js:33` | ✅ |  |  |
| DSL-F-17 | `boostBar` — Boost (gauge) = (PR − 1) × 1.013 bar ✓. | `bays/diesel/rigs/physics.js:37` | ✅ |  |  |
| DSL-F-18 | `compressorOutC` — T_out = T_in × [1 + (PR^0.2857 − 1)/0.70] (isentropic with η_c = 0.7). PR 2.6 → 159 °C ✓ (real compressors 130–180 °C). | `bays/diesel/rigs/physics.js:39` | ✅ |  |  |
| DSL-F-19 | `airMassGain` — Density ratio = PR × T_in / T_charge. Ignores intercooler pressure drop and volumetric-efficiency change. | `bays/diesel/rigs/physics.js:41` | ✅ |  |  |
| DSL-F-20 | `chargeTempC` — Intercooler cools charge to ambient + 15 °C (≈ 85–90 % effectiveness) ✓. | `bays/diesel/rigs/physics.js:43` | ✅ |  |  |
| DSL-F-21 | `scrReduction` — NOx reduction 95 % between 200–450 °C; ramps from 0 at 150 °C; falls 0.3 %/°C above 450 down to a floor of 40 %; 0 without DEF. Schematic. | `bays/diesel/rigs/physics.js:47` | ✅ |  |  |
| DSL-F-22 | `defLitres` — DEF = 4 % × diesel litres (see flag). | `bays/diesel/rigs/physics.js:55` | ✅ |  |  |
| DSL-F-23 | `defStatus` — DEF status: empty ≤ 0, low < 10 %, else ok. | `bays/diesel/rigs/physics.js:56` | ✅ |  |  |
| DSL-F-24 | `SOOT_BURN_C` — Soot burn temperature 550 °C. | `bays/diesel/rigs/physics.js:59` | ✅ |  |  |
| DSL-F-25 | `stepDpf` — Δsoot = 0.004(0.3+load)·dt − (0.03·dt if hot or active regen). Schematic time constants. | `bays/diesel/rigs/physics.js:60` | ⚠️ DPF fills in ≈ 280 s of driving (build 0.004·(0.3+load) per s) and burns in ≈ 33 s; real filters take hundreds of km (hours) to load and 15–40 min to regenerate. The time-lapse (×20) does not close the gap. Qualitatively fine. → **Fix:** Say "the demo is sped up a lot". _[sev 4]_ |  |  |
| DSL-F-26 | `dpfBackpressureKpa` — Back-pressure kPa = 5 + 35·soot². Plausible (clean 5 kPa, full 40 kPa). | `bays/diesel/rigs/physics.js:66` | ✅ |  |  |
| DSL-F-27 | `dpfStatus` — Status thresholds: 60 % regen soon, 80 % warning lamp, 95 % derate. Schematic. | `bays/diesel/rigs/physics.js:67` | ✅ |  |  |
| DSL-F-28 | `pumpFlowLpm` — Q[L/min] = cc/rev × rpm × 0.92 ÷ 1000 ✓ (η_vol 0.92). | `bays/diesel/rigs/physics.js:76` | ✅ |  |  |
| DSL-F-29 | `hydraulicKw` — P[kW] = p[bar] × Q[L/min] ÷ 600 ✓ exact. | `bays/diesel/rigs/physics.js:78` | ✅ |  |  |
| DSL-F-30 | `ptoTorqueNm` — T[N·m] = (P/0.88) × 9549 ÷ rpm ✓ (9549 = 60000/2π). | `bays/diesel/rigs/physics.js:80` | ✅ |  |  |
| DSL-F-31 | `pumpRpm` — Pump rpm = engine rpm × PTO ratio. | `bays/diesel/rigs/physics.js:82` | ✅ |  |  |

## Defaults and presets (25)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DSL-D-01 | `const st = { egt: 350, def: 0.6 };` | `bays/diesel/rigs/heavy-rig.js:24` | ✅ SCR: 350 °C exhaust, DEF 60 % – inside the window. |  |  |
| DSL-D-02 | `const sE = createSlider({ label: 'Exhaust temperature', min: 100, max: 600, step: 10, value: st.egt, unit: '°C' });` | `bays/diesel/rigs/heavy-rig.js:25` | ✅ 100–600 °C exhaust gas. |  |  |
| DSL-D-03 | `const sD = createSlider({ label: 'DEF tank level', min: 0, max: 100, step: 5, value: st.def * 100, unit: '%' });` | `bays/diesel/rigs/heavy-rig.js:26` | ✅ 0–100 % DEF level. |  |  |
| DSL-D-04 | `const st = { egt: 300, load: 0.6, soot: 0.45, active: false };` | `bays/diesel/rigs/heavy-rig.js:58` | ✅ DPF: 300 °C, load 0.6, soot 45 %. |  |  |
| DSL-D-06 | `const sE = createSlider({ label: 'Exhaust temperature', min: 150, max: 650, step: 10, value: st.egt, unit: '°C' });` | `bays/diesel/rigs/heavy-rig.js:60` | ✅ 150–650 °C. |  |  |
| DSL-D-07 | `const sL = createSlider({ label: 'Engine load', min: 0.1, max: 1, step: 0.1, value: st.load, format: (v) => Math.round(v * 100) + '%' });` | `bays/diesel/rigs/heavy-rig.js:61` | ✅ 10–100 % load. |  |  |
| DSL-D-08 | `const st = { on: false, rpm: 1400, bar: 150, cc: 50, bed: 0 };` | `bays/diesel/rigs/heavy-rig.js:105` | ✅ PTO: 1400 rpm, 150 bar, 50 cc → 64 L/min, 16.1 kW, 125 N·m ✓ plausible dump-truck PTO pump. |  |  |
| DSL-D-09 | `const sR = createSlider({ label: 'Engine speed', min: 700, max: 2200, step: 100, value: st.rpm, unit: 'rpm', format: (v) => v.toLocaleString() });` | `bays/diesel/rigs/heavy-rig.js:106` | ✅ 700–2200 rpm (truck idle ≈ 600–700, governed ≈ 2100–2200 ✓). |  |  |
| DSL-D-10 | `const sB = createSlider({ label: 'Hydraulic pressure (load)', min: 0, max: 250, step: 10, value: st.bar, unit: 'bar' });` | `bays/diesel/rigs/heavy-rig.js:107` | ✅ 0–250 bar. |  |  |
| DSL-D-11 | `const sC = createSlider({ label: 'Pump size', min: 20, max: 100, step: 5, value: st.cc, unit: 'cc per rev' });` | `bays/diesel/rigs/heavy-rig.js:108` | ✅ 20–100 cc/rev; typical dump-truck gear pump 30–80 cc. |  |  |
| DSL-D-13 | `const st = { crGas: 10, crDiesel: 16, airC: 20, warm: true, glow: false, psi: 180, hold: 0 };` | `bays/diesel/rigs/ignition-rig.js:14` | ✅ Gasoline 10:1, diesel 16:1, 20 °C, warm, glow off. |  |  |
| DSL-D-14 | `const sG = createSlider({ label: 'Gasoline compression ratio', min: 6, max: 16, step: 0.5, value: st.crGas, format: (v) => v.toFixed(1) + ' : 1' });` | `bays/diesel/rigs/ignition-rig.js:16` | ⚠️ 6–16:1 gasoline range ok, but knock threshold makes ≥ 10.5 knock (see DSL-F-05). → **Fix:** See reviewer note / adjust value. _[sev 4]_ |  |  |
| DSL-D-15 | `const sD = createSlider({ label: 'Diesel compression ratio', min: 6, max: 25, step: 0.5, value: st.crDiesel, format: (v) => v.toFixed(1) + ' : 1' });` | `bays/diesel/rigs/ignition-rig.js:17` | ✅ 6–25:1 diesel. Real 14–23:1; below ≈ 12 hard to start. |  |  |
| DSL-D-16 | `const sA = createSlider({ label: 'Outside air temperature', min: -30, max: 40, step: 1, value: st.airC, unit: '°C' });` | `bays/diesel/rigs/ignition-rig.js:18` | ✅ −30…40 °C. |  |  |
| DSL-D-19 | `export const GAMMA_HOT = 0.354; // exponent (gamma - 1) for a warm engine; heat loss to cold walls lowers it` | `bays/diesel/rigs/physics.js:3` | ✅ 0.354. |  |  |
| DSL-D-20 | `export const DIESEL_IGNITES_C = 350; // air this hot lights sprayed diesel by itself (including ignition delay)` | `bays/diesel/rigs/physics.js:14` | ✅ 350 °C (model). |  |  |
| DSL-D-21 | `export const GAS_KNOCK_C = 420; // premixed gasoline lights itself early above about this temperature` | `bays/diesel/rigs/physics.js:15` | ⚠️ 420 °C knock, too low (see DSL-F-05). → **Fix:** See reviewer note / adjust value. _[sev 4]_ |  |  |
| DSL-D-22 | `export const GLOW_PLUG_BOOST_C = 90;` | `bays/diesel/rigs/physics.js:16` | ✅ +90 °C. |  |  |
| DSL-D-23 | `export const MAX_PR = 2.6; // pressure ratio at full turbo speed (about 1.6 bar of boost)` | `bays/diesel/rigs/physics.js:24` | ✅ PR 2.6. |  |  |
| DSL-D-24 | `export const BAR = 1.013; // atmospheric pressure in bar` | `bays/diesel/rigs/physics.js:25` | ✅ 1.013 bar. |  |  |
| DSL-D-25 | `export const SOOT_BURN_C = 550;` | `bays/diesel/rigs/physics.js:59` | ⚠️ Soot burn threshold 550 °C is for active regeneration; see DSL-L-47. → **Fix:** Label. _[sev 4]_ |  |  |
| DSL-D-27 | `const st = { rpm: 2000, load: 0.2, wg: 0.8, ic: true, n: 0, ang: 0, hist: [], t: 0, floorT: null, lag: null, lagTarget: 0 };` | `bays/diesel/rigs/turbo-rig.js:13` | ✅ Turbo: 2000 rpm, 20 % load, wastegate 0.8 bar, intercooler on. |  |  |
| DSL-D-28 | `const sR = createSlider({ label: 'Engine speed', min: 1000, max: 4000, step: 100, value: st.rpm, unit: 'rpm', format: (v) => v.toLocaleString() });` | `bays/diesel/rigs/turbo-rig.js:16` | ✅ 1000–4000 rpm (small car diesel). |  |  |
| DSL-D-29 | `const sL = createSlider({ label: 'Throttle (engine load)', min: 0, max: 100, step: 5, value: st.load * 100, unit: '%' ,` | `bays/diesel/rigs/turbo-rig.js:17` | ✅ 0–100 % throttle. Diesels have no throttle plate (accelerator sets fuel quantity); wording only. |  |  |
| DSL-D-30 | `const sW = createSlider({ label: 'Wastegate opens at (boost limit)', min: 0.3, max: 1.2, step: 0.05, value: st.wg, unit: 'bar', format: (v) => v.toFixed(2) });` | `bays/diesel/rigs/turbo-rig.js:18` | ✅ Wastegate 0.3–1.2 bar. Typical passenger diesel 1.0–2.0 bar; fine. |  |  |

## Quizzes (inspections) (23)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DSL-Q-01 | Q1 [compression-ignition] “How is the fuel lit in a diesel engine?” — A) By a spark plug · B) By heat from squeezing the air ✔ marked correct · C) By a pilot flame · D) By the battery — Explanation: “Compressing the air makes it hot enough to light the sprayed fuel.” | `bays/diesel/specs/inspections.js:4` | ✅ |  |  |
| DSL-Q-02 | Q2 [compression-ignition] “What does a diesel cylinder squeeze?” — A) A fuel and air mix · B) Air only ✔ marked correct · C) Fuel only · D) Exhaust — Explanation: “Fuel is sprayed in only at the end of compression.” | `bays/diesel/specs/inspections.js:5` | ✅ |  |  |
| DSL-Q-03 | Q3 [compression-ignition] “Why do diesels need a higher compression ratio than gasoline engines?” — A) To make the air hot enough to ignite the fuel ✔ marked correct · B) To make the engine quieter · C) To use less oil · D) To cool the fuel — Explanation: “No spark means the squeeze alone must supply the heat.” | `bays/diesel/specs/inspections.js:6` | ✅ |  |  |
| DSL-Q-04 | Q4 [compression-ignition] “What does a glow plug do?” — A) Warms the cylinder on a cold start ✔ marked correct · B) Makes the spark · C) Pumps fuel · D) Cleans the exhaust — Explanation: “Extra heat helps the fuel ignite in cold weather.” | `bays/diesel/specs/inspections.js:7` | ✅ |  |  |
| DSL-Q-05 | Q1 [turbocharger] “What spins a turbo’s turbine?” — A) Exhaust gas ✔ marked correct · B) A belt · C) A battery · D) Fuel — Explanation: “Hot exhaust leaving the engine drives the turbine.” | `bays/diesel/specs/inspections.js:10` | ✅ |  |  |
| DSL-Q-06 | Q2 [turbocharger] “What does the compressor side do?” — A) Pushes extra air into the engine ✔ marked correct · B) Cools the oil · C) Makes the spark · D) Filters fuel — Explanation: “More air lets the engine burn more fuel and make more power.” | `bays/diesel/specs/inspections.js:11` | ✅ |  |  |
| DSL-Q-07 | Q3 [turbocharger] “What is turbo lag?” — A) The delay while the turbo spins up ✔ marked correct · B) A broken turbo · C) A cold engine · D) A wastegate leak — Explanation: “The turbo needs exhaust energy and time to reach speed.” | `bays/diesel/specs/inspections.js:12` | ✅ |  |  |
| DSL-Q-08 | Q4 [turbocharger] “What does the wastegate do?” — A) Limits boost by letting exhaust bypass the turbine ✔ marked correct · B) Adds fuel · C) Cools the air · D) Opens the valves — Explanation: “Without it the turbo could over-speed and damage the engine.” | `bays/diesel/specs/inspections.js:13` | ✅ |  |  |
| DSL-Q-09 | Q5 [turbocharger] “Why does an intercooler help?” — A) Cooler air is denser, so more fits in each cylinder ✔ marked correct · B) It makes the exhaust hotter · C) It spins the turbine · D) It cleans the oil — Explanation: “Compressing air heats it. Cooling it again packs in more oxygen.” | `bays/diesel/specs/inspections.js:14` | ✅ |  |  |
| DSL-Q-10 | Q1 [heavy-duty] “What does DEF do?” — A) Lets the SCR catalyst remove NOx ✔ marked correct · B) Cleans soot from the filter · C) Cools the engine · D) Lubricates the turbo — Explanation: “DEF is sprayed into the exhaust so NOx turns into nitrogen and water.” | `bays/diesel/specs/inspections.js:17` | ✅ |  |  |
| DSL-Q-11 | Q2 [heavy-duty] “What is a DPF regeneration?” — A) Burning off the soot trapped in the filter ✔ marked correct · B) Changing the oil · C) Refilling DEF · D) Resetting the radio — Explanation: “Hot exhaust burns the soot into ash and gas.” | `bays/diesel/specs/inspections.js:18` | ⚠️ Explanation "burns the soot into ash and gas": see DSL-L-48. → **Fix:** As DSL-L-48. _[sev 5]_ |  |  |
| DSL-Q-12 | Q3 [heavy-duty] “Why do short, slow trips fill a DPF with soot?” — A) The exhaust never gets hot enough to burn the soot off ✔ marked correct · B) The fuel is dirty · C) The turbo is too fast · D) The DEF is too cold — Explanation: “Soot burns off at around 550 °C or more.” | `bays/diesel/specs/inspections.js:19` | ⚠️ "Soot burns off at around 550 °C" simplified (see DSL-L-47). → **Fix:** Add "active regeneration". _[sev 4]_ |  |  |
| DSL-Q-13 | Q4 [heavy-duty] “A PTO is used to…” — A) Drive extra equipment such as a hydraulic pump from the engine ✔ marked correct · B) Turn the wheels · C) Cool the turbo · D) Start the engine — Explanation: “The power take-off borrows engine power for equipment like dump bodies and cranes.” | `bays/diesel/specs/inspections.js:20` | ✅ |  |  |
| DSL-Q-14 | Q1 [final] “Diesel fuel ignites because…” — A) The squeezed air is hot ✔ marked correct · B) A spark plug fires · C) The battery heats it · D) The oil is thin — Explanation: “Compression heats the air past the fuel’s ignition temperature.” | `bays/diesel/specs/inspections.js:23` | ✅ |  |  |
| DSL-Q-15 | Q2 [final] “A typical diesel compression ratio is closest to…” — A) 5 to 1 · B) 9 to 1 · C) 17 to 1 ✔ marked correct · D) 40 to 1 — Explanation: “About 15 to 20 to 1.” | `bays/diesel/specs/inspections.js:24` | ✅ |  |  |
| DSL-Q-16 | Q3 [final] “In deep winter a diesel will not start. What helps?” — A) Glow plugs ✔ marked correct · B) Larger tires · C) Higher octane · D) A louder horn — Explanation: “Glow plugs warm the cylinder.” | `bays/diesel/specs/inspections.js:25` | ✅ |  |  |
| DSL-Q-17 | Q4 [final] “Why can’t a gasoline engine use a 17:1 compression ratio?” — A) The fuel and air mix would light itself too early (knock) ✔ marked correct · B) It needs more oil · C) The valves are too small · D) The spark is too weak — Explanation: “Premixed gasoline would self-ignite before the spark.” | `bays/diesel/specs/inspections.js:26` | ⚠️ 17:1 is fine as an answer for port-injected premix, but modern direct-injection gasoline engines reach 13–14:1; "cannot" is too strong. → **Fix:** "…use 17:1 with a premixed fuel and air charge". _[sev 4]_ |  |  |
| DSL-Q-18 | Q5 [final] “A turbo is driven by…” — A) Exhaust gas ✔ marked correct · B) A chain from the crank · C) The alternator · D) The fuel pump — Explanation: “It recycles energy from the exhaust.” | `bays/diesel/specs/inspections.js:27` | ✅ |  |  |
| DSL-Q-19 | Q6 [final] “At low rpm and light throttle, a turbo usually gives…” — A) Very little boost ✔ marked correct · B) Maximum boost · C) Negative boost · D) Exactly the wastegate setting — Explanation: “There is not enough exhaust energy.” | `bays/diesel/specs/inspections.js:28` | ✅ |  |  |
| DSL-Q-20 | Q7 [final] “When boost reaches the limit the wastegate…” — A) Opens ✔ marked correct · B) Closes · C) Burns fuel · D) Turns off the engine — Explanation: “It sends some exhaust around the turbine.” | `bays/diesel/specs/inspections.js:29` | ✅ |  |  |
| DSL-Q-21 | Q8 [final] “More air in each cylinder allows the engine to…” — A) Burn more fuel and make more power ✔ marked correct · B) Use less fuel at the same power only · C) Run without oil · D) Run backwards — Explanation: “Power depends on how much air (and so fuel) you can burn.” | `bays/diesel/specs/inspections.js:30` | ✅ |  |  |
| DSL-Q-22 | Q9 [final] “If a truck runs out of DEF…” — A) Power is limited until it is refilled ✔ marked correct · B) Nothing happens · C) The radiator boils · D) The tires lock — Explanation: “Rules require the engine to be derated so it cannot pollute heavily.” | `bays/diesel/specs/inspections.js:31` | ✅ |  |  |
| DSL-Q-23 | Q10 [final] “A PTO-driven pump needs more engine torque when…” — A) The hydraulic pressure goes up ✔ marked correct · B) The bed is empty and still · C) The radio is on · D) The tires are cold — Explanation: “Hydraulic power is pressure times flow, so higher pressure takes more torque.” | `bays/diesel/specs/inspections.js:32` | ✅ |  |  |

## Safety callouts (10)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DSL-S-01 | “Safety: exhaust and filter parts reach several hundred degrees, and a parked regeneration runs the exhaust extremely hot. Keep the area clear of anything that can burn, and never leave a regenerating truck unattended. Stay clear of a raised dump bed unless it is locked up with its safety prop.” | `bays/diesel/stations/03-heavy-duty-systems.html:24` | ✅ |  |  |
| DSL-S-02 | “const STATUS = { ok: 'OK', 'regen-soon': 'Regen soon', warning: 'WARNING lamp', derate: 'POWER CUT' };” | `bays/diesel/rigs/heavy-rig.js:73` | ✅ |  |  |
| DSL-S-03 | “el('line', { x1: 340 + 260 * 0.8, y1: 164, x2: 340 + 260 * 0.8, y2: 190, stroke: 'var(--text)', 'stroke-width': 3, 'stroke-dasharray': '4 3' }), lbl(340 + 260 * 0.8, 206, 'Warning at 80%', 'middle', 11, false));” | `bays/diesel/rigs/heavy-rig.js:84` | ✅ |  |  |
| DSL-S-04 | “: s === 'warning' ? 'Dash warning: the filter is full of soot. Park safely and run a parked regeneration, or drive at highway speed so the exhaust gets hot enough.'” | `bays/diesel/rigs/heavy-rig.js:87` | ✅ |  |  |
| DSL-S-05 | “: st.egt < P.SOOT_BURN_C && !st.active ? 'The exhaust is below about 550 °C, so soot cannot burn off. Short, slow trips fill the filter. Highway driving cleans it.'” | `bays/diesel/rigs/heavy-rig.js:88` | ✅ |  |  |
| DSL-S-06 | “if (soot >= 0.8) return 'warning';” | `bays/diesel/rigs/physics.js:69` | ✅ |  |  |
| DSL-S-07 | “: 'The turbo is up to speed. The compressor packs more air into each cylinder, so the engine can burn more fuel and make more power.';” | `bays/diesel/rigs/turbo-rig.js:86` | ✅ |  |  |
| DSL-S-M1 | “MISSING: common-rail diesel injection pressure is 1,500–2,500 bar; leaking fuel lines can inject fuel through skin. Never loosen lines on a running engine.” | `bays/diesel/stations/01-compression-ignition.html:21` | ❌ The glossary calls the injector "very high-pressure" but no safety note says how dangerous it is. → **Fix:** Add a Safety callout to Station 1. _[sev 2]_ |  |  |
| DSL-S-M2 | “MISSING: never spray starting fluid (ether) into an engine with glow plugs or an intake heater – explosive backfire. Glow plugs and exhaust get very hot.” | `bays/diesel/stations/01-compression-ignition.html:22` | ❌ The station teaches cold-start and glow plugs; starting fluid is a common wrong shortcut. → **Fix:** Add to Station 1 safety callout. _[sev 2]_ |  |  |
| DSL-S-M3 | “MISSING: spinning turbo/compressor and very hot turbo housing (> 600 °C) – burns and finger injury; never run with the intake pipe off.” | `bays/diesel/stations/02-turbocharger.html:14` | ⚠️ Station 2 has no safety note. → **Fix:** Add a Safety callout to Station 2. _[sev 2]_ |  |  |

## Glossary (20)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DSL-G-01 | **compression-ignition**: “Lighting the fuel with heat from squeezing air, with no spark plug. This is how a diesel engine works.” | `bays/diesel/specs/glossary.js:3` | ✅ |  |  |
| DSL-G-02 | **compression-ratio**: “How much the air is squeezed. Diesels use about 15 to 20 to 1, gasoline engines about 9 to 12 to 1.” | `bays/diesel/specs/glossary.js:4` | ⚠️ Gasoline "9 to 12" is consistent with real engines but contradicts the rig, which says 12:1 gasoline knocks. → **Fix:** Fix the rig threshold (DSL-F-05). _[sev 3]_ |  |  |
| DSL-G-03 | **glow-plug**: “A small electric heater in each diesel cylinder. It warms the air on cold starts so the fuel will ignite.” | `bays/diesel/specs/glossary.js:5` | ✅ |  |  |
| DSL-G-04 | **diesel-injector**: “A very high-pressure nozzle that sprays fuel into hot compressed air at just the right moment.” | `bays/diesel/specs/glossary.js:6` | ✅ |  |  |
| DSL-G-05 | **autoignition**: “When a fuel lights by itself because it is hot enough, without a spark or flame.” | `bays/diesel/specs/glossary.js:7` | ✅ |  |  |
| DSL-G-06 | **turbocharger**: “A fan driven by exhaust gas that packs extra air into the engine, so the engine can burn more fuel and make more power.” | `bays/diesel/specs/glossary.js:8` | ✅ |  |  |
| DSL-G-07 | **turbine**: “The exhaust-driven wheel of a turbo. Hot gas leaving the engine spins it.” | `bays/diesel/specs/glossary.js:9` | ✅ |  |  |
| DSL-G-08 | **compressor**: “The wheel on the other end of the turbo shaft. It squeezes incoming air.” | `bays/diesel/specs/glossary.js:10` | ✅ |  |  |
| DSL-G-09 | **boost**: “How much the turbo raises the air pressure above normal atmospheric pressure, measured in bar (or psi).” | `bays/diesel/specs/glossary.js:11` | ✅ |  |  |
| DSL-G-10 | **wastegate**: “A valve that lets exhaust bypass the turbine when boost reaches the limit, so the turbo does not over-speed.” | `bays/diesel/specs/glossary.js:12` | ✅ |  |  |
| DSL-G-11 | **intercooler**: “A radiator for the air after the compressor. Cooler air is denser, so more of it fits in each cylinder.” | `bays/diesel/specs/glossary.js:13` | ✅ |  |  |
| DSL-G-12 | **turbo-lag**: “The delay between pressing the throttle and the turbo reaching full boost, because the turbo needs time to spin up.” | `bays/diesel/specs/glossary.js:14` | ✅ |  |  |
| DSL-G-13 | **def**: “Diesel exhaust fluid (urea and water). It is sprayed into the exhaust so the SCR catalyst can remove NOx.” | `bays/diesel/specs/glossary.js:15` | ✅ |  |  |
| DSL-G-14 | **scr**: “Selective catalytic reduction. A catalyst that uses DEF to turn NOx into harmless nitrogen and water.” | `bays/diesel/specs/glossary.js:16` | ✅ |  |  |
| DSL-G-15 | **nox**: “Nitrogen oxides. Smog-forming gases made when combustion is very hot.” | `bays/diesel/specs/glossary.js:17` | ✅ |  |  |
| DSL-G-16 | **dpf**: “Diesel particulate filter. A filter in the exhaust that traps soot.” | `bays/diesel/specs/glossary.js:18` | ✅ |  |  |
| DSL-G-17 | **regeneration**: “Burning off the soot trapped in the DPF by making the exhaust very hot.” | `bays/diesel/specs/glossary.js:19` | ✅ |  |  |
| DSL-G-18 | **soot**: “Tiny black particles of unburned carbon in diesel exhaust.” | `bays/diesel/specs/glossary.js:20` | ✅ |  |  |
| DSL-G-19 | **pto**: “Power take-off. A gearbox output that lets the engine drive extra equipment such as a hydraulic pump.” | `bays/diesel/specs/glossary.js:21` | ✅ |  |  |
| DSL-G-20 | **hydraulic-pump**: “A pump that pushes hydraulic oil to make cylinders and motors move.” | `bays/diesel/specs/glossary.js:22` | ✅ |  |  |

## Worked-number checks (run against the real modules)

- Compression temperature at 25 °C intake, 90 °C block: diesel 16:1 = 522 °C; gasoline 10:1 = 400.5 °C, 12:1 = 445 °C, 14:1 = 486 °C. With knock limit 420 °C the model knocks at ≥ 11:1 – contradicts modern engines and the glossary (9–12).
- Cold start −20 °C, 16:1: 289 °C (no start); with glow plug 379 °C (starts) ✓.
- Turbo at full speed: PR 2.6 → boost 1.62 bar; compressor outlet 159 °C; intercooled 40 °C; density gain ×2.48 (vs ×2.60 ideal).
- PTO default: 50 cc × 1400 rpm × 0.92 = 64.4 L/min; 150 bar → 16.1 kW; torque 124.8 N·m ✓ matches formulas.
- SCR efficiency 150/175/200/300/450/500/600 °C = 0 / 0.14 / 0.95 / 0.95 / 0.95 / 0.80 / 0.50. Air-standard real efficiency at 10:1 = 39 %, diesel 16:1 = 44 %.

