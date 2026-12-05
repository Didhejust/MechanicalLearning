# Pneumatics — review sheet (PNE)

**Live pages:** `/MechanicalLearning/bays/pneumatics/index.html`  
`/MechanicalLearning/bays/pneumatics/stations/01-air-vs-oil.html`  
`/MechanicalLearning/bays/pneumatics/stations/02-service-brakes.html`  
`/MechanicalLearning/bays/pneumatics/stations/03-spring-brakes-fail-safe.html`  
`/MechanicalLearning/bays/pneumatics/stations/04-final-inspection.html`

**Items:** 172 (✅ 160 · ⚠️ 12 · ❌ 0). **Model assumptions:** US-unit teaching model (psi, in², lb-ft): Boyle’s law for air vs 1.5 GPa oil, governor 100/125 psi with hysteresis, S-cam brake chain with fixed 2.0 in stroke limit, linear air-lag model, spring brakes releasing between 45 and 20 psi.

How to mark: write ✅ (correct), ❌ (wrong), or ✏️ (needs edit) in the *Reviewer mark* column and a note if you like. The *Your check* column is the AI reviewer's opinion, not a ruling.

## Lesson claims (71)

### Station 1: Air vs oil

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| PNE-L-01 | “Big idea Air can carry force like oil can, but air squeezes into a smaller space and oil does not. Trucks store compressed air in tanks, and a governor keeps the pressure in the right range.” | `bays/pneumatics/stations/01-air-vs-oil.html:14` | ✅ |  |  |
| PNE-L-02 | “In the Hydraulics bay you saw that oil cannot be squeezed, so it passes force straight along. Pneumatics uses air instead. Air is compressible: squeeze it and it shrinks, like a spring.” | `bays/pneumatics/stations/01-air-vs-oil.html:20` | ✅ |  |  |
| PNE-L-03 | “Why would a truck use air? Air is free, it never runs out or drips oil, and a leak just hisses. Long trailers can be connected and disconnected easily because there is no fluid to spill. The price is a slower response, because the air has to fill the lines first.” | `bays/pneumatics/stations/01-air-vs-oil.html:21` | ✅ |  |  |
| PNE-L-04 | “An engine-driven air compressor pumps air into air tanks. A governor watches the pressure. At cut-out (about 125 psi) the compressor stops pumping. When the tank falls to cut-in (about 100 psi) it starts again.” | `bays/pneumatics/stations/01-air-vs-oil.html:22` | ⚠️ "Cut-out about 125 psi, cut-in about 100 psi" ✓ (FMVSS 121 allows cut-out 100–130 psi, cut-in ≥ 85 psi and within 25 psi of cut-out). Many trucks use 100–120 or 105–130 psi. → **Fix:** Optional "typical". _[sev 5]_ |  |  |
| PNE-L-05 | “Try it: on the first tab, push on both pistons. On the second tab, press the brake pedal to use some air, add a leak, or drain the tank and watch the compressor refill it.” | `bays/pneumatics/stations/01-air-vs-oil.html:23` | ✅ |  |  |
| PNE-L-06 | “Boyle's law: volume of air = starting volume × (outside pressure ÷ absolute pressure), where absolute pressure = gauge pressure + about 1 bar.” | `bays/pneumatics/stations/01-air-vs-oil.html:28` | ✅ |  |  |
| PNE-L-07 | “At 10 bar gauge, air is squeezed to about 1.013 ÷ 11.013 = 9% of its volume. Oil changes by only about 0.07%.” | `bays/pneumatics/stations/01-air-vs-oil.html:29` | ✅ |  |  |
| PNE-L-08 | “Time to fill = (target psi − current psi) ÷ fill rate. At 1000 rpm the compressor adds about 0.45 psi per second, so 100 to 125 psi takes about 55 seconds.” | `bays/pneumatics/stations/01-air-vs-oil.html:30` | ✅ |  |  |
| PNE-L-09 | “Air is compressible. Oil is almost not.” | `bays/pneumatics/stations/01-air-vs-oil.html:34` | ✅ |  |  |
| PNE-L-10 | “A compressor fills the tanks and a governor keeps pressure between about 100 and 125 psi.” | `bays/pneumatics/stations/01-air-vs-oil.html:35` | ✅ |  |  |
| PNE-L-11 | “Every brake application uses air that the compressor has to replace.” | `bays/pneumatics/stations/01-air-vs-oil.html:36` | ✅ |  |  |
| PNE-L-12 | “Air brakes respond a little slower than hydraulic brakes because the lines have to fill.” | `bays/pneumatics/stations/01-air-vs-oil.html:37` | ✅ |  |  |

### Station 2: Service brakes

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| PNE-L-13 | “Big idea Press the pedal and air flows to a brake chamber that pushes a rod, which twists a cam that spreads the shoes against the drum. The harder you press, the more air pressure you send.” | `bays/pneumatics/stations/02-service-brakes.html:14` | ✅ |  |  |
| PNE-L-14 | “Here is the chain on a typical truck drum brake. Click or tab to each part in the diagram for details.” | `bays/pneumatics/stations/02-service-brakes.html:20` | ✅ |  |  |
| PNE-L-15 | “The treadle valve (brake pedal) sends air in proportion to how far you press.” | `bays/pneumatics/stations/02-service-brakes.html:22` | ✅ |  |  |
| PNE-L-16 | “Air fills the brake chamber and pushes the pushrod out.” | `bays/pneumatics/stations/02-service-brakes.html:23` | ✅ |  |  |
| PNE-L-17 | “The slack adjuster turns that push into a twist on the camshaft.” | `bays/pneumatics/stations/02-service-brakes.html:24` | ✅ |  |  |
| PNE-L-18 | “The S-cam spreads the brake shoes against the drum.” | `bays/pneumatics/stations/02-service-brakes.html:25` | ✅ |  |  |
| PNE-L-19 | “As the lining wears, the pushrod has to travel farther. Past about 2 inches the brake is out of adjustment and loses force. Air brakes also have brake lag: it takes a moment for air to reach the last chamber on a long trailer.” | `bays/pneumatics/stations/02-service-brakes.html:27` | ⚠️ "Past about 2 inches the brake is out of adjustment" – the legal limit depends on the chamber type (e.g. Type 16/20/24 ≈ 1.5–1.75 in, Type 30 = 2 in, long-stroke 30 = 2.5 in, Type 36 = 2.25 in) and is measured as the pushrod stroke with the brakes applied (≈ 90–100 psi). A single 2 in limit is only right for Type 30. → **Fix:** Say "for the common Type 30 chamber about 2 in; smaller chambers have smaller limits". _[sev 4]_ |  |  |
| PNE-L-20 | “Try it: press the pedal, change the chamber size, then increase the pushrod stroke until the brake goes out of adjustment.” | `bays/pneumatics/stations/02-service-brakes.html:28` | ✅ |  |  |
| PNE-L-21 | “Pushrod force = air pressure × chamber area = 0 psi × 0 sq in = 0 lbf” | `bays/pneumatics/stations/02-service-brakes.html:33` | ✅ |  |  |
| PNE-L-22 | “Slack adjuster torque = force × lever length (5.5 in). Shoe force = torque ÷ cam radius (0.6 in).” | `bays/pneumatics/stations/02-service-brakes.html:34` | ✅ |  |  |
| PNE-L-23 | “Braking torque at the wheel = shoe force × friction (0.4) × drum radius (8 in) ÷ 12 = 0 lb-ft” | `bays/pneumatics/stations/02-service-brakes.html:35` | ⚠️ Torque = shoe force × μ × drum radius uses one friction contact; a real S-cam drum has two shoes (one leading, one trailing) with a brake factor ≈ 2–3. The numbers are only of the right order of magnitude (≈ 7 000 lb-ft at 100 psi, Type 30). → **Fix:** Label "simplified (one shoe equivalent)". _[sev 4]_ |  |  |
| PNE-L-24 | “The treadle valve sends air in proportion to pedal travel.” | `bays/pneumatics/stations/02-service-brakes.html:39` | ✅ |  |  |
| PNE-L-25 | “Chamber force = pressure × diaphragm area.” | `bays/pneumatics/stations/02-service-brakes.html:40` | ✅ |  |  |
| PNE-L-26 | “A slack adjuster and S-cam multiply the push into a strong clamp on the drum.” | `bays/pneumatics/stations/02-service-brakes.html:41` | ✅ |  |  |
| PNE-L-27 | “Worn, out-of-adjustment brakes lose force. Air brakes also have a short lag.” | `bays/pneumatics/stations/02-service-brakes.html:42` | ✅ |  |  |

### Station 3: Spring brakes and fail-safe

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| PNE-L-28 | “Big idea On a truck, air releases the parking brake and a big spring applies it. If the air is lost, the spring wins and the brakes come on by themselves. That is called fail-safe.” | `bays/pneumatics/stations/03-spring-brakes-fail-safe.html:14` | ✅ |  |  |
| PNE-L-29 | “A spring brake chamber holds a powerful spring. When the tank has plenty of air, the air pushes against the spring and holds it back, so the brakes are released. Take the air away and the spring pushes the rod and applies the brake. This is fail-safe design: losing air makes the truck stop, not roll away.” | `bays/pneumatics/stations/03-spring-brakes-fail-safe.html:20` | ✅ |  |  |
| PNE-L-30 | “When the tank falls below about 60 psi a low-air warning light and buzzer come on. Around 45 psi the springs begin to apply, and by about 20 psi they are fully on.” | `bays/pneumatics/stations/03-spring-brakes-fail-safe.html:21` | ✅ |  |  |
| PNE-L-31 | “The yellow knob on the dash is the parking brake valve. Pull it and air leaves the spring chambers with a hiss, so the springs apply. Push it in and, with enough air, the springs are pushed back and the brakes release.” | `bays/pneumatics/stations/03-spring-brakes-fail-safe.html:22` | ✅ |  |  |
| PNE-L-32 | “Try it: add a leak and watch the pressure fall, the warning come on, and the springs stop the truck. Then reset and pull the yellow knob to hear (read) the hiss.” | `bays/pneumatics/stations/03-spring-brakes-fail-safe.html:23` | ✅ |  |  |
| PNE-L-33 | “Spring brake force fraction: 0 above 45 psi, 1 below 20 psi, and in between = (45 − psi) ÷ 25.” | `bays/pneumatics/stations/03-spring-brakes-fail-safe.html:29` | ✅ |  |  |
| PNE-L-34 | “Now: 0 psi gives 0% of the spring force.” | `bays/pneumatics/stations/03-spring-brakes-fail-safe.html:30` | ✅ |  |  |
| PNE-L-35 | “Deceleration from the springs = 4 m/s² × that fraction.” | `bays/pneumatics/stations/03-spring-brakes-fail-safe.html:31` | ⚠️ Same 4 m/s² spring-brake deceleration as PNE-F-28. → **Fix:** As PNE-F-28. _[sev 4]_ |  |  |
| PNE-L-36 | “Spring brakes are held off by air and applied by a spring.” | `bays/pneumatics/stations/03-spring-brakes-fail-safe.html:35` | ✅ |  |  |
| PNE-L-37 | “Losing air applies the brakes automatically: fail-safe.” | `bays/pneumatics/stations/03-spring-brakes-fail-safe.html:36` | ✅ |  |  |
| PNE-L-38 | “The low-air warning at about 60 psi comes before the springs start to apply.” | `bays/pneumatics/stations/03-spring-brakes-fail-safe.html:37` | ✅ |  |  |
| PNE-L-39 | “The hiss is air leaving the spring chambers when you set the parking brake.” | `bays/pneumatics/stations/03-spring-brakes-fail-safe.html:38` | ✅ |  |  |

### Station 4: Final inspection

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| PNE-L-40 | “Big idea Show what you know. Ten questions from every station. Score 8 or more to pass and earn the badge on the bay overview.” | `bays/pneumatics/stations/04-final-inspection.html:14` | ✅ |  |  |
| PNE-L-41 | “★ Passed inspection” | `bays/pneumatics/stations/04-final-inspection.html:15` | ✅ |  |  |

### Pneumatics & Air Brakes

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| PNE-L-42 | “Heavy trucks stop with compressed air instead of oil. Three short stations with interactive demos and a quick inspection (quiz) after each. It helps to know how liquids carry force from the Hydraulics bay and how brakes work from the Braking bay, but neither is required.” | `bays/pneumatics/index.html:14` | ✅ |  |  |

### air-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| PNE-L-43 | “Two identical cylinders with pistons. One traps air and one traps oil. As you raise the pressure the air piston sinks a long way while the oil piston barely moves.” | `bays/pneumatics/rigs/air-rig.js:16` | ✅ |  |  |
| PNE-L-44 | “Push on the pistons. Same push, very different result.” | `bays/pneumatics/rigs/air-rig.js:38` | ✅ |  |  |
| PNE-L-45 | “Air compressor feeding a storage tank through a governor. A chart shows tank pressure rising to the cut-out value, 125 psi, and the compressor idling until pressure falls to the cut-in value, 100 psi.” | `bays/pneumatics/rigs/air-rig.js:46` | ✅ |  |  |
| PNE-L-46 | “Time runs fast: 1 second here is 6 seconds on the truck.” | `bays/pneumatics/rigs/air-rig.js:56` | ✅ |  |  |
| PNE-L-47 | “Tank pressure over the last 150 seconds of truck time” | `bays/pneumatics/rigs/air-rig.js:80` | ✅ |  |  |
| PNE-L-48 | “Pressure is below 60 psi. The low-air warning is on. On a real truck the spring brakes would soon start to apply.” | `bays/pneumatics/rigs/air-rig.js:85` | ✅ |  |  |
| PNE-L-49 | “The governor is telling the compressor to pump because pressure is below ${P.CUT_OUT} psi. It keeps pumping until the tank reaches ${P.CUT_OUT} psi (cut-out).” | `bays/pneumatics/rigs/air-rig.js:86` | ✅ |  |  |
| PNE-L-50 | “The tank is full enough, so the governor has unloaded the compressor. It will start pumping again when pressure falls to ${P.CUT_IN} psi (cut-in).” | `bays/pneumatics/rigs/air-rig.js:86` | ✅ |  |  |

### brake-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| PNE-L-51 | “Air brake chain. The brake pedal opens the treadle valve, air flows from the tank to the brake chamber, the chamber pushes a rod that turns a slack adjuster and an S-cam, and the cam spreads two brake shoes against the drum.” | `bays/pneumatics/rigs/brake-rig.js:12` | ✅ |  |  |
| PNE-L-52 | “Click or tab to a part in the diagram to learn about it.” | `bays/pneumatics/rigs/brake-rig.js:30` | ✅ |  |  |
| PNE-L-53 | “Pedal ➜ valve ➜ air ➜ chamber ➜ pushrod ➜ slack adjuster ➜ S-cam ➜ shoes ➜ drum” | `bays/pneumatics/rigs/brake-rig.js:70` | ✅ |  |  |
| PNE-L-54 | “${P.lagDistanceM(90, lag).toFixed(0)} m (hydraulic: ${P.lagDistanceM(90, P.hydraulicLagS(st.len)).toFixed(0)} m)” | `bays/pneumatics/rigs/brake-rig.js:74` | ✅ |  |  |
| PNE-L-55 | “Press the pedal. The treadle valve lets air through in proportion to how far you press.” | `bays/pneumatics/rigs/brake-rig.js:77` | ✅ |  |  |
| PNE-L-56 | “Pedal ${Math.round(st.pedal * 100)}% gives ${ch.psi.toFixed(0)} psi. In a ${st.area} sq in chamber that is ${Math.round(ch.force).toLocaleString()} lbf of push. The slack adjuster and S-cam multiply it, giving about ${Math.round(ch.wheel).toLocaleString()} lb-ft of braking torque at this wheel.” | `bays/pneumatics/rigs/brake-rig.js:78` | ✅ |  |  |

### spring-rig.js

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| PNE-L-57 | “A truck driving on a road, a spring brake chamber showing the spring held back by air, and a pressure bar with the low-air warning at 60 psi and the zone where the spring brakes apply between 45 and 20 psi.” | `bays/pneumatics/rigs/spring-rig.js:13` | ✅ |  |  |
| PNE-L-58 | “Parking knob pulled. Hiss: air leaves the spring brake chambers.” | `bays/pneumatics/rigs/spring-rig.js:23` | ✅ |  |  |
| PNE-L-59 | “Time runs fast: 1 second here is 5 seconds on the truck.” | `bays/pneumatics/rigs/spring-rig.js:34` | ✅ |  |  |
| PNE-L-60 | “You pulled the yellow knob: the air left the spring brake chambers with a hiss, and the big springs clamp the brakes on. Push the knob in to release, but only if the tank has enough air (about 60 psi).” | `bays/pneumatics/rigs/spring-rig.js:78` | ✅ |  |  |
| PNE-L-61 | “The truck has been stopped by its own spring brakes after air was lost. Fail-safe means a failure leaves the brakes ON. Find and fix the leak, let the compressor rebuild the air, and only then release the brakes.” | `bays/pneumatics/rigs/spring-rig.js:79` | ✅ |  |  |
| PNE-L-62 | “Air has dropped so low the springs are overpowering it and applying the brakes. This is not a gentle stop, so the driver should have pulled over at the 60 psi warning.” | `bays/pneumatics/rigs/spring-rig.js:80` | ✅ |  |  |
| PNE-L-63 | “The low-air warning is on. The driver should stop safely now, before the spring brakes begin to apply around 45 psi.” | `bays/pneumatics/rigs/spring-rig.js:81` | ✅ |  |  |
| PNE-L-64 | “Air is leaking out of the system. Watch the pressure bar: the compressor is working to keep up.” | `bays/pneumatics/rigs/spring-rig.js:82` | ✅ |  |  |
| PNE-L-65 | “Air pressure is healthy, so the springs are held back and the brakes are released. Try adding a leak.” | `bays/pneumatics/rigs/spring-rig.js:82` | ✅ |  |  |

### parts panel

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| PNE-L-66 | “PART Treadle valve (brake pedal): does: Sends air from the tanks to the brake chambers. The harder you press, the higher the pressure it lets through. \| analogy: Like the tap on a garden hose, but the pedal sets the pressure, not just on or off. \| if it fails: A sticking valve can leave the brakes dragging or slow to release.” | `bays/pneumatics/specs/parts.js:3` | ✅ |  |  |
| PNE-L-67 | “PART Brake chamber: does: Air pushes a flexible diaphragm inside the can. The diaphragm pushes the pushrod out. Force = pressure × diaphragm area. \| analogy: Like blowing into a balloon pressed against a plate: the balloon pushes the plate. \| if it fails: A torn diaphragm leaks air with a hiss when you brake, and that wheel loses braking.” | `bays/pneumatics/specs/parts.js:6` | ✅ |  |  |
| PNE-L-68 | “PART Pushrod: does: Carries the chamber’s push to the slack adjuster. How far it travels (its stroke) tells you how worn the brakes are. \| analogy: Like your forearm pushing a lever. \| if it fails: If it travels past the legal limit, the brake is out of adjustment and gets weak.” | `bays/pneumatics/specs/parts.js:9` | ✅ |  |  |
| PNE-L-69 | “PART Slack adjuster: does: A lever that turns the push into a twist on the camshaft. It also adjusts itself to keep the stroke short as the lining wears. \| analogy: Like a wrench: a long handle turns a bolt with more twist. \| if it fails: A stuck adjuster lets the stroke grow until the brake barely works.” | `bays/pneumatics/specs/parts.js:12` | ✅ |  |  |
| PNE-L-70 | “PART S-cam: does: As it twists, the S shape forces the two brake shoes apart, pressing them against the drum. \| analogy: Like opening a pair of doors by turning a wedge between them. \| if it fails: A dry or seized camshaft makes the brake grab or drag.” | `bays/pneumatics/specs/parts.js:15` | ✅ |  |  |
| PNE-L-71 | “PART Brake shoes and drum: does: The shoes have friction lining. They press on the inside of the spinning drum and turn motion into heat. \| analogy: Like rubbing your hands together to slow them down. \| if it fails: Overheated drums fade, so the brakes stop working well on long downhills.” | `bays/pneumatics/specs/parts.js:18` | ✅ |  |  |

## Formulas and constants (30)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| PNE-F-01 | `ATM_BAR` — Atmosphere 1.013 bar. | `bays/pneumatics/rigs/physics.js:2` | ✅ |  |  |
| PNE-F-02 | `PSI_PER_BAR` — 1 bar = 14.504 psi ✓. | `bays/pneumatics/rigs/physics.js:3` | ✅ |  |  |
| PNE-F-03 | `airVolumeFraction` — V/V0 = p_atm ÷ (p_atm + p_gauge) ✓ isothermal Boyle. 10 bar → 9.2 % ✓. | `bays/pneumatics/rigs/physics.js:7` | ✅ |  |  |
| PNE-F-04 | `oilVolumeFraction` — ΔV/V = Δp/K, K = 1.5 GPa: 10 bar → 0.067 % ✓. | `bays/pneumatics/rigs/physics.js:9` | ✅ |  |  |
| PNE-F-05 | `CUT_OUT` — Constants: cut-out 125, cut-in 100, low-air 60, springs start 45, full 20 psi, release hold 60. Consistent with FMVSS 121 (warning ≥ 60 psi; spring brakes between 20–45 psi). | `bays/pneumatics/rigs/physics.js:12` | ✅ |  |  |
| PNE-F-06 | `governor` — Governor hysteresis ✓. | `bays/pneumatics/rigs/physics.js:14` | ✅ |  |  |
| PNE-F-07 | `fillRate` — Fill rate = 0.45 psi/s per 1000 rpm. Real (tank 40–60 gal, 12–15 cfm compressor): ≈ 0.5–1 psi/s at governed speed; plausible. | `bays/pneumatics/rigs/physics.js:20` | ✅ |  |  |
| PNE-F-08 | `stepTank` — psi += (gain − leak) dt, clamped 0 … 130. | `bays/pneumatics/rigs/physics.js:22` | ✅ |  |  |
| PNE-F-09 | `timeToFill` — t = Δp ÷ rate: 100 → 125 psi at 1000 rpm = 55.6 s ✓. | `bays/pneumatics/rigs/physics.js:27` | ✅ |  |  |
| PNE-F-10 | `applicationDrop` — Each application costs 12 % of applied psi from the tank. Simplified. | `bays/pneumatics/rigs/physics.js:29` | ✅ |  |  |
| PNE-F-11 | `tankPressureOverTime` — Linear pressure vs time. | `bays/pneumatics/rigs/physics.js:31` | ✅ |  |  |
| PNE-F-12 | `CHAMBER_AREAS` — Chamber types 16, 20, 24, 30, 36 in² ✓ (real type numbers = effective area). | `bays/pneumatics/rigs/physics.js:34` | ✅ |  |  |
| PNE-F-13 | `treadlePressure` — Treadle: p = pedal × supply ✓ (proportional, real valves have a hysteresis/follow-up). | `bays/pneumatics/rigs/physics.js:36` | ✅ |  |  |
| PNE-F-14 | `chamberForce` — F = p × A ✓. | `bays/pneumatics/rigs/physics.js:38` | ✅ |  |  |
| PNE-F-15 | `strokeDerate` — See flag. | `bays/pneumatics/rigs/physics.js:40` | ⚠️ Stroke limit fixed at 2.0 in for every chamber area (16–36 in²); see PNE-L-19. Force derate 25 % at the limit then falls to zero by +0.5 in is schematic. → **Fix:** Make the limit depend on the chamber type. _[sev 4]_ |  |  |
| PNE-F-16 | `outOfAdjustment` — Out of adjustment if stroke > 2.0 in. | `bays/pneumatics/rigs/physics.js:45` | ✅ |  |  |
| PNE-F-17 | `slackTorque` — Cam torque = F × 5.5 in ✓ (arm 5–6.5 in). | `bays/pneumatics/rigs/physics.js:47` | ✅ |  |  |
| PNE-F-18 | `shoeForce` — Shoe force = torque ÷ 0.6 in (effective cam radius). Gives ≈ 9× multiplication, plausible for S-cam. | `bays/pneumatics/rigs/physics.js:49` | ✅ |  |  |
| PNE-F-19 | `wheelBrakeTorque` — T = F_shoe × μ 0.4 × r 8 in ÷ 12 (lb-ft). μ 0.4 ✓, drum Ø 16.5 in = r 8.25 ✓. | `bays/pneumatics/rigs/physics.js:51` | ✅ |  |  |
| PNE-F-20 | `brakeChain` — Chain: pedal → p → chamber force × derate → slack torque → shoe force → wheel torque. Type 30 at 100 psi: 3000 lbf → 16 500 lb-in → 27 500 lbf → 7 300 lb-ft. | `bays/pneumatics/rigs/physics.js:53` | ✅ |  |  |
| PNE-F-21 | `brakeLagS` — Air lag = 0.1 + 0.012 s/m × length: 15 m → 0.28 s ✓ (FMVSS 121 ≤ 0.45 s). | `bays/pneumatics/rigs/physics.js:61` | ✅ |  |  |
| PNE-F-22 | `hydraulicLagS` — Hydraulic lag = 0.03 + 0.0005 × length. | `bays/pneumatics/rigs/physics.js:62` | ✅ |  |  |
| PNE-F-23 | `lagDistanceM` — d = v × lag. | `bays/pneumatics/rigs/physics.js:64` | ✅ |  |  |
| PNE-F-24 | `springApply` — Spring apply fraction: 0 above 45 psi, 1 below 20, linear between ✓ plausible. | `bays/pneumatics/rigs/physics.js:68` | ✅ |  |  |
| PNE-F-25 | `lowAirWarning` — Low-air warning < 60 psi ✓. | `bays/pneumatics/rigs/physics.js:73` | ✅ |  |  |
| PNE-F-26 | `SPRING_FORCE_LBF` — Spring force 2500 lbf ✓ (Type 30/30 ≈ 2000–2500 lbf). | `bays/pneumatics/rigs/physics.js:74` | ✅ |  |  |
| PNE-F-27 | `springBrakeForce` — Spring force = 2500 × apply fraction. | `bays/pneumatics/rigs/physics.js:75` | ✅ |  |  |
| PNE-F-28 | `springDecel` — See flag. | `bays/pneumatics/rigs/physics.js:77` | ⚠️ Spring-brake emergency deceleration of 4 m/s² (0.41 g) is high: spring brakes alone typically give ≈ 0.1–0.3 g on a loaded tractor-trailer (FMVSS 121 emergency-stop distances imply ≈ 0.26 g), and partial application between 45–20 psi gives less. → **Fix:** Use ≈ 2–3 m/s² or label "schematic". _[sev 4]_ |  |  |
| PNE-F-29 | `canReleaseParking` — Parking knob can be pushed in only if tank ≥ 60 psi (real ≈ 40–60 psi). | `bays/pneumatics/rigs/physics.js:79` | ✅ |  |  |
| PNE-F-30 | `leakStep` — Leak step. | `bays/pneumatics/rigs/physics.js:80` | ✅ |  |  |

## Defaults and presets (16)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| PNE-D-02 | `const sP = createSlider({ label: 'Push on both pistons (pressure)', min: 0, max: 10, step: 0.5, value: 0, unit: 'bar', format: (v) => v.toFixed(1),` | `bays/pneumatics/rigs/air-rig.js:18` | ✅ 0–10 bar for the air/oil demo. |  |  |
| PNE-D-03 | `const st = { psi: 105, loaded: true, rpm: 1000, leak: 0, t: 0, hist: [] };` | `bays/pneumatics/rigs/air-rig.js:47` | ✅ Tank 105 psi, compressor loaded, 1000 rpm. |  |  |
| PNE-D-05 | `const sR = createSlider({ label: 'Engine speed', min: 700, max: 2000, step: 100, value: st.rpm, unit: 'rpm', format: (v) => v.toLocaleString() });` | `bays/pneumatics/rigs/air-rig.js:49` | ✅ 700–2000 rpm. |  |  |
| PNE-D-06 | `const sL = createSlider({ label: 'Air leak', min: 0, max: 1, step: 0.05, value: 0, unit: 'psi per second', format: (v) => v.toFixed(2) });` | `bays/pneumatics/rigs/air-rig.js:50` | ✅ Leak 0–1 psi/s (FMVSS ≈ 2 psi/min = 0.03 psi/s allowed; demo is exaggerated, fine). |  |  |
| PNE-D-08 | `const SUPPLY = 120;` | `bays/pneumatics/rigs/brake-rig.js:9` | ✅ Supply 120 psi. |  |  |
| PNE-D-09 | `const st = { pedal: 0, area: 30, stroke: 1.0, len: 15 };` | `bays/pneumatics/rigs/brake-rig.js:14` | ✅ Type 30, 1.0 in stroke, 15 m. |  |  |
| PNE-D-10 | `const sP = createSlider({ label: 'Brake pedal', min: 0, max: 100, step: 5, value: 0, unit: '%',` | `bays/pneumatics/rigs/brake-rig.js:16` | ✅ 0–100 %. |  |  |
| PNE-D-11 | `const sS = createSlider({ label: 'Pushrod stroke (lining wear)', min: 0.5, max: 2.6, step: 0.1, value: st.stroke, unit: 'in', format: (v) => v.toFixed(1),` | `bays/pneumatics/rigs/brake-rig.js:17` | ✅ 0.5–2.6 in covers new to badly out of adjustment. |  |  |
| PNE-D-12 | `const sLen = createSlider({ label: 'Vehicle length (air line)', min: 6, max: 25, step: 1, value: st.len, unit: 'm' });` | `bays/pneumatics/rigs/brake-rig.js:18` | ✅ 6–25 m. |  |  |
| PNE-D-13 | `export const ATM_BAR = 1.013;` | `bays/pneumatics/rigs/physics.js:2` | ✅ 1.013 bar. |  |  |
| PNE-D-14 | `export const PSI_PER_BAR = 14.504;` | `bays/pneumatics/rigs/physics.js:3` | ✅ 14.504. |  |  |
| PNE-D-15 | `export const CUT_OUT = 125, CUT_IN = 100, LOW_AIR = 60, SPRING_START = 45, SPRING_FULL = 20, RELEASE_HOLD = 60;` | `bays/pneumatics/rigs/physics.js:12` | ⚠️ The bay is in US units (psi, in², lb-ft) while the rest of the site is SI; the site’s unit converter only changes some readouts. → **Fix:** Check the unit toggle works on this bay or state the unit system. _[sev 5]_ |  |  |
| PNE-D-16 | `export const CHAMBER_AREAS = [16, 20, 24, 30, 36]; // square inches (type numbers)` | `bays/pneumatics/rigs/physics.js:34` | ✅ 16–36 in². |  |  |
| PNE-D-17 | `export const SPRING_FORCE_LBF = 2500;` | `bays/pneumatics/rigs/physics.js:74` | ✅ 2500 lbf. |  |  |
| PNE-D-19 | `const st = { tank: 120, loaded: false, leak: 0, engine: true, park: false, v: 20, dist: 0, road: 0, hiss: false };` | `bays/pneumatics/rigs/spring-rig.js:15` | ✅ 120 psi tank, 20 m/s (72 km/h). |  |  |
| PNE-D-20 | `const sL = createSlider({ label: 'Air leak', min: 0, max: 2, step: 0.05, value: 0, unit: 'psi per second', format: (v) => v.toFixed(2) });` | `bays/pneumatics/rigs/spring-rig.js:17` | ✅ 0–2 psi/s leak. |  |  |

## Quizzes (inspections) (23)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| PNE-Q-01 | Q1 [air-vs-oil] “What is the main difference between air and hydraulic oil?” — A) Air squeezes into a smaller space, oil hardly does ✔ marked correct · B) Oil is lighter · C) Air cannot carry force · D) Oil is a gas — Explanation: “Air is compressible. That makes it springy, and a bit slower to respond.” | `bays/pneumatics/specs/inspections.js:4` | ✅ |  |  |
| PNE-Q-02 | Q2 [air-vs-oil] “What does the governor do?” — A) Stops and starts the compressor at cut-out and cut-in pressures ✔ marked correct · B) Steers the truck · C) Cools the air · D) Opens the brakes — Explanation: “It keeps tank pressure between about 100 and 125 psi.” | `bays/pneumatics/specs/inspections.js:5` | ⚠️ Fine; note a governor really signals the compressor’s unloader valve, it does not "stop and start" the compressor, which keeps turning with the engine. → **Fix:** Say "unloads and loads". _[sev 5]_ |  |  |
| PNE-Q-03 | Q3 [air-vs-oil] “When is the compressor loaded (pumping)?” — A) When pressure falls to the cut-in value ✔ marked correct · B) Only when you brake · C) Never when the engine runs · D) Only when the tank is full — Explanation: “The governor loads it at cut-in and unloads it at cut-out.” | `bays/pneumatics/specs/inspections.js:6` | ✅ |  |  |
| PNE-Q-04 | Q4 [air-vs-oil] “True or false: a faster engine fills the air tank faster.” — A) True ✔ marked correct · B) False — Explanation: “The compressor is driven by the engine, so more rpm means more air per second.” | `bays/pneumatics/specs/inspections.js:7` | ✅ |  |  |
| PNE-Q-05 | Q1 [service-brakes] “What makes the force in a brake chamber?” — A) Air pressure on the diaphragm area ✔ marked correct · B) A spring only · C) Hydraulic oil · D) The wheel speed — Explanation: “Force = pressure × area.” | `bays/pneumatics/specs/inspections.js:10` | ✅ |  |  |
| PNE-Q-06 | Q2 [service-brakes] “What does the S-cam do?” — A) Spreads the brake shoes against the drum ✔ marked correct · B) Makes air · C) Cools the drum · D) Measures speed — Explanation: “Turning the cam pushes the shoes outward.” | `bays/pneumatics/specs/inspections.js:11` | ✅ |  |  |
| PNE-Q-07 | Q3 [service-brakes] “The pushrod stroke is longer than the limit. What does that mean?” — A) The brake is out of adjustment and weak ✔ marked correct · B) The brake is extra strong · C) The tank is full · D) The compressor is broken — Explanation: “Wear makes the stroke grow. Past the limit the brake loses force.” | `bays/pneumatics/specs/inspections.js:12` | ✅ |  |  |
| PNE-Q-08 | Q4 [service-brakes] “Why do air brakes take longer to apply than hydraulic brakes?” — A) Air has to travel along the lines and fill the chambers ✔ marked correct · B) Oil is thicker · C) The pedal is heavier · D) The drums are bigger — Explanation: “That delay is called brake lag, and it grows with vehicle length.” | `bays/pneumatics/specs/inspections.js:13` | ✅ |  |  |
| PNE-Q-09 | Q5 [service-brakes] “You press the pedal halfway. About how much of the supply pressure reaches the chambers?” — A) About half ✔ marked correct · B) None · C) All of it · D) Double — Explanation: “The treadle valve gives pressure in proportion to how far you press.” | `bays/pneumatics/specs/inspections.js:14` | ✅ |  |  |
| PNE-Q-10 | Q1 [spring-brakes] “What holds the brakes on when a truck is parked?” — A) Powerful springs in the brake chambers ✔ marked correct · B) Air pressure · C) Hydraulic oil · D) The engine — Explanation: “Spring brakes are applied by the spring when air is released.” | `bays/pneumatics/specs/inspections.js:17` | ✅ |  |  |
| PNE-Q-11 | Q2 [spring-brakes] “What happens to the spring brakes if air pressure falls very low?” — A) They apply automatically ✔ marked correct · B) They release · C) Nothing · D) The compressor starts — Explanation: “That is the fail-safe: no air means brakes on.” | `bays/pneumatics/specs/inspections.js:18` | ✅ |  |  |
| PNE-Q-12 | Q3 [spring-brakes] “At about what pressure does the low-air warning come on?” — A) 60 psi ✔ marked correct · B) 5 psi · C) 120 psi · D) 200 psi — Explanation: “The warning gives the driver time to stop before the spring brakes begin to apply.” | `bays/pneumatics/specs/inspections.js:19` | ✅ |  |  |
| PNE-Q-13 | Q4 [spring-brakes] “What causes the hiss when you pull the yellow parking knob?” — A) Air leaving the spring brake chambers ✔ marked correct · B) The engine stopping · C) The tires deflating · D) The radio — Explanation: “Venting the air lets the springs apply.” | `bays/pneumatics/specs/inspections.js:20` | ✅ |  |  |
| PNE-Q-14 | Q1 [final] “Air is useful for brakes but slower to respond than oil because…” — A) It is compressible and has to fill the lines ✔ marked correct · B) It is heavier · C) It is thicker · D) It is hotter — Explanation: “The air has to travel and compress before pressure builds.” | `bays/pneumatics/specs/inspections.js:23` | ✅ |  |  |
| PNE-Q-15 | Q2 [final] “The governor cuts out the compressor at about…” — A) 125 psi ✔ marked correct · B) 25 psi · C) 300 psi · D) 60 psi — Explanation: “Cut-out is about 125 psi.” | `bays/pneumatics/specs/inspections.js:24` | ✅ |  |  |
| PNE-Q-16 | Q3 [final] “The governor starts the compressor again at about…” — A) 100 psi ✔ marked correct · B) 10 psi · C) 200 psi · D) 125 psi — Explanation: “Cut-in is about 100 psi.” | `bays/pneumatics/specs/inspections.js:25` | ✅ |  |  |
| PNE-Q-17 | Q4 [final] “A brake application uses air from the tank, so…” — A) The compressor has to replace it ✔ marked correct · B) The tank gets bigger · C) Nothing changes · D) The governor breaks — Explanation: “Pressure falls and the governor loads the compressor.” | `bays/pneumatics/specs/inspections.js:26` | ✅ |  |  |
| PNE-Q-18 | Q5 [final] “Chamber force equals…” — A) Pressure × diaphragm area ✔ marked correct · B) Pressure ÷ area · C) Area only · D) Pedal weight — Explanation: “A bigger chamber gives more force at the same pressure.” | `bays/pneumatics/specs/inspections.js:27` | ✅ |  |  |
| PNE-Q-19 | Q6 [final] “The slack adjuster is a…” — A) Lever that turns the camshaft and keeps the stroke short ✔ marked correct · B) Fuse · C) Air filter · D) Wheel bearing — Explanation: “It turns pushrod movement into cam rotation.” | `bays/pneumatics/specs/inspections.js:28` | ✅ |  |  |
| PNE-Q-20 | Q7 [final] “Out-of-adjustment brakes…” — A) Lose braking force ✔ marked correct · B) Brake harder · C) Use less air · D) Are quieter — Explanation: “The chamber runs out of stroke before the shoes clamp.” | `bays/pneumatics/specs/inspections.js:29` | ✅ |  |  |
| PNE-Q-21 | Q8 [final] “Spring brakes are called fail-safe because…” — A) They apply when air is lost ✔ marked correct · B) They never wear out · C) They need no springs · D) They release when air is lost — Explanation: “Loss of air leaves the springs to apply the brakes.” | `bays/pneumatics/specs/inspections.js:30` | ✅ |  |  |
| PNE-Q-22 | Q9 [final] “You see the low-air warning. What should you do?” — A) Stop safely and find the leak ✔ marked correct · B) Keep driving to the destination · C) Pull the parking knob at speed · D) Ignore it — Explanation: “Pressure is falling, and the spring brakes will start to apply.” | `bays/pneumatics/specs/inspections.js:31` | ✅ |  |  |
| PNE-Q-23 | Q10 [final] “Before working under a parked truck you should…” — A) Chock the wheels and not rely on air alone ✔ marked correct · B) Rely on the spring brakes only · C) Release the parking brake · D) Run the engine — Explanation: “Springs can be defeated if a chamber leaks or a brake is out of adjustment, so use wheel chocks.” | `bays/pneumatics/specs/inspections.js:32` | ✅ |  |  |

## Safety callouts (12)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| PNE-S-01 | “Safety: compressed air stores a lot of energy. Never loosen fittings or brake chambers on a system that still has air in it, and never open a spring brake chamber, because the spring is powerful enough to cause serious injury. Before getting under a parked truck, chock the wheels so it cannot move even if a brake fails.” | `bays/pneumatics/stations/03-spring-brakes-fail-safe.html:24` | ✅ |  |  |
| PNE-S-02 | “el('line', { x1: X0, y1: sy(P.LOW_AIR), x2: X1, y2: sy(P.LOW_AIR), stroke: 'var(--bad)', 'stroke-dasharray': '2 4' }), lbl(X1, sy(P.LOW_AIR) - 4, 'Low-air warning 60 psi', 'end', 11, false),” | `bays/pneumatics/rigs/air-rig.js:79` | ✅ |  |  |
| PNE-S-03 | “setText(msg, st.psi < P.LOW_AIR ? 'Pressure is below 60 psi. The low-air warning is on. On a real truck the spring brakes would soon start to apply.'” | `bays/pneumatics/rigs/air-rig.js:85` | ✅ |  |  |
| PNE-S-04 | “const svg = el('svg', { viewBox: '0 0 640 430', role: 'img', 'aria-label': 'A truck driving on a road, a spring brake chamber showing the spring held back by air, and a pressure bar with the low-air warning at 60 psi and the zone where the spring brakes apply between 45 and 20 psi.' });” | `bays/pneumatics/rigs/spring-rig.js:13` | ✅ |  |  |
| PNE-S-05 | “ro.innerHTML = [['psi', 'Tank air pressure'], ['warn', 'Low-air warning'], ['springs', 'Spring brakes applied'], ['speed', 'Truck speed'], ['state', 'State']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');” | `bays/pneumatics/rigs/spring-rig.js:32` | ✅ |  |  |
| PNE-S-06 | “el('line', { x1: px(P.LOW_AIR), y1: Y - 10, x2: px(P.LOW_AIR), y2: Y + 38, stroke: 'var(--text)', 'stroke-width': 3, 'stroke-dasharray': '4 3' }), lbl(px(P.LOW_AIR), Y - 14, 'Low-air warning 60 psi', 'middle', 11),” | `bays/pneumatics/rigs/spring-rig.js:71` | ✅ |  |  |
| PNE-S-07 | “: frac > 0.05 ? 'Air has dropped so low the springs are overpowering it and applying the brakes. This is not a gentle stop, so the driver should have pulled over at the 60 psi warning.'” | `bays/pneumatics/rigs/spring-rig.js:80` | ✅ |  |  |
| PNE-S-08 | “: warn ? 'The low-air warning is on. The driver should stop safely now, before the spring brakes begin to apply around 45 psi.'” | `bays/pneumatics/rigs/spring-rig.js:81` | ✅ |  |  |
| PNE-S-09 | “if (lastWarn !== null && lastWarn !== warn) announce(warn ? 'Low air warning' : 'Air pressure OK');” | `bays/pneumatics/rigs/spring-rig.js:84` | ✅ |  |  |
| PNE-S-M1 | “MISSING: drain air tanks with eye protection and stand clear – the discharge can spray oil, water and debris at 100+ psi; in cold weather moisture freezes in lines and valves.” | `bays/pneumatics/stations/01-air-vs-oil.html:22` | ⚠️ The station tells learners to "drain the tank" in the simulator without a hazard note. → **Fix:** Add a Safety callout to Station 1. _[sev 2]_ |  |  |
| PNE-S-M2 | “MISSING: never point compressed air at skin or use it to blow dust off clothing – air injected through the skin can cause serious injury; wear eye protection; never exceed 30 psi at a blow gun nozzle.” | `bays/pneumatics/stations/01-air-vs-oil.html:22` | ⚠️ Compressed air injection is a standard hazard of any pneumatics lesson. → **Fix:** Add to Station 1. _[sev 2]_ |  |  |
| PNE-S-M3 | “MISSING: do not drive with low air; build pressure above the warning level and check the buzzer/warning before moving; wait for the compressor to build; never "cage" a spring brake without training.” | `bays/pneumatics/stations/03-spring-brakes-fail-safe.html:24` | ⚠️ The station shows warning thresholds but gives no pre-trip air-brake check guidance. → **Fix:** Add to Station 3 safety callout. _[sev 2]_ |  |  |

## Glossary (20)

| ID | Item (quoted) | Source | Your check | Reviewer mark | Reviewer note |
|---|---|---|---|---|---|
| PNE-G-01 | **pneumatics**: “Using compressed air, instead of liquid, to move things and carry force.” | `bays/pneumatics/specs/glossary.js:3` | ✅ |  |  |
| PNE-G-02 | **compressible**: “Able to be squeezed into a smaller space. Air is compressible, oil is almost not.” | `bays/pneumatics/specs/glossary.js:4` | ✅ |  |  |
| PNE-G-03 | **air-compressor**: “An engine-driven pump that squeezes air and sends it to the tanks.” | `bays/pneumatics/specs/glossary.js:5` | ✅ |  |  |
| PNE-G-04 | **governor**: “A valve that tells the compressor to stop pumping (cut-out) when the tank is full and start again (cut-in) when pressure drops.” | `bays/pneumatics/specs/glossary.js:6` | ⚠️ Governor "tells the compressor to stop pumping" – the compressor keeps turning; the governor makes it idle (unloaded) by venting the head. → **Fix:** "…to stop pumping air (it idles unloaded)". _[sev 5]_ |  |  |
| PNE-G-05 | **cut-out**: “The tank pressure, about 125 psi, at which the governor stops the compressor from pumping.” | `bays/pneumatics/specs/glossary.js:7` | ✅ |  |  |
| PNE-G-06 | **cut-in**: “The tank pressure, about 100 psi, at which the governor lets the compressor start pumping again.” | `bays/pneumatics/specs/glossary.js:8` | ✅ |  |  |
| PNE-G-07 | **psi**: “Pounds per square inch, a common unit of pressure. Truck air systems run at about 100 to 125 psi.” | `bays/pneumatics/specs/glossary.js:9` | ✅ |  |  |
| PNE-G-08 | **air-tank**: “A steel tank that stores compressed air for the brakes.” | `bays/pneumatics/specs/glossary.js:10` | ✅ |  |  |
| PNE-G-09 | **treadle-valve**: “The brake pedal valve. The harder you press, the more air pressure it sends to the brake chambers.” | `bays/pneumatics/specs/glossary.js:11` | ✅ |  |  |
| PNE-G-10 | **brake-chamber**: “A round can with a flexible diaphragm. Air pushes the diaphragm, which pushes a rod.” | `bays/pneumatics/specs/glossary.js:12` | ✅ |  |  |
| PNE-G-11 | **pushrod**: “The rod that the brake chamber pushes out. It turns the slack adjuster.” | `bays/pneumatics/specs/glossary.js:13` | ✅ |  |  |
| PNE-G-12 | **slack-adjuster**: “A lever on the brake camshaft. The pushrod swings it, and it adjusts to take up lining wear.” | `bays/pneumatics/specs/glossary.js:14` | ✅ |  |  |
| PNE-G-13 | **s-cam**: “An S-shaped cam that spreads the brake shoes apart against the drum when it turns.” | `bays/pneumatics/specs/glossary.js:15` | ✅ |  |  |
| PNE-G-14 | **brake-shoe**: “A curved block with friction lining that presses on the inside of the drum.” | `bays/pneumatics/specs/glossary.js:16` | ✅ |  |  |
| PNE-G-15 | **brake-lag**: “The short delay before air brakes apply, because air has to travel along the lines and fill the chambers.” | `bays/pneumatics/specs/glossary.js:17` | ✅ |  |  |
| PNE-G-16 | **out-of-adjustment**: “When lining wear makes the pushrod travel too far, so the brake loses force. A common reason trucks fail inspection.” | `bays/pneumatics/specs/glossary.js:18` | ✅ |  |  |
| PNE-G-17 | **spring-brake**: “A powerful spring in the brake chamber that applies the brake when air is released. It is the parking brake and the fail-safe.” | `bays/pneumatics/specs/glossary.js:19` | ✅ |  |  |
| PNE-G-18 | **fail-safe**: “A design that goes to the safe condition (brakes on) when something fails (air lost).” | `bays/pneumatics/specs/glossary.js:20` | ✅ |  |  |
| PNE-G-19 | **low-air-warning**: “A light and buzzer that come on when air pressure falls below about 60 psi.” | `bays/pneumatics/specs/glossary.js:21` | ✅ |  |  |
| PNE-G-20 | **parking-brake-valve**: “The yellow knob on the dash. Pull it out and the spring brakes apply. Push it in with enough air and they release.” | `bays/pneumatics/specs/glossary.js:22` | ✅ |  |  |

## Worked-number checks (run against the real modules)

- Boyle: air at 10 bar gauge → 1.013/11.013 = 9.2 % ✅; oil at 10 bar → 99.93 % ✅.
- Fill 100 → 125 psi at 1000 rpm = 25/0.45 = 55.6 s ✅ matches text (55 s).
- Type 30 chamber at 100 psi, stroke 1 in: 3000 lbf × 5.5 in = 16 500 lb-in; ÷ 0.6 = 27 500 lbf; × 0.4 × 8/12 = 7 333 lb-ft ✅ (consistent with PNE-L-21..23).
- Spring brakes: 45 psi → 0 %, 32.5 psi → 50 %, ≤ 20 psi → 100 % ✅.

