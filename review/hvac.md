# HVAC (air conditioning) — review sheet (HVC)

**Live pages:** `/MechanicalLearning/bays/hvac/index.html`  
`/MechanicalLearning/bays/hvac/stations/01-refrigeration-cycle.html`  
`/MechanicalLearning/bays/hvac/stations/02-gauges-and-faults.html`  
`/MechanicalLearning/bays/hvac/stations/03-heat-and-defrost.html`  
`/MechanicalLearning/bays/hvac/stations/04-final-inspection.html`

**Items:** 168 (✅ 157 · ⚠️ 11 · ❌ 0). **Model assumptions:** R-134a only: NIST saturation table (kPa abs), evaporator fixed at 3 °C, condenser = ambient + 12…40 K depending on airflow, COP = 0.45 × Carnot; fault patterns by scaling pressures; Magnus-formula dew point for the defogging model.

How to mark: write ✅ (correct), ❌ (wrong), or ✏️ (needs edit) in the *Reviewer mark* column and a note if you like. The *Your check* column is the AI reviewer's opinion, not a ruling.

## Lesson claims (73)

### Station 1: The refrigeration cycle

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| HVC-L-01 | “Big idea An air conditioner moves heat. A special fluid boils inside the cabin where the pressure is low and soaks up heat, then it is squeezed so it condenses outside the cabin and gives that heat away.” | `bays/hvac/stations/01-refrigeration-cycle.html:14` | ✅ |  |  |
| HVC-L-02 | “The refrigerant goes round a closed loop and changes between gas and liquid. When a liquid boils it soaks up a lot of heat, and when a vapour condenses it gives that heat back. That is latent heat, and it is how the A/C moves so much heat with so little fluid. Most cars from the 1990s to the 2010s use R-134a.” | `bays/hvac/stations/01-refrigeration-cycle.html:20` | ⚠️ Newer refrigerant R-1234yf (mildly flammable A2L) is introduced only in the glossary; no mention of how to identify the refrigerant (label under the hood) or that R-12 predates 1994. → **Fix:** Add a sentence. _[sev 5]_ |  |  |
| HVC-L-03 | “The compressor squeezes cool gas into hot, high-pressure gas.” | `bays/hvac/stations/01-refrigeration-cycle.html:22` | ✅ |  |  |
| HVC-L-04 | “The condenser at the front of the car cools the gas with outside air, so it condenses into a warm liquid.” | `bays/hvac/stations/01-refrigeration-cycle.html:23` | ✅ |  |  |
| HVC-L-05 | “The expansion valve drops the pressure suddenly, which makes the liquid very cold.” | `bays/hvac/stations/01-refrigeration-cycle.html:24` | ✅ |  |  |
| HVC-L-06 | “The evaporator behind the dash lets the cold refrigerant boil, absorbing heat from the cabin air.” | `bays/hvac/stations/01-refrigeration-cycle.html:25` | ✅ |  |  |
| HVC-L-07 | “The half of the loop from compressor to expansion valve is the high side (hot, high pressure). The rest is the low side (cold, low pressure). A receiver-drier stores refrigerant and traps moisture, and a clutch connects the compressor only when cooling is wanted.” | `bays/hvac/stations/01-refrigeration-cycle.html:27` | ✅ |  |  |
| HVC-L-08 | “Try it: change the outside temperature and the airflow through the condenser. On a hot day with no airflow the high side can climb until a pressure switch shuts the compressor off.” | `bays/hvac/stations/01-refrigeration-cycle.html:28` | ⚠️ Pressure switch cut-out: the model cuts out at 2500 kPa abs (≈ 348 psi); real high-pressure switches open at ≈ 2.6–3.2 MPa (375–460 psi). → **Fix:** Optional: raise to ≈ 2.8 MPa. _[sev 5]_ |  |  |
| HVC-L-09 | “Refrigerant boils and condenses at a temperature set by the pressure. With a low-side pressure of 0 psi it boils at 0 °C. With a high-side pressure of 0 psi it condenses at 0 °C.” | `bays/hvac/stations/01-refrigeration-cycle.html:34` | ✅ |  |  |
| HVC-L-10 | “Condenser temperature = outside temperature + a rise that grows when there is less airflow.” | `bays/hvac/stations/01-refrigeration-cycle.html:35` | ✅ |  |  |
| HVC-L-11 | “Cooling per unit of compressor power ≈ 0.45 × Tevap ÷ (Tcond − Tevap), with temperatures in kelvin = 0.” | `bays/hvac/stations/01-refrigeration-cycle.html:36` | ✅ |  |  |
| HVC-L-12 | “An air conditioner moves heat: refrigerant boils in the evaporator and condenses in the condenser.” | `bays/hvac/stations/01-refrigeration-cycle.html:40` | ✅ |  |  |
| HVC-L-13 | “The order is compressor, condenser, expansion valve, evaporator.” | `bays/hvac/stations/01-refrigeration-cycle.html:41` | ✅ |  |  |
| HVC-L-14 | “Pressure sets the boiling temperature: low pressure inside the cabin, high pressure outside.” | `bays/hvac/stations/01-refrigeration-cycle.html:42` | ✅ |  |  |
| HVC-L-15 | “Less airflow through the condenser means a hotter, higher-pressure high side and less efficient cooling.” | `bays/hvac/stations/01-refrigeration-cycle.html:43` | ✅ |  |  |

### Station 2: Gauges and faults

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| HVC-L-16 | “Big idea A pair of pressure gauges tells you a lot. The pattern of the low side and the high side points to the fault: not enough refrigerant, a blockage, a weak compressor, or poor airflow.” | `bays/hvac/stations/02-gauges-and-faults.html:14` | ✅ |  |  |
| HVC-L-17 | “A technician connects manifold gauges to the low and high sides and compares the readings with what a healthy system would show at that outside temperature. Because pressure is tied to temperature, each reading also tells you how hot the refrigerant is boiling or condensing.” | `bays/hvac/stations/02-gauges-and-faults.html:20` | ✅ |  |  |
| HVC-L-18 | “Both low, vents warm: not enough charge. There is a leak somewhere, which a leak test with UV dye can find.” | `bays/hvac/stations/02-gauges-and-faults.html:22` | ⚠️ "Both low, vents warm: not enough charge – a leak" – correct, but a clogged orifice tube/screen can also give both low; fine for beginners. → **Fix:** Optional. _[sev 5]_ |  |  |
| HVC-L-19 | “Low side near vacuum, high side normal: a blocked expansion valve or drier.” | `bays/hvac/stations/02-gauges-and-faults.html:23` | ✅ |  |  |
| HVC-L-20 | “Low side high, high side low: a weak compressor.” | `bays/hvac/stations/02-gauges-and-faults.html:24` | ✅ |  |  |
| HVC-L-21 | “High side very high: poor condenser airflow: a failed fan or a blocked condenser.” | `bays/hvac/stations/02-gauges-and-faults.html:25` | ✅ |  |  |
| HVC-L-22 | “Both high: too much refrigerant, or air in the system.” | `bays/hvac/stations/02-gauges-and-faults.html:26` | ⚠️ "Both high: too much refrigerant, or air" omits poor condenser airflow, which also makes both sides rise (and is listed separately in HVC-L-21). → **Fix:** Add "or poor condenser airflow (see above)". _[sev 5]_ |  |  |
| HVC-L-23 | “Try it: change the outside temperature, the charge, and each fault, and watch both dials and the pressure-temperature chart.” | `bays/hvac/stations/02-gauges-and-faults.html:28` | ✅ |  |  |
| HVC-L-24 | “Each pressure matches a boiling temperature. Low side: 0 psi ↔ 0 °C. High side: 0 psi ↔ 0 °C.” | `bays/hvac/stations/02-gauges-and-faults.html:34` | ✅ |  |  |
| HVC-L-25 | “The gauge pattern now reads: –.” | `bays/hvac/stations/02-gauges-and-faults.html:35` | ✅ |  |  |
| HVC-L-26 | “Compare both gauges with the normal readings for the outside temperature.” | `bays/hvac/stations/02-gauges-and-faults.html:39` | ✅ |  |  |
| HVC-L-27 | “Both low means low charge. A vacuum on the low side points to a blockage.” | `bays/hvac/stations/02-gauges-and-faults.html:40` | ✅ |  |  |
| HVC-L-28 | “Low side high and high side low means a weak compressor.” | `bays/hvac/stations/02-gauges-and-faults.html:41` | ✅ |  |  |
| HVC-L-29 | “A very high high side points to poor condenser airflow.” | `bays/hvac/stations/02-gauges-and-faults.html:42` | ✅ |  |  |

### Station 3: Heat, airflow and defrost

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| HVC-L-30 | “Big idea The same box behind the dash cools, heats and dries the air. The blend door mixes hot and cold air, and fog forms when the glass is colder than the dew point of the cabin air.” | `bays/hvac/stations/03-heat-and-defrost.html:14` | ✅ |  |  |
| HVC-L-31 | “The blower pushes air through the evaporator, where the A/C can cool and dry it, and across the heater core, a small radiator full of hot engine coolant. A blend door mixes cold and hot air to set the temperature, and mode doors choose the face, floor or windshield. A cabin filter cleans the air that comes in.” | `bays/hvac/stations/03-heat-and-defrost.html:20` | ✅ |  |  |
| HVC-L-32 | “Fog is water vapour condensing on cold glass. Air can only hold so much vapour, and the dew point is the temperature where it turns to liquid. If the windshield is colder than the cabin air's dew point, it fogs. Breath and wet clothes add moisture, and recirculation traps it.” | `bays/hvac/stations/03-heat-and-defrost.html:21` | ✅ |  |  |
| HVC-L-33 | “To defrost quickly, send air to the windshield, turn the A/C on to take moisture out of the air, use fresh air and add heat, which warms the glass. The A/C and the heater work together here: it dries the air, then the heater core warms it.” | `bays/hvac/stations/03-heat-and-defrost.html:22` | ✅ |  |  |
| HVC-L-34 | “Try it: start with the cold, wet morning and clear the fog. Then try a cold engine start, where the heater has nothing to work with, and a hot summer day.” | `bays/hvac/stations/03-heat-and-defrost.html:23` | ✅ |  |  |
| HVC-L-35 | “Fog forms when the glass is colder than the dew point. Now the glass is 0 °C and the dew point of the cabin air is 0 °C, so the windshield is –.” | `bays/hvac/stations/03-heat-and-defrost.html:29` | ✅ |  |  |
| HVC-L-36 | “Dew point from temperature and humidity: Td = 243.12 × γ ÷ (17.62 − γ), with γ = ln(RH ÷ 100) + 17.62 × T ÷ (243.12 + T).” | `bays/hvac/stations/03-heat-and-defrost.html:30` | ✅ |  |  |
| HVC-L-37 | “Air from the vents = (1 − blend) × cold air + blend × hot air = 0 °C.” | `bays/hvac/stations/03-heat-and-defrost.html:31` | ✅ |  |  |
| HVC-L-38 | “The blend door mixes air from the evaporator with air from the heater core.” | `bays/hvac/stations/03-heat-and-defrost.html:35` | ✅ |  |  |
| HVC-L-39 | “Fog forms when the glass is colder than the dew point of the cabin air.” | `bays/hvac/stations/03-heat-and-defrost.html:36` | ✅ |  |  |
| HVC-L-40 | “Recirculation and passengers add moisture. The A/C removes it.” | `bays/hvac/stations/03-heat-and-defrost.html:37` | ✅ |  |  |
| HVC-L-41 | “To clear fog: defrost mode, A/C on, fresh air and warm air.” | `bays/hvac/stations/03-heat-and-defrost.html:38` | ✅ |  |  |

### Station 4: Final inspection

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| HVC-L-42 | “Big idea Show what you know. Ten questions from every station. Score 8 or more to pass and earn the badge on the bay overview.” | `bays/hvac/stations/04-final-inspection.html:14` | ✅ |  |  |
| HVC-L-43 | “★ Passed inspection” | `bays/hvac/stations/04-final-inspection.html:15` | ✅ |  |  |

### Air Conditioning & Climate

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| HVC-L-44 | “An air conditioner does not make cold. It moves heat from the cabin to the outside air using a fluid that boils and condenses. Three short stations with interactive demos and a quick inspection (quiz) after each. The heater borrows heat from the engine, so this bay pairs well with the Cooling bay.” | `bays/hvac/index.html:14` | ✅ |  |  |

### climate-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| HVC-L-45 | “The glass is warmer than the dew point of the cabin air, so no water condenses on it.” | `bays/hvac/rigs/climate-rig.js:8` | ✅ |  |  |
| HVC-L-46 | “The glass is right at the dew point. A little more moisture or a little more cold and it will fog.” | `bays/hvac/rigs/climate-rig.js:8` | ✅ |  |  |
| HVC-L-47 | “The glass is colder than the dew point of the cabin air, so water vapour condenses on it as fog.” | `bays/hvac/rigs/climate-rig.js:8` | ✅ |  |  |
| HVC-L-48 | “Left: the air path from the intake through the blower, the evaporator, the blend door and heater core to the outlets. Right: a side view of the car cabin with the windshield, which fogs up when its glass is colder than the dew point of the cabin air.” | `bays/hvac/rigs/climate-rig.js:11` | ✅ |  |  |
| HVC-L-49 | “${FOG[r.fog][1]} The glass is ${r.glassC.toFixed(1)} °C and the dew point is ${r.dewC.toFixed(1)} °C. To clear it: use defrost mode, turn the A/C on to dry the air, use fresh air instead of recirculation, and add heat.” | `bays/hvac/rigs/climate-rig.js:61` | ✅ |  |  |
| HVC-L-50 | “${FOG[r.fog][1]} The glass is ${r.glassC.toFixed(1)} °C against a dew point of ${r.dewC.toFixed(1)} °C.” | `bays/hvac/rigs/climate-rig.js:62` | ✅ |  |  |
| HVC-L-51 | “The engine is still cold, so the heater core cannot heat the air yet.” | `bays/hvac/rigs/climate-rig.js:63` | ✅ |  |  |
| HVC-L-52 | “The A/C is cooling and drying the air, then the heater core warms it again. This is the standard way to demist.” | `bays/hvac/rigs/climate-rig.js:64` | ✅ |  |  |

### cycle-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| HVC-L-53 | “The air conditioning loop. The compressor sends hot high-pressure gas down to the condenser, which turns it into a liquid. The liquid squirts through the expansion valve and becomes a cold mist, which boils in the evaporator behind the dashboard and returns to the compressor as cool gas.” | `bays/hvac/rigs/cycle-rig.js:13` | ✅ |  |  |
| HVC-L-54 | “Click or tab to a part of the loop to learn about it.” | `bays/hvac/rigs/cycle-rig.js:31` | ✅ |  |  |
| HVC-L-55 | “With the compressor off the refrigerant is not pumped around, so the pressure is the same everywhere (${Math.round(c.lowPsi)} psi) and set by the temperature. There is no cooling.” | `bays/hvac/rigs/cycle-rig.js:61` | ✅ |  |  |
| HVC-L-56 | “The condenser cannot shed its heat at this temperature and airflow, so the high-side pressure (${Math.round(c.highPsi)} psi) passes the safety limit and a switch turns the compressor off. Turn the fan on or drive faster.” | `bays/hvac/rigs/cycle-rig.js:62` | ✅ |  |  |
| HVC-L-57 | “The compressor raises the pressure so the refrigerant condenses at ${Math.round(c.condC)} °C in the condenser (${Math.round(c.highPsi)} psi). After the valve the pressure is only ${Math.round(c.lowPsi)} psi, so it boils at ${Math.round(c.evapC)} °C and soaks up heat from the cabin air. ${c.airflow < 0.4 ? 'Little air is passing through the condenser, so it runs very hot and the high side climbs.'” | `bays/hvac/rigs/cycle-rig.js:63` | ✅ |  |  |

### gauge-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| HVC-L-58 | “Both gauges are in the normal range for this temperature and the vents are cold.” | `bays/hvac/rigs/gauge-rig.js:9` | ✅ |  |  |
| HVC-L-59 | “Both gauges read low and the vents are only cool. There is not enough refrigerant, which almost always means a leak. Find and fix the leak before recharging.” | `bays/hvac/rigs/gauge-rig.js:10` | ✅ |  |  |
| HVC-L-60 | “Both gauges read high, the low side especially, and cooling suffers. Too much refrigerant floods the condenser. Recover the extra.” | `bays/hvac/rigs/gauge-rig.js:11` | ⚠️ "Both gauges high, the low side especially" – in practice an overcharged system shows the high side much higher than normal and the low side only moderately higher (liquid backs up in the condenser). The model scales the low side by 1 + 0.9(c−1) vs the high side 1 + 0.7(c−1), i.e. low side rises more. Reviewer please confirm against a service manual chart. → **Fix:** Say "both gauges high, usually the high side most". _[sev 4]_ |  |  |
| HVC-L-61 | “The low side is pulled into a vacuum while the high side is normal or a little high. Refrigerant cannot get through the blockage, so the vents are warm. Look for a clogged valve, orifice tube or drier.” | `bays/hvac/rigs/gauge-rig.js:12` | ✅ |  |  |
| HVC-L-62 | “The low side is high and the high side is low: the pressures are trying to equalise because the compressor cannot build a pressure difference.” | `bays/hvac/rigs/gauge-rig.js:13` | ✅ |  |  |
| HVC-L-63 | “The high side is very high. The condenser cannot shed heat: check the condenser fan, bent fins and debris in front of the radiator.” | `bays/hvac/rigs/gauge-rig.js:14` | ✅ |  |  |
| HVC-L-64 | “The high side is high and the needle may flutter, with a mild rise in the low side. Air does not condense. The system has to be recovered, evacuated and recharged.” | `bays/hvac/rigs/gauge-rig.js:15` | ✅ |  |  |
| HVC-L-65 | “Two dial gauges for the low and high sides of an air conditioning system, with the normal range shaded, above a chart of refrigerant pressure against temperature with the evaporator and condenser operating points marked.” | `bays/hvac/rigs/gauge-rig.js:19` | ✅ |  |  |
| HVC-L-66 | “Test conditions: engine at fast idle, car stationary, condenser fan on, A/C at maximum.” | `bays/hvac/rigs/gauge-rig.js:33` | ✅ |  |  |
| HVC-L-67 | “Refrigerant pressure (psi gauge) at its boiling / condensing temperature” | `bays/hvac/rigs/gauge-rig.js:53` | ✅ |  |  |
| HVC-L-68 | “${PATTERN[pat][1]} (A healthy system on a ${st.ambient} °C day reads about ${Math.round(ref.lowPsi)} psi low and ${Math.round(ref.highPsi)} psi high.)” | `bays/hvac/rigs/gauge-rig.js:63` | ✅ |  |  |

### parts panel

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| HVC-L-69 | “PART Compressor: does: Driven by the engine belt through a clutch. It sucks in cool low-pressure gas and squeezes it into hot, high-pressure gas. \| analogy: Like a bicycle pump that gets hot as you squeeze the air. \| if it fails: A weak compressor cannot build pressure, so the low side is too high and the high side is too low. A seized one can break the belt.” | `bays/hvac/specs/parts.js:3` | ✅ |  |  |
| HVC-L-70 | “PART Condenser: does: A radiator at the front of the car. Air flowing through takes heat out of the hot gas, which turns into a warm, high-pressure liquid. \| analogy: Like the coils behind a fridge that feel warm. \| if it fails: A blocked or dirty condenser, or a failed fan at idle, makes the high-side pressure climb and cooling drop.” | `bays/hvac/specs/parts.js:6` | ✅ |  |  |
| HVC-L-71 | “PART Expansion valve (or orifice tube): does: A tiny restriction. The liquid squirts through it, its pressure collapses, and part of it boils. That makes it very cold. \| analogy: Like a spray can getting cold as the pressure inside drops. \| if it fails: If it clogs, almost no refrigerant gets through, so the low side goes into a vacuum and the vents blow warm.” | `bays/hvac/specs/parts.js:9` | ✅ |  |  |
| HVC-L-72 | “PART Evaporator: does: A radiator behind the dash. Cold refrigerant boils inside it and absorbs heat from the cabin air that the blower pushes across. Water in the air also condenses on it. \| analogy: Like a cold glass of water that sweats on a hot day. \| if it fails: A dirty or leaking evaporator gives a musty smell, weak cooling or a loss of refrigerant.” | `bays/hvac/specs/parts.js:12` | ✅ |  |  |
| HVC-L-73 | “PART Receiver-drier: does: Stores some liquid refrigerant and has a drying agent that traps moisture. Moisture mixed with refrigerant would freeze and corrode. \| analogy: Like the little silica packet in a new pair of shoes. \| if it fails: It must be replaced whenever the system is opened, because it saturates with moisture.” | `bays/hvac/specs/parts.js:15` | ✅ |  |  |

## Formulas and constants (32)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| HVC-F-01 | `R134A` — R-134a saturation pressures (kPa abs): −30 °C 85 … 80 °C 2633. Every value checked against NIST/REFPROP: within 0.3 % ✅. | `bays/hvac/rigs/physics.js:4` | ✅ |  |  |
| HVC-F-02 | `ATM_KPA` — Atmosphere 101.325 kPa ✓. | `bays/hvac/rigs/physics.js:5` | ✅ |  |  |
| HVC-F-03 | `satPressureKpa` — p_sat(T) by log-linear interpolation of the table (error < 1 %). | `bays/hvac/rigs/physics.js:7` | ✅ |  |  |
| HVC-F-04 | `satTempC` — Inverse of the above. | `bays/hvac/rigs/physics.js:13` | ✅ |  |  |
| HVC-F-05 | `gaugePsi` — psig = (kPa_abs − 101.325) × 0.145038 ✓. | `bays/hvac/rigs/physics.js:18` | ✅ |  |  |
| HVC-F-06 | `absFromGaugePsi` — Inverse. | `bays/hvac/rigs/physics.js:19` | ✅ |  |  |
| HVC-F-07 | `condenserAirflow` — Condenser airflow = min(1, 0.45·fan + 0.8·speed/120). | `bays/hvac/rigs/physics.js:23` | ✅ |  |  |
| HVC-F-08 | `condenserDeltaT` — Condenser temperature rise above ambient = 12 + 28 (1 − airflow)² K: 12 K with full flow, 40 K stationary without fan. Plausible but low versus typical 15–25 K. | `bays/hvac/rigs/physics.js:25` | ✅ |  |  |
| HVC-F-09 | `EVAP_C` — Evaporator held at 3 °C (typical 0–5 °C) ✓. | `bays/hvac/rigs/physics.js:26` | ✅ |  |  |
| HVC-F-10 | `HIGH_CUTOUT_KPA` — High-pressure cut-out 2500 kPa abs (see flag). | `bays/hvac/rigs/physics.js:27` | ✅ |  |  |
| HVC-F-11 | `highPressureCutout` — Cut-out if p_high > 2500. | `bays/hvac/rigs/physics.js:28` | ✅ |  |  |
| HVC-F-12 | `cop` — COP = 0.45 × T_evap ÷ (T_cond − T_evap) (K). 3 °C / 42.6 °C → 3.1. Real automotive COP ≈ 1.5–2.5 including clutch/belt losses. | `bays/hvac/rigs/physics.js:30` | ✅ |  |  |
| HVC-F-13 | `cycle` — Cycle: low = p_sat(3 °C) = 34 psig; high = p_sat(ambient + ΔT). Compressor off → equalised at p_sat(ambient) ✓. | `bays/hvac/rigs/physics.js:31` | ✅ |  |  |
| HVC-F-14 | `FAULTS` — Faults: none, restriction, weak compressor, condenser airflow blocked, air/moisture. | `bays/hvac/rigs/physics.js:39` | ✅ |  |  |
| HVC-F-15 | `gaugeReadings` — Charge scaling and fault multipliers (restriction: low × 0.3 → vacuum, high × 1.05; weak: low × 1.45, high × 0.7). Qualitatively matches service charts; see flags. | `bays/hvac/rigs/physics.js:41` | ⚠️ Overcharge scaling puts the larger relative increase on the low side (see HVC-L-60). Healthy readings also run ≈ 15–20 % below typical service charts: at 30 °C ambient the model gives ≈ 34 psi low / 149 psi high versus charts ≈ 40–50 / 175–210 psi. → **Fix:** Raise condenser ΔT (≈ 15–25 K) and use overcharge factors biased to the high side. _[sev 4]_ |  |  |
| HVC-F-16 | `gaugePattern` — Pattern classifier from ratios to healthy readings (thresholds 0.8/0.85/1.25/1.3/1.35). Heuristic. | `bays/hvac/rigs/physics.js:56` | ✅ |  |  |
| HVC-F-17 | `MODES` — Modes: face, feet, defrost. | `bays/hvac/rigs/physics.js:68` | ✅ |  |  |
| HVC-F-18 | `vapourSatKpa` — e_s = 0.6112 exp(17.62 T/(243.12 + T)) kPa ✓ Magnus (error < 0.1 % for −45…60 °C). | `bays/hvac/rigs/physics.js:70` | ✅ |  |  |
| HVC-F-19 | `moistureGperKg` — W = 622 e/(101.3 − e) g/kg ✓. | `bays/hvac/rigs/physics.js:72` | ✅ |  |  |
| HVC-F-20 | `vapourPressureFromW` — e = 101.3 W/(622 + W) ✓. | `bays/hvac/rigs/physics.js:73` | ✅ |  |  |
| HVC-F-21 | `dewPointFromW` — Dew point from W via inverse Magnus ✓. | `bays/hvac/rigs/physics.js:75` | ✅ |  |  |
| HVC-F-22 | `dewPointC` — Dew point (T, RH) ✓. | `bays/hvac/rigs/physics.js:76` | ✅ |  |  |
| HVC-F-23 | `relativeHumidity` — RH = e/e_s ✓. | `bays/hvac/rigs/physics.js:77` | ✅ |  |  |
| HVC-F-24 | `cabinMoisture` — Cabin moisture: outside W + occupants × (0.6 recirc-off / 2.2 recirc-on / 0.9 recirc+AC) g/kg; with A/C wrings down to saturation at 3 °C. Invented but plausible. | `bays/hvac/rigs/physics.js:79` | ✅ |  |  |
| HVC-F-25 | `evapOutC` — A/C-on air leaves the evaporator at ≤ 5 °C. | `bays/hvac/rigs/physics.js:86` | ✅ |  |  |
| HVC-F-26 | `heaterEff` — Heater core effectiveness 0.78 − 0.08 (blower − 1), min 0.35. | `bays/hvac/rigs/physics.js:87` | ✅ |  |  |
| HVC-F-27 | `heaterOutC` — Hot air = air + eff × (coolant − 12 − air). | `bays/hvac/rigs/physics.js:88` | ✅ |  |  |
| HVC-F-28 | `ventTempC` — Vent temperature = (1 − blend) cold + blend hot ✓. | `bays/hvac/rigs/physics.js:90` | ✅ |  |  |
| HVC-F-29 | `cabinTempC` — Cabin = outside + (vent − outside) × (0.35 + 0.1 blower) + 1 K/occupant. Heuristic. | `bays/hvac/rigs/physics.js:91` | ✅ |  |  |
| HVC-F-30 | `glassTempC` — Glass temperature = outside + (cabin − outside) × (0.5 defrost, 0.28 otherwise + 0.03 blower). Heuristic. | `bays/hvac/rigs/physics.js:93` | ✅ |  |  |
| HVC-F-31 | `fogStatus` — Fogged if glass < dew point − 1 K; misting within ±1 K. | `bays/hvac/rigs/physics.js:94` | ✅ |  |  |
| HVC-F-32 | `climate` — Combined climate model. | `bays/hvac/rigs/physics.js:96` | ✅ |  |  |

## Defaults and presets (11)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| HVC-D-01 | `const st = { outside: 3, rh: 85, dial: 50, mode: 'feet', ac: false, recirc: true, blower: 3, people: 2, coolant: 90 };` | `bays/hvac/rigs/climate-rig.js:13` | ✅ Cold wet morning: 3 °C, 85 % RH, recirculation on, 2 people, coolant 90 °C: classic fogging case. |  |  |
| HVC-D-02 | `const st = { ambient: 30, speed: 60, fan: true, comp: true, off: 0 };` | `bays/hvac/rigs/cycle-rig.js:15` | ✅ 30 °C ambient, 60 km/h, fan on. |  |  |
| HVC-D-03 | `const sA = createSlider({ label: 'Outside air temperature', min: 10, max: 45, step: 1, value: st.ambient, unit: '°C' });` | `bays/hvac/rigs/cycle-rig.js:17` | ✅ 10–45 °C. |  |  |
| HVC-D-04 | `const sV = createSlider({ label: 'Vehicle speed (air through the condenser)', min: 0, max: 120, step: 5, value: st.speed, unit: 'km/h' });` | `bays/hvac/rigs/cycle-rig.js:18` | ✅ 0–120 km/h. |  |  |
| HVC-D-06 | `const st = { ambient: 30, charge: 100, fault: 'none' };` | `bays/hvac/rigs/gauge-rig.js:21` | ✅ 30 °C, 100 % charge, no fault. Gauge test conditions listed ✓. |  |  |
| HVC-D-07 | `const sA = createSlider({ label: 'Outside air temperature', min: 10, max: 45, step: 1, value: st.ambient, unit: '°C' });` | `bays/hvac/rigs/gauge-rig.js:26` | ✅ 10–45 °C. |  |  |
| HVC-D-08 | `const sC = createSlider({ label: 'Refrigerant charge (100% = correct)', min: 30, max: 150, step: 5, value: st.charge, unit: '%' });` | `bays/hvac/rigs/gauge-rig.js:27` | ✅ 30–150 % charge. |  |  |
| HVC-D-11 | `export const R134A = [[-30, 85], [-20, 133], [-10, 201], [0, 293], [10, 415], [20, 572], [30, 770], [40, 1017], [50, 1318], [60, 1682], [70, 2117], [80, 2633]];` | `bays/hvac/rigs/physics.js:4` | ✅ Table verified. |  |  |
| HVC-D-12 | `export const ATM_KPA = 101.325;` | `bays/hvac/rigs/physics.js:5` | ✅ 101.325 kPa. |  |  |
| HVC-D-13 | `export const EVAP_C = 3; // the evaporator is held just above freezing so it does not ice up` | `bays/hvac/rigs/physics.js:26` | ✅ 3 °C. |  |  |
| HVC-D-14 | `export const HIGH_CUTOUT_KPA = 2500;` | `bays/hvac/rigs/physics.js:27` | ⚠️ 2500 kPa abs cut-out is on the low side of real switches (≈ 2.6–3.2 MPa). → **Fix:** See reviewer note / adjust value. _[sev 4]_ |  |  |

## Quizzes (inspections) (22)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| HVC-Q-01 | Q1 [cycle] “What does the compressor do to the refrigerant?” — A) Squeezes the gas, raising its pressure and temperature ✔ marked correct · B) Cools it by spraying water · C) Turns it into air · D) Filters it — Explanation: “Compression makes the gas hot and high-pressure.” | `bays/hvac/specs/inspections.js:4` | ✅ |  |  |
| HVC-Q-02 | Q2 [cycle] “Where does the refrigerant boil and soak up heat from the cabin air?” — A) In the evaporator ✔ marked correct · B) In the condenser · C) In the compressor · D) In the blower — Explanation: “The cold, low-pressure refrigerant boils in the evaporator behind the dash.” | `bays/hvac/specs/inspections.js:5` | ✅ |  |  |
| HVC-Q-03 | Q3 [cycle] “Why does a failed condenser fan make the high-side pressure climb at idle?” — A) Less airflow means the condenser cannot shed its heat ✔ marked correct · B) The compressor spins faster · C) The refrigerant gets heavier · D) The evaporator ices up — Explanation: “A hotter condenser means a higher condensing pressure.” | `bays/hvac/specs/inspections.js:6` | ✅ |  |  |
| HVC-Q-04 | Q4 [cycle] “True or false: the A/C removes heat from the cabin and dumps it outside through the condenser.” — A) True ✔ marked correct · B) False — Explanation: “The system moves heat. It does not create cold from nothing.” | `bays/hvac/specs/inspections.js:7` | ✅ |  |  |
| HVC-Q-05 | Q1 [gauges] “The low-side gauge reads very low, near a vacuum, while the high side is normal. What is most likely?” — A) A blocked expansion device ✔ marked correct · B) An overcharge · C) A weak compressor · D) A dirty cabin filter — Explanation: “Almost no refrigerant gets through the restriction, so the low side is pulled down.” | `bays/hvac/specs/inspections.js:10` | ✅ |  |  |
| HVC-Q-06 | Q2 [gauges] “Both gauges read low and the vents are warm. What is most likely?” — A) Low refrigerant charge, usually from a leak ✔ marked correct · B) A blocked condenser · C) An overcharge · D) Too much airflow — Explanation: “There is not enough refrigerant to carry the heat.” | `bays/hvac/specs/inspections.js:11` | ✅ |  |  |
| HVC-Q-07 | Q3 [gauges] “The low side is high and the high side is low. What is most likely?” — A) A weak compressor ✔ marked correct · B) A blocked condenser · C) A clogged drier · D) Low coolant — Explanation: “The compressor cannot build pressure difference.” | `bays/hvac/specs/inspections.js:12` | ✅ |  |  |
| HVC-Q-08 | Q4 [gauges] “Why must refrigerant never be vented into the air?” — A) It harms the environment and it is illegal, so it must be recovered by a certified technician ✔ marked correct · B) It would ruin the compressor · C) It is flammable in every case · D) It makes the engine stall — Explanation: “Refrigerant is recovered and reused or disposed of properly.” | `bays/hvac/specs/inspections.js:13` | ✅ |  |  |
| HVC-Q-09 | Q1 [climate] “On a cold, wet day the windows fog up when you recirculate the air. Why?” — A) The recirculated air traps moisture from breath and clothes, raising the dew point above the glass temperature ✔ marked correct · B) The glass gets colder · C) The heater core leaks · D) The compressor is too strong — Explanation: “Fog forms when the glass is colder than the dew point of the cabin air.” | `bays/hvac/specs/inspections.js:16` | ✅ |  |  |
| HVC-Q-10 | Q2 [climate] “What is the best way to clear a fogged windshield quickly?” — A) Defrost mode with the A/C on and fresh air, with the heat up ✔ marked correct · B) Recirculation with no heat · C) Wipers only · D) Switching everything off — Explanation: “The A/C dries the air, and the heat warms the glass above the dew point.” | `bays/hvac/specs/inspections.js:17` | ✅ |  |  |
| HVC-Q-11 | Q3 [climate] “What do the blend doors do?” — A) Mix hot and cold air to set the temperature ✔ marked correct · B) Choose between face and floor vents · C) Filter the air · D) Switch the compressor — Explanation: “The mode doors choose where the air goes.” | `bays/hvac/specs/inspections.js:18` | ✅ |  |  |
| HVC-Q-12 | Q4 [climate] “Why is the heater weak when the engine has just started?” — A) The coolant that feeds the heater core is still cold ✔ marked correct · B) The blower is broken · C) The A/C compressor is on · D) The cabin filter is clean — Explanation: “The heater uses engine heat, which takes time to build.” | `bays/hvac/specs/inspections.js:19` | ✅ |  |  |
| HVC-Q-13 | Q1 [final] “In what order does the refrigerant pass through the parts?” — A) Compressor, condenser, expansion valve, evaporator ✔ marked correct · B) Evaporator, condenser, compressor, valve · C) Condenser, compressor, evaporator, valve · D) Compressor, valve, condenser, evaporator — Explanation: “Compress, condense, expand, evaporate.” | `bays/hvac/specs/inspections.js:22` | ✅ |  |  |
| HVC-Q-14 | Q2 [final] “The high side of the system is…” — A) Hot and at high pressure ✔ marked correct · B) Cold and at low pressure · C) Hot and at low pressure · D) Cold and at high pressure — Explanation: “From the compressor outlet to the expansion valve.” | `bays/hvac/specs/inspections.js:23` | ✅ |  |  |
| HVC-Q-15 | Q3 [final] “A healthy system on a mild day shows roughly…” — A) 30 psi low side and 140 psi high side ✔ marked correct · B) 300 psi low and 30 psi high · C) 0 psi on both sides · D) 1,000 psi on both sides — Explanation: “The low side is about 25 to 40 psi and the high side about 125 to 175 psi in those conditions.” | `bays/hvac/specs/inspections.js:24` | ⚠️ "30 psi low / 140 psi high on a mild day" is consistent with the model but low against common R-134a charts (75 °F: 35–40/150–170; 85 °F: 40–50/175–210). Also quiz explanation gives 25–40/125–175. → **Fix:** Use ranges: "about 30–45 psi low and 130–200 psi high". _[sev 4]_ |  |  |
| HVC-Q-16 | Q4 [final] “The compressor clutch is there to…” — A) Connect the compressor to the engine only when cooling is needed ✔ marked correct · B) Cool the refrigerant · C) Measure pressure · D) Filter moisture — Explanation: “The compressor otherwise freewheels.” | `bays/hvac/specs/inspections.js:25` | ✅ |  |  |
| HVC-Q-17 | Q5 [final] “Both gauges read high, with the high side very high. What do you check first?” — A) Condenser airflow: fan, blockage and debris ✔ marked correct · B) The cabin filter · C) The blower · D) The mode doors — Explanation: “Poor condenser airflow raises the high side.” | `bays/hvac/specs/inspections.js:26` | ⚠️ "Both gauges read high, with the high side very high" – an overcharge and air also fit; check condenser airflow first is right, but the question is ambiguous. → **Fix:** Reword: "High side very high, low side normal or slightly high". _[sev 5]_ |  |  |
| HVC-Q-18 | Q6 [final] “An overcharged system shows…” — A) Both gauges higher than normal ✔ marked correct · B) Both gauges lower than normal · C) The low gauge in a vacuum · D) No change — Explanation: “Extra refrigerant raises the pressures and reduces cooling.” | `bays/hvac/specs/inspections.js:27` | ✅ |  |  |
| HVC-Q-19 | Q7 [final] “Which tool finds a slow refrigerant leak?” — A) UV dye or an electronic leak detector ✔ marked correct · B) A tire gauge · C) A multimeter alone · D) A dipstick — Explanation: “The dye glows under UV light at the leak.” | `bays/hvac/specs/inspections.js:28` | ✅ |  |  |
| HVC-Q-20 | Q8 [final] “Dew point is…” — A) The temperature at which water vapour in the air turns to liquid ✔ marked correct · B) The temperature of the heater core · C) The coldest the A/C can get · D) The temperature of the glass — Explanation: “Glass colder than this fogs.” | `bays/hvac/specs/inspections.js:29` | ✅ |  |  |
| HVC-Q-21 | Q9 [final] “The A/C helps clear a foggy windshield because it…” — A) Removes moisture from the air ✔ marked correct · B) Cools the glass · C) Adds moisture · D) Heats the cabin — Explanation: “Moisture condenses on the cold evaporator and drains away.” | `bays/hvac/specs/inspections.js:30` | ✅ |  |  |
| HVC-Q-22 | Q10 [final] “Before working on an A/C system you should…” — A) Use eye protection and gloves, and leave refrigerant handling to a certified technician ✔ marked correct · B) Open the lines to release the pressure · C) Run the system with the lines open · D) Weld the lines — Explanation: “Refrigerant can freeze skin and eyes and must be recovered.” | `bays/hvac/specs/inspections.js:31` | ✅ |  |  |

## Safety callouts (6)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| HVC-S-01 | “Safety: refrigerant can freeze skin and eyes instantly and it must never be vented into the air. A/C lines carry high pressure, and the compressor and condenser get very hot. Only certified technicians should open the system. Wear eye protection and gloves near any A/C component.” | `bays/hvac/stations/01-refrigeration-cycle.html:29` | ✅ |  |  |
| HVC-S-02 | “Safety: never connect gauges or add refrigerant unless you are trained and certified. Venting refrigerant is illegal, and the system has to be evacuated and recharged to the exact weight. An overcharge is as bad as a leak.” | `bays/hvac/stations/02-gauges-and-faults.html:29` | ✅ |  |  |
| HVC-S-03 | “Safety: a fogged windshield is a safety risk. Clear it before you drive. The heater core carries hot, pressurised coolant: never open the cooling system when it is hot, and leave heater hoses to a technician.” | `bays/hvac/stations/03-heat-and-defrost.html:24` | ✅ |  |  |
| HVC-S-04 | “: c.cutout ? `The condenser cannot shed its heat at this temperature and airflow, so the high-side pressure (${Math.round(c.highPsi)} psi) passes the safety limit and a switch turns the compressor off. Turn the fan on or drive faster.`” | `bays/hvac/rigs/cycle-rig.js:62` | ✅ |  |  |
| HVC-S-M1 | “MISSING: R-1234yf (used in most cars since ~2014) is mildly flammable and can form toxic hydrogen fluoride when burned; never weld/braze near open A/C lines; never use compressed air to leak-test an A/C system; refrigerant is heavier than air and can displace oxygen in pits.” | `bays/hvac/stations/01-refrigeration-cycle.html:29` | ⚠️ The safety callout covers frostbite and venting but not flammability/fire, which is the main reason the glossary mentions R-1234yf. → **Fix:** Add to the Station 1 safety callout. _[sev 2]_ |  |  |
| HVC-S-M2 | “MISSING: engine fan and compressor belt hazards when running the A/C with the hood open; hot refrigerant lines (> 80 °C) can burn.” | `bays/hvac/stations/02-gauges-and-faults.html:29` | ⚠️ Gauge testing is done at fast idle with the hood open, but fan/belt hazards are not noted. → **Fix:** Add one line to the Station 2 safety callout. _[sev 2]_ |  |  |

## Glossary (24)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| HVC-G-01 | **refrigerant**: “The special fluid that carries heat around the A/C system. It boils at a very low temperature and condenses again when squeezed.” | `bays/hvac/specs/glossary.js:3` | ✅ |  |  |
| HVC-G-02 | **r134a**: “A refrigerant used in most cars made from the mid-1990s to the 2010s. Newer cars use R-1234yf.” | `bays/hvac/specs/glossary.js:4` | ✅ |  |  |
| HVC-G-03 | **compressor**: “The pump of the A/C system. It squeezes the refrigerant gas, which raises its pressure and temperature.” | `bays/hvac/specs/glossary.js:5` | ✅ |  |  |
| HVC-G-04 | **condenser**: “A radiator at the front of the car where the hot refrigerant gives off its heat to the outside air and turns into a liquid.” | `bays/hvac/specs/glossary.js:6` | ✅ |  |  |
| HVC-G-05 | **expansion-valve**: “A small restriction that drops the pressure of the liquid refrigerant. Some cars use a fixed orifice tube instead.” | `bays/hvac/specs/glossary.js:7` | ✅ |  |  |
| HVC-G-06 | **evaporator**: “A small radiator behind the dashboard where cold refrigerant boils and soaks up heat from the cabin air.” | `bays/hvac/specs/glossary.js:8` | ✅ |  |  |
| HVC-G-07 | **receiver-drier**: “A small canister that stores refrigerant and holds a drying agent to soak up moisture.” | `bays/hvac/specs/glossary.js:9` | ✅ |  |  |
| HVC-G-08 | **high-side**: “The part of the system between the compressor and the expansion valve. It runs at high pressure and is hot.” | `bays/hvac/specs/glossary.js:10` | ✅ |  |  |
| HVC-G-09 | **low-side**: “The part of the system between the expansion valve and the compressor. It runs at low pressure and is cold.” | `bays/hvac/specs/glossary.js:11` | ✅ |  |  |
| HVC-G-10 | **latent-heat**: “The heat absorbed when a liquid boils, or released when a vapour condenses, without changing temperature. It is how the A/C moves so much heat.” | `bays/hvac/specs/glossary.js:12` | ✅ |  |  |
| HVC-G-11 | **manifold-gauges**: “A pair of pressure gauges, one for the low side and one for the high side, that a technician connects to read the A/C pressures.” | `bays/hvac/specs/glossary.js:13` | ✅ |  |  |
| HVC-G-12 | **charge**: “The amount of refrigerant in the system. Too little or too much both hurt cooling.” | `bays/hvac/specs/glossary.js:14` | ✅ |  |  |
| HVC-G-13 | **leak-test**: “Finding a refrigerant leak, for example with UV dye or an electronic sniffer.” | `bays/hvac/specs/glossary.js:15` | ✅ |  |  |
| HVC-G-14 | **compressor-clutch**: “An electromagnetic clutch that connects the compressor to the engine belt only when cooling is requested.” | `bays/hvac/specs/glossary.js:16` | ✅ |  |  |
| HVC-G-15 | **pressure-switch**: “A safety switch that turns the compressor off if the pressure is too low or too high.” | `bays/hvac/specs/glossary.js:17` | ✅ |  |  |
| HVC-G-16 | **heater-core**: “A small radiator behind the dashboard. Hot engine coolant flows through it, and the blower pushes air across it to warm the cabin.” | `bays/hvac/specs/glossary.js:18` | ✅ |  |  |
| HVC-G-17 | **blower**: “The fan that pushes air through the heater and evaporator and into the cabin.” | `bays/hvac/specs/glossary.js:19` | ✅ |  |  |
| HVC-G-18 | **blend-door**: “A flap that mixes cold air and hot air. Moving it sets the temperature.” | `bays/hvac/specs/glossary.js:20` | ✅ |  |  |
| HVC-G-19 | **mode-door**: “Flaps that send the air to the face vents, the floor or the windshield.” | `bays/hvac/specs/glossary.js:21` | ✅ |  |  |
| HVC-G-20 | **recirculation**: “Reusing the cabin air instead of drawing in outside air. It cools faster on a hot day but traps moisture.” | `bays/hvac/specs/glossary.js:22` | ✅ |  |  |
| HVC-G-21 | **cabin-filter**: “A filter in the air intake that traps dust and pollen. A clogged one reduces airflow.” | `bays/hvac/specs/glossary.js:23` | ✅ |  |  |
| HVC-G-22 | **dew-point**: “The temperature at which the water vapour in air turns to liquid. Glass colder than the dew point fogs up.” | `bays/hvac/specs/glossary.js:24` | ✅ |  |  |
| HVC-G-23 | **relative-humidity**: “How much water vapour the air holds compared with the most it could hold at that temperature.” | `bays/hvac/specs/glossary.js:25` | ✅ |  |  |
| HVC-G-24 | **defrost**: “Sending warm, dry air onto the windshield to clear fog or ice.” | `bays/hvac/specs/glossary.js:26` | ✅ |  |  |

## Worked-number checks (run against the real modules)

- R-134a table vs NIST: −30 °C 85 (84.4 kPa), 0 °C 293 (292.8), 20 °C 572 (572.1), 40 °C 1017 (1016.6), 60 °C 1682 (1681.8), 80 °C 2633 ✅ all within 0.7 %.
- 30 °C ambient, 60 km/h, fan on: airflow 0.85, condenser 42.6 °C, low 34 psig, high ≈ 149 psig, COP 3.1. Real service charts: ≈ 40–50 / 175–210 psi (model ≈ 15–20 % low).
- Dew point: 3 °C, 85 % RH → ≈ 0.8 °C (Magnus ✅). Cabin dew point rises with occupants, recirculation.
- All quiz answers consistent with the model and with J2012-style fault patterns (restriction → vacuum low side).

