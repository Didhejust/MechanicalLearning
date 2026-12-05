# Tires — review sheet (TIR)

**Live pages:** `/MechanicalLearning/bays/tires/index.html`  
`/MechanicalLearning/bays/tires/stations/01-grip-and-the-friction-circle.html`  
`/MechanicalLearning/bays/tires/stations/02-pressure-tread-and-wet-roads.html`  
`/MechanicalLearning/bays/tires/stations/03-reading-the-sidewall.html`  
`/MechanicalLearning/bays/tires/stations/04-final-inspection.html`

**Items:** 170 (✅ 158 · ⚠️ 11 · ❌ 1). **Model assumptions:** Friction-coefficient table by tire type and surface (all-season dry 1.0, wet 0.65, snow 0.3, ice 0.1), simple tread and cold factors, friction circle (a = μg), contact patch = load ÷ pressure, ideal-gas pressure change, NASA hydroplaning rule 10.35√psi mph, exact load-index/speed-rating tables.

How to mark: write ✅ (correct), ❌ (wrong), or ✏️ (needs edit) in the *Reviewer mark* column and a note if you like. The *Your check* column is the AI reviewer's opinion, not a ruling.

## Lesson claims (64)

### Station 1: Grip and the friction circle

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TIR-L-01 | “Big idea A tire has one total amount of grip. Braking, speeding up and turning all draw on the same supply, so using more for one leaves less for the others.” | `bays/tires/stations/01-grip-and-the-friction-circle.html:14` | ✅ |  |  |
| TIR-L-02 | “Traction comes from friction between the rubber and the road. How much grip you get is described by a friction coefficient: about 1.0 on dry road, 0.6 to 0.7 on a wet road, 0.3 on snow and only 0.1 on ice.” | `bays/tires/stations/01-grip-and-the-friction-circle.html:20` | ✅ |  |  |
| TIR-L-03 | “The friction circle shows the grip a tire has as a circle. Turning pulls the dot sideways and braking pulls it forward. As long as the dot stays inside the circle, the tire grips. Past the edge, it slides. That is why braking hard in the middle of a bend is dangerous: you spend grip on braking that you needed for turning.” | `bays/tires/stations/01-grip-and-the-friction-circle.html:21` | ✅ |  |  |
| TIR-L-04 | “The rubber matters too. A summer tire is best on warm dry and wet roads but stiffens below about 7 °C. A winter tire stays soft in the cold and its many sipes bite into snow. An all-season tire sits in between.” | `bays/tires/stations/01-grip-and-the-friction-circle.html:22` | ✅ |  |  |
| TIR-L-05 | “Try it: pick the preset Wet bend, braking, then move the road to ice. Then try summer tires on a frosty morning.” | `bays/tires/stations/01-grip-and-the-friction-circle.html:23` | ✅ |  |  |
| TIR-L-06 | “Maximum braking = friction coefficient × gravity. With a coefficient of 0, that is 0 m/s².” | `bays/tires/stations/01-grip-and-the-friction-circle.html:29` | ✅ |  |  |
| TIR-L-07 | “Stopping distance = speed² ÷ (2 × coefficient × 9.81) = 0 m from the speed you picked.” | `bays/tires/stations/01-grip-and-the-friction-circle.html:30` | ✅ |  |  |
| TIR-L-08 | “Cornering needs speed² ÷ radius. Fastest speed in this bend = √(coefficient × 9.81 × radius) = 0 km/h. Total grip used = √(turning² + braking²) ÷ (coefficient × 9.81) = 0%.” | `bays/tires/stations/01-grip-and-the-friction-circle.html:31` | ✅ |  |  |
| TIR-L-09 | “A tire has one supply of grip, shared between braking, accelerating and turning.” | `bays/tires/stations/01-grip-and-the-friction-circle.html:35` | ✅ |  |  |
| TIR-L-10 | “Grip drops from dry to wet to snow to ice, and stopping distance rises in proportion.” | `bays/tires/stations/01-grip-and-the-friction-circle.html:36` | ⚠️ "stopping distance rises in proportion" – it is inversely proportional to μ (halve μ, double the distance); "in proportion" suggests the wrong direction. → **Fix:** "stopping distance grows in inverse proportion to grip". _[sev 5]_ |  |  |
| TIR-L-11 | “Doubling your speed makes your stopping distance four times longer.” | `bays/tires/stations/01-grip-and-the-friction-circle.html:37` | ✅ |  |  |
| TIR-L-12 | “Tire type matters: summer tires stiffen in the cold, and winter tires win on snow and ice.” | `bays/tires/stations/01-grip-and-the-friction-circle.html:38` | ✅ |  |  |

### Station 2: Pressure, tread and wet roads

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TIR-L-13 | “Big idea Air pressure is what holds the car up. Too little or too much changes the size and shape of the contact patch, which changes wear, fuel use and how soon the tire floats on water.” | `bays/tires/stations/02-pressure-tread-and-wet-roads.html:14` | ✅ |  |  |
| TIR-L-14 | “The air in the tire carries the weight of the car. The contact patch must be big enough that the tire pressure times its area equals the load. Less pressure means a bigger, softer patch, and more pressure means a smaller one.” | `bays/tires/stations/02-pressure-tread-and-wet-roads.html:20` | ⚠️ Contact patch = load ÷ inflation pressure ignores carcass stiffness (real tires carry 10–20 % of load by sidewall/tread stiffness); the 400 kg / 220 kPa example gives 178 cm², plausible (real ≈ 150–200 cm²). → **Fix:** Add "roughly". _[sev 4]_ |  |  |
| TIR-L-15 | “Too low: the centre sags, the edges wear, the tire flexes more and heats up, and rolling resistance rises so fuel use goes up. In severe cases the tire can fail.” | `bays/tires/stations/02-pressure-tread-and-wet-roads.html:22` | ✅ |  |  |
| TIR-L-16 | “Too high: the tread bulges, so the centre wears out first and the ride is harsh. The patch is small, so there is less grip.” | `bays/tires/stations/02-pressure-tread-and-wet-roads.html:23` | ✅ |  |  |
| TIR-L-17 | “Temperature: pressure changes by about 1 kPa for each degree, so a cold night can drop it by 20 to 30 kPa. A TPMS light warns you when the pressure falls far enough.” | `bays/tires/stations/02-pressure-tread-and-wet-roads.html:24` | ⚠️ "≈ 1 kPa per degree" ✓ (1.13 kPa/°C at 230 kPa gauge); "a cold night can drop it by 20 to 30 kPa" needs a 20–30 °C swing; fine. → **Fix:** No change. _[sev 5]_ |  |  |
| TIR-L-18 | “The tread has grooves that pump water out from under the tire. As the tread depth shrinks they move less water, so on a wet road a worn tire starts to hydroplane at a lower speed and grips less. The wear bars show when the tread reaches 1.6 mm. Many experts advise replacing tires by 3 mm for wet roads and 4 mm for snow.” | `bays/tires/stations/02-pressure-tread-and-wet-roads.html:26` | ✅ |  |  |
| TIR-L-19 | “Try it: choose Worn tires in a downpour, then raise the pressure and the tread to see how the hydroplaning speed changes. Also try Frosty morning.” | `bays/tires/stations/02-pressure-tread-and-wet-roads.html:27` | ✅ |  |  |
| TIR-L-20 | “Contact patch area = load ÷ pressure. With 0 kg on a tire at 0 kPa, the patch is about 0 cm².” | `bays/tires/stations/02-pressure-tread-and-wet-roads.html:33` | ✅ |  |  |
| TIR-L-21 | “Hydroplaning speed (new tire, deep water) ≈ 16.6 × √(pressure in psi) in km/h. With the tread and water set above, this tire floats at about – km/h.” | `bays/tires/stations/02-pressure-tread-and-wet-roads.html:34` | ⚠️ Hydroplaning speed ≈ 16.6 √psi km/h is the NASA/Horne rule for a tire on flooded pavement (it was derived for smooth/low-tread tires); the page calls it "new tire, deep water". Real speed depends on water depth, tread, load and tire width; 32 psi → 94 km/h is a conservative figure for worn tires. → **Fix:** Say "about, for a worn tire on flooded road; new tread resists more". _[sev 4]_ |  |  |
| TIR-L-22 | “Pressure changes with temperature: Pnow + 101.3 = (Pset + 101.3) × (Tnow + 273) ÷ (20 + 273) = 0 kPa.” | `bays/tires/stations/02-pressure-tread-and-wet-roads.html:35` | ✅ |  |  |
| TIR-L-23 | “The contact patch area is the load divided by the pressure.” | `bays/tires/stations/02-pressure-tread-and-wet-roads.html:39` | ✅ |  |  |
| TIR-L-24 | “Too low wears the edges and wastes fuel. Too high wears the centre and gives less grip.” | `bays/tires/stations/02-pressure-tread-and-wet-roads.html:40` | ✅ |  |  |
| TIR-L-25 | “Pressure falls about 1 kPa for every degree of cooling, so check it cold.” | `bays/tires/stations/02-pressure-tread-and-wet-roads.html:41` | ✅ |  |  |
| TIR-L-26 | “Worn tread and low pressure make a tire hydroplane at a lower speed.” | `bays/tires/stations/02-pressure-tread-and-wet-roads.html:42` | ✅ |  |  |

### Station 3: Reading the sidewall

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TIR-L-27 | “Big idea Every number on the sidewall means something. Together they tell you the size, how much weight the tire can carry, how fast it can go and how old it is.” | `bays/tires/stations/03-reading-the-sidewall.html:14` | ✅ |  |  |
| TIR-L-28 | “A code such as 205/55R16 91V reads like this: the tire is 205 mm wide, its sidewall is 55% as tall as the width (the aspect ratio), it is a radial (R) and fits a 16 inch wheel. 91 is the load index (615 kg per tire) and V is the speed rating (240 km/h).” | `bays/tires/stations/03-reading-the-sidewall.html:20` | ✅ |  |  |
| TIR-L-29 | “Fitting a tire with a different overall diameter changes the speedometer, because the car counts wheel turns and assumes the original size. A taller tire makes the speedometer read low, which can mean unexpected speeding tickets.” | `bays/tires/stations/03-reading-the-sidewall.html:21` | ⚠️ "unexpected speeding tickets" – true that a taller tire makes the speedometer read low; the odometer is also wrong. Fine. → **Fix:** No change. _[sev 5]_ |  |  |
| TIR-L-30 | “The DOT code has four digits for the week and the year of manufacture. Rubber ages: most makers advise replacing tires around 10 years old, even with good tread.” | `bays/tires/stations/03-reading-the-sidewall.html:22` | ✅ |  |  |
| TIR-L-31 | “Inside, a tire is built in layers: the tread touches the road, steel belts keep it flat, the sidewall flexes and carries the load, the bead grips the wheel and the inner liner keeps the air in. Select a part on the diagram to learn more. Regular rotation keeps the wear even.” | `bays/tires/stations/03-reading-the-sidewall.html:23` | ✅ |  |  |
| TIR-L-32 | “Try it: choose Taller (225/60R16) and watch the speedometer reading. Then try Plus one, a bigger wheel with a shorter sidewall that keeps the overall size close to the original.” | `bays/tires/stations/03-reading-the-sidewall.html:24` | ✅ |  |  |
| TIR-L-33 | “Try it on the Workbench: the Tire & Rim Size Calculator finds other sizes that keep the same overall diameter, with this station's example size already entered.” | `bays/tires/stations/03-reading-the-sidewall.html:25` | ✅ |  |  |
| TIR-L-34 | “Sidewall height = width × aspect ÷ 100 = 0 mm. Overall diameter = wheel diameter × 25.4 + 2 × sidewall = 0 mm.” | `bays/tires/stations/03-reading-the-sidewall.html:31` | ✅ |  |  |
| TIR-L-35 | “True speed = indicated speed × (fitted diameter ÷ original diameter). At 100 km/h indicated the true speed is 0 km/h.” | `bays/tires/stations/03-reading-the-sidewall.html:32` | ✅ |  |  |
| TIR-L-36 | “The size code gives the width, the aspect ratio and the wheel diameter.” | `bays/tires/stations/03-reading-the-sidewall.html:36` | ✅ |  |  |
| TIR-L-37 | “The load index and speed rating must match or exceed the car maker’s requirement.” | `bays/tires/stations/03-reading-the-sidewall.html:37` | ✅ |  |  |
| TIR-L-38 | “Changing the overall diameter makes the speedometer wrong.” | `bays/tires/stations/03-reading-the-sidewall.html:38` | ✅ |  |  |
| TIR-L-39 | “Rubber ages, so check the DOT date as well as the tread.” | `bays/tires/stations/03-reading-the-sidewall.html:39` | ✅ |  |  |

### Station 4: Final inspection

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TIR-L-40 | “Big idea Show what you know. Ten questions from every station. Score 8 or more to pass and earn the badge on the bay overview.” | `bays/tires/stations/04-final-inspection.html:14` | ✅ |  |  |
| TIR-L-41 | “★ Passed inspection” | `bays/tires/stations/04-final-inspection.html:15` | ✅ |  |  |

### Tires & Traction

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TIR-L-42 | “Four hand-sized patches of rubber are all that connect a car to the road. Three short stations with interactive demos and a quick inspection (quiz) after each. This bay pairs well with the Suspension & Steering bay and the Braking bay.” | `bays/tires/index.html:14` | ✅ |  |  |

### grip-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TIR-L-43 | “The tires have grip to spare. The dot is well inside the circle.” | `bays/tires/rigs/grip-rig.js:9` | ✅ |  |  |
| TIR-L-44 | “The dot is close to the edge of the circle. Any more steering, braking or speed and the tires will start to slide.” | `bays/tires/rigs/grip-rig.js:10` | ✅ |  |  |
| TIR-L-45 | “The dot is outside the circle: you are asking for more grip than the tires can give, so they slide. Ease off the brake or slow down until the dot is back inside.” | `bays/tires/rigs/grip-rig.js:11` | ✅ |  |  |
| TIR-L-46 | “On the left, a friction circle: a dot shows how much cornering and braking you are asking from the tires, and the circle shows how much grip they have. On the right, bars comparing braking distance on dry, wet, snow and ice at the current speed.” | `bays/tires/rigs/grip-rig.js:15` | ✅ |  |  |
| TIR-L-47 | “Grip available ${(mu).toFixed(2)} g · asked for ${(fc.used * mu).toFixed(2)} g” | `bays/tires/rigs/grip-rig.js:56` | ✅ |  |  |

### physics.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TIR-L-48 | “Replace: rubber has aged, even if the tread looks good” | `bays/tires/rigs/physics.js:102` | ✅ |  |  |

### pressure-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TIR-L-49 | “The tire wears evenly across the tread, so it lasts as long as possible.” | `bays/tires/rigs/pressure-rig.js:9` | ✅ |  |  |
| TIR-L-50 | “Too much pressure makes the tread bulge, so the centre carries the load and wears out first. The contact patch is short, which also reduces grip.” | `bays/tires/rigs/pressure-rig.js:10` | ✅ |  |  |
| TIR-L-51 | “Too little pressure lets the centre sag, so both outer edges carry the load and wear out first. The tire also flexes more, runs hot and wastes fuel.” | `bays/tires/rigs/pressure-rig.js:11` | ✅ |  |  |
| TIR-L-52 | “Three diagrams: the contact patch footprint of one tire on the road, bars showing how much each part of the tread wears, and a speed gauge showing the speed at which this tire starts to hydroplane on standing water.” | `bays/tires/rigs/pressure-rig.js:15` | ✅ |  |  |
| TIR-L-53 | “At ${st.temp} °C the pressure is ${Math.round(now)} kPa, not the ${st.pressure} kPa it was set to at 20 °C: the air shrinks and expands, changing the pressure by roughly a third of a percent for every degree Celsius.” | `bays/tires/rigs/pressure-rig.js:70` | ✅ |  |  |
| TIR-L-54 | “With ${st.water} mm of water and ${st.tread} mm of tread, this tire starts to ride up on the water at about ${Math.round(hs)} km/h.” | `bays/tires/rigs/pressure-rig.js:71` | ✅ |  |  |

### sidewall-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TIR-L-55 | “A cutaway of a tire in layers showing the tread, steel belts, sidewall, bead and inner liner. Select a part for details. A box beside it compares the fitted tire size with the original.” | `bays/tires/rigs/sidewall-rig.js:14` | ✅ |  |  |
| TIR-L-56 | “${st.width} mm wide, a sidewall ${st.aspect}% as tall as it is wide (${Math.round(side)} mm), on a ${st.rim} inch wheel.” | `bays/tires/rigs/sidewall-rig.js:71` | ✅ |  |  |
| TIR-L-57 | “This tire is ${Math.abs(err).toFixed(1)}% taller than the original, so the car travels farther per turn and the speedometer reads about ${Math.abs(err).toFixed(1)}% too low (true speed ${tv.toFixed(1)} km/h at an indicated 100).” | `bays/tires/rigs/sidewall-rig.js:72` | ✅ |  |  |
| TIR-L-58 | “This tire is ${Math.abs(err).toFixed(1)}% smaller than the original, so the speedometer reads too high.” | `bays/tires/rigs/sidewall-rig.js:72` | ✅ |  |  |
| TIR-L-59 | “The overall diameter is within half a percent of the original, so the speedometer stays accurate.” | `bays/tires/rigs/sidewall-rig.js:73` | ✅ |  |  |

### parts panel

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TIR-L-60 | “PART Tread: does: The thick rubber that touches the road. The grooves push water away, and the blocks grip. It wears down with use. \| analogy: Like the sole of a running shoe. \| if it fails: Worn tread cannot clear water, so the car hydroplanes sooner and stops much farther in rain and snow. Uneven tread wear points to a pressure or alignment problem.” | `bays/tires/specs/parts.js:3` | ✅ |  |  |
| TIR-L-61 | “PART Steel belts: does: Layers of thin steel cord under the tread that keep it flat against the road and resist punctures. \| analogy: Like a steel stiffener in a boot sole. \| if it fails: A bulge or a wire showing means the belts are damaged and the tire must be replaced right away. A separated belt can cause a vibration at speed.” | `bays/tires/specs/parts.js:6` | ✅ |  |  |
| TIR-L-62 | “PART Sidewall: does: The flexible side of the tire. It carries the load, absorbs bumps and has the size code and other markings printed on it. \| analogy: Like the side of a balloon: thin, flexible and holding all the air pressure. \| if it fails: Cuts, bulges and curb damage in the sidewall cannot be repaired. Run-flat tires have stiff sidewalls so they can carry the car when the air is gone.” | `bays/tires/specs/parts.js:9` | ✅ |  |  |
| TIR-L-63 | “PART Bead: does: A hoop of strong steel wire in the edge of the tire. It clamps the tire onto the wheel and seals the air in. \| analogy: Like the wire in the rim of a hat that keeps its shape. \| if it fails: A damaged or corroded bead leaks air slowly at the rim. A tire shop cleans the wheel and reseats the bead.” | `bays/tires/specs/parts.js:12` | ✅ |  |  |
| TIR-L-64 | “PART Inner liner: does: An airtight layer of rubber on the inside, doing the job an inner tube used to do. \| analogy: Like the plastic bag inside a box of cereal. \| if it fails: Driving on a flat tire destroys the liner and the sidewall. Even a repaired tire is not safe after being driven flat.” | `bays/tires/specs/parts.js:15` | ✅ |  |  |

## Formulas and constants (35)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TIR-F-01 | `G` — g = 9.81 (9.80665 elsewhere). | `bays/tires/rigs/physics.js:3` | ✅ |  |  |
| TIR-F-02 | `SURFACES` — Surface names. | `bays/tires/rigs/physics.js:4` | ✅ |  |  |
| TIR-F-03 | `TIRES` — Tire types. | `bays/tires/rigs/physics.js:5` | ✅ |  |  |
| TIR-F-04 | `clamp` — clamp. | `bays/tires/rigs/physics.js:12` | ✅ |  |  |
| TIR-F-05 | `NEW_TREAD_MM` — New tread 8 mm ✓ (7–9 mm typical). | `bays/tires/rigs/physics.js:14` | ✅ |  |  |
| TIR-F-06 | `treadFactor` — Tread factor = 0.5 + 0.5 × tread/8 (applies to wet and snow only). At 1.6 mm: 0.6 → wet braking ≈ 1.7× longer; real data ≈ 1.4–1.5×. | `bays/tires/rigs/physics.js:16` | ✅ |  |  |
| TIR-F-07 | `coldFactor` — Below 7 °C summer loses up to 35 % over 20 K (all-season 15 %), winter none ✓ the 7 °C rule is widely cited. | `bays/tires/rigs/physics.js:18` | ✅ |  |  |
| TIR-F-08 | `friction` — μ = table × cold × tread factors. | `bays/tires/rigs/physics.js:23` | ✅ |  |  |
| TIR-F-09 | `maxDecel` — a_max = μ g ✓. | `bays/tires/rigs/physics.js:29` | ✅ |  |  |
| TIR-F-10 | `stoppingDistanceM` — d = v² ÷ (2 μ g) ✓. | `bays/tires/rigs/physics.js:31` | ✅ |  |  |
| TIR-F-11 | `maxCornerSpeedKmh` — v_max = √(μ g R) ✓. | `bays/tires/rigs/physics.js:32` | ✅ |  |  |
| TIR-F-12 | `frictionCircle` — Friction circle: used = √(a_lat² + a_long²) ÷ (μ g); limit 0.85, sliding > 1 ✓ standard. | `bays/tires/rigs/physics.js:34` | ✅ |  |  |
| TIR-F-13 | `brakeLeftMs2` — Remaining brake = √((μg)² − a_lat²) ✓. | `bays/tires/rigs/physics.js:40` | ✅ |  |  |
| TIR-F-14 | `RECOMMENDED_KPA` — Recommended 220 kPa (32 psi) ✓ typical 210–250. | `bays/tires/rigs/physics.js:43` | ✅ |  |  |
| TIR-F-15 | `patchAreaCm2` — Patch cm² = m g ÷ (p·1000) × 10⁴ ✓. | `bays/tires/rigs/physics.js:45` | ✅ |  |  |
| TIR-F-16 | `pressureAtTempKpa` — p_abs ∝ T (ideal gas): (p + 101.3)(T/293.15) − 101.3 ✓ (≈ 1.1 kPa/°C). | `bays/tires/rigs/physics.js:47` | ✅ |  |  |
| TIR-F-17 | `wearProfile` — Wear shape: ±3 × (pressure ratio − 1) shift between centre and edges. Qualitatively right. | `bays/tires/rigs/physics.js:49` | ✅ |  |  |
| TIR-F-18 | `wearPattern` — Centre if p > 1.12 × recommended; edges if < 0.88. | `bays/tires/rigs/physics.js:54` | ✅ |  |  |
| TIR-F-19 | `rollingCoeff` — C_rr = 0.010 × (p_rec/p)^0.4 ✓ plausible (0.008–0.012). | `bays/tires/rigs/physics.js:58` | ✅ |  |  |
| TIR-F-20 | `fuelPenaltyPct` — Fuel penalty = ΔC_rr% × 0.25 (rolling resistance ≈ 25 % of highway energy ✓ plausible). 20 % low → +2.2 % ✓ in line with published ≈ 0.4 % per psi. | `bays/tires/rigs/physics.js:60` | ✅ |  |  |
| TIR-F-21 | `lifeAtPressurePct` — Tire life = 100 ÷ max wear. Heuristic. | `bays/tires/rigs/physics.js:62` | ✅ |  |  |
| TIR-F-22 | `hydroplaneSpeedKmh` — See flag. | `bays/tires/rigs/physics.js:64` | ⚠️ Derates NASA speed by 0.55 + 0.45 × tread/8 and 8 % in ≥ 3 mm water: invented factors; qualitatively right (new tread helps, water depth matters). → **Fix:** Label illustrative. _[sev 4]_ |  |  |
| TIR-F-23 | `hydroplaning` — Hydroplaning if speed ≥ threshold. | `bays/tires/rigs/physics.js:69` | ✅ |  |  |
| TIR-F-24 | `treadStatus` — Tread guidance: < 1.6 mm replace now; < 3 replace soon; < 4 poor in snow ✓ consistent with the text. | `bays/tires/rigs/physics.js:71` | ✅ |  |  |
| TIR-F-25 | `parseTireSize` — Size parser (shared with workbench). | `bays/tires/rigs/physics.js:79` | ✅ |  |  |
| TIR-F-26 | `sidewallMm` — Sidewall = width × aspect ÷ 100 ✓. | `bays/tires/rigs/physics.js:83` | ✅ |  |  |
| TIR-F-27 | `diameterMm` — Diameter = rim × 25.4 + 2 × sidewall ✓ (nominal; real tires are ≈ 1–2 % smaller/larger depending on brand). | `bays/tires/rigs/physics.js:84` | ✅ |  |  |
| TIR-F-28 | `circumferenceMm` — Circumference = π D. Nominal; loaded rolling circumference ≈ 97–98 % (affects speedometer). | `bays/tires/rigs/physics.js:85` | ✅ |  |  |
| TIR-F-29 | `speedoErrorPct` — Speedometer error = fitted/original − 1 ✓ (%). | `bays/tires/rigs/physics.js:87` | ✅ |  |  |
| TIR-F-30 | `trueSpeedKmh` — True speed = indicated × D_fit/D_orig ✓. | `bays/tires/rigs/physics.js:88` | ✅ |  |  |
| TIR-F-31 | `LOAD_INDEX_KG` — Load index table 80–105: every value matches the ETRTO/TRA table ✅ (91 = 615 kg). | `bays/tires/rigs/physics.js:89` | ✅ |  |  |
| TIR-F-32 | `SPEED_RATING_KMH` — Speed ratings Q 160 … Y 300 km/h ✅ (H 210, V 240, W 270). | `bays/tires/rigs/physics.js:90` | ✅ |  |  |
| TIR-F-33 | `decodeTire` — Decoder for "205/55R16 91V" style codes; no support for ZR, XL/RF, or LT sizes. | `bays/tires/rigs/physics.js:91` | ✅ |  |  |
| TIR-F-34 | `tireAgeYears` — Age from DOT week/year (WWYY) ✓ valid for tires made after 2000 only. | `bays/tires/rigs/physics.js:98` | ✅ |  |  |
| TIR-F-35 | `ageStatus` — ≥ 10 yr replace, 6–10 yr inspect annually ✓ matches common guidance (6/10 years). | `bays/tires/rigs/physics.js:102` | ✅ |  |  |

## Defaults and presets (12)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TIR-D-02 | `const st = { surface: 'dry', tire: 'allseason', temp: 20, speed: 60, radius: 100, brake: 0 };` | `bays/tires/rigs/grip-rig.js:17` | ✅ Dry, all-season, 20 °C, 60 km/h, 100 m radius, no braking. |  |  |
| TIR-D-04 | `export const G = 9.81;` | `bays/tires/rigs/physics.js:3` | ⚠️ g 9.81 vs 9.80665 elsewhere (cosmetic). → **Fix:** See reviewer note / adjust value. _[sev 4]_ |  |  |
| TIR-D-05 | `const MU = { summer: { dry: 1.05, wet: 0.72, snow: 0.15, ice: 0.07 }, allseason: { dry: 1.0, wet: 0.65, snow: 0.3, ice: 0.1 }, winter: { dry: 0.92, wet: 0.6, snow: 0.5, ice: 0.18 }, };` | `bays/tires/rigs/physics.js:7` | ⚠️ Cross-bay inconsistency in μ: Tires all-season dry 1.0 / wet 0.65 / snow 0.3 / ice 0.1; Dynamics 1.0 / 0.7 / 0.3 / 0.1; Brakes 0.9 / 0.6 / – / 0.15; Driveline 0.9 pavement / 0.25 snow; Lighting 0.7. Brakes’ ice stops are therefore ≈ 6× dry, Tires says ≈ 10×. Winter tire on ice 0.18 and snow 0.5 are plausible. → **Fix:** One shared μ table for the whole site. _[sev 5]_ |  |  |
| TIR-D-06 | `export const NEW_TREAD_MM = 8;` | `bays/tires/rigs/physics.js:14` | ✅ 8 mm new tread. |  |  |
| TIR-D-07 | `export const RECOMMENDED_KPA = 220;` | `bays/tires/rigs/physics.js:43` | ✅ 220 kPa. |  |  |
| TIR-D-08 | `export const LOAD_INDEX_KG = { 80: 450, 82: 475, 84: 500, 86: 530, 88: 560, 91: 615, 94: 670, 95: 690, 97: 730, 99: 775, 102: 850, 105: 925 };` | `bays/tires/rigs/physics.js:89` | ✅ Verified. |  |  |
| TIR-D-09 | `export const SPEED_RATING_KMH = { Q: 160, R: 170, S: 180, T: 190, H: 210, V: 240, W: 270, Y: 300 };` | `bays/tires/rigs/physics.js:90` | ✅ Verified. |  |  |
| TIR-D-11 | `const st = { pressure: 220, load: 400, temp: 20, tread: 8, water: 0 };` | `bays/tires/rigs/pressure-rig.js:17` | ✅ 220 kPa, 400 kg per tire, 20 °C, 8 mm tread, no standing water. 400 kg ≈ 1600 kg car ÷ 4 ✓. |  |  |
| TIR-D-12 | `const ORIGINAL = { width: 205, aspect: 55, rim: 16 };` | `bays/tires/rigs/sidewall-rig.js:10` | ✅ Original 205/55R16. |  |  |
| TIR-D-13 | `const OPTS = { width: [185, 195, 205, 215, 225, 235, 245, 255, 275], aspect: [35, 40, 45, 50, 55, 60, 65, 70], rim: [15, 16, 17, 18, 19, 20], li: [82, 86, 88, 91, 94, 97, 99, 102], sr: ['Q', 'T', 'H', 'V', 'W', 'Y'] };` | `bays/tires/rigs/sidewall-rig.js:11` | ✅ Size options realistic (185–275 mm, 35–70 %, 15–20", LI 82–102, Q–Y). |  |  |
| TIR-D-14 | `const st = { width: 205, aspect: 55, rim: 16, li: 91, sr: 'V', made: year - 3 };` | `bays/tires/rigs/sidewall-rig.js:17` | ✅ 205/55R16 91V made 3 years ago. |  |  |
| TIR-D-15 | `const sM = createSlider({ label: 'Year the tire was made', min: year - 14, max: year, step: 1, value: st.made, unit: '', format: (v) => String(v) }); sM.el.id = 'sl-made';` | `bays/tires/rigs/sidewall-rig.js:28` | ✅ Year slider (14 years back). |  |  |

## Quizzes (inspections) (27)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TIR-Q-01 | Q1 [grip] “The friction circle shows that a tire…” — A) Has one total amount of grip to share between braking and turning ✔ marked correct · B) Has separate grip for braking and turning · C) Grips better the faster it spins · D) Needs no grip when going straight — Explanation: “Braking, accelerating and cornering all draw on the same grip. Using more for one leaves less for the other.” | `bays/tires/specs/inspections.js:4` | ✅ |  |  |
| TIR-Q-02 | Q2 [grip] “A car is cornering near the limit of grip. The driver stamps on the brake. What is most likely?” — A) The tires slide ✔ marked correct · B) The car turns tighter · C) The tires grip more · D) Nothing changes — Explanation: “Adding braking demand pushes the total past what the tires can give, so they slide.” | `bays/tires/specs/inspections.js:5` | ✅ |  |  |
| TIR-Q-03 | Q3 [grip] “You double your speed. Your braking distance becomes…” — A) Four times as long ✔ marked correct · B) Twice as long · C) The same · D) Half as long — Explanation: “Braking distance goes with the square of the speed.” | `bays/tires/specs/inspections.js:6` | ✅ |  |  |
| TIR-Q-04 | Q4 [grip] “Summer tires on a cold day below freezing…” — A) Lose grip because the rubber stiffens ✔ marked correct · B) Grip better · C) Are unaffected · D) Wear out faster in the garage — Explanation: “Summer compounds harden in the cold, even on dry pavement.” | `bays/tires/specs/inspections.js:7` | ✅ |  |  |
| TIR-Q-05 | Q5 [grip] “Which surface gives the least grip?” — A) Ice ✔ marked correct · B) Snow · C) Wet road · D) Dry road — Explanation: “Ice has a friction coefficient around 0.1, so stopping takes ten times as far as on dry pavement.” | `bays/tires/specs/inspections.js:8` | ✅ |  |  |
| TIR-Q-06 | Q1 [pressure] “A tire is over-inflated. Where does it wear?” — A) Down the centre of the tread ✔ marked correct · B) On both edges · C) On one side only · D) Evenly — Explanation: “The tread bulges outward, so the centre carries more load and wears first.” | `bays/tires/specs/inspections.js:11` | ✅ |  |  |
| TIR-Q-07 | Q2 [pressure] “A tire is under-inflated. Where does it wear?” — A) On both outer edges ✔ marked correct · B) Down the centre · C) On one side only · D) Evenly — Explanation: “The centre sags away from the road, so the edges take the load.” | `bays/tires/specs/inspections.js:12` | ✅ |  |  |
| TIR-Q-08 | Q3 [pressure] “The outside temperature drops by 30 °C overnight. What happens to your tire pressure?” — A) It falls by about 30 kPa (4 to 5 psi) ✔ marked correct · B) It rises · C) It stays the same · D) It drops to zero — Explanation: “Cold air takes up less space, so the pressure falls by about 1 kPa per degree.” | `bays/tires/specs/inspections.js:13` | ✅ |  |  |
| TIR-Q-09 | Q4 [pressure] “True or false: low tire pressure uses more fuel.” — A) True ✔ marked correct · B) False — Explanation: “A soft tire flexes more, which wastes energy as heat and raises rolling resistance.” | `bays/tires/specs/inspections.js:14` | ✅ |  |  |
| TIR-Q-10 | Q5 [pressure] “Which makes hydroplaning more likely?” — A) Worn tread and low pressure ✔ marked correct · B) New tread and high pressure · C) Driving more slowly · D) A dry road — Explanation: “Worn grooves cannot clear the water, and a lower pressure gives a lower hydroplaning speed.” | `bays/tires/specs/inspections.js:15` | ✅ |  |  |
| TIR-Q-11 | Q6 [pressure] “Where do you find the correct pressure for your car?” — A) The sticker in the door jamb or the owner’s manual ✔ marked correct · B) On the tire sidewall · C) On the valve cap · D) It is always 30 psi — Explanation: “The number on the sidewall is the maximum the tire can take, not the right pressure for your car.” | `bays/tires/specs/inspections.js:16` | ✅ |  |  |
| TIR-Q-12 | Q1 [sidewall] “In 205/55R16, what does 55 mean?” — A) The sidewall is 55% as tall as the tire is wide ✔ marked correct · B) The tire is 55 mm tall · C) The load index · D) The speed rating — Explanation: “The second number is the aspect ratio, a percentage of the width.” | `bays/tires/specs/inspections.js:19` | ✅ |  |  |
| TIR-Q-13 | Q2 [sidewall] “In 205/55R16, what does 16 mean?” — A) The wheel diameter in inches ✔ marked correct · B) The tire width in centimetres · C) The week of manufacture · D) The pressure in psi — Explanation: “The last number is the wheel rim diameter in inches.” | `bays/tires/specs/inspections.js:20` | ✅ |  |  |
| TIR-Q-14 | Q3 [sidewall] “You fit taller tires. The speedometer will…” — A) Read lower than the true speed ✔ marked correct · B) Read higher than the true speed · C) Stay accurate · D) Stop working — Explanation: “A bigger tire travels farther per turn, so the car is going faster than the speedometer thinks.” | `bays/tires/specs/inspections.js:21` | ✅ |  |  |
| TIR-Q-15 | Q4 [sidewall] “A tire has the code 2318. How old is it?” — A) Made in week 23 of 2018 ✔ marked correct · B) Made on 23 January 2018 · C) Has 2318 miles on it · D) Rated for 2318 kg — Explanation: “The four digits are the week and then the year.” | `bays/tires/specs/inspections.js:22` | ✅ |  |  |
| TIR-Q-16 | Q5 [sidewall] “A tire is 11 years old with plenty of tread. What should you do?” — A) Replace it: rubber ages and cracks ✔ marked correct · B) Keep using it until the tread is gone · C) Add more air · D) Nothing, tread is all that matters — Explanation: “Rubber hardens and cracks with age, so most makers advise replacing tires around 10 years old.” | `bays/tires/specs/inspections.js:23` | ✅ |  |  |
| TIR-Q-17 | Q6 [sidewall] “A tire has a load index of 91 and speed rating V. Which is true?” — A) It can carry 615 kg and is made for up to 240 km/h ✔ marked correct · B) It can carry 91 kg and goes 240 km/h · C) It is 91 mm wide · D) V is the vehicle type — Explanation: “Load index 91 means 615 kg, and V means up to 240 km/h.” | `bays/tires/specs/inspections.js:24` | ✅ |  |  |
| TIR-Q-18 | Q1 [final] “Braking distance from 100 km/h on ice compared with dry pavement is about…” — A) Ten times longer ✔ marked correct · B) Twice as long · C) The same · D) Half as long — Explanation: “The friction coefficient on ice is about a tenth, so the distance is about ten times longer.” | `bays/tires/specs/inspections.js:27` | ✅ |  |  |
| TIR-Q-19 | Q2 [final] “You are cornering hard and want to brake too. Best advice?” — A) Brake before the turn, then ease off the brake as you turn ✔ marked correct · B) Brake as hard as possible mid-corner · C) Accelerate to steady the car · D) Turn the wheel harder — Explanation: “The tires cannot give maximum braking and maximum cornering at the same time.” | `bays/tires/specs/inspections.js:28` | ✅ |  |  |
| TIR-Q-20 | Q3 [final] “Which tire is best for deep snow and ice?” — A) A winter tire ✔ marked correct · B) A summer tire · C) A worn all-season · D) An over-inflated tire — Explanation: “Winter compound stays soft in the cold and the deep sipes bite into snow.” | `bays/tires/specs/inspections.js:29` | ✅ |  |  |
| TIR-Q-21 | Q4 [final] “Center wear down the middle of the tread most likely means…” — A) Over-inflation ✔ marked correct · B) Under-inflation · C) Worn shocks · D) Wrong wheel size — Explanation: “An over-inflated tire bulges at the centre.” | `bays/tires/specs/inspections.js:30` | ✅ |  |  |
| TIR-Q-22 | Q5 [final] “Why check tire pressure when the tires are cold?” — A) Driving heats the air and raises the pressure ✔ marked correct · B) Cold tires are easier to see · C) The valve is stiffer when cold · D) It does not matter — Explanation: “A warm tire reads higher, so a hot reading would make you under-inflate it.” | `bays/tires/specs/inspections.js:31` | ✅ |  |  |
| TIR-Q-23 | Q6 [final] “Hydroplaning is when…” — A) A tire rides up on water and loses contact with the road ✔ marked correct · B) The tire overheats · C) The wheel locks · D) The brakes fade — Explanation: “Water builds up in front of the tire faster than the grooves can clear it.” | `bays/tires/specs/inspections.js:32` | ✅ |  |  |
| TIR-Q-24 | Q7 [final] “The legal minimum tread depth in many places is…” — A) 1.6 mm ✔ marked correct · B) 6 mm · C) 10 mm · D) There is no minimum — Explanation: “The wear bars show 1.6 mm, but grip in rain and snow is poor well before that.” | `bays/tires/specs/inspections.js:33` | ✅ |  |  |
| TIR-Q-25 | Q8 [final] “In 225/45R17 91V, the 225 is…” — A) The tire width in millimetres ✔ marked correct · B) The speed rating · C) The age · D) The load in kg — Explanation: “The first number is the width in millimetres.” | `bays/tires/specs/inspections.js:34` | ✅ |  |  |
| TIR-Q-26 | Q9 [final] “A different tire size changes the speedometer because…” — A) The overall tire diameter changes how far the car moves per turn ✔ marked correct · B) The tire is heavier · C) The pressure changes · D) The brakes change — Explanation: “The speedometer counts turns of the wheel, so it assumes the original tire diameter.” | `bays/tires/specs/inspections.js:35` | ✅ |  |  |
| TIR-Q-27 | Q10 [final] “A bulge in the sidewall means…” — A) The tire is damaged and must be replaced ✔ marked correct · B) It is a normal feature · C) It needs more air · D) It can be patched — Explanation: “A bulge is a broken cord. The tire could burst, and it cannot be repaired.” | `bays/tires/specs/inspections.js:36` | ✅ |  |  |

## Safety callouts (6)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TIR-S-01 | “Safety: stopping distance grows with the square of the speed and shrinks with grip. On ice it takes about ten times as far as on a dry road. Slow down early, leave a big gap and brake before a bend, not in it.” | `bays/tires/stations/01-grip-and-the-friction-circle.html:24` | ✅ |  |  |
| TIR-S-02 | “Safety: check pressure monthly when the tires are cold, using the number on the door-jamb sticker, not the maximum on the sidewall. Never drive on a tire with a bulge, a cut through to the cord or a visible wire.” | `bays/tires/stations/02-pressure-tread-and-wet-roads.html:28` | ✅ |  |  |
| TIR-S-03 | “Safety: never fit tires with a lower load index or speed rating than the car maker specifies, and always replace tires in a set of at least two on the same axle.” | `bays/tires/stations/03-reading-the-sidewall.html:26` | ⚠️ Safety note says replace in sets of at least two, but all-wheel-drive/4WD vehicles usually need all four tires within ≈ 2–3 mm tread of each other (or the same circumference) or the centre differential/clutch overheats – see Driveline bay (binding). → **Fix:** Add "AWD: replace all four or match tread depth". _[sev 2]_ |  |  |
| TIR-S-M1 | “MISSING: tire mounting and bead seating are dangerous – an over-pressurised tire/wheel can explode (bead-seat only to the maker’s limit, typically 40 psi; use a restraining cage/clip-on chuck, stand clear, never inflate a tire that has been run flat or has a bulge; never exceed the maximum pressure on the sidewall).” | `bays/tires/stations/03-reading-the-sidewall.html:26` | ❌ Requested in the review brief; the sidewall station discusses the bead but not the explosion hazard. → **Fix:** Add to the Station 3 safety callout. _[sev 2]_ |  |  |
| TIR-S-M2 | “MISSING: wheel changes – use a jack only at the maker’s points and set jack stands; torque wheel nuts to spec in a star pattern and re-check after 50–100 km.” | `bays/tires/stations/03-reading-the-sidewall.html:26` | ⚠️ Rotation is recommended but no safe procedure is given. → **Fix:** Add a sentence. _[sev 2]_ |  |  |
| TIR-S-M3 | “MISSING: never use a tire repaired outside the tread area; plugs alone are not an approved repair (patch-plug from the inside).” | `bays/tires/stations/02-pressure-tread-and-wet-roads.html:28` | ⚠️ Station says nothing about punctures; guidance common in tire safety content. → **Fix:** Optional note. _[sev 2]_ |  |  |

## Glossary (26)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| TIR-G-01 | **traction**: “The grip between the tire and the road. It is what lets a car speed up, stop and turn.” | `bays/tires/specs/glossary.js:3` | ✅ |  |  |
| TIR-G-02 | **friction**: “The force that resists two surfaces sliding over each other. Tires grip the road because of friction.” | `bays/tires/specs/glossary.js:4` | ✅ |  |  |
| TIR-G-03 | **friction-coefficient**: “A number that says how grippy a surface pair is. At 1.0 the tire can push sideways or forwards with a force equal to the load on it. On ice it is around 0.1.” | `bays/tires/specs/glossary.js:5` | ✅ |  |  |
| TIR-G-04 | **friction-circle**: “A picture of the fact that a tire has one total amount of grip to share between braking, accelerating and turning. Using more for one leaves less for the others.” | `bays/tires/specs/glossary.js:6` | ✅ |  |  |
| TIR-G-05 | **contact-patch**: “The small area of each tire that actually touches the road, about the size of your hand. All the grip of the car goes through four of them.” | `bays/tires/specs/glossary.js:7` | ✅ |  |  |
| TIR-G-06 | **tire-pressure**: “How much air pressure is inside the tire. It is measured in kilopascals (kPa) or pounds per square inch (psi), and the correct value is on a sticker in the door jamb.” | `bays/tires/specs/glossary.js:8` | ✅ |  |  |
| TIR-G-07 | **tpms**: “Tire pressure monitoring system. A sensor in each wheel (or the ABS wheel-speed sensors) that warns you with a dash light when a tire is well below its correct pressure.” | `bays/tires/specs/glossary.js:9` | ✅ |  |  |
| TIR-G-08 | **rolling-resistance**: “The drag from a tire constantly squashing and springing back as it rolls. A soft tire flexes more, wastes more energy and uses more fuel.” | `bays/tires/specs/glossary.js:10` | ✅ |  |  |
| TIR-G-09 | **tread**: “The rubber pattern on the outside of the tire that touches the road.” | `bays/tires/specs/glossary.js:11` | ✅ |  |  |
| TIR-G-10 | **tread-depth**: “How deep the grooves in the tread are, in millimetres. A new tire has about 8 mm, and the legal minimum in many places is 1.6 mm.” | `bays/tires/specs/glossary.js:12` | ✅ |  |  |
| TIR-G-11 | **groove**: “The channels in the tread that pump water and slush out from under the tire.” | `bays/tires/specs/glossary.js:13` | ✅ |  |  |
| TIR-G-12 | **hydroplaning**: “When a tire rides up on a wedge of water and loses contact with the road, so steering and braking stop working. It is also called aquaplaning.” | `bays/tires/specs/glossary.js:14` | ✅ |  |  |
| TIR-G-13 | **sidewall**: “The side of the tire between the tread and the wheel. It holds the printed size code and flexes as the tire rolls.” | `bays/tires/specs/glossary.js:15` | ✅ |  |  |
| TIR-G-14 | **belt**: “Layers of steel cord under the tread that keep it flat and strong.” | `bays/tires/specs/glossary.js:16` | ✅ |  |  |
| TIR-G-15 | **bead**: “A hoop of steel wire in the edge of the tire that holds it tight against the wheel rim.” | `bays/tires/specs/glossary.js:17` | ✅ |  |  |
| TIR-G-16 | **inner-liner**: “A thin layer of airtight rubber inside the tire that holds the air in.” | `bays/tires/specs/glossary.js:18` | ✅ |  |  |
| TIR-G-17 | **aspect-ratio**: “The height of the sidewall as a percentage of the tire width. In 205/55R16 the sidewall is 55% as tall as the tire is wide.” | `bays/tires/specs/glossary.js:19` | ✅ |  |  |
| TIR-G-18 | **load-index**: “A number printed on the tire that shows the heaviest load it can carry. A load index of 91 means 615 kg per tire.” | `bays/tires/specs/glossary.js:20` | ✅ |  |  |
| TIR-G-19 | **speed-rating**: “A letter showing the highest speed the tire is designed for. V means 240 km/h and T means 190 km/h.” | `bays/tires/specs/glossary.js:21` | ✅ |  |  |
| TIR-G-20 | **dot-code**: “A code on the sidewall that includes four digits for the week and year the tire was made. 2318 means week 23 of 2018.” | `bays/tires/specs/glossary.js:22` | ✅ |  |  |
| TIR-G-21 | **summer-tire**: “A tire with a soft compound and a tread made for warm dry and wet roads. It stiffens and loses grip in the cold.” | `bays/tires/specs/glossary.js:23` | ✅ |  |  |
| TIR-G-22 | **winter-tire**: “A tire with a compound that stays soft in the cold and a deep tread with many small cuts (sipes) that bite into snow and ice.” | `bays/tires/specs/glossary.js:24` | ✅ |  |  |
| TIR-G-23 | **all-season**: “A compromise tire that works acceptably in warm weather and light snow but is not the best in either.” | `bays/tires/specs/glossary.js:25` | ✅ |  |  |
| TIR-G-24 | **sipe**: “A very thin slit cut across a tread block. It opens up to grip ice and snow.” | `bays/tires/specs/glossary.js:26` | ✅ |  |  |
| TIR-G-25 | **rotation**: “Moving the tires to different wheel positions on a schedule so they wear at the same rate.” | `bays/tires/specs/glossary.js:27` | ✅ |  |  |
| TIR-G-26 | **wear-bar**: “A small raised bar in the bottom of the grooves. When the tread is level with it, the tire is worn out.” | `bays/tires/specs/glossary.js:28` | ✅ |  |  |

## Worked-number checks (run against the real modules)

- Contact patch 400 kg at 220 kPa: 178 cm² ✅. Pressure at −10 °C from 220 kPa set at 20 °C: 188 kPa ✅ (−1.07 kPa/°C).
- Hydroplaning at 220 kPa (31.9 psi), 8 mm, 1 mm water: 10.35 × √31.9 × 1.609 = 94 km/h; new/worn (1.6 mm) ≈ 66 % → ≈ 73 km/h with the derate ✅ arithmetic.
- 205/55R16: sidewall 112.75 mm, diameter 631.9 mm; 225/60R16: 676.4 mm → +7.0 %: at an indicated 100 km/h true 107.0 km/h ✅. 225/45R17 (Plus-one candidate): 634.3 mm = +0.4 % ✅ within 0.5 %.
- Load index 91 → 615 kg ✅; V → 240 km/h ✅.

