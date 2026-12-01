const TF = ['True', 'False'];
export const INSPECTION = {
  'air-vs-oil': [
    { q: 'What is the main difference between air and hydraulic oil?', choices: ['Air squeezes into a smaller space, oil hardly does', 'Oil is lighter', 'Air cannot carry force', 'Oil is a gas'], answer: 0, explain: 'Air is compressible. That makes it springy, and a bit slower to respond.' },
    { q: 'What does the governor do?', choices: ['Stops and starts the compressor at cut-out and cut-in pressures', 'Steers the truck', 'Cools the air', 'Opens the brakes'], answer: 0, explain: 'It keeps tank pressure between about 100 and 125 psi.' },
    { q: 'When is the compressor loaded (pumping)?', choices: ['When pressure falls to the cut-in value', 'Only when you brake', 'Never when the engine runs', 'Only when the tank is full'], answer: 0, explain: 'The governor loads it at cut-in and unloads it at cut-out.' },
    { q: 'True or false: a faster engine fills the air tank faster.', choices: TF, answer: 0, explain: 'The compressor is driven by the engine, so more rpm means more air per second.' },
  ],
  'service-brakes': [
    { q: 'What makes the force in a brake chamber?', choices: ['Air pressure on the diaphragm area', 'A spring only', 'Hydraulic oil', 'The wheel speed'], answer: 0, explain: 'Force = pressure × area.' },
    { q: 'What does the S-cam do?', choices: ['Spreads the brake shoes against the drum', 'Makes air', 'Cools the drum', 'Measures speed'], answer: 0, explain: 'Turning the cam pushes the shoes outward.' },
    { q: 'The pushrod stroke is longer than the limit. What does that mean?', choices: ['The brake is out of adjustment and weak', 'The brake is extra strong', 'The tank is full', 'The compressor is broken'], answer: 0, explain: 'Wear makes the stroke grow. Past the limit the brake loses force.' },
    { q: 'Why do air brakes take longer to apply than hydraulic brakes?', choices: ['Air has to travel along the lines and fill the chambers', 'Oil is thicker', 'The pedal is heavier', 'The drums are bigger'], answer: 0, explain: 'That delay is called brake lag, and it grows with vehicle length.' },
    { q: 'You press the pedal halfway. About how much of the supply pressure reaches the chambers?', choices: ['About half', 'None', 'All of it', 'Double'], answer: 0, explain: 'The treadle valve gives pressure in proportion to how far you press.' },
  ],
  'spring-brakes': [
    { q: 'What holds the brakes on when a truck is parked?', choices: ['Powerful springs in the brake chambers', 'Air pressure', 'Hydraulic oil', 'The engine'], answer: 0, explain: 'Spring brakes are applied by the spring when air is released.' },
    { q: 'What happens to the spring brakes if air pressure falls very low?', choices: ['They apply automatically', 'They release', 'Nothing', 'The compressor starts'], answer: 0, explain: 'That is the fail-safe: no air means brakes on.' },
    { q: 'At about what pressure does the low-air warning come on?', choices: ['60 psi', '5 psi', '120 psi', '200 psi'], answer: 0, explain: 'The warning gives the driver time to stop before the spring brakes begin to apply.' },
    { q: 'What causes the hiss when you pull the yellow parking knob?', choices: ['Air leaving the spring brake chambers', 'The engine stopping', 'The tires deflating', 'The radio'], answer: 0, explain: 'Venting the air lets the springs apply.' },
  ],
  final: [
    { station: 'air-vs-oil', q: 'Air is useful for brakes but slower to respond than oil because…', choices: ['It is compressible and has to fill the lines', 'It is heavier', 'It is thicker', 'It is hotter'], answer: 0, explain: 'The air has to travel and compress before pressure builds.' },
    { station: 'air-vs-oil', q: 'The governor cuts out the compressor at about…', choices: ['125 psi', '25 psi', '300 psi', '60 psi'], answer: 0, explain: 'Cut-out is about 125 psi.' },
    { station: 'air-vs-oil', q: 'The governor starts the compressor again at about…', choices: ['100 psi', '10 psi', '200 psi', '125 psi'], answer: 0, explain: 'Cut-in is about 100 psi.' },
    { station: 'air-vs-oil', q: 'A brake application uses air from the tank, so…', choices: ['The compressor has to replace it', 'The tank gets bigger', 'Nothing changes', 'The governor breaks'], answer: 0, explain: 'Pressure falls and the governor loads the compressor.' },
    { station: 'service-brakes', q: 'Chamber force equals…', choices: ['Pressure × diaphragm area', 'Pressure ÷ area', 'Area only', 'Pedal weight'], answer: 0, explain: 'A bigger chamber gives more force at the same pressure.' },
    { station: 'service-brakes', q: 'The slack adjuster is a…', choices: ['Lever that turns the camshaft and keeps the stroke short', 'Fuse', 'Air filter', 'Wheel bearing'], answer: 0, explain: 'It turns pushrod movement into cam rotation.' },
    { station: 'service-brakes', q: 'Out-of-adjustment brakes…', choices: ['Lose braking force', 'Brake harder', 'Use less air', 'Are quieter'], answer: 0, explain: 'The chamber runs out of stroke before the shoes clamp.' },
    { station: 'spring-brakes', q: 'Spring brakes are called fail-safe because…', choices: ['They apply when air is lost', 'They never wear out', 'They need no springs', 'They release when air is lost'], answer: 0, explain: 'Loss of air leaves the springs to apply the brakes.' },
    { station: 'spring-brakes', q: 'You see the low-air warning. What should you do?', choices: ['Stop safely and find the leak', 'Keep driving to the destination', 'Pull the parking knob at speed', 'Ignore it'], answer: 0, explain: 'Pressure is falling, and the spring brakes will start to apply.' },
    { station: 'spring-brakes', q: 'Before working under a parked truck you should…', choices: ['Chock the wheels and not rely on air alone', 'Rely on the spring brakes only', 'Release the parking brake', 'Run the engine'], answer: 0, explain: 'Springs can be defeated if a chamber leaks or a brake is out of adjustment, so use wheel chocks.' },
  ],
};
