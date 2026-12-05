# Suspension — review sheet (SUS)

**Live pages:** `/MechanicalLearning/bays/suspension/index.html`  
`/MechanicalLearning/bays/suspension/stations/01-springs-and-shocks.html`  
`/MechanicalLearning/bays/suspension/stations/02-alignment.html`  
`/MechanicalLearning/bays/suspension/stations/03-steering-systems.html`  
`/MechanicalLearning/bays/suspension/stations/04-final-inspection.html`

**Items:** 163 (✅ 152 · ⚠️ 10 · ❌ 1). **Model assumptions:** Quarter-car mass-spring-damper (single degree of freedom, tire stiffness and unsprung mass ignored); invented wear/pull heuristics for alignment; kinematic rack-and-pinion and bicycle-model turning radius; assist fractions chosen by hand.

How to mark: write ✅ (correct), ❌ (wrong), or ✏️ (needs edit) in the *Reviewer mark* column and a note if you like. The *Your check* column is the AI reviewer's opinion, not a ruling.

## Lesson claims (63)

### Station 1: Springs and shocks

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SUS-L-01 | “Big idea A spring holds the car up and soaks up bumps. A shock absorber stops the spring bouncing. The two work together to keep the ride calm and the tire on the road.” | `bays/suspension/stations/01-springs-and-shocks.html:14` | ✅ |  |  |
| SUS-L-02 | “When a wheel hits a bump it moves up fast. The spring squashes so the car body does not have to jump with it. A stiffer spring (higher spring rate) squashes less and bounces faster.” | `bays/suspension/stations/01-springs-and-shocks.html:20` | ✅ |  |  |
| SUS-L-03 | “A spring alone would keep bouncing for a long time, like a pogo stick. The shock absorber pushes oil through small holes to provide damping, which removes the bounce energy as heat. The right amount, shown by the damping ratio, lets the body overshoot a little and then settle fast.” | `bays/suspension/stations/01-springs-and-shocks.html:21` | ✅ |  |  |
| SUS-L-04 | “The heavy body is the sprung mass. The wheel and tire are unsprung mass. How fast the body bounces on its own is its natural frequency.” | `bays/suspension/stations/01-springs-and-shocks.html:22` | ✅ |  |  |
| SUS-L-05 | “Try it: press Hit a curb, then make the damping very low and very high and see how the black body line follows the road line.” | `bays/suspension/stations/01-springs-and-shocks.html:23` | ✅ |  |  |
| SUS-L-06 | “Natural frequency f = (1 ÷ 2π) × √(k ÷ m) = (1 ÷ 2π) × √(0 ÷ 0) = 0 Hz” | `bays/suspension/stations/01-springs-and-shocks.html:29` | ✅ |  |  |
| SUS-L-07 | “Damping ratio ζ = c ÷ (2 × √(k × m)) = 0 ÷ (2 × √(0 × 0)) = 0” | `bays/suspension/stations/01-springs-and-shocks.html:30` | ✅ |  |  |
| SUS-L-08 | “Spring rate k is in newtons per metre (N/mm × 1000), mass m in kilograms and damping c in N·s/m.” | `bays/suspension/stations/01-springs-and-shocks.html:31` | ✅ |  |  |
| SUS-L-09 | “The spring holds the car up and absorbs bumps. The shock absorber stops the bouncing.” | `bays/suspension/stations/01-springs-and-shocks.html:35` | ✅ |  |  |
| SUS-L-10 | “A stiffer spring raises the bounce frequency.” | `bays/suspension/stations/01-springs-and-shocks.html:36` | ✅ |  |  |
| SUS-L-11 | “Too little damping is bouncy. Too much damping is harsh.” | `bays/suspension/stations/01-springs-and-shocks.html:37` | ✅ |  |  |
| SUS-L-12 | “Lighter unsprung mass lets the tire follow the road better.” | `bays/suspension/stations/01-springs-and-shocks.html:38` | ⚠️ Claim is right but the simulator has no unsprung mass or tire stiffness (single-degree-of-freedom model), so learners cannot see it. → **Fix:** Note on the page or extend the model. _[sev 5]_ |  |  |

### Station 2: Wheel alignment

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SUS-L-13 | “Big idea Alignment is three small angles: camber, caster and toe. If they are off, tires wear out early and the car may pull to one side.” | `bays/suspension/stations/02-alignment.html:14` | ✅ |  |  |
| SUS-L-14 | “Camber is the tilt of the wheel seen from the front. Too much tilt loads one edge of the tire and wears it faster.” | `bays/suspension/stations/02-alignment.html:20` | ✅ |  |  |
| SUS-L-15 | “Caster is the tilt of the steering pivot seen from the side. Like a shopping trolley wheel, it makes the wheels trail behind their pivot and return to straight. The car pulls toward the side with less caster.” | `bays/suspension/stations/02-alignment.html:21` | ✅ |  |  |
| SUS-L-16 | “Toe is whether the fronts of the wheels point slightly together (toe-in) or apart (toe-out) seen from above. If toe is off, the tires scrub sideways and wear with feathering.” | `bays/suspension/stations/02-alignment.html:22` | ✅ |  |  |
| SUS-L-17 | “Correct alignment keeps the car straight and the tire wear even. A car pulls toward the side with more positive camber. Hitting a curb or driving over a pothole can knock the alignment out.” | `bays/suspension/stations/02-alignment.html:23` | ✅ |  |  |
| SUS-L-18 | “Try it: press the presets, then adjust the sliders and watch the wear bars and the symptoms.” | `bays/suspension/stations/02-alignment.html:24` | ✅ |  |  |
| SUS-L-19 | “Car pulls toward the side with the larger value of: (left camber − right camber) × 0.5 + (right caster − left caster) × 0.3. This model gives 0.” | `bays/suspension/stations/02-alignment.html:30` | ✅ |  |  |
| SUS-L-20 | “Tire life ≈ 100% × e(−0.3 × camber − 1.8 × toe) using the worse wheel: 0%.” | `bays/suspension/stations/02-alignment.html:31` | ⚠️ Tire-life formula 100 % × e^(−0.3·camber − 1.8·toe) is invented. It says 0.5° of toe costs ≈ 60 % of tire life and 1° of camber ≈ 26 %. Published rules of thumb (e.g. 1/8 in toe error ≈ 50 % wear) are of the same order for toe but camber effect is usually smaller. → **Fix:** Label "illustrative model, not a measured wear law". _[sev 4]_ |  |  |
| SUS-L-21 | “Camber is the wheel’s tilt from the front, caster is the pivot’s tilt from the side, toe is the angle from above.” | `bays/suspension/stations/02-alignment.html:35` | ✅ |  |  |
| SUS-L-22 | “Wear on one edge usually means camber. Feathered wear usually means toe.” | `bays/suspension/stations/02-alignment.html:36` | ✅ |  |  |
| SUS-L-23 | “The car pulls toward the side with more positive camber or less caster.” | `bays/suspension/stations/02-alignment.html:37` | ⚠️ "pulls toward the side with more positive camber or less caster" ✓ standard rule; ok but omits tire conicity/brake drag and toe. → **Fix:** Optional. _[sev 5]_ |  |  |
| SUS-L-24 | “A pothole or curb can throw the alignment out.” | `bays/suspension/stations/02-alignment.html:38` | ✅ |  |  |

### Station 3: Steering systems

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SUS-L-25 | “Big idea A small gear (the pinion) slides a toothed bar (the rack) to turn the wheels. Power steering adds hydraulic or electric help so it is light to turn.” | `bays/suspension/stations/03-steering-systems.html:14` | ✅ |  |  |
| SUS-L-26 | “In a rack-and-pinion system the steering wheel turns a small gear, the pinion. The pinion slides a toothed bar, the rack, sideways. Tie rods at each end push and pull the wheels.” | `bays/suspension/stations/03-steering-systems.html:20` | ✅ |  |  |
| SUS-L-27 | “The steering ratio says how far you turn the wheel for each degree the road wheels turn. A ratio of 16:1 needs about three turns lock to lock. Turning the wheels more gives a smaller turning radius.” | `bays/suspension/stations/03-steering-systems.html:21` | ⚠️ "A ratio of 16:1 needs about three turns lock to lock" ✓ (3.1 turns at 35°); real lock-to-lock 2.5–3.5 turns. Fine. → **Fix:** No change. _[sev 5]_ |  |  |
| SUS-L-28 | “Power steering adds force. Hydraulic assist uses an engine-driven pump and fluid pressure on a piston in the rack, just like the circuit in the Hydraulics bay. Electric assist uses an electric motor and a computer, which can reduce the help at higher speeds.” | `bays/suspension/stations/03-steering-systems.html:22` | ✅ |  |  |
| SUS-L-29 | “Try it: on the first tab, turn the wheel and change the ratio. On the second tab, switch the type, change the speed, and turn off the power.” | `bays/suspension/stations/03-steering-systems.html:23` | ✅ |  |  |
| SUS-L-30 | “Road wheel angle = steering wheel angle ÷ ratio. Rack travel ≈ pinion radius × angle in radians (about 8 mm of rack per radian of pinion).” | `bays/suspension/stations/03-steering-systems.html:28` | ✅ |  |  |
| SUS-L-31 | “Turning radius R = wheelbase ÷ tan(road wheel angle) = 2.7 m ÷ tan(0°) = 0” | `bays/suspension/stations/03-steering-systems.html:29` | ✅ |  |  |
| SUS-L-32 | “Lock to lock turns = 2 × ratio × 35° ÷ 360° = 0 turns” | `bays/suspension/stations/03-steering-systems.html:30` | ✅ |  |  |
| SUS-L-33 | “A rack-and-pinion turns steering wheel rotation into sideways rack movement.” | `bays/suspension/stations/03-steering-systems.html:34` | ✅ |  |  |
| SUS-L-34 | “The steering ratio sets how quick or slow the steering feels.” | `bays/suspension/stations/03-steering-systems.html:35` | ✅ |  |  |
| SUS-L-35 | “More road wheel angle means a tighter turning circle.” | `bays/suspension/stations/03-steering-systems.html:36` | ✅ |  |  |
| SUS-L-36 | “Hydraulic assist needs the engine running. Electric assist is tuned by speed.” | `bays/suspension/stations/03-steering-systems.html:37` | ✅ |  |  |

### Station 4: Final inspection

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SUS-L-37 | “Big idea Show what you know. Ten questions from every station. Score 8 or more to pass and earn the badge on the bay overview.” | `bays/suspension/stations/04-final-inspection.html:14` | ✅ |  |  |
| SUS-L-38 | “★ Passed inspection” | `bays/suspension/stations/04-final-inspection.html:15` | ✅ |  |  |

### Suspension & Steering

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SUS-L-39 | “Springs and shocks keep the tires on the road and the ride smooth, alignment keeps the car going straight, and the steering gear turns the wheels. Three short stations with interactive demos and a quick inspection (quiz) after each. Power steering uses hydraulics, so the Hydraulics bay is a good partner to this one.” | `bays/suspension/index.html:14` | ✅ |  |  |

### alignment-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SUS-L-40 | “Four small diagrams: the front wheels showing camber, the wear across each tire tread, a top view of the wheels showing toe, and a side view of the steering pivot lines showing caster. Angles are exaggerated.” | `bays/suspension/rigs/alignment-rig.js:11` | ✅ |  |  |
| SUS-L-41 | “${Math.round((P.selfCentering(st.casL) + P.selfCentering(st.casR)) * 50)}% (caster)” | `bays/suspension/rigs/alignment-rig.js:67` | ✅ |  |  |
| SUS-L-42 | “Toe is off, so the tires scrub sideways as they roll. The tread blocks become feathered and the tires wear out quickly.” | `bays/suspension/rigs/alignment-rig.js:71` | ✅ |  |  |
| SUS-L-43 | “Everything is close to factory settings. The car tracks straight and the tires wear evenly.” | `bays/suspension/rigs/alignment-rig.js:72` | ✅ |  |  |

### ride-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SUS-L-44 | “Side view of one corner of a car: a wheel, a coil spring and a shock absorber holding up the car body. Below it, a chart plots the road height (dashed) and the body height (solid) over four seconds after the wheel hits a curb or drops into a pothole.” | `bays/suspension/rigs/ride-rig.js:16` | ✅ |  |  |
| SUS-L-45 | “Click or tab to the spring, shock absorber, tire or body in the diagram to learn about it.” | `bays/suspension/rigs/ride-rig.js:35` | ✅ |  |  |
| SUS-L-46 | “Road (dashed) and car body (solid) height over time” | `bays/suspension/rigs/ride-rig.js:68` | ✅ |  |  |
| SUS-L-47 | “Very little damping. The body keeps bouncing up and down after the bump, like a car with worn shocks.” | `bays/suspension/rigs/ride-rig.js:82` | ✅ |  |  |
| SUS-L-48 | “A good balance: the body overshoots a little, then settles quickly. This is what most cars aim for.” | `bays/suspension/rigs/ride-rig.js:83` | ✅ |  |  |
| SUS-L-49 | “Firm damping: little bounce, but sharp bumps pass more of their jolt into the body.” | `bays/suspension/rigs/ride-rig.js:84` | ✅ |  |  |
| SUS-L-50 | “Very heavy damping. The body barely bounces but feels harsh over bumps, and the wheel can struggle to follow the road.” | `bays/suspension/rigs/ride-rig.js:85` | ✅ |  |  |

### steering-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SUS-L-51 | “Top view of rack-and-pinion steering. The steering wheel turns a small pinion gear, which slides a toothed rack sideways. Tie rods push and pull the front wheels so they turn.” | `bays/suspension/rigs/steering-rig.js:16` | ✅ |  |  |
| SUS-L-52 | “${Math.abs(v)} degrees to the ${v < 0 ? 'left' : 'right'}” | `bays/suspension/rigs/steering-rig.js:18` | ✅ |  |  |
| SUS-L-53 | “At a ratio of ${st.ratio.toFixed(1)}:1, turning the steering wheel ${Math.abs(st.hw)}° turns the road wheels ${Math.abs(road).toFixed(1)}°. A lower ratio is quicker (sporty, needs fewer turns), a higher ratio is slower but lighter and calmer. This car needs ${P.turnsLockToLock(st.ratio).toFixed(1)} turns lock to lock.” | `bays/suspension/rigs/steering-rig.js:40` | ✅ |  |  |
| SUS-L-54 | “Power steering layout showing the steering wheel, rack, and either a belt-driven hydraulic pump with hoses or an electric motor, plus a bar showing how much effort it takes to turn the wheel.” | `bays/suspension/rigs/steering-rig.js:50` | ✅ |  |  |
| SUS-L-55 | “Hydraulic power steering is a small open-center hydraulic circuit like the one in <a href="../../hydraulics/stations/03-the-circuit.html">Hydraulics, station 3</a>.” | `bays/suspension/rigs/steering-rig.js:61` | ✅ |  |  |
| SUS-L-56 | “No assist: all the effort comes from your arms. It is heaviest when parked, because the tires grip and scrub on the road.” | `bays/suspension/rigs/steering-rig.js:79` | ✅ |  |  |
| SUS-L-57 | “${st.type === 'hydraulic' ? 'The engine is off, so the pump is not turning and there is no hydraulic pressure.' : 'The assist motor has no power.'} The steering still works because the wheel is connected to the rack, but it is as heavy as a manual system. This is why steering gets very heavy if the engine stalls.” | `bays/suspension/rigs/steering-rig.js:80` | ✅ |  |  |
| SUS-L-58 | “The engine-driven pump sends pressure to one side of a piston on the rack, so the fluid does most of the pushing. Help is strong when parking.” | `bays/suspension/rigs/steering-rig.js:81` | ✅ |  |  |
| SUS-L-59 | “An electric motor adds torque. The computer reduces the help as speed rises, so the steering feels light for parking and steadier on the highway.” | `bays/suspension/rigs/steering-rig.js:82` | ✅ |  |  |

### parts panel

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SUS-L-60 | “PART Coil spring: does: Holds the car up and squashes when the wheel hits a bump, then pushes back out. A stiffer spring (higher spring rate) squashes less. \| analogy: Like the spring in a pogo stick. \| if it fails: A broken or sagging spring makes the car sit low, clunk over bumps and change its alignment.” | `bays/suspension/specs/parts.js:3` | ✅ |  |  |
| SUS-L-61 | “PART Shock absorber (damper): does: Slows the spring down by forcing oil through tiny holes, so the car settles after a bump instead of bouncing. \| analogy: Like pushing a spoon through honey: it moves, but the honey fights back. \| if it fails: A worn shock leaks oil and the car keeps bouncing after bumps and takes longer to stop.” | `bays/suspension/specs/parts.js:6` | ✅ |  |  |
| SUS-L-62 | “PART Tire: does: Follows the road surface and is the only part that touches it. It is also a little springy. \| analogy: Like a small soft cushion under the wheel. \| if it fails: Low or worn tires bounce, grip less and wear unevenly.” | `bays/suspension/specs/parts.js:9` | ✅ |  |  |
| SUS-L-63 | “PART Car body (sprung mass): does: Everything the spring holds up. Good suspension keeps this part calm while the wheel moves up and down under it. \| analogy: Like a cup of coffee you want to carry smoothly while walking over bumps. \| if it fails: An overloaded car sits lower and uses up its spring travel.” | `bays/suspension/specs/parts.js:12` | ✅ |  |  |

## Formulas and constants (31)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SUS-F-01 | `G` — g = 9.80665. | `bays/suspension/rigs/physics.js:2` | ✅ |  |  |
| SUS-F-02 | `springForce` — F = k x ✓. | `bays/suspension/rigs/physics.js:5` | ✅ |  |  |
| SUS-F-03 | `staticSag` — Static sag = m g ÷ k: 400 kg, 25 N/mm → 157 mm ✓ (real wheel travel 150–250 mm). | `bays/suspension/rigs/physics.js:7` | ✅ |  |  |
| SUS-F-04 | `naturalFreqRad` — ω_n = √(k/m) ✓. | `bays/suspension/rigs/physics.js:8` | ✅ |  |  |
| SUS-F-05 | `naturalFreqHz` — f_n = ω_n/2π: 25 N/mm, 400 kg → 1.26 Hz ✓ (typical body 1.0–1.5 Hz). | `bays/suspension/rigs/physics.js:9` | ✅ |  |  |
| SUS-F-06 | `criticalDamping` — c_crit = 2 √(k m) ✓. | `bays/suspension/rigs/physics.js:10` | ✅ |  |  |
| SUS-F-07 | `dampingRatio` — ζ = c ÷ (2√(k m)) ✓: 2200 N·s/m → 0.35 ✓ typical. | `bays/suspension/rigs/physics.js:11` | ✅ |  |  |
| SUS-F-08 | `dampingLabel` — Labels: < 0.15 bouncy, < 0.55 well damped, < 1.1 firm, else sluggish. Typical comfort ζ 0.25–0.4, sport up to 0.7 – consistent. | `bays/suspension/rigs/physics.js:13` | ✅ |  |  |
| SUS-F-09 | `percentOvershoot` — Overshoot = 100 exp(−πζ/√(1−ζ²)) ✓ exact for a 2nd-order step. | `bays/suspension/rigs/physics.js:20` | ✅ |  |  |
| SUS-F-10 | `settleTimeS` — 2 % settling time ≈ 4/(ζ ω_n) ✓ (valid for ζ < 1). | `bays/suspension/rigs/physics.js:22` | ✅ |  |  |
| SUS-F-11 | `stepResponse` — Exact analytic step response of m x″ + c x′ + k x = k y + c y′ ✓. | `bays/suspension/rigs/physics.js:24` | ✅ |  |  |
| SUS-F-12 | `simulate` — Numerical simulation of the quarter-car; road input y(t); semi-implicit Euler at 2 ms. | `bays/suspension/rigs/physics.js:38` | ✅ |  |  |
| SUS-F-13 | `stepRoad` — Curb step 5 cm rising over 40 ms at t = 0.2 s (≈ 1.25 m/s vertical speed – plausible sharp curb at ≈ 15 km/h). | `bays/suspension/rigs/physics.js:49` | ✅ |  |  |
| SUS-F-14 | `peak` — Peak of an array. | `bays/suspension/rigs/physics.js:51` | ✅ |  |  |
| SUS-F-15 | `settleTime` — Settling time within tolerance. | `bays/suspension/rigs/physics.js:53` | ✅ |  |  |
| SUS-F-16 | `wearProfile` — See flag. | `bays/suspension/rigs/physics.js:60` | ⚠️ Wear profile (35 % shift per degree of camber, +50 % per degree of toe) is a made-up heuristic; direction (negative camber → inner edge, toe → overall/feathered) is right. → **Fix:** Label illustrative. _[sev 4]_ |  |  |
| SUS-F-17 | `wearPattern` — Edge wear if outer − inner > 0.25; feathered if \|toe\| > 0.15° (≈ 1.5 mm/wheel on a 650 mm tire). | `bays/suspension/rigs/physics.js:65` | ✅ |  |  |
| SUS-F-18 | `tireLifePercent` — See flag. | `bays/suspension/rigs/physics.js:71` | ⚠️ Same invented tire-life law as SUS-L-20. → **Fix:** Label as illustrative. _[sev 4]_ |  |  |
| SUS-F-19 | `pullDirection` — See flag; tolerance 0.15 for "none". | `bays/suspension/rigs/physics.js:73` | ⚠️ Pull score 0.5 × Δcamber + 0.3 × Δcaster is invented; direction rules ("toward more positive camber, toward less caster") are standard, but the weights are not. Also ignores toe differences and road crown, which often cause a pull. → **Fix:** Label illustrative; mention road crown and tire conicity. _[sev 4]_ |  |  |
| SUS-F-20 | `selfCentering` — Self-centering = caster/8, clamped 0–1. Heuristic; real return torque ∝ caster × load × trail. | `bays/suspension/rigs/physics.js:79` | ✅ |  |  |
| SUS-F-21 | `SPEC` — Spec camber 0°, toe 0°, caster +4° ✓ typical (caster +3…+7). | `bays/suspension/rigs/physics.js:80` | ✅ |  |  |
| SUS-F-22 | `rackTravelMm` — Rack travel = θ × pinion radius 8 mm ✓ (≈ 50 mm per revolution). | `bays/suspension/rigs/physics.js:83` | ✅ |  |  |
| SUS-F-23 | `roadWheelDeg` — Road wheel angle = rack ÷ 110 mm arm ✓ (steering arm length 100–150 mm). | `bays/suspension/rigs/physics.js:84` | ✅ |  |  |
| SUS-F-24 | `steeringRatioFrom` — Overall ratio = arm ÷ pinion radius = 13.75:1 here (slider 10–22). | `bays/suspension/rigs/physics.js:86` | ✅ |  |  |
| SUS-F-25 | `roadWheelFromHandwheel` — Road wheel = handwheel ÷ ratio ✓. | `bays/suspension/rigs/physics.js:87` | ✅ |  |  |
| SUS-F-26 | `turnsLockToLock` — Lock-to-lock turns = 2 × ratio × 35° ÷ 360° ✓. | `bays/suspension/rigs/physics.js:89` | ✅ |  |  |
| SUS-F-27 | `turningRadiusM` — R = wheelbase ÷ tan δ (bicycle model, radius of the front axle centre? For rear-axle-centre R = L/tan δ; front axle path radius = L/sin δ). Label says "front axle" but formula gives rear-axle radius. | `bays/suspension/rigs/physics.js:91` | ⚠️ Docstring says "turning radius of the centre of the front axle" but R = L/tan δ is the radius of the rear-axle centre; the front-axle path radius is L/sin δ. Neither is the kerb-to-kerb turning circle (≈ 10–12 m) a driver quotes. → **Fix:** Say "radius of the path of the rear axle centre". _[sev 4]_ |  |  |
| SUS-F-28 | `manualEffortNm` — Manual effort 12 N·m parked falling to 3 N·m at speed ✓ plausible. | `bays/suspension/rigs/physics.js:93` | ✅ |  |  |
| SUS-F-29 | `ASSIST_TYPES` — Assist types. | `bays/suspension/rigs/physics.js:94` | ✅ |  |  |
| SUS-F-30 | `assistFraction` — Hydraulic assist 85 % − 0.2 %/km/h; electric 90 % − 0.6 %/km/h, min 35 %. Plausible shape; numbers invented. | `bays/suspension/rigs/physics.js:95` | ✅ |  |  |
| SUS-F-31 | `steeringEffortNm` — Effort = manual × (1 − assist). | `bays/suspension/rigs/physics.js:100` | ✅ |  |  |

## Defaults and presets (13)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SUS-D-02 | `const st = { camL: 0, camR: 0, toe: 0, casL: 4, casR: 4 };` | `bays/suspension/rigs/alignment-rig.js:13` | ✅ Spec: camber 0, toe 0, caster 4°. |  |  |
| SUS-D-04 | `export const SPEC = { camber: 0, toe: 0, caster: 4 };` | `bays/suspension/rigs/physics.js:80` | ✅ Caster +4° realistic. |  |  |
| SUS-D-06 | `const DUR = 4, H = 0.05, T0 = 0.2;` | `bays/suspension/rigs/ride-rig.js:11` | ✅ Curb 5 cm, 4 s window. |  |  |
| SUS-D-07 | `const st = { k: 25, c: 2200, m: 400, kind: 'curb', out: null, t: DUR };` | `bays/suspension/rigs/ride-rig.js:18` | ✅ 25 N/mm, 2200 N·s/m, 400 kg → 1.26 Hz, ζ 0.35 ✓ realistic quarter-car. |  |  |
| SUS-D-08 | `const sK = createSlider({ label: 'Spring rate (stiffness)', min: 10, max: 60, step: 1, value: st.k, unit: 'N/mm' });` | `bays/suspension/rigs/ride-rig.js:20` | ✅ 10–60 N/mm (wheel rates 15–40 typical; sport up to 60). |  |  |
| SUS-D-09 | `const sC = createSlider({ label: 'Shock absorber damping', min: 200, max: 6000, step: 100, value: st.c, unit: 'N·s/m', format: (v) => v.toLocaleString() });` | `bays/suspension/rigs/ride-rig.js:21` | ✅ 200–6000 N·s/m (ζ 0.03–1.0). |  |  |
| SUS-D-10 | `const sM = createSlider({ label: 'Weight on this wheel (car body)', min: 300, max: 600, step: 25, value: st.m, unit: 'kg' });` | `bays/suspension/rigs/ride-rig.js:22` | ✅ 300–600 kg per wheel. |  |  |
| SUS-D-12 | `const WHEELBASE = 2.7, ARM = 110;` | `bays/suspension/rigs/steering-rig.js:12` | ✅ Wheelbase 2.7 m, steering arm 110 mm. |  |  |
| SUS-D-13 | `const st = { hw: 0, ratio: 16 };` | `bays/suspension/rigs/steering-rig.js:17` | ✅ Straight ahead, 16:1 ratio. |  |  |
| SUS-D-14 | `const sH = createSlider({ label: 'Steering wheel angle', min: -540, max: 540, step: 10, value: 0, unit: '°',` | `bays/suspension/rigs/steering-rig.js:18` | ✅ ±540° (1.5 turns each way). |  |  |
| SUS-D-15 | `const sR = createSlider({ label: 'Steering ratio (quick ↔ slow)', min: 10, max: 22, step: 0.5, value: st.ratio, format: (v) => v.toFixed(1) + ' : 1',` | `bays/suspension/rigs/steering-rig.js:19` | ✅ 10–22:1. |  |  |
| SUS-D-16 | `const st = { type: 'hydraulic', speed: 0, power: true };` | `bays/suspension/rigs/steering-rig.js:51` | ✅ Hydraulic, 0 km/h, power on. |  |  |
| SUS-D-17 | `const sS = createSlider({ label: 'Vehicle speed', min: 0, max: 130, step: 5, value: 0, unit: 'km/h' });` | `bays/suspension/rigs/steering-rig.js:55` | ✅ 0–130 km/h. |  |  |

## Quizzes (inspections) (22)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SUS-Q-01 | Q1 [springs-shocks] “What does a shock absorber do?” — A) Slows down the spring’s bouncing ✔ marked correct · B) Holds the car up · C) Turns the wheels · D) Cools the tires — Explanation: “The spring holds the car up. The shock (damper) stops it bouncing on and on.” | `bays/suspension/specs/inspections.js:4` | ✅ |  |  |
| SUS-Q-02 | Q2 [springs-shocks] “You fit stiffer springs and change nothing else. What happens to the body’s bounce frequency?” — A) It goes up ✔ marked correct · B) It goes down · C) It stays the same · D) It stops — Explanation: “Frequency rises with the square root of spring rate.” | `bays/suspension/specs/inspections.js:5` | ✅ |  |  |
| SUS-Q-03 | Q3 [springs-shocks] “A car keeps bouncing several times after a bump. What is most likely worn?” — A) The shock absorbers ✔ marked correct · B) The windshield · C) The air filter · D) The horn — Explanation: “Without damping the spring keeps bouncing.” | `bays/suspension/specs/inspections.js:6` | ✅ |  |  |
| SUS-Q-04 | Q4 [springs-shocks] “True or false: more damping is always better.” — A) True · B) False ✔ marked correct — Explanation: “Too much damping passes the bump’s sharp edge to the body and feels harsh.” | `bays/suspension/specs/inspections.js:7` | ✅ |  |  |
| SUS-Q-05 | Q1 [alignment] “Camber is the tilt of the wheel seen from…” — A) The front ✔ marked correct · B) The side · C) Above · D) Behind the exhaust — Explanation: “From the front you see whether the top leans in or out.” | `bays/suspension/specs/inspections.js:10` | ✅ |  |  |
| SUS-Q-06 | Q2 [alignment] “Tires wearing mostly on the inside edge point to…” — A) Too much negative camber ✔ marked correct · B) Too much air · C) A good alignment · D) A worn shock only — Explanation: “A wheel tilted inward loads its inner edge.” | `bays/suspension/specs/inspections.js:11` | ✅ |  |  |
| SUS-Q-07 | Q3 [alignment] “The car pulls to the left. One possible cause is…” — A) More positive camber on the left ✔ marked correct · B) More positive camber on the right · C) Wider tires · D) A full tank — Explanation: “The car leans toward the side with more positive camber.” | `bays/suspension/specs/inspections.js:12` | ⚠️ The question gives only camber; caster, toe and tire conicity can also cause a pull. "One possible cause" wording is right. → **Fix:** No change. _[sev 5]_ |  |  |
| SUS-Q-08 | Q4 [alignment] “Tire tread blocks look feathered. The most likely alignment problem is…” — A) Toe ✔ marked correct · B) Caster · C) Ride height · D) Wheel balance only — Explanation: “Toe makes the tire scrub sideways as it rolls.” | `bays/suspension/specs/inspections.js:13` | ✅ |  |  |
| SUS-Q-09 | Q1 [steering-systems] “In a rack-and-pinion system, the pinion is…” — A) A small gear turned by the steering wheel ✔ marked correct · B) The toothed bar · C) The tire · D) The brake — Explanation: “The pinion turns and moves the rack sideways.” | `bays/suspension/specs/inspections.js:16` | ✅ |  |  |
| SUS-Q-10 | Q2 [steering-systems] “A steering ratio of 16:1 means…” — A) 16° of steering wheel turns the road wheels 1° ✔ marked correct · B) 16 turns lock to lock · C) 16 tires · D) The car is 16 feet long — Explanation: “The steering wheel moves 16 times as far as the road wheels.” | `bays/suspension/specs/inspections.js:17` | ✅ |  |  |
| SUS-Q-11 | Q3 [steering-systems] “Your hydraulic power steering stops working because the engine stalls. The steering is…” — A) Still possible but much heavier ✔ marked correct · B) Locked · C) Easier · D) Reversed — Explanation: “The rack still connects to the wheels, but you lose the pump’s help.” | `bays/suspension/specs/inspections.js:18` | ✅ |  |  |
| SUS-Q-12 | Q4 [steering-systems] “Electric power steering usually gives…” — A) Less help at higher speeds ✔ marked correct · B) More help at higher speeds · C) No help ever · D) The same help at all speeds — Explanation: “The computer reduces assist as speed rises so the car feels stable.” | `bays/suspension/specs/inspections.js:19` | ✅ |  |  |
| SUS-Q-13 | Q1 [final] “The spring’s job is to…” — A) Hold the car up and absorb bumps ✔ marked correct · B) Slow the bouncing · C) Steer the car · D) Cool the brakes — Explanation: “The shock handles the slowing down.” | `bays/suspension/specs/inspections.js:22` | ✅ |  |  |
| SUS-Q-14 | Q2 [final] “Damping ratio around 0.3 to 0.5 feels…” — A) Comfortable and controlled ✔ marked correct · B) Very bouncy · C) Locked solid · D) Weightless — Explanation: “That is the usual comfort range.” | `bays/suspension/specs/inspections.js:23` | ✅ |  |  |
| SUS-Q-15 | Q3 [final] “Frequency of body bounce depends on…” — A) Spring rate and mass ✔ marked correct · B) Tire colour · C) Fuel type · D) Road name — Explanation: “f = (1 ÷ 2π) × √(k ÷ m).” | `bays/suspension/specs/inspections.js:24` | ✅ |  |  |
| SUS-Q-16 | Q4 [final] “The unsprung mass includes…” — A) Wheel and tire ✔ marked correct · B) Passengers · C) Engine · D) Seats — Explanation: “Anything not held up by the springs.” | `bays/suspension/specs/inspections.js:25` | ✅ |  |  |
| SUS-Q-17 | Q5 [final] “Positive camber means…” — A) The top of the wheel leans outward ✔ marked correct · B) The top leans inward · C) The wheels point inward · D) The wheels are flat — Explanation: “Seen from the front, top tilted out.” | `bays/suspension/specs/inspections.js:26` | ✅ |  |  |
| SUS-Q-18 | Q6 [final] “Toe is measured…” — A) From above ✔ marked correct · B) From the front · C) From behind · D) With the car lifted — Explanation: “Looking down you see if the wheel fronts point in or out.” | `bays/suspension/specs/inspections.js:27` | ✅ |  |  |
| SUS-Q-19 | Q7 [final] “Caster mostly helps…” — A) The wheels return to straight ✔ marked correct · B) Tire tread wear · C) Spring rate · D) Brake cooling — Explanation: “Like a shopping trolley wheel trailing behind its pivot.” | `bays/suspension/specs/inspections.js:28` | ✅ |  |  |
| SUS-Q-20 | Q8 [final] “The tie rods connect…” — A) The rack to the steering arms ✔ marked correct · B) The shocks to the springs · C) The engine to the tires · D) The pedal to the valve — Explanation: “They carry the rack’s sideways motion to the wheels.” | `bays/suspension/specs/inspections.js:29` | ✅ |  |  |
| SUS-Q-21 | Q9 [final] “More road wheel angle with the same wheelbase gives…” — A) A smaller turning radius ✔ marked correct · B) A larger turning radius · C) No change · D) No turn at all — Explanation: “Turning radius = wheelbase ÷ tan(angle).” | `bays/suspension/specs/inspections.js:30` | ✅ |  |  |
| SUS-Q-22 | Q10 [final] “Before working under a car lifted by a jack, you should…” — A) Support it on jack stands ✔ marked correct · B) Trust the jack alone · C) Remove a tire first · D) Start the engine — Explanation: “A jack can slip or fail. Jack stands hold the car safely.” | `bays/suspension/specs/inspections.js:31` | ✅ |  |  |

## Safety callouts (11)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SUS-S-01 | “Safety: a compressed coil spring stores a lot of energy. Never take a spring off a suspension without the proper spring compressor. Never get under a car supported only by a jack. Use jack stands on solid ground.” | `bays/suspension/stations/01-springs-and-shocks.html:24` | ✅ |  |  |
| SUS-S-02 | “Safety: always support a lifted car on jack stands, never on a jack alone, and wear eye protection when working near suspension parts.” | `bays/suspension/stations/02-alignment.html:25` | ✅ |  |  |
| SUS-S-03 | “shock: { name: 'Shock absorber (damper)', does: 'Slows the spring down by forcing oil through tiny holes, so the car settles after a bump instead of bouncing.',” | `bays/suspension/specs/parts.js:6` | ✅ |  |  |
| SUS-S-04 | “wrong: 'A worn shock leaks oil and the car keeps bouncing after bumps and takes longer to stop.' },” | `bays/suspension/specs/parts.js:8` | ✅ |  |  |
| SUS-S-05 | “const svg = el('svg', { viewBox: '0 0 640 420', role: 'group', 'aria-label': 'Side view of one corner of a car: a wheel, a coil spring and a shock absorber holding up the car body. Below it, a chart plots the road height (dashed) and the body height (solid) over four seconds after the wheel hits a c” | `bays/suspension/rigs/ride-rig.js:16` | ✅ |  |  |
| SUS-S-06 | “const sC = createSlider({ label: 'Shock absorber damping', min: 200, max: 6000, step: 100, value: st.c, unit: 'N·s/m', format: (v) => v.toLocaleString() });” | `bays/suspension/rigs/ride-rig.js:21` | ✅ |  |  |
| SUS-S-07 | “const hint = document.createElement('p'); hint.style.cssText = 'margin:.3rem 0;font-size:.9rem'; hint.textContent = 'Click or tab to the spring, shock absorber, tire or body in the diagram to learn about it.';” | `bays/suspension/rigs/ride-rig.js:35` | ✅ |  |  |
| SUS-S-08 | “const shock = el('g', {}, [el('line', { x1: 231, y1: bodyBottom, x2: 231, y2: mid, stroke: 'var(--text)', 'stroke-width': 5 }), el('rect', { x: 224, y: mid, width: 14, height: Math.max(8, wheelTop - mid), fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(246, mid + 6, 'Shock” | `bays/suspension/rigs/ride-rig.js:60` | ✅ |  |  |
| SUS-S-09 | “panel.bind(spring, 'spring'); panel.bind(shock, 'shock'); panel.bind(tire, 'tire'); panel.bind(bodyG, 'body');” | `bays/suspension/rigs/ride-rig.js:72` | ✅ |  |  |
| SUS-S-M1 | “MISSING: airbag/steering-column work – the driver airbag can deploy if the wheel or clock spring is disturbed; disconnect the battery and wait the maker’s time (≈ 5–10 min) first. Never work on steering/suspension fasteners without checking torque and cotter pins afterwards.” | `bays/suspension/stations/03-steering-systems.html:14` | ❌ Station 3 has no safety callout; airbags are the main steering-system hazard for DIY work. → **Fix:** Add a Safety callout to Station 3. _[sev 2]_ |  |  |
| SUS-S-M2 | “MISSING: hydraulic power-steering systems run at ≈ 70–120 bar – fluid leaks can inject oil through skin and hot fluid burns; see Hydraulics safety gaps.” | `bays/suspension/stations/03-steering-systems.html:22` | ⚠️ The bay links hydraulic assist to the Hydraulics bay but neither carries the hazard. → **Fix:** Add to the Station 3 callout. _[sev 2]_ |  |  |

## Glossary (23)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| SUS-G-01 | **suspension**: “The springs, shock absorbers and links that connect the wheels to the car body and keep the tires on the road.” | `bays/suspension/specs/glossary.js:3` | ✅ |  |  |
| SUS-G-02 | **spring**: “A coil of steel that squashes when the wheel hits a bump and pushes back out. It holds the car up and soaks up bumps.” | `bays/suspension/specs/glossary.js:4` | ✅ |  |  |
| SUS-G-03 | **spring-rate**: “How stiff a spring is: the force needed to squash it by a certain distance, in newtons per millimetre. A higher rate is stiffer.” | `bays/suspension/specs/glossary.js:5` | ✅ |  |  |
| SUS-G-04 | **shock-absorber**: “A damper that slows the spring’s bouncing by forcing oil through small holes. It is also just called a shock or damper.” | `bays/suspension/specs/glossary.js:6` | ✅ |  |  |
| SUS-G-05 | **damping**: “Resistance to motion that removes energy from a bouncing spring so it settles instead of bouncing on and on.” | `bays/suspension/specs/glossary.js:7` | ✅ |  |  |
| SUS-G-06 | **damping-ratio**: “How strongly the damper controls the spring. Below about 0.15 the car bounces, around 0.3 to 0.5 feels comfortable, and above 1 it is sluggish.” | `bays/suspension/specs/glossary.js:8` | ✅ |  |  |
| SUS-G-07 | **natural-frequency**: “How fast the body bounces on its springs when left to itself, in bounces per second (hertz).” | `bays/suspension/specs/glossary.js:9` | ✅ |  |  |
| SUS-G-08 | **sprung-mass**: “The part of the car supported by the springs: the body, engine and passengers.” | `bays/suspension/specs/glossary.js:10` | ✅ |  |  |
| SUS-G-09 | **unsprung-mass**: “The parts not held up by the springs, such as the wheel, tire and brake. Lighter is better for handling.” | `bays/suspension/specs/glossary.js:11` | ✅ |  |  |
| SUS-G-10 | **alignment**: “The angles the wheels are set to: camber, caster and toe. Correct alignment keeps the car straight and the tires wearing evenly.” | `bays/suspension/specs/glossary.js:12` | ✅ |  |  |
| SUS-G-11 | **camber**: “The tilt of the wheel seen from the front. Top tilted outward is positive camber, inward is negative.” | `bays/suspension/specs/glossary.js:13` | ✅ |  |  |
| SUS-G-12 | **caster**: “The tilt of the steering pivot seen from the side. It helps the wheels return to straight, like a shopping trolley wheel.” | `bays/suspension/specs/glossary.js:14` | ✅ |  |  |
| SUS-G-13 | **toe**: “Whether the fronts of the wheels point slightly in toward each other (toe-in) or out (toe-out) as seen from above.” | `bays/suspension/specs/glossary.js:15` | ✅ |  |  |
| SUS-G-14 | **tire-wear**: “The way the tread wears down. Wear patterns can show an alignment problem.” | `bays/suspension/specs/glossary.js:16` | ✅ |  |  |
| SUS-G-15 | **feathering**: “A wear pattern where tread blocks are smooth one way and sharp the other. It points to toe being off.” | `bays/suspension/specs/glossary.js:17` | ✅ |  |  |
| SUS-G-16 | **rack-and-pinion**: “A steering gear where a small gear (the pinion) turns a toothed bar (the rack) sideways to turn the wheels.” | `bays/suspension/specs/glossary.js:18` | ✅ |  |  |
| SUS-G-17 | **tie-rod**: “A rod that links the end of the steering rack to the steering arm on each wheel.” | `bays/suspension/specs/glossary.js:19` | ✅ |  |  |
| SUS-G-18 | **steering-ratio**: “How many degrees you turn the steering wheel for each degree the road wheels turn. 16 to 1 is typical.” | `bays/suspension/specs/glossary.js:20` | ✅ |  |  |
| SUS-G-19 | **lock-to-lock**: “The number of steering wheel turns from full left to full right.” | `bays/suspension/specs/glossary.js:21` | ✅ |  |  |
| SUS-G-20 | **turning-radius**: “The radius of the circle the car makes with its steering turned. Smaller means tighter turns.” | `bays/suspension/specs/glossary.js:22` | ✅ |  |  |
| SUS-G-21 | **power-steering**: “A system that adds extra force so it is easy to turn the wheel, using hydraulic pressure or an electric motor.” | `bays/suspension/specs/glossary.js:23` | ✅ |  |  |
| SUS-G-22 | **hydraulic-assist**: “Power steering that uses a pump and hydraulic pressure to push the rack.” | `bays/suspension/specs/glossary.js:24` | ✅ |  |  |
| SUS-G-23 | **electric-assist**: “Power steering that uses an electric motor on the column or rack, tuned by a computer to the vehicle speed.” | `bays/suspension/specs/glossary.js:25` | ✅ |  |  |

## Worked-number checks (run against the real modules)

- Quarter-car defaults: sag 157 mm, f_n = 1.26 Hz, critical damping 6325 N·s/m, ζ = 0.348 → overshoot 31 %, settle ≈ 3.2 s (= 4/(ζ ω_n)) ✅. Label "Well damped" ✅.
- Lock-to-lock at 16:1, 35° = 3.1 turns ✅ (text "about three"). Turning radius 2.7 m at 35° = 3.86 m (rear-axle-centre radius; kerb-to-kerb ≈ 10–11 m).
- Rack: 360° pinion × 8 mm = 50.3 mm/rev ✅. 540° at 16:1 → 33.75° road wheel ✅.

