# Driveline — review sheet (DRV)

**Live pages:** `/MechanicalLearning/bays/driveline/index.html`  
`/MechanicalLearning/bays/driveline/stations/01-driveshafts-and-u-joints.html`  
`/MechanicalLearning/bays/driveline/stations/02-the-differential.html`  
`/MechanicalLearning/bays/driveline/stations/03-4wd-and-awd.html`  
`/MechanicalLearning/bays/driveline/stations/04-final-inspection.html`

**Items:** 152 (✅ 138 · ⚠️ 11 · ❌ 3). **Model assumptions:** Cardan-joint kinematics (exact), final-drive ratio arithmetic, open/LSD/locker torque model with fixed traction limits (50 N·m ice, 600 N·m grip, 3:1 bias), 4WD wind-up index = mismatch % × grip, AWD split = front grip share clamped 10–90 %.

How to mark: write ✅ (correct), ❌ (wrong), or ✏️ (needs edit) in the *Reviewer mark* column and a note if you like. The *Your check* column is the AI reviewer's opinion, not a ruling.

## Lesson claims (68)

### Station 1: Driveshafts and U-joints

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DRV-L-01 | “Big idea A driveshaft carries power from the gearbox to the axle, and U-joints let it bend. But one bent joint makes the speed wobble, and two joints can cancel that out.” | `bays/driveline/stations/01-driveshafts-and-u-joints.html:14` | ✅ |  |  |
| DRV-L-02 | “The driveshaft is a spinning tube from the transmission to the differential. The rear axle moves up and down on its springs, so the shaft has to bend. A universal joint lets it spin while bent.” | `bays/driveline/stations/01-driveshafts-and-u-joints.html:20` | ✅ |  |  |
| DRV-L-03 | “There is a catch. If a shaft turns steadily into a bent U-joint, the output speeds up and slows down twice every turn. The bigger the joint angle, the bigger this speed variation and the stronger the vibration.” | `bays/driveline/stations/01-driveshafts-and-u-joints.html:21` | ✅ |  |  |
| DRV-L-04 | “The cure is a second joint with the same angle and the yokes lined up. The second joint undoes the wobble of the first, so the output is steady. If the yokes are twisted 90° out of phase, the wobbles add up instead. Front-wheel-drive cars use CV joints, which are built to stay smooth even at big angles.” | `bays/driveline/stations/01-driveshafts-and-u-joints.html:22` | ✅ |  |  |
| DRV-L-05 | “At the other end of the driveshaft sits the final drive. Its gear ratio slows the rotation and multiplies the torque. At 100 km/h with a 3.5 to 1 ratio the wheels turn at about 800 rpm, so the driveshaft turns at about 2,800 rpm.” | `bays/driveline/stations/01-driveshafts-and-u-joints.html:23` | ✅ |  |  |
| DRV-L-06 | “Try it: bend the joint, add a second one, then twist the yokes out of phase.” | `bays/driveline/stations/01-driveshafts-and-u-joints.html:24` | ✅ |  |  |
| DRV-L-07 | “One joint, output ÷ input speed = cos α ÷ (1 − sin² α × cos² θ). At θ = 0 it is 1 ÷ cos α = 0, and at 90° it is cos α = 0 (α = 0°).” | `bays/driveline/stations/01-driveshafts-and-u-joints.html:29` | ✅ |  |  |
| DRV-L-08 | “Peak-to-peak speed variation ≈ (1 ÷ cos α − cos α) × 100 = 0%” | `bays/driveline/stations/01-driveshafts-and-u-joints.html:30` | ⚠️ Written "≈" but (1/cosα − cosα) is the exact peak-to-peak ratio variation for one joint. → **Fix:** Use "=" or leave. _[sev 5]_ |  |  |
| DRV-L-09 | “Wheel speed = speed ÷ (2π × tire radius). Driveshaft speed = wheel speed × final drive ratio = 0 × 0 = 0 rpm” | `bays/driveline/stations/01-driveshafts-and-u-joints.html:31` | ✅ |  |  |
| DRV-L-10 | “U-joints let a shaft spin while it bends.” | `bays/driveline/stations/01-driveshafts-and-u-joints.html:35` | ✅ |  |  |
| DRV-L-11 | “One bent joint makes the output speed up and slow down twice per turn. A bigger angle means a bigger wobble.” | `bays/driveline/stations/01-driveshafts-and-u-joints.html:36` | ✅ |  |  |
| DRV-L-12 | “Two joints with equal angles and aligned yokes cancel the wobble.” | `bays/driveline/stations/01-driveshafts-and-u-joints.html:37` | ✅ |  |  |
| DRV-L-13 | “The final drive multiplies torque and divides speed by its ratio.” | `bays/driveline/stations/01-driveshafts-and-u-joints.html:38` | ✅ |  |  |

### Station 2: The differential

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DRV-L-14 | “Big idea When a car turns, the outside wheel travels farther than the inside wheel, so it has to spin faster. The differential lets both wheels turn at different speeds while still driving them.” | `bays/driveline/stations/02-the-differential.html:14` | ✅ |  |  |
| DRV-L-15 | “Take a corner and the wheels follow two different circles. The outer wheel covers more distance in the same time, so it must turn faster. A solid axle would force both wheels to turn at the same speed, and one tire would have to drag.” | `bays/driveline/stations/02-the-differential.html:20` | ✅ |  |  |
| DRV-L-16 | “The differential fixes this. The pinion and ring gear turn a carrier that holds spider gears. The carrier turns at the average of the two wheel speeds, and the spider gears spin to allow one side to go faster than the other.” | `bays/driveline/stations/02-the-differential.html:21` | ✅ |  |  |
| DRV-L-17 | “The catch is that an open differential always sends equal torque to both wheels. If one wheel is on ice, that wheel can only take a tiny torque, so the wheel with grip gets the same tiny amount. A limited-slip differential resists the speed difference so the grippy wheel can still deliver torque (its torque bias). A locker forces both wheels to turn together, which is great for traction but makes tight turns on pave…” | `bays/driveline/stations/02-the-differential.html:22` | ⚠️ An open differential gives equal torque only when friction in the gears is neglected; in practice a small bias exists. Acceptable, but "always" is absolute. → **Fix:** Optional: "ideally equal". _[sev 4]_ |  |  |
| DRV-L-18 | “Try it: in Cornering, shrink the radius and watch the wheel speeds and the spider gears. In One wheel on ice, compare the three differentials.” | `bays/driveline/stations/02-the-differential.html:23` | ✅ |  |  |
| DRV-L-19 | “Wheel speeds in a turn: outer = v × (R + track ÷ 2) ÷ R and inner = v × (R − track ÷ 2) ÷ R, with the track 1.6 m.” | `bays/driveline/stations/02-the-differential.html:28` | ✅ |  |  |
| DRV-L-20 | “Carrier speed = (left + right) ÷ 2 = 0 rpm. Spider gear spin = (left − right) ÷ 2 = 0 rpm.” | `bays/driveline/stations/02-the-differential.html:29` | ✅ |  |  |
| DRV-L-21 | “Open differential torque per wheel = the smaller of half the input torque and the grip limit of the weaker wheel: left 0 N·m, right 0 N·m.” | `bays/driveline/stations/02-the-differential.html:30` | ✅ |  |  |
| DRV-L-22 | “The outside wheel turns faster than the inside wheel in a turn.” | `bays/driveline/stations/02-the-differential.html:34` | ✅ |  |  |
| DRV-L-23 | “The carrier turns at the average of the two wheel speeds. The spider gears spin only when the wheels differ.” | `bays/driveline/stations/02-the-differential.html:35` | ✅ |  |  |
| DRV-L-24 | “An open differential gives equal torque to both wheels, so one wheel on ice can leave the car stuck.” | `bays/driveline/stations/02-the-differential.html:36` | ✅ |  |  |
| DRV-L-25 | “Limited-slip and locking differentials send more torque to the wheel with grip, but a locker scrubs the tires in turns on pavement.” | `bays/driveline/stations/02-the-differential.html:37` | ✅ |  |  |

### Station 3: 4WD and AWD

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DRV-L-26 | “Big idea Four-wheel drive and all-wheel drive send power to both axles for better grip. The way they share power decides where each one works best.” | `bays/driveline/stations/03-4wd-and-awd.html:14` | ✅ |  |  |
| DRV-L-27 | “Which wheels get power? FWD drives the front axle, RWD drives the rear. Four-wheel drive (4WD) and all-wheel drive (AWD) drive both axles.” | `bays/driveline/stations/03-4wd-and-awd.html:20` | ✅ |  |  |
| DRV-L-28 | “A transfer case splits power between the front and rear driveshafts. In a part-time 4WD system it locks the two together, so front and rear always turn at the same speed. That is perfect on mud, snow and gravel.” | `bays/driveline/stations/03-4wd-and-awd.html:21` | ✅ |  |  |
| DRV-L-29 | “But in a turn the front axle follows a bigger circle than the rear, so it needs to turn a little faster. On dry pavement the tires cannot slip enough, so the driveline winds up like a twisted rubber band. This is binding, and it can hop and damage parts.” | `bays/driveline/stations/03-4wd-and-awd.html:22` | ✅ |  |  |
| DRV-L-30 | “AWD systems add a center differential or a clutch so the axles can turn at different speeds, and they send torque to the axle that has grip. That makes AWD safe on any surface.” | `bays/driveline/stations/03-4wd-and-awd.html:23` | ❌ "That makes AWD safe on any surface" is false and dangerous. AWD helps traction when accelerating but does not shorten braking distance or add cornering grip; it can give false confidence on ice. → **Fix:** "AWD gives better traction when accelerating on slippery roads, but it cannot stop or turn better than the tires allow." _[sev 1]_ |  |  |
| DRV-L-31 | “Try it: choose each drivetrain, change the surface, tighten the turn, and put ice under the front wheels.” | `bays/driveline/stations/03-4wd-and-awd.html:24` | ✅ |  |  |
| DRV-L-32 | “Front axle path ÷ rear axle path = √(R² + L²) ÷ R, where R is the turn radius and L is the wheelbase (2.7 m). For R = 0 m that is 0% farther.” | `bays/driveline/stations/03-4wd-and-awd.html:29` | ✅ |  |  |
| DRV-L-33 | “Wind-up ≈ mismatch × grip = 0 × 0 = 0 (above about 2 it binds).” | `bays/driveline/stations/03-4wd-and-awd.html:30` | ✅ |  |  |
| DRV-L-34 | “AWD front share = front grip ÷ (front grip + rear grip), limited to 10–90%.” | `bays/driveline/stations/03-4wd-and-awd.html:31` | ⚠️ "AWD front share = front grip ÷ total grip, limited to 10–90 %" is an idealisation; production AWD (Haldex, viscous, electronic clutch) reacts to wheel-speed difference and has fixed bias. → **Fix:** Add "in an ideal system". _[sev 4]_ |  |  |
| DRV-L-35 | “FWD drives the front axle, RWD the rear, and 4WD and AWD drive both.” | `bays/driveline/stations/03-4wd-and-awd.html:35` | ✅ |  |  |
| DRV-L-36 | “Part-time 4WD locks the axles together, so use it on slippery ground only.” | `bays/driveline/stations/03-4wd-and-awd.html:36` | ✅ |  |  |
| DRV-L-37 | “A locked center binds on dry pavement in turns because the front axle travels farther.” | `bays/driveline/stations/03-4wd-and-awd.html:37` | ✅ |  |  |
| DRV-L-38 | “AWD shifts torque to the axle with grip and lets the axles turn at different speeds.” | `bays/driveline/stations/03-4wd-and-awd.html:38` | ✅ |  |  |

### Station 4: Final inspection

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DRV-L-39 | “Big idea Show what you know. Ten questions from every station. Score 8 or more to pass and earn the badge on the bay overview.” | `bays/driveline/stations/04-final-inspection.html:14` | ✅ |  |  |
| DRV-L-40 | “★ Passed inspection” | `bays/driveline/stations/04-final-inspection.html:15` | ✅ |  |  |

### Driveline & Differentials

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DRV-L-41 | “The driveline carries power from the transmission to the wheels, lets the wheels turn at different speeds in a corner, and shares power between axles in 4WD and AWD. Three short stations with interactive demos and a quick inspection (quiz) after each. It helps to know how the Transmission bay gets power out of the engine first.” | `bays/driveline/index.html:14` | ✅ |  |  |

### awd-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DRV-L-42 | “Only the front wheels get power. Compact and efficient, and the weight of the engine sits over the driven wheels.” | `bays/driveline/rigs/awd-rig.js:10` | ✅ |  |  |
| DRV-L-43 | “Only the rear wheels get power, which suits heavy loads, trucks and sports cars.” | `bays/driveline/rigs/awd-rig.js:11` | ✅ |  |  |
| DRV-L-44 | “A transfer case locks the front and rear driveshafts together so all four wheels share the power equally. It is built for slippery or rough ground.” | `bays/driveline/rigs/awd-rig.js:12` | ⚠️ "all four wheels share the power equally" is wrong: a locked transfer case forces equal axle speeds, not equal torque; torque goes to wherever grip is (a wheel on ice still gets almost none). Beginners will conclude part-time 4WD splits power 50/50 on every surface. → **Fix:** "…so the front and rear shafts are forced to turn at the same speed" (same fix in DRV-D-02 text and DRV-F-22). _[sev 1]_ |  |  |
| DRV-L-45 | “A center differential or clutch lets the front and rear axles turn at different speeds and sends more torque to the axle that has grip.” | `bays/driveline/rigs/awd-rig.js:13` | ✅ |  |  |
| DRV-L-46 | “A car seen from above showing how engine power flows to the front and rear axles for the chosen drivetrain, with a gauge for driveline wind-up.” | `bays/driveline/rigs/awd-rig.js:17` | ✅ |  |  |
| DRV-L-47 | “Tires cannot slip enough: the driveline winds up and hops” | `bays/driveline/rigs/awd-rig.js:58` | ✅ |  |  |
| DRV-L-48 | “Slippery ground lets the tires slip: no problem” | `bays/driveline/rigs/awd-rig.js:58` | ✅ |  |  |

### differential-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DRV-L-49 | “Left: a car seen from above turning left, with the speed of each rear wheel. Right: a cutaway of the differential showing the pinion, ring gear, carrier, spider gears and two side gears, and bars for the torque each wheel can use.” | `bays/driveline/rigs/differential-rig.js:15` | ✅ |  |  |
| DRV-L-50 | “Click or tab to a part of the differential in the diagram to learn about it.” | `bays/driveline/rigs/differential-rig.js:32` | ✅ |  |  |
| DRV-L-51 | “Locked wheels must scrub the tires in the turn” | `bays/driveline/rigs/differential-rig.js:83` | ✅ |  |  |
| DRV-L-52 | “The locker forces both wheels to the same speed, but in a turn the outer wheel needs to travel farther than the inner wheel. The tires have to scrub on the road, which is hard on the tires and makes the car resist turning on pavement.” | `bays/driveline/rigs/differential-rig.js:94` | ✅ |  |  |
| DRV-L-53 | “The limited-slip differential lets the wheels differ, but resists it a little. Normal driving still works well.” | `bays/driveline/rigs/differential-rig.js:95` | ✅ |  |  |
| DRV-L-54 | “The outer wheel turns faster than the inner wheel. The carrier turns at their average, and the spider gears spin to allow the difference.” | `bays/driveline/rigs/differential-rig.js:96` | ✅ |  |  |
| DRV-L-55 | “With an open differential both wheels get the same torque, and the icy wheel can hold almost none. So the icy wheel spins (twice the carrier speed) while the wheel with grip gets almost no torque. The car is stuck.” | `bays/driveline/rigs/differential-rig.js:97` | ✅ |  |  |
| DRV-L-56 | “The limited-slip differential resists the speed difference, so the wheel with grip can deliver up to about three times the torque of the icy wheel. The car pulls away.” | `bays/driveline/rigs/differential-rig.js:98` | ✅ |  |  |
| DRV-L-57 | “The locker forces both wheels to turn together, so the wheel with grip gets nearly all the torque. The car pulls away.” | `bays/driveline/rigs/differential-rig.js:99` | ✅ |  |  |
| DRV-L-58 | “${TYPE_LABEL[st.type]}, ${st.scen === 'ice' ? 'one wheel on ice' : 'cornering'}” | `bays/driveline/rigs/differential-rig.js:101` | ✅ |  |  |

### ujoint-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DRV-L-59 | “A driveshaft from the transmission to the differential with one or two universal joints. Two dials show the input and output shaft angles. A chart shows output speed divided by input speed through one turn.” | `bays/driveline/rigs/ujoint-rig.js:12` | ✅ |  |  |
| DRV-L-60 | “A straight shaft turns at exactly the input speed. There is no speed variation.” | `bays/driveline/rigs/ujoint-rig.js:74` | ✅ |  |  |
| DRV-L-61 | “One joint bent ${st.alpha}° makes the output speed up and slow down twice every turn, by about ${((mx - mn) * 100).toFixed(0)}% from top to bottom. That causes vibration, which is worse at bigger angles.” | `bays/driveline/rigs/ujoint-rig.js:75` | ✅ |  |  |
| DRV-L-62 | “Two joints with the same angle and the yokes lined up: the second joint exactly undoes the first. The output speed is steady, so the vibration disappears. This is how most driveshafts are built.” | `bays/driveline/rigs/ujoint-rig.js:76` | ✅ |  |  |
| DRV-L-63 | “The yokes are twisted 90° from each other, so the second joint adds to the variation instead of cancelling it (${((mx - mn) * 100).toFixed(0)}%). This causes a bad driveline vibration. Yoke phasing matters.” | `bays/driveline/rigs/ujoint-rig.js:77` | ✅ |  |  |

### parts panel

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DRV-L-64 | “PART Pinion gear: does: The small gear on the end of the driveshaft. It turns the big ring gear and turns the power through 90 degrees. \| analogy: Like a small pedal sprocket turning a big wheel: the small gear spins fast, the big one slowly with more force. \| if it fails: A worn pinion bearing makes a whine that changes when you accelerate or let off.” | `bays/driveline/specs/parts.js:3` | ✅ |  |  |
| DRV-L-65 | “PART Ring gear: does: The large gear bolted to the carrier. Together with the pinion it forms the final drive that reduces speed and multiplies torque. \| analogy: Like a big merry-go-round pushed by a small gear. \| if it fails: Wrong gear mesh or worn teeth cause howling and eventually broken teeth.” | `bays/driveline/specs/parts.js:6` | ✅ |  |  |
| DRV-L-66 | “PART Carrier: does: The cage that spins with the ring gear and holds the spider gears. It turns at the average speed of the two wheels. \| analogy: Like a roundabout that carries two small gears around with it. \| if it fails: Cracked carriers are rare but make the axle lock up.” | `bays/driveline/specs/parts.js:9` | ✅ |  |  |
| DRV-L-67 | “PART Spider gears: does: Small gears that sit between the two side gears. They stay still relative to the carrier on a straight road and spin when one wheel turns faster than the other. \| analogy: Like a see-saw that lets one wheel move ahead of the other while both still get pushed. \| if it fails: Worn or broken spider gears make clunks in turns and can leave the car with no drive.” | `bays/driveline/specs/parts.js:12` | ✅ |  |  |
| DRV-L-68 | “PART Side gears and axles: does: Each side gear is splined to an axle that leads to a wheel. The spider gears push on both side gears equally. \| analogy: Like two people at either end of a see-saw each getting the same push. \| if it fails: A broken axle shaft means that wheel has no drive, and an open differential may then spin freely.” | `bays/driveline/specs/parts.js:15` | ✅ |  |  |

## Formulas and constants (26)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DRV-F-01 | `ujointOutAngle` — tan φ_out = tan θ_in ÷ cos α → φ_out = atan2(sin θ, cos α cos θ). Exact kinematics of a Cardan (Hooke) joint ✓. | `bays/driveline/rigs/physics.js:6` | ✅ |  |  |
| DRV-F-02 | `ujointRatio` — ω_out/ω_in = cos α ÷ (1 − sin²α cos²θ) ✓ (standard). Max 1/cos α, min cos α. | `bays/driveline/rigs/physics.js:11` | ✅ |  |  |
| DRV-F-03 | `ujointOutputSpeed` — ω_out = ω_in × ratio. | `bays/driveline/rigs/physics.js:16` | ✅ |  |  |
| DRV-F-04 | `speedVariationPct` — Peak-to-peak variation = (1/cos α − cos α) × 100 % of input speed ✓ exact. 15° → 6.9 %. | `bays/driveline/rigs/physics.js:18` | ✅ |  |  |
| DRV-F-05 | `pairedOutAngle` — Two joints in series, second input phase offset 90° (in-line yokes). ✓ | `bays/driveline/rigs/physics.js:20` | ✅ |  |  |
| DRV-F-06 | `pairedRatio` — Numerical derivative of the paired output angle. Equal angles, aligned → ratio 1.000; in-phase vs 90° out: 13.9 % at 15°. | `bays/driveline/rigs/physics.js:25` | ✅ |  |  |
| DRV-F-07 | `wheelRpmFromSpeed` — n_wheel[rpm] = v[km/h] ÷ 3.6 ÷ (2π r) × 60, r default 0.33 m. 100 km/h = 804 rpm ✓. | `bays/driveline/rigs/physics.js:33` | ✅ |  |  |
| DRV-F-08 | `driveshaftRpm` — n_shaft = n_wheel × final ratio ✓. | `bays/driveline/rigs/physics.js:35` | ✅ |  |  |
| DRV-F-09 | `finalDriveRpm` — n_wheel = n_shaft ÷ final ratio ✓. | `bays/driveline/rigs/physics.js:36` | ✅ |  |  |
| DRV-F-10 | `wheelTorque` — T_wheel = T_shaft × ratio (ignores ≈ 3–5 % gear loss). | `bays/driveline/rigs/physics.js:37` | ✅ |  |  |
| DRV-F-11 | `wheelSpeeds` — v_outer = v (R + track/2)/R; v_inner = v (R − track/2)/R; R measured to axle centre ✓; track 1.6 m. | `bays/driveline/rigs/physics.js:41` | ✅ |  |  |
| DRV-F-12 | `diffCarrierSpeed` — ω_carrier = (ω_L + ω_R)/2 ✓ (open/bevel diff). | `bays/driveline/rigs/physics.js:47` | ✅ |  |  |
| DRV-F-13 | `spiderSpeed` — ω_spider = (ω_L − ω_R)/2 ✓. | `bays/driveline/rigs/physics.js:49` | ✅ |  |  |
| DRV-F-14 | `scrubPct` — Scrub % = \|L − R\| ÷ average × 100 (locker), × 0.25 for LSD. Invented 0.25 factor; qualitative. | `bays/driveline/rigs/physics.js:51` | ✅ |  |  |
| DRV-F-15 | `DIFF_TYPES` — Types: open, limited slip, locker. | `bays/driveline/rigs/physics.js:55` | ✅ |  |  |
| DRV-F-16 | `driveTorques` — Open: both get min(T/2, grip_low). LSD (bias 3): low = min(grip_low, T/4), high = min(grip_high, 3·low, T−low). Locker: low = min(grip_low, T), high = min(grip_high, T−low). At T = 400, ice 50, grip 600: open 50/50 = 100; LSD 50/150 = 200; locker 50/350 = 400 ✓ logical. | `bays/driveline/rigs/physics.js:60` | ✅ |  |  |
| DRV-F-17 | `BREAKAWAY_NM` — Breakaway 150 N·m total – arbitrary. | `bays/driveline/rigs/physics.js:70` | ✅ |  |  |
| DRV-F-18 | `moves` — Moves if total ≥ 150. | `bays/driveline/rigs/physics.js:71` | ✅ |  |  |
| DRV-F-19 | `iceWheelRatios` — Open diff with one wheel stopped: spinning wheel = 2 × carrier speed ✓. | `bays/driveline/rigs/physics.js:73` | ✅ |  |  |
| DRV-F-20 | `LAYOUTS` — Layouts fwd/rwd/4wd/awd. | `bays/driveline/rigs/physics.js:79` | ✅ |  |  |
| DRV-F-21 | `SURFACES` — Surface grip: pavement 0.9, gravel 0.5, snow 0.25. Dry 0.9 ✓, loose gravel 0.4–0.6 ✓, packed snow 0.2–0.3 ✓. | `bays/driveline/rigs/physics.js:80` | ✅ |  |  |
| DRV-F-22 | `torqueSplit` — See flag. | `bays/driveline/rigs/physics.js:82` | ⚠️ Part-time 4WD returns [0.5, 0.5], i.e. shows a fixed 50/50 torque split, reinforcing the misconception; real torque split depends on traction at each axle. AWD split = grip share is also idealised – real systems react to speed difference with a clutch, rarely know "grip", and are limited (e.g. 100:0 to 50:50). → **Fix:** Label "idealised" or show a speed-difference-driven clutch. _[sev 1]_ |  |  |
| DRV-F-23 | `axleMismatchPct` — Mismatch % = (√(R² + L²)/R − 1) × 100, L = 2.7 m. R = 5 m → 13.6 %, 12 m → 2.5 %, 60 m → 0.1 % ✓ (geometry of rear-axle-centre turn). | `bays/driveline/rigs/physics.js:91` | ✅ |  |  |
| DRV-F-24 | `bindLevel` — Bind level = mismatch % × grip (4WD only). Invented index; > 1 noticeable, ≥ 2 binds. | `bays/driveline/rigs/physics.js:96` | ✅ |  |  |
| DRV-F-25 | `bindState` — Thresholds 1 and 2 – arbitrary. | `bays/driveline/rigs/physics.js:97` | ✅ |  |  |
| DRV-F-26 | `drivenWheels` — Driven wheels 2 or 4. | `bays/driveline/rigs/physics.js:102` | ✅ |  |  |

## Defaults and presets (13)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DRV-D-02 | `const DESC = { fwd: 'Only the front wheels get power. Compact and efficient, and the weight of the engine sits over the driven wheels.', rwd: 'Only the rear wheels get power, which suits heavy loads, trucks and sports cars.', '4wd': 'A transfer case locks the front and rear driveshafts together so all four wheels share the powe…` | `bays/driveline/rigs/awd-rig.js:9` | ⚠️ Same "share the power equally" misconception as DRV-L-44 in the 4WD description string. → **Fix:** As DRV-L-44. _[sev 1]_ |  |  |
| DRV-D-03 | `const st = { layout: 'rwd', surface: 'pavement', radius: 12, iceFront: false };` | `bays/driveline/rigs/awd-rig.js:19` | ✅ RWD, pavement, 12 m radius. |  |  |
| DRV-D-04 | `const sR = createSlider({ label: 'Turn radius', min: 5, max: 60, step: 1, value: st.radius, unit: 'm' });` | `bays/driveline/rigs/awd-rig.js:24` | ✅ 5–60 m turn radius (car minimum ≈ 5 m). |  |  |
| DRV-D-05 | `const RAD = Math.PI / 180, SPEED = 10, TIRE_R = 0.33, ICE = 50, GRIP = 600;` | `bays/driveline/rigs/differential-rig.js:11` | ⚠️ Traction limits are arbitrary: ice 50 N·m and grip 600 N·m at the axle, breakaway 150 N·m. For a ~1.5 t car (≈ 4 kN per driven wheel) the dry limit would be ≈ 0.9 × 4000 × 0.33 ≈ 1200 N·m and ice (μ 0.1) ≈ 130 N·m. → **Fix:** Label as "in this model" or derive from μ·N·r. _[sev 4]_ |  |  |
| DRV-D-06 | `const st = { radius: 12, type: 'open', scen: 'turn', torque: 400, ang: { c: 0, s: 0, l: 0, r: 0 } };` | `bays/driveline/rigs/differential-rig.js:17` | ✅ 12 m, open, cornering, 400 N·m. |  |  |
| DRV-D-07 | `const sR = createSlider({ label: 'Turn radius', min: 4, max: 100, step: 1, value: st.radius, unit: 'm',` | `bays/driveline/rigs/differential-rig.js:22` | ✅ 4–100 m. |  |  |
| DRV-D-08 | `const sT = createSlider({ label: 'Engine torque to the axle', min: 100, max: 600, step: 25, value: st.torque, unit: 'N·m' });` | `bays/driveline/rigs/differential-rig.js:23` | ✅ 100–600 N·m at the axle: plausible for a car (≈ 3.5:1 final drive with 120–170 N·m engine torque). |  |  |
| DRV-D-10 | `export const BREAKAWAY_NM = 150;` | `bays/driveline/rigs/physics.js:70` | ⚠️ Breakaway 150 N·m arbitrary (see DRV-D-05). → **Fix:** See reviewer note / adjust value. _[sev 4]_ |  |  |
| DRV-D-12 | `export const SURFACES = { pavement: { label: 'Dry pavement', grip: 0.9 }, gravel: { label: 'Gravel', grip: 0.5 }, snow: { label: 'Snow', grip: 0.25 } };` | `bays/driveline/rigs/physics.js:80` | ✅ 0.9 / 0.5 / 0.25 plausible. |  |  |
| DRV-D-14 | `const st = { alpha: 15, second: false, aligned: true, speed: 100, ratio: 3.5, theta: 45 };` | `bays/driveline/rigs/ujoint-rig.js:14` | ✅ 15°, 100 km/h, 3.5:1, θ = 45°; angle not realistic (see flag). |  |  |
| DRV-D-15 | `const sA = createSlider({ label: 'Joint angle (how far the shaft is bent)', min: 0, max: 30, step: 1, value: st.alpha, unit: '°' });` | `bays/driveline/rigs/ujoint-rig.js:16` | ⚠️ Joint-angle slider runs to 30° with default 15°. Real driveshaft operating angles are 1–5° (up to ≈ 12° for a single Cardan joint on a lifted truck); 15–30° is extreme. Variation at 15° is 6.9 %, at 3° only 0.14 %. → **Fix:** Slider 0–12° with note "real shafts run 1–5°", or label as exaggerated. _[sev 4]_ |  |  |
| DRV-D-16 | `const sS = createSlider({ label: 'Vehicle speed', min: 0, max: 160, step: 5, value: st.speed, unit: 'km/h' });` | `bays/driveline/rigs/ujoint-rig.js:17` | ✅ 0–160 km/h. |  |  |
| DRV-D-17 | `const sR = createSlider({ label: 'Final drive ratio', min: 2.5, max: 5, step: 0.1, value: st.ratio, format: (v) => v.toFixed(1) + ' : 1',` | `bays/driveline/rigs/ujoint-rig.js:18` | ✅ 2.5–5.0:1 covers cars (2.7–4.1) and trucks (3.0–4.9). |  |  |

## Quizzes (inspections) (23)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DRV-Q-01 | Q1 [ujoints] “A U-joint bent at an angle, with a steady input speed, gives an output that…” — A) Speeds up and slows down twice per turn ✔ marked correct · B) Is perfectly steady · C) Stops · D) Reverses — Explanation: “The speed variation grows with the joint angle.” | `bays/driveline/specs/inspections.js:4` | ✅ |  |  |
| DRV-Q-02 | Q2 [ujoints] “Which makes the speed variation bigger?” — A) A larger joint angle ✔ marked correct · B) A smaller joint angle · C) A longer driveshaft · D) A lighter wheel — Explanation: “The variation is about (1 ÷ cos α) − cos α.” | `bays/driveline/specs/inspections.js:5` | ✅ |  |  |
| DRV-Q-03 | Q3 [ujoints] “Why do many driveshafts have a U-joint at each end?” — A) The second joint cancels the first joint’s speed variation ✔ marked correct · B) To double the torque · C) To save weight · D) To change gear — Explanation: “With equal angles and aligned yokes the variations cancel.” | `bays/driveline/specs/inspections.js:6` | ✅ |  |  |
| DRV-Q-04 | Q4 [ujoints] “The final drive ratio is 3.5:1 and the wheels turn at 800 rpm. About how fast does the driveshaft turn?” — A) 2,800 rpm ✔ marked correct · B) 230 rpm · C) 800 rpm · D) 3.5 rpm — Explanation: “800 × 3.5 = 2,800 rpm.” | `bays/driveline/specs/inspections.js:7` | ✅ |  |  |
| DRV-Q-05 | Q1 [differential] “Why does a car need a differential?” — A) The outer wheel travels farther in a turn, so it must spin faster ✔ marked correct · B) To make the car heavier · C) To cool the axle · D) To steer the wheels — Explanation: “The two wheels follow different circles when turning.” | `bays/driveline/specs/inspections.js:10` | ✅ |  |  |
| DRV-Q-06 | Q2 [differential] “In a turn, which wheel turns faster?” — A) The outside wheel ✔ marked correct · B) The inside wheel · C) They are the same · D) The wheel with the newest tire — Explanation: “The outer wheel has a bigger circle to follow.” | `bays/driveline/specs/inspections.js:11` | ✅ |  |  |
| DRV-Q-07 | Q3 [differential] “One drive wheel is on ice and the other on dry pavement. With an open differential…” — A) The icy wheel spins and the car goes nowhere ✔ marked correct · B) The car drives away normally · C) Both wheels lock · D) The grippy wheel gets all the power — Explanation: “An open differential gives equal torque to both wheels, and the icy wheel can only hold a tiny torque.” | `bays/driveline/specs/inspections.js:12` | ✅ |  |  |
| DRV-Q-08 | Q4 [differential] “What does a limited-slip differential do?” — A) Lets the wheel with grip deliver more torque ✔ marked correct · B) Makes both wheels spin freely · C) Switches the engine off · D) Locks the brakes — Explanation: “It resists a large speed difference between the wheels.” | `bays/driveline/specs/inspections.js:13` | ✅ |  |  |
| DRV-Q-09 | Q5 [differential] “What happens if you use a locker in a tight turn on dry pavement?” — A) The tires scrub and the car resists turning ✔ marked correct · B) Nothing · C) The car speeds up · D) The ring gear falls off — Explanation: “Both wheels are forced to turn at the same speed even though they need different speeds.” | `bays/driveline/specs/inspections.js:14` | ✅ |  |  |
| DRV-Q-10 | Q1 [4wd-awd] “Which drivetrain powers only the rear axle?” — A) RWD ✔ marked correct · B) FWD · C) AWD · D) 4WD — Explanation: “Rear-wheel drive.” | `bays/driveline/specs/inspections.js:17` | ✅ |  |  |
| DRV-Q-11 | Q2 [4wd-awd] “What is an AWD center differential or clutch for?” — A) Letting front and rear axles turn at different speeds and shifting torque to the one with grip ✔ marked correct · B) Cooling the engine · C) Steering · D) Making the vehicle quieter — Explanation: “It shares torque between the axles as grip changes.” | `bays/driveline/specs/inspections.js:18` | ✅ |  |  |
| DRV-Q-12 | Q3 [4wd-awd] “Why is part-time 4WD with the center locked a bad idea on dry pavement in a tight turn?” — A) The axles are forced to turn together and the driveline binds ✔ marked correct · B) The tires wear evenly · C) The engine overheats · D) It improves fuel economy — Explanation: “The front axle travels farther than the rear, and grippy ground does not let the tires slip to fix it.” | `bays/driveline/specs/inspections.js:19` | ✅ |  |  |
| DRV-Q-13 | Q4 [4wd-awd] “True or false: part-time 4WD should be used on slippery roads, not on dry pavement.” — A) True ✔ marked correct · B) False — Explanation: “Slippery surfaces let the tires slip enough to relieve the wind-up.” | `bays/driveline/specs/inspections.js:20` | ✅ |  |  |
| DRV-Q-14 | Q1 [final] “The speed variation of one U-joint is smallest when the joint angle is…” — A) Close to zero ✔ marked correct · B) Large · C) Exactly 45° · D) Reversed — Explanation: “A straight shaft has no variation.” | `bays/driveline/specs/inspections.js:23` | ✅ |  |  |
| DRV-Q-15 | Q2 [final] “Two U-joints with equal angles and aligned yokes give…” — A) A steady output speed ✔ marked correct · B) Double the variation · C) No rotation · D) Reverse rotation — Explanation: “The second joint undoes the first.” | `bays/driveline/specs/inspections.js:24` | ✅ |  |  |
| DRV-Q-16 | Q3 [final] “A final drive ratio increases torque by roughly…” — A) The ratio, for example 3.5× ✔ marked correct · B) Nothing · C) Ten times the rpm · D) A fixed 100 N·m — Explanation: “The ratio multiplies torque and divides speed.” | `bays/driveline/specs/inspections.js:25` | ✅ |  |  |
| DRV-Q-17 | Q4 [final] “A CV joint is designed to…” — A) Keep speed steady even when bent ✔ marked correct · B) Increase variation · C) Lock the wheels · D) Cool the axle — Explanation: “Constant-velocity joints are used on front-drive axles.” | `bays/driveline/specs/inspections.js:26` | ✅ |  |  |
| DRV-Q-18 | Q5 [final] “The differential carrier turns at…” — A) The average of the two wheel speeds ✔ marked correct · B) The faster wheel speed · C) The slower wheel speed · D) Zero — Explanation: “The spider gears let the two sides differ around that average.” | `bays/driveline/specs/inspections.js:27` | ✅ |  |  |
| DRV-Q-19 | Q6 [final] “The spider gears spin…” — A) Only when the wheels turn at different speeds ✔ marked correct · B) Always · C) Never · D) Only in reverse — Explanation: “On a straight road they ride along with the carrier.” | `bays/driveline/specs/inspections.js:28` | ✅ |  |  |
| DRV-Q-20 | Q7 [final] “A locker is best for…” — A) Low-grip off-road driving ✔ marked correct · B) Tight parking-lot turns on pavement · C) Highway cruising · D) Saving fuel — Explanation: “It forces both wheels to turn together for traction.” | `bays/driveline/specs/inspections.js:29` | ✅ |  |  |
| DRV-Q-21 | Q8 [final] “FWD stands for…” — A) Front-wheel drive ✔ marked correct · B) Four-wheel drive · C) Fast-wheel drive · D) Free-wheel drive — Explanation: “Only the front axle gets power.” | `bays/driveline/specs/inspections.js:30` | ✅ |  |  |
| DRV-Q-22 | Q9 [final] “AWD differs from part-time 4WD because it…” — A) Works on any surface by managing torque between axles ✔ marked correct · B) Needs the driver to lock a center differential · C) Has only two driven wheels · D) Has no differential — Explanation: “AWD systems let the axles turn at different speeds.” | `bays/driveline/specs/inspections.js:31` | ❌ Correct answer "Works on any surface" repeats the same overclaim; the real difference is that AWD lets the axles turn at different speeds (centre diff/clutch). → **Fix:** Change the answer to "Lets the axles turn at different speeds while managing torque between them". _[sev 1]_ |  |  |
| DRV-Q-23 | Q10 [final] “Driveline binding feels like…” — A) The vehicle hopping or resisting in tight turns ✔ marked correct · B) Smoother steering · C) A louder engine · D) Faster acceleration — Explanation: “Wind-up stores energy and releases it in jerks.” | `bays/driveline/specs/inspections.js:32` | ✅ |  |  |

## Safety callouts (2)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DRV-S-M1 | “MISSING: no safety note in the bay. Spinning driveshafts and axles entangle clothing and hair; never run a vehicle with a driven wheel off the ground unless the other wheels are chocked/stands are set (with an open differential, both wheels turn); a spinning tire can burst.” | `bays/driveline/stations/02-the-differential.html:14` | ❌ The station shows one-wheel-spinning scenes with no hazard note; the stuck-vehicle "spin one wheel" situation causes real injuries. → **Fix:** Add Safety callouts to Stations 1 and 2. _[sev 2]_ |  |  |
| DRV-S-M2 | “MISSING: do not test an AWD/4WD vehicle on a 2-wheel dynamometer or with only one axle spinning; support on stands, never a jack alone.” | `bays/driveline/stations/03-4wd-and-awd.html:14` | ⚠️ AWD lesson omits the standard shop warning. → **Fix:** Add to Station 3. _[sev 2]_ |  |  |

## Glossary (20)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DRV-G-01 | **driveline**: “Everything that carries power from the transmission to the wheels: driveshaft, joints, differential and axles.” | `bays/driveline/specs/glossary.js:3` | ✅ |  |  |
| DRV-G-02 | **driveshaft**: “A spinning tube that carries power from the transmission to the differential at the back (or front) axle.” | `bays/driveline/specs/glossary.js:4` | ✅ |  |  |
| DRV-G-03 | **u-joint**: “Universal joint. A cross-shaped joint that lets a shaft keep spinning even when it bends at an angle.” | `bays/driveline/specs/glossary.js:5` | ✅ |  |  |
| DRV-G-04 | **joint-angle**: “How far a universal joint is bent. Bigger angles make the speed vary more.” | `bays/driveline/specs/glossary.js:6` | ✅ |  |  |
| DRV-G-05 | **speed-variation**: “The output of a bent U-joint speeds up and slows down twice every turn even though the input turns steadily.” | `bays/driveline/specs/glossary.js:7` | ✅ |  |  |
| DRV-G-06 | **cv-joint**: “Constant-velocity joint. A joint design that keeps the output speed steady even when bent. Used on front-wheel-drive axles.” | `bays/driveline/specs/glossary.js:8` | ✅ |  |  |
| DRV-G-07 | **final-drive**: “The last gear reduction in the driveline: a pinion gear driving a ring gear in the differential. It multiplies torque and slows rotation.” | `bays/driveline/specs/glossary.js:9` | ✅ |  |  |
| DRV-G-08 | **ring-and-pinion**: “The pair of gears at the heart of the final drive. The small pinion turns the large ring gear and turns the power through 90 degrees.” | `bays/driveline/specs/glossary.js:10` | ✅ |  |  |
| DRV-G-09 | **differential**: “A gearbox between the two wheels on an axle that lets them turn at different speeds while both receive power.” | `bays/driveline/specs/glossary.js:11` | ✅ |  |  |
| DRV-G-10 | **spider-gears**: “Small gears inside the differential carrier. They spin only when the two wheels turn at different speeds.” | `bays/driveline/specs/glossary.js:12` | ✅ |  |  |
| DRV-G-11 | **carrier**: “The cage that holds the spider gears. The ring gear drives it, so it turns at the average speed of the two wheels.” | `bays/driveline/specs/glossary.js:13` | ✅ |  |  |
| DRV-G-12 | **open-differential**: “A differential that always splits torque equally. If one wheel has little grip, both wheels get only that little torque.” | `bays/driveline/specs/glossary.js:14` | ✅ |  |  |
| DRV-G-13 | **limited-slip**: “A differential that resists a big speed difference, so the wheel with more grip can still deliver torque.” | `bays/driveline/specs/glossary.js:15` | ✅ |  |  |
| DRV-G-14 | **locker**: “A differential that locks both wheels to turn at the same speed. Great for traction, but it makes tight turns on pavement scrub the tires.” | `bays/driveline/specs/glossary.js:16` | ✅ |  |  |
| DRV-G-15 | **torque-bias**: “How much more torque a limited-slip differential can send to the wheel with grip compared with the one without.” | `bays/driveline/specs/glossary.js:17` | ✅ |  |  |
| DRV-G-16 | **four-wheel-drive**: “4WD. A driveline that sends power to both axles. Part-time systems lock the front and rear together for off-road use.” | `bays/driveline/specs/glossary.js:18` | ✅ |  |  |
| DRV-G-17 | **all-wheel-drive**: “AWD. A driveline that sends power to all four wheels all the time, using a center differential or clutch that can shift torque as needed.” | `bays/driveline/specs/glossary.js:19` | ⚠️ "all the time" is not true of on-demand AWD (front-drive-based systems that engage a clutch when slip is detected). → **Fix:** "sends power to all four wheels, either all the time or when slip is detected". _[sev 5]_ |  |  |
| DRV-G-18 | **transfer-case**: “A gearbox on a 4WD vehicle that splits power between the front and rear driveshafts.” | `bays/driveline/specs/glossary.js:20` | ✅ |  |  |
| DRV-G-19 | **center-differential**: “A differential between the front and rear axles that lets them turn at different speeds in a turn.” | `bays/driveline/specs/glossary.js:21` | ✅ |  |  |
| DRV-G-20 | **binding**: “Driveline wind-up when front and rear axles are forced to turn together on grippy ground in a turn. It feels like the vehicle hopping or fighting you.” | `bays/driveline/specs/glossary.js:22` | ✅ |  |  |

## Worked-number checks (run against the real modules)

- One Cardan joint at 15°: output/input varies 0.966–1.035 (6.9 % p-p = formula 6.94 %) ✅. Two joints equal angle, aligned: 1.000 constant ✅. Two joints, phase 0 (twisted): 0.933–1.072 (13.9 %) ✅ doubles. Unequal angles 15/10: 3.9 % residual ✅.
- 100 km/h, r = 0.33 m: wheels 804 rpm; × 3.5 = 2813 rpm shaft ✅ (text rounds to 2,800).
- Turn R = 12 m, track 1.6, 10 m/s: inner 9.33, outer 10.67 m/s ✅. Axle mismatch R=5/12/60 m = 13.6/2.5/0.1 %. 4WD bind index R 12 m: pavement 2.25 (binds), snow 0.62 (fine) ✅ consistent with text.

