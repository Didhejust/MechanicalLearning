const TF = ['True', 'False'];
export const INSPECTION = {
  gears: [
    { q: 'A 12-tooth gear drives a 36-tooth gear. What is the gear ratio?', choices: ['1/3', '1', '3', '36'], answer: 2, explain: 'Ratio = driven teeth ÷ driver teeth = 36 ÷ 12 = 3.' },
    { q: 'With that 3:1 ratio, the output gear turns…', choices: ['3 times faster with 3 times less torque', '3 times slower with about 3 times more torque', 'At the same speed', 'Twice as fast'], answer: 1, explain: 'A ratio above 1 trades speed for torque.' },
    { q: 'True or false: gears can make more power than they receive.', choices: TF, answer: 1, explain: 'Gears trade speed for torque. Power out is the same as power in, minus a little lost to friction.' },
    { q: 'You want a bicycle to climb a steep hill with less effort. Choose…', choices: ['A high ratio (big driven gear)', 'A very low ratio', 'No gears', 'A smaller wheel'], answer: 0, explain: 'A big ratio multiplies your push, though you pedal more turns per metre.' },
  ],
  gearbox: [
    { q: 'Why does a car need several gears?', choices: ['To look sporty', 'So the engine can stay in its best rpm range at different speeds', 'To save oil', 'Because wheels are heavy'], answer: 1, explain: 'Engines only work well over a range of rpm, so we change the ratio as the car speeds up.' },
    { q: 'Which gear gives the most force at the wheels?', choices: ['1st gear', '3rd gear', '5th gear', 'All the same'], answer: 0, explain: 'The lowest gear has the biggest ratio, so the most torque to the wheels.' },
    { q: 'You are at 6500 rpm, the redline, in 2nd gear. What should you do?', choices: ['Stay there', 'Shift to a higher gear', 'Shift to 1st', 'Turn off the engine'], answer: 1, explain: 'A higher gear lowers the engine rpm for the same road speed.' },
    { q: 'True or false: a high gear is good for pulling away from a standstill.', choices: TF, answer: 1, explain: 'A high gear gives little wheel force, so the engine strains. Start in a low gear.' },
  ],
  clutch: [
    { q: 'What does the clutch do?', choices: ['Cools the engine', 'Connects and disconnects engine power to the gearbox', 'Makes power', 'Steers the car'], answer: 1, explain: 'It lets you pull away smoothly and change gears.' },
    { q: 'A slipping clutch is…', choices: ['Passing torque with the plates spinning at different speeds, making heat', 'Perfectly efficient', 'Disconnected', 'Frozen'], answer: 0, explain: 'Sliding friction turns energy into heat, which is why you should not slip a clutch for long.' },
    { q: 'What replaces the clutch in an automatic car?', choices: ['A bigger engine', 'A torque converter', 'A chain', 'Nothing'], answer: 1, explain: 'Oil in the converter carries the drive without plates touching.' },
    { q: 'True or false: a torque converter multiplies torque when the car starts moving from a stop.', choices: TF, answer: 0, explain: 'At stall it can double the torque, then it settles to about 1:1 as the turbine catches up.' },
  ],
  final: [
    { station: 'gears', q: 'Gear ratio is…', choices: ['Driver ÷ driven teeth', 'Driven ÷ driver teeth', 'Teeth × teeth', 'Speed × torque'], answer: 1, explain: 'Driven teeth ÷ driver teeth.' },
    { station: 'gears', q: 'A ratio of 4 gives output speed that is…', choices: ['4× faster', '4× slower', 'The same', '16× slower'], answer: 1, explain: 'Output rpm = input rpm ÷ ratio.' },
    { station: 'gears', q: 'True or false: gears give you free power.', choices: TF, answer: 1, explain: 'They only trade speed for torque.' },
    { station: 'gearbox', q: 'Which gear is best for climbing a steep hill from a stop?', choices: ['1st', '5th', 'Neutral', 'Reverse'], answer: 0, explain: 'Low gear means more wheel force.' },
    { station: 'gearbox', q: 'The redline is…', choices: ['A safety limit on engine speed', 'A fuel level', 'A tire mark', 'A gear ratio'], answer: 0, explain: 'Past it, the engine can be damaged.' },
    { station: 'gearbox', q: 'Highway cruising is usually in a high gear because…', choices: ['It keeps engine rpm low at high road speed', 'It adds torque', 'It cools the tires', 'It is required by law'], answer: 0, explain: 'A low ratio spins the engine slower for the same road speed.' },
    { station: 'clutch', q: 'The part that smooths pulling away in a manual car is the…', choices: ['Clutch', 'Radiator', 'Alternator', 'Tire'], answer: 0, explain: 'Partly engaging it lets the plates slip and speed up gradually.' },
    { station: 'clutch', q: 'Slipping a clutch creates…', choices: ['Heat', 'Extra power', 'More fuel', 'Cold'], answer: 0, explain: 'Friction between sliding surfaces makes heat.' },
    { station: 'clutch', q: 'Automatic cars usually use a…', choices: ['Torque converter', 'Brake drum', 'Radiator', 'Alternator'], answer: 0, explain: 'A torque converter: an oil drive with a stator, so no clutch pedal is needed.' },
    { station: 'clutch', q: 'True or false: a torque converter can double torque at a standstill.', choices: TF, answer: 0, explain: 'About 2 times at stall, 1 times at coupling.' },
  ],
};
