# Vehicle dynamics — review sheet (DYN)

**Live pages:** `/MechanicalLearning/bays/dynamics/index.html`  
`/MechanicalLearning/bays/dynamics/stations/01-weight-transfer.html`  
`/MechanicalLearning/bays/dynamics/stations/02-understeer-and-oversteer.html`  
`/MechanicalLearning/bays/dynamics/stations/03-sliding-tipping-and-stability-control.html`  
`/MechanicalLearning/bays/dynamics/stations/04-final-inspection.html`

**Items:** 138 (✅ 127 · ⚠️ 11 · ❌ 0). **Model assumptions:** Rigid-body weight transfer (ΔW = m a h / wheelbase or track), steady-state bicycle model with load-dependent cornering stiffness, static stability factor SSF = T/2h for rollover, ESC as a speed cap at 90 % of the limit.

How to mark: write ✅ (correct), ❌ (wrong), or ✏️ (needs edit) in the *Reviewer mark* column and a note if you like. The *Your check* column is the AI reviewer's opinion, not a ruling.

## Lesson claims (58)

### Station 1: Weight transfer

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DYN-L-01 | “Big idea The weight of a vehicle does not change when you brake or turn, but how it is shared between the tires does. Tires carrying more weight grip more, and tires carrying less grip less.” | `bays/dynamics/stations/01-weight-transfer.html:14` | ✅ |  |  |
| DYN-L-02 | “When you brake, the body pitches forward and weight transfers to the front tires. When you accelerate it moves to the rear, and in a turn it moves to the outside tires. The size of the transfer depends on how high the centre of gravity is, and how long the wheelbase and how wide the track are. A taller vehicle with a narrow track transfers more.” | `bays/dynamics/stations/01-weight-transfer.html:20` | ✅ |  |  |
| DYN-L-03 | “In a turn the sideways pull is the lateral acceleration, measured in g. The front and rear axles share the load transfer according to their roll stiffness, which the springs and anti-roll bars set. A stiffer front end takes more of it. Because a tire’s grip rises more slowly than its load (load sensitivity), shifting weight to one side costs a little total grip.” | `bays/dynamics/stations/01-weight-transfer.html:21` | ✅ |  |  |
| DYN-L-04 | “Try it: press Hard braking and watch the front tires gain and the rear tires lose weight. Then try Tall SUV, fast corner and look at the inside tires.” | `bays/dynamics/stations/01-weight-transfer.html:22` | ✅ |  |  |
| DYN-L-05 | “Weight moved to the front when braking = mass × deceleration × g × centre of gravity height ÷ wheelbase = 0 N.” | `bays/dynamics/stations/01-weight-transfer.html:28` | ✅ |  |  |
| DYN-L-06 | “Weight moved to the outside when cornering = mass × lateral acceleration × g × centre of gravity height ÷ track = 0 N. The tip-over limit is track ÷ (2 × height) = 0 g.” | `bays/dynamics/stations/01-weight-transfer.html:29` | ⚠️ Tip-over limit T/(2h) is for a rigid vehicle on a flat road. Suspension roll, tire deflection and load transfer shift the real tipping point to roughly 0.7–0.9 × SSF. Text says it elsewhere ("rigid") but not here. → **Fix:** Add "(for a rigid vehicle; real ones tip a little earlier)". _[sev 4]_ |  |  |
| DYN-L-07 | “Braking moves weight to the front, accelerating to the rear and cornering to the outside tires.” | `bays/dynamics/stations/01-weight-transfer.html:33` | ✅ |  |  |
| DYN-L-08 | “Transfer is proportional to the height of the centre of gravity, and smaller for a longer wheelbase and a wider track.” | `bays/dynamics/stations/01-weight-transfer.html:34` | ✅ |  |  |
| DYN-L-09 | “The tires with more load grip more, so changing the load changes the handling.” | `bays/dynamics/stations/01-weight-transfer.html:35` | ✅ |  |  |
| DYN-L-10 | “A tire that carries no load has left the ground and gives no grip.” | `bays/dynamics/stations/01-weight-transfer.html:36` | ✅ |  |  |

### Station 2: Understeer and oversteer

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DYN-L-11 | “Big idea Which end of the car loses grip first decides how it behaves at the limit. Front first is understeer and rear first is oversteer. Weight distribution, tire grip and what you do with the throttle all change the balance.” | `bays/dynamics/stations/02-understeer-and-oversteer.html:14` | ✅ |  |  |
| DYN-L-12 | “A tire needs a slip angle to make a sideways force. A car with understeer needs more steering as speed rises because its front tires work harder than its rear ones, and at the limit the front slides and the car runs wide. A car with oversteer needs less steering as speed rises, and at the limit the tail slides out. A balanced car is neutral. The understeer gradient puts a number on this.” | `bays/dynamics/stations/02-understeer-and-oversteer.html:20` | ✅ |  |  |
| DYN-L-13 | “A front-heavy car understeers, because the heavy front tires gain grip more slowly than their load. Worn or under-inflated tires at one end make that end give up first. Changing the load mid-corner changes the balance too: lifting off the throttle or braking moves weight to the front and unloads the rear, which causes lift-off oversteer.” | `bays/dynamics/stations/02-understeer-and-oversteer.html:21` | ✅ |  |  |
| DYN-L-14 | “Try it: choose Front-heavy family car and watch the car run wide. Then choose Worn rear tires, then Lifting off mid-corner. The friction circle from the Tires bay still applies: braking and cornering share the grip.” | `bays/dynamics/stations/02-understeer-and-oversteer.html:22` | ✅ |  |  |
| DYN-L-15 | “Steering angle needed = L ÷ R + K × lateral g, where L is the wheelbase, R is the radius and K is the understeer gradient: K = front load ÷ front stiffness − rear load ÷ rear stiffness.” | `bays/dynamics/stations/02-understeer-and-oversteer.html:28` | ✅ |  |  |
| DYN-L-16 | “Here K is 0° per g, lateral acceleration is 0 g and the steering needed is 0° instead of the neutral 0°.” | `bays/dynamics/stations/02-understeer-and-oversteer.html:29` | ✅ |  |  |
| DYN-L-17 | “Understeer: the front slides first and the car runs wide. Oversteer: the rear slides first and the tail swings out.” | `bays/dynamics/stations/02-understeer-and-oversteer.html:33` | ✅ |  |  |
| DYN-L-18 | “A front-heavy car understeers, and worn tires at one end make that end give up first.” | `bays/dynamics/stations/02-understeer-and-oversteer.html:34` | ✅ |  |  |
| DYN-L-19 | “Lifting off or braking in a corner moves weight forward and can cause oversteer.” | `bays/dynamics/stations/02-understeer-and-oversteer.html:35` | ✅ |  |  |
| DYN-L-20 | “Put the best tires on the rear, and slow down for corners: ease off smoothly.” | `bays/dynamics/stations/02-understeer-and-oversteer.html:36` | ✅ |  |  |

### Station 3: Sliding, tipping and stability control

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DYN-L-21 | “Big idea A vehicle in a turn either slides or tips, whichever limit comes first. The grip of the road sets one limit and the shape of the vehicle sets the other. Stability control can only help inside those limits.” | `bays/dynamics/stations/03-sliding-tipping-and-stability-control.html:14` | ✅ |  |  |
| DYN-L-22 | “In a turn the road must supply a sideways force, and the vehicle’s weight acts at the centre of gravity. The tires slide when the sideways g reaches the road’s grip (about 1 g on dry road, 0.1 g on ice). A vehicle tips when the sideways g reaches the static stability factor, the track divided by twice the height of the centre of gravity. A low sports car might not tip until 1.4 g or more. A tall van or loaded SUV ma…” | `bays/dynamics/stations/03-sliding-tipping-and-stability-control.html:20` | ✅ |  |  |
| DYN-L-23 | “If the slide limit comes first, the vehicle skids wide. That is the safer outcome. But if something trips it, like a curb or soft shoulder, the sliding tires suddenly find much more grip (tripping) and the vehicle can roll over. A heavy roof load raises the centre of gravity a lot and lowers the tip limit.” | `bays/dynamics/stations/03-sliding-tipping-and-stability-control.html:21` | ✅ |  |  |
| DYN-L-24 | “Electronic stability control compares the steering with the vehicle’s yaw rate and brakes individual wheels to correct a skid. It cannot change the grip of the road or the shape of the vehicle: it helps only inside the limit the tires and the road allow.” | `bays/dynamics/stations/03-sliding-tipping-and-stability-control.html:22` | ✅ |  |  |
| DYN-L-25 | “Try it: choose Tall SUV, fast bend, then Loaded SUV roof rack, then compare Sedan on a wet bend with Same bend with ESC.” | `bays/dynamics/stations/03-sliding-tipping-and-stability-control.html:23` | ✅ |  |  |
| DYN-L-26 | “Tip-over limit = track ÷ (2 × centre of gravity height) = 0 g. Slide limit = tire grip coefficient = 0 g. Cornering force = speed² ÷ (radius × g) = 0 g.” | `bays/dynamics/stations/03-sliding-tipping-and-stability-control.html:29` | ✅ |  |  |
| DYN-L-27 | “The fastest speed through this turn is √(smaller limit × g × radius) = 0 km/h.” | `bays/dynamics/stations/03-sliding-tipping-and-stability-control.html:30` | ✅ |  |  |
| DYN-L-28 | “A vehicle slides if the grip limit is lower than its tip limit, and tips if the tip limit is lower.” | `bays/dynamics/stations/03-sliding-tipping-and-stability-control.html:34` | ✅ |  |  |
| DYN-L-29 | “The tip limit is track ÷ (2 × centre of gravity height): tall, narrow vehicles and roof loads lower it.” | `bays/dynamics/stations/03-sliding-tipping-and-stability-control.html:35` | ✅ |  |  |
| DYN-L-30 | “Most rollovers happen when a sliding vehicle trips on a curb or soft ground.” | `bays/dynamics/stations/03-sliding-tipping-and-stability-control.html:36` | ⚠️ "Most rollovers happen when a sliding vehicle trips" ✓ (≈ 95 % of single-vehicle rollovers are tripped); the lesson never says a seat belt is the best injury protection. → **Fix:** Add seat-belt note (see safety gaps). _[sev 5]_ |  |  |
| DYN-L-31 | “ESC helps inside the grip limit but cannot create grip: speed is the main factor.” | `bays/dynamics/stations/03-sliding-tipping-and-stability-control.html:37` | ✅ |  |  |

### Station 4: Final inspection

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DYN-L-32 | “Big idea Show what you know. Ten questions from every station. Score 8 or more to pass and earn the badge on the bay overview.” | `bays/dynamics/stations/04-final-inspection.html:14` | ✅ |  |  |
| DYN-L-33 | “★ Passed inspection” | `bays/dynamics/stations/04-final-inspection.html:15` | ✅ |  |  |

### Vehicle Dynamics

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DYN-L-34 | “A vehicle is a moving mass held to the road by four small patches of rubber. Three short stations with interactive demos and a quick inspection (quiz) after each: how weight moves between the tires, why a car understeers or oversteers, and what makes a vehicle tip. It builds on the Tires, Suspension and Braking bays.” | `bays/dynamics/index.html:14` | ✅ |  |  |

### balance-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DYN-L-35 | “Both axles are well within their grip. The car follows the steering.” | `bays/dynamics/rigs/balance-rig.js:9` | ✅ |  |  |
| DYN-L-36 | “Close to the grip limit. A little more speed or steering and the tires will let go.” | `bays/dynamics/rigs/balance-rig.js:10` | ✅ |  |  |
| DYN-L-37 | “The front tires have reached their limit first. The car runs wide and turning the wheel more does not help. Ease off the throttle and reduce the steering a little.” | `bays/dynamics/rigs/balance-rig.js:11` | ✅ |  |  |
| DYN-L-38 | “The rear tires have reached their limit first. The tail swings out. Steer into the slide and ease off gently.” | `bays/dynamics/rigs/balance-rig.js:12` | ✅ |  |  |
| DYN-L-39 | “A car seen from above in a left-hand bend. A dashed line shows the path the driver aims for. A solid line shows the path the car actually follows, which is wider for understeer. Bars on the right show how much grip the front and rear tires are using.” | `bays/dynamics/rigs/balance-rig.js:16` | ✅ |  |  |
| DYN-L-40 | “This car needs double the neutral steering angle at about ${Math.round(vc)} km/h.” | `bays/dynamics/rigs/balance-rig.js:57` | ✅ |  |  |
| DYN-L-41 | “Above about ${Math.round(vk)} km/h an oversteering car becomes unstable.” | `bays/dynamics/rigs/balance-rig.js:57` | ✅ |  |  |
| DYN-L-42 | “Braking moves weight to the front, so the front tires gain grip and the rear tires lose it.” | `bays/dynamics/rigs/balance-rig.js:58` | ✅ |  |  |

### physics.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DYN-L-43 | “Moderate: tall for its width, so sudden moves matter” | `bays/dynamics/rigs/physics.js:30` | ✅ |  |  |
| DYN-L-44 | “Understeer: it needs more steering as the speed rises” | `bays/dynamics/rigs/physics.js:58` | ✅ |  |  |
| DYN-L-45 | “Oversteer: it needs less steering as the speed rises” | `bays/dynamics/rigs/physics.js:59` | ✅ |  |  |

### rollover-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DYN-L-46 | “The tires have grip to spare and the vehicle is nowhere near tipping.” | `bays/dynamics/rigs/rollover-rig.js:10` | ✅ |  |  |
| DYN-L-47 | “The road lets go before the vehicle can tip. It skids wide. This is the safer way to lose control, as long as nothing trips it.” | `bays/dynamics/rigs/rollover-rig.js:11` | ✅ |  |  |
| DYN-L-48 | “The vehicle would tip before the tires let go. On a grippy road it rolls onto its side.” | `bays/dynamics/rigs/rollover-rig.js:12` | ✅ |  |  |
| DYN-L-49 | “Stability control slows the vehicle by braking individual wheels so it stays just inside the limit.” | `bays/dynamics/rigs/rollover-rig.js:13` | ✅ |  |  |
| DYN-L-50 | “A vehicle seen from behind leaning in a turn. A bar compares the sideways g of the turn with the g at which the tires slide and the g at which the vehicle would tip.” | `bays/dynamics/rigs/rollover-rig.js:17` | ✅ |  |  |
| DYN-L-51 | “This is a grippy road, so the vehicle tips before the tires slide.” | `bays/dynamics/rigs/rollover-rig.js:52` | ✅ |  |  |
| DYN-L-52 | “The roof load raised the centre of gravity from ${v.h.toFixed(2)} m to ${h.toFixed(2)} m.” | `bays/dynamics/rigs/rollover-rig.js:53` | ✅ |  |  |

### transfer-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DYN-L-53 | “A car seen from above with a bar beside each tire showing how much load it carries. Arrows show the braking, accelerating or cornering force. Tires that lift off the road are outlined in red.” | `bays/dynamics/rigs/transfer-rig.js:10` | ✅ |  |  |
| DYN-L-54 | “Cornering ${Math.abs(st.ay).toFixed(1)} g toward the ${st.ay > 0 ? 'left' : 'right'}” | `bays/dynamics/rigs/transfer-rig.js:43` | ✅ |  |  |
| DYN-L-55 | “The car weighs 1,500 kg. Static loads are ${kg(P.axleLoadsN({ mass: 1500, frontPct: st.front }).front)} on the front axle and ${kg(P.axleLoadsN({ mass: 1500, frontPct: st.front }).rear)} on the rear.” | `bays/dynamics/rigs/transfer-rig.js:48` | ✅ |  |  |
| DYN-L-56 | “${st.ax < 0 ? 'Braking' : 'Accelerating'} at ${Math.abs(st.ax).toFixed(1)} g moves ${kg(Math.abs(w.longN))} ${st.ax < 0 ? 'to the front' : 'to the rear'}: m × a × h ÷ wheelbase.” | `bays/dynamics/rigs/transfer-rig.js:49` | ✅ |  |  |
| DYN-L-57 | “Cornering at ${Math.abs(st.ay).toFixed(1)} g moves ${kg(w.totalLateralN)} to the outside tires: m × a × h ÷ track.” | `bays/dynamics/rigs/transfer-rig.js:50` | ✅ |  |  |
| DYN-L-58 | “An inside tire has no load left. It is off the road and cannot give any grip.” | `bays/dynamics/rigs/transfer-rig.js:51` | ✅ |  |  |

## Formulas and constants (19)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DYN-F-01 | `G` — g = 9.81 m/s². | `bays/dynamics/rigs/physics.js:2` | ⚠️ g = 9.81 here, 9.80665 in other bays (≈ 0.03 %). Harmless but inconsistent. → **Fix:** Use 9.80665. _[sev 5]_ |  |  |
| DYN-F-02 | `clamp` — clamp helper. | `bays/dynamics/rigs/physics.js:3` | ✅ |  |  |
| DYN-F-03 | `SURFACES` — μ: dry 1.0, wet 0.7, snow 0.3, ice 0.1 (see flag on consistency). | `bays/dynamics/rigs/physics.js:4` | ⚠️ Dry μ = 1.0, ice 0.1, snow 0.3. Elsewhere on the site: dry 0.9 / wet 0.6 / ice 0.15 (brakes), pavement 0.9 / snow 0.25 (driveline). Same quantity, different numbers. → **Fix:** Pick one table of μ values (e.g. 0.9/0.6/0.3/0.1) and share it. _[sev 5]_ |  |  |
| DYN-F-04 | `axleLoadsN` — W_front = m g × f%, W_rear = m g (1 − f%). | `bays/dynamics/rigs/physics.js:8` | ✅ |  |  |
| DYN-F-05 | `longTransferN` — ΔW_long = m a h ÷ L (N). 1500 kg, 0.8 g, h = 0.55, L = 2.7 m → 2398 N (≈ 245 kg) ✓. | `bays/dynamics/rigs/physics.js:10` | ✅ |  |  |
| DYN-F-06 | `lateralTransferN` — ΔW_lat = m a_y h ÷ T (total from inner to outer). 0.8 g, T = 1.55 → 4177 N ✓. Ignores roll-centre height (geometric transfer) and unsprung mass. | `bays/dynamics/rigs/physics.js:12` | ✅ |  |  |
| DYN-F-07 | `wheelLoads` — Per-wheel load = static − long. transfer ± lateral share: front share = roll% (default 50–55 %), rear = rest, split equally left/right. Lets inside wheel go to zero (lift-off) ✓. | `bays/dynamics/rigs/physics.js:17` | ✅ |  |  |
| DYN-F-08 | `ssf` — SSF = T ÷ (2 h) ✓ standard definition (NHTSA). | `bays/dynamics/rigs/physics.js:26` | ✅ |  |  |
| DYN-F-09 | `stabilityBand` — Bands: ≥ 1.5 very stable, ≥ 1.3 good, ≥ 1.15 moderate, else low. The site’s own bands (NHTSA stars are 1.04/1.13/1.24/1.36 ⇒ different), fine for teaching. | `bays/dynamics/rigs/physics.js:27` | ✅ |  |  |
| DYN-F-10 | `cgWithLoad` — h_new = (m h + m_load h_load) ÷ (m + m_load) ✓ (e.g. 2000 kg SUV + 100 kg at 1.9 m → 0.833 m, SSF 1.03 → 0.96). | `bays/dynamics/rigs/physics.js:34` | ✅ |  |  |
| DYN-F-11 | `axleStiffness` — C_α,axle = grip × 15 × 4000^0.2 × W^0.8 (N/rad). 7.65 kN front → ≈ 1.0 × 10⁵ N/rad, plausible for an axle but a bit stiff for load-sensitivity exponent 0.8. | `bays/dynamics/rigs/physics.js:39` | ✅ |  |  |
| DYN-F-12 | `cornering` — Bicycle model: K = W_f/C_αf − W_r/C_αr; δ = L/R + K a_y; slip angles from lateral load. Grip use = a_y ÷ (μ ...) per axle. Linear tire, no aero, no steering ratio. | `bays/dynamics/rigs/physics.js:44` | ⚠️ Understeer gradient from this model is tiny: 52 % front gives +0.07 °/g and even 60 % front only +0.35 °/g. Real passenger cars understeer 1–4 °/g; so the lesson’s "front-heavy car understeers" effect is much weaker here than in practice. → **Fix:** Increase stiffness exponent or label "exaggerated/simplified". _[sev 4]_ |  |  |
| DYN-F-13 | `character` — Under if K > 0.3°/g, over if < −0.3°/g. | `bays/dynamics/rigs/physics.js:56` | ✅ |  |  |
| DYN-F-14 | `characteristicSpeedKmh` — V_char = √(L g ÷ K) ✓ (Gillespie). | `bays/dynamics/rigs/physics.js:63` | ✅ |  |  |
| DYN-F-15 | `criticalSpeedKmh` — V_crit = √(−L g ÷ K) ✓. | `bays/dynamics/rigs/physics.js:65` | ✅ |  |  |
| DYN-F-16 | `ROLL_GRADIENT_DEG_PER_G` — Roll gradient 4 °/g (car), 7 °/g (tall). Real 3–6 °/g cars, 6–9 °/g SUVs ✓. | `bays/dynamics/rigs/physics.js:68` | ✅ |  |  |
| DYN-F-17 | `cornerOutcome` — Slide limit = μ g, tip limit = SSF; outcome stable if a_y < 0.95·limit; ESC caps lateral g at 0.9 × limit. | `bays/dynamics/rigs/physics.js:70` | ✅ |  |  |
| DYN-F-18 | `rollAngleDeg` — Roll angle = a_y(g) × gradient. | `bays/dynamics/rigs/physics.js:76` | ✅ |  |  |
| DYN-F-19 | `maxCornerSpeedKmh` — V_max = √(min(μ, SSF) g R) ✓. | `bays/dynamics/rigs/physics.js:78` | ✅ |  |  |

## Defaults and presets (8)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DYN-D-02 | `const st = { surface: 'dry', speed: 70, radius: 100, front: 52, fg: 100, rg: 100, ax: 0 };` | `bays/dynamics/rigs/balance-rig.js:18` | ✅ Dry, 70 km/h, 100 m radius, 52 % front, balanced tires. |  |  |
| DYN-D-03 | `export const G = 9.81;` | `bays/dynamics/rigs/physics.js:2` | ⚠️ g = 9.81 vs 9.80665 elsewhere. → **Fix:** See reviewer note / adjust value. _[sev 4]_ |  |  |
| DYN-D-04 | `export const SURFACES = { dry: { name: 'Dry road', mu: 1.0 }, wet: { name: 'Wet road', mu: 0.7 }, snow: { name: 'Snow', mu: 0.3 }, ice: { name: 'Ice', mu: 0.1 } };` | `bays/dynamics/rigs/physics.js:4` | ⚠️ μ 1.0 / 0.7 / 0.3 / 0.1: dry high; inconsistent with other bays. → **Fix:** See reviewer note / adjust value. _[sev 4]_ |  |  |
| DYN-D-05 | `const C0 = 15, W_REF = 4000;` | `bays/dynamics/rigs/physics.js:37` | ✅ Stiffness constants (C0 = 15, W_ref = 4000 N) are fitted, not measured. |  |  |
| DYN-D-06 | `export const ROLL_GRADIENT_DEG_PER_G = { car: 4, tall: 7 };` | `bays/dynamics/rigs/physics.js:68` | ✅ 4 / 7 °/g. |  |  |
| DYN-D-07 | `const VEHICLES = { sports: { name: 'Low sports car', mass: 1400, h: 0.45, T: 1.55, body: 1.25 }, sedan: { name: 'Family sedan', mass: 1500, h: 0.55, T: 1.55, body: 1.45 }, suv: { name: 'Tall SUV', mass: 2000, h: 0.78, T: 1.6, body: 1.75 }, pickup: { name: 'Pickup truck', mass: 2200, h: 0.85, T: 1.7, body: 1.8 }, van: { name: 'T…` | `bays/dynamics/rigs/rollover-rig.js:8` | ✅ CG heights 0.45/0.55/0.78/0.85/1.0 m, track 1.55–1.7 m, giving SSF 1.72/1.41/1.03/1.00/0.85: realistic (NHTSA SUV 1.0–1.25, vans ≈ 0.9–1.0). |  |  |
| DYN-D-09 | `const st = { veh: 'sedan', surface: 'dry', speed: 70, radius: 100, roof: 0, esc: false };` | `bays/dynamics/rigs/rollover-rig.js:19` | ✅ Sedan, dry, 70 km/h, 100 m. |  |  |
| DYN-D-10 | `const st = { ax: 0, ay: 0, h: 0.55, L: 2.7, T: 1.55, front: 52, roll: 55 };` | `bays/dynamics/rigs/transfer-rig.js:12` | ✅ 1500 kg car, h 0.55 m, wheelbase 2.7 m, track 1.55 m, 52 % front, 55 % front roll share. Realistic. |  |  |

## Quizzes (inspections) (26)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DYN-Q-01 | Q1 [transfer] “When you brake hard, the weight of the car…” — A) Moves toward the front tires ✔ marked correct · B) Moves toward the rear tires · C) Stays the same on every tire · D) Leaves the car — Explanation: “The car pitches forward, so the front tires carry more and the rear tires carry less.” | `bays/dynamics/specs/inspections.js:4` | ✅ |  |  |
| DYN-Q-02 | Q2 [transfer] “Which change reduces weight transfer in a turn?” — A) A wider track or a lower centre of gravity ✔ marked correct · B) A taller body · C) A narrower track · D) A heavier roof rack — Explanation: “Transfer is proportional to the height of the centre of gravity divided by the track.” | `bays/dynamics/specs/inspections.js:5` | ✅ |  |  |
| DYN-Q-03 | Q3 [transfer] “In a left turn, which tires carry the most load?” — A) The right (outside) tires ✔ marked correct · B) The left (inside) tires · C) The front tires only · D) All four equally — Explanation: “Weight moves to the outside of the turn.” | `bays/dynamics/specs/inspections.js:6` | ✅ |  |  |
| DYN-Q-04 | Q4 [transfer] “A longer wheelbase makes weight transfer under braking…” — A) Smaller ✔ marked correct · B) Larger · C) No different · D) Impossible — Explanation: “The transfer is divided by the wheelbase.” | `bays/dynamics/specs/inspections.js:7` | ✅ |  |  |
| DYN-Q-05 | Q5 [transfer] “True or false: hard braking can lift the rear tires’ grip and make them easier to lock up.” — A) True ✔ marked correct · B) False — Explanation: “Less load on the rear means less grip, which is why brakes are set to give more force to the front.” | `bays/dynamics/specs/inspections.js:8` | ⚠️ Wording "lift the rear tires’ grip" is garbled (the rear tires lose load, so lose grip). → **Fix:** "…unload the rear tires and make them easier to lock". _[sev 5]_ |  |  |
| DYN-Q-06 | Q1 [balance] “Understeer means…” — A) The front tires slide first and the car runs wide ✔ marked correct · B) The rear tires slide first · C) The car turns tighter than you steer · D) The steering is too light — Explanation: “The front loses grip first, so the car does not turn as much as you asked.” | `bays/dynamics/specs/inspections.js:11` | ✅ |  |  |
| DYN-Q-07 | Q2 [balance] “What is the usual first action if a front-wheel-drive car understeers in a corner?” — A) Ease off the accelerator and reduce the steering a little ✔ marked correct · B) Add more throttle · C) Slam the brakes and add steering · D) Turn the wheel harder — Explanation: “Slowing down gives the front tires grip back. Adding steering or power makes it worse.” | `bays/dynamics/specs/inspections.js:12` | ✅ |  |  |
| DYN-Q-08 | Q3 [balance] “Lifting off the accelerator in a fast corner can cause…” — A) Lift-off oversteer, because weight moves to the front ✔ marked correct · B) More grip on the rear tires · C) Understeer only · D) No change at all — Explanation: “The rear tires lose load and grip, so the tail can step out.” | `bays/dynamics/specs/inspections.js:13` | ✅ |  |  |
| DYN-Q-09 | Q4 [balance] “Worn rear tires on an otherwise good car are most likely to cause…” — A) Oversteer ✔ marked correct · B) Understeer · C) No handling change · D) A stronger engine — Explanation: “Less rear grip makes the tail slide first. This is why the best tires go on the rear.” | `bays/dynamics/specs/inspections.js:14` | ✅ |  |  |
| DYN-Q-10 | Q5 [balance] “A front-heavy car with equal tires usually…” — A) Understeers ✔ marked correct · B) Oversteers · C) Is perfectly neutral · D) Cannot corner — Explanation: “The heavier front axle uses grip faster than the rear, because tires gain grip more slowly than load.” | `bays/dynamics/specs/inspections.js:15` | ✅ |  |  |
| DYN-Q-11 | Q6 [balance] “On ice, at the same speed and radius as on dry road, a car is…” — A) Far more likely to exceed the grip ✔ marked correct · B) About as safe · C) Safer · D) Unaffected — Explanation: “The grip limit is roughly a tenth, so the same turn needs ten times the grip share.” | `bays/dynamics/specs/inspections.js:16` | ✅ |  |  |
| DYN-Q-12 | Q1 [rollover] “A vehicle with a higher centre of gravity and a narrow track has a…” — A) Lower stability factor and tips more easily ✔ marked correct · B) Higher stability factor · C) Stronger engine · D) Better brakes — Explanation: “The static stability factor is track divided by twice the height of the centre of gravity.” | `bays/dynamics/specs/inspections.js:19` | ✅ |  |  |
| DYN-Q-13 | Q2 [rollover] “Why do most rollovers happen after a slide?” — A) The tires catch on a curb or soft ground and trip the vehicle ✔ marked correct · B) The tires melt · C) The engine stops · D) The road tilts — Explanation: “A sliding vehicle suddenly gets much more sideways grip when tripped.” | `bays/dynamics/specs/inspections.js:20` | ✅ |  |  |
| DYN-Q-14 | Q3 [rollover] “What does a heavy load on the roof rack do?” — A) Raises the centre of gravity and lowers stability ✔ marked correct · B) Lowers the centre of gravity · C) Has no effect · D) Increases grip — Explanation: “A weight that high shifts the centre of gravity up a lot.” | `bays/dynamics/specs/inspections.js:21` | ✅ |  |  |
| DYN-Q-15 | Q4 [rollover] “What does ESC do?” — A) Brakes individual wheels to bring a skidding vehicle back on course ✔ marked correct · B) Increases engine power · C) Turns the steering wheel for you · D) Makes the tires stickier — Explanation: “It compares the steering with the actual yaw and brakes a wheel to correct it.” | `bays/dynamics/specs/inspections.js:22` | ✅ |  |  |
| DYN-Q-16 | Q5 [rollover] “Can ESC change the laws of physics?” — A) No: it can only help within the grip the tires have ✔ marked correct · B) Yes: it can go round any corner · C) Yes: it makes ice grippy · D) It makes a car lighter — Explanation: “If the speed exceeds the grip it cannot save you, so slow down.” | `bays/dynamics/specs/inspections.js:23` | ✅ |  |  |
| DYN-Q-17 | Q1 [final] “Under hard acceleration, weight moves to the…” — A) Rear tires ✔ marked correct · B) Front tires · C) Left tires · D) Right tires — Explanation: “The nose lifts and the rear squats.” | `bays/dynamics/specs/inspections.js:26` | ✅ |  |  |
| DYN-Q-18 | Q2 [final] “Which has a bigger effect on cornering weight transfer?” — A) Centre of gravity height and track ✔ marked correct · B) Paint colour · C) Tire brand · D) Radio — Explanation: “They set the transfer through height divided by track.” | `bays/dynamics/specs/inspections.js:27` | ✅ |  |  |
| DYN-Q-19 | Q3 [final] “When the inside tire carries almost no load in a hard corner, it…” — A) Is about to lift off the ground ✔ marked correct · B) Grips better · C) Has more load than before · D) Needs more air — Explanation: “A load of zero means it is no longer pressing on the road.” | `bays/dynamics/specs/inspections.js:28` | ✅ |  |  |
| DYN-Q-20 | Q4 [final] “A neutral car is one where…” — A) Front and rear tires reach their grip limits together ✔ marked correct · B) The steering is light · C) The engine is in the middle · D) There are no tires — Explanation: “That is the balanced case.” | `bays/dynamics/specs/inspections.js:29` | ✅ |  |  |
| DYN-Q-21 | Q5 [final] “Which handling problem is most dangerous to the average driver?” — A) Sudden oversteer ✔ marked correct · B) Mild understeer · C) Heavy steering · D) Noisy tires — Explanation: “A tail slide needs quick, correct steering, which is harder than lifting off in understeer.” | `bays/dynamics/specs/inspections.js:30` | ✅ |  |  |
| DYN-Q-22 | Q6 [final] “Where should the better tires go on an axle-mismatched car?” — A) On the rear ✔ marked correct · B) On the front · C) On the spare · D) On the roof — Explanation: “The rear tires need to keep their grip so that the car understeers rather than oversteers.” | `bays/dynamics/specs/inspections.js:31` | ✅ |  |  |
| DYN-Q-23 | Q7 [final] “If the road is wet, you should…” — A) Slow down: the available grip is lower ✔ marked correct · B) Go as fast as on a dry road · C) Brake harder in a corner · D) Turn off the lights — Explanation: “The same turn uses more of the grip.” | `bays/dynamics/specs/inspections.js:32` | ✅ |  |  |
| DYN-Q-24 | Q8 [final] “The static stability factor of a vehicle is…” — A) Track ÷ (2 × centre of gravity height) ✔ marked correct · B) Mass ÷ speed · C) Engine power ÷ weight · D) Tire width ÷ rim size — Explanation: “Higher means more stable.” | `bays/dynamics/specs/inspections.js:33` | ✅ |  |  |
| DYN-Q-25 | Q9 [final] “On a high-grip road, which type of vehicle is more likely to tip than slide?” — A) A tall, narrow SUV or van ✔ marked correct · B) A low sports car · C) A low sedan · D) A bicycle — Explanation: “Its tip limit is lower than the grip limit.” | `bays/dynamics/specs/inspections.js:34` | ⚠️ In the rig and in real life an SUV (SSF 1.0–1.1) on dry asphalt (μ 0.8–1.0) slides first, as the simulation shows (SUV and pickup "slide", only the tall van tips at 0.85). The marked answer "tall narrow SUV or van" therefore contradicts the rig for the SUV. → **Fix:** Change to "A tall, narrow van (or a heavily roof-loaded SUV)" or lower the sim’s dry μ. _[sev 4]_ |  |  |
| DYN-Q-26 | Q10 [final] “The best protection against rollover is…” — A) Slowing down before the turn and keeping loads low ✔ marked correct · B) Carrying a heavy roof load · C) Turning off ESC · D) Over-inflating the tires — Explanation: “Speed is the main factor, and a low load helps.” | `bays/dynamics/specs/inspections.js:35` | ✅ |  |  |

## Safety callouts (5)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DYN-S-01 | “Safety: the more weight on a tire, the more grip it has. Hard braking in a corner moves weight forward and can unload the rear tires. Brake before the corner, not in it.” | `bays/dynamics/stations/01-weight-transfer.html:23` | ✅ |  |  |
| DYN-S-02 | “Safety: put the best tires on the rear axle, so that a loss of grip becomes understeer, which is easier to recover from. In a skid, look where you want to go, ease off the pedals smoothly and steer smoothly.” | `bays/dynamics/stations/02-understeer-and-oversteer.html:23` | ✅ |  |  |
| DYN-S-03 | “Safety: slow down before the turn. Keep heavy loads low and inside the vehicle, and keep tire pressures right. Do not rely on ESC to make up for too much speed. If a tire drops onto the shoulder, ease off the throttle and steer back gently rather than yanking the wheel.” | `bays/dynamics/stations/03-sliding-tipping-and-stability-control.html:24` | ✅ |  |  |
| DYN-S-M1 | “MISSING: seat belts. Unbelted occupants account for most rollover fatalities; the rollover station never mentions belts.” | `bays/dynamics/stations/03-sliding-tipping-and-stability-control.html:24` | ⚠️ Best injury protection in a rollover is the seat belt. → **Fix:** One line in Station 3 safety callout. _[sev 2]_ |  |  |
| DYN-S-M2 | “MISSING: roof racks have a maker’s maximum roof load (typically 50–100 kg); exceeding it raises the centre of gravity and can damage the roof.” | `bays/dynamics/stations/03-sliding-tipping-and-stability-control.html:24` | ⚠️ Station says "keep heavy loads low" but gives no limit. → **Fix:** Add "check the maker’s roof-load limit". _[sev 2]_ |  |  |

## Glossary (22)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| DYN-G-01 | **weight-transfer**: “The shifting of the vehicle’s weight between the tires when you brake, accelerate or turn. The total weight does not change, only how it is shared.” | `bays/dynamics/specs/glossary.js:3` | ✅ |  |  |
| DYN-G-02 | **centre-of-gravity**: “The point where all the vehicle’s weight can be thought of as acting. The higher it is, the more weight transfers.” | `bays/dynamics/specs/glossary.js:4` | ✅ |  |  |
| DYN-G-03 | **wheelbase**: “The distance between the front and rear axles. A longer wheelbase reduces weight transfer forwards and backwards.” | `bays/dynamics/specs/glossary.js:5` | ✅ |  |  |
| DYN-G-04 | **track**: “The distance between the left and right wheels on an axle. A wider track reduces weight transfer in turns.” | `bays/dynamics/specs/glossary.js:6` | ✅ |  |  |
| DYN-G-05 | **lateral-acceleration**: “Sideways acceleration in a turn, measured in g. At 1 g you feel pushed sideways with a force equal to your weight.” | `bays/dynamics/specs/glossary.js:7` | ✅ |  |  |
| DYN-G-06 | **roll-stiffness**: “How strongly the springs and anti-roll bars resist the car leaning in a turn. The axle with more roll stiffness takes more of the load transfer.” | `bays/dynamics/specs/glossary.js:8` | ✅ |  |  |
| DYN-G-07 | **anti-roll-bar**: “A bar linking the left and right wheels on an axle that resists body lean in corners.” | `bays/dynamics/specs/glossary.js:9` | ✅ |  |  |
| DYN-G-08 | **load-sensitivity**: “A tire’s grip rises more slowly than the load on it. Shifting weight onto the outside tires costs a little total grip, because the outside tires cannot make up for what the inside tires lose.” | `bays/dynamics/specs/glossary.js:10` | ✅ |  |  |
| DYN-G-09 | **understeer**: “When the front tires lose grip first and the car runs wide in a turn. You need to add steering as speed rises.” | `bays/dynamics/specs/glossary.js:11` | ✅ |  |  |
| DYN-G-10 | **oversteer**: “When the rear tires lose grip first and the tail swings out. You need to take off steering, which is a drift or a spin if it gets large.” | `bays/dynamics/specs/glossary.js:12` | ✅ |  |  |
| DYN-G-11 | **neutral-steer**: “A balanced car whose front and rear tires reach their grip limits at the same time.” | `bays/dynamics/specs/glossary.js:13` | ✅ |  |  |
| DYN-G-12 | **slip-angle**: “The angle between the way a tire is pointing and the way it is actually moving. A tire needs a slip angle to make a sideways force.” | `bays/dynamics/specs/glossary.js:14` | ✅ |  |  |
| DYN-G-13 | **cornering-stiffness**: “How much sideways force a tire gives for each degree of slip angle.” | `bays/dynamics/specs/glossary.js:15` | ✅ |  |  |
| DYN-G-14 | **understeer-gradient**: “How much extra steering a car needs for each g of lateral acceleration. Positive means understeer, negative means oversteer.” | `bays/dynamics/specs/glossary.js:16` | ✅ |  |  |
| DYN-G-15 | **lift-off-oversteer**: “When lifting off the accelerator or braking in a corner moves weight forward, unloading the rear tires so the tail slides.” | `bays/dynamics/specs/glossary.js:17` | ✅ |  |  |
| DYN-G-16 | **friction-circle**: “The idea that a tire has one total amount of grip to share between braking, accelerating and turning.” | `bays/dynamics/specs/glossary.js:18` | ✅ |  |  |
| DYN-G-17 | **rollover**: “When a vehicle tips over onto its side or roof. It usually happens when the tires grip but something, such as a curb, soft ground or a sudden swerve, trips the vehicle.” | `bays/dynamics/specs/glossary.js:19` | ✅ |  |  |
| DYN-G-18 | **static-stability-factor**: “The track divided by twice the height of the centre of gravity. A higher number is more stable. It is the sideways g at which a rigid vehicle starts to tip.” | `bays/dynamics/specs/glossary.js:20` | ✅ |  |  |
| DYN-G-19 | **tripping**: “When a sliding vehicle’s tires catch on a curb, soft shoulder or rough ground, and the sideways grip suddenly becomes large enough to tip it over.” | `bays/dynamics/specs/glossary.js:21` | ✅ |  |  |
| DYN-G-20 | **esc**: “Electronic stability control. It uses sensors to detect a skid and brakes individual wheels (and cuts power) to bring the vehicle back under control.” | `bays/dynamics/specs/glossary.js:22` | ✅ |  |  |
| DYN-G-21 | **yaw-rate**: “How fast the vehicle is turning about a vertical axis. ESC compares it with what the driver is steering for.” | `bays/dynamics/specs/glossary.js:23` | ✅ |  |  |
| DYN-G-22 | **roof-load**: “Weight carried on a roof rack. It raises the centre of gravity a lot.” | `bays/dynamics/specs/glossary.js:24` | ✅ |  |  |

## Worked-number checks (run against the real modules)

- SSF: sports 1.72, sedan 1.41, SUV 1.03, pickup 1.00, van 0.85. At μ = 1.0 and 110 km/h on 100 m radius: sports/sedan/SUV/pickup "slide", only van "tips" – the SUV does not tip on dry in the rig (see DYN-Q-25).
- Roof load: 2000 kg SUV, +100 kg at 1.9 m → CG 0.78 → 0.833 m; SSF 1.03 → 0.96 ✅.
- Cornering at 70 km/h, R = 100 m (0.385 g): K = −0.17 / +0.07 / +0.35 °/g for 45 / 52 / 60 % front. Real cars +1 to +4 °/g.
- Braking at 0.8 g transfers 2.4 kN (≈ 245 kg) to the front ✅; cornering 0.8 g moves 4.2 kN to the outside ✅.

