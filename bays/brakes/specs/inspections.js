const TF = ['True', 'False'];
export const INSPECTION = {
  stopping: [
    { q: 'What do brakes do with the car’s motion energy?', choices: ['Destroy it', 'Turn it into heat', 'Store it in the tires', 'Turn it into fuel'], answer: 1, explain: 'Friction converts the kinetic energy into heat in the pads and rotors.' },
    { q: 'You double your speed. About how much longer is the braking distance?', choices: ['The same', '2 times', '4 times', '8 times'], answer: 2, explain: 'Distance grows with the square of speed, so 2 × speed means 4 × the braking distance.' },
    { q: 'True or false: the total stopping distance includes the distance travelled while you react.', choices: TF, answer: 0, explain: 'Stopping distance = reaction distance + braking distance.' },
    { q: 'Which road gives the longest braking distance at the same speed?', choices: ['Dry', 'Wet', 'Icy', 'They are all equal'], answer: 2, explain: 'Less grip means less braking force, so the car needs much more road.' },
  ],
  'discs-drums': [
    { q: 'In a disc brake, what squeezes the pads onto the rotor?', choices: ['A spring', 'Hydraulic pistons in the caliper', 'The engine', 'Air'], answer: 1, explain: 'Brake fluid pressure pushes the caliper pistons, which clamp the pads.' },
    { q: 'What does “self-energizing” mean for a drum brake?', choices: ['It makes its own electricity', 'The spinning drum drags a shoe harder into itself, boosting the braking', 'It cools itself', 'It never wears out'], answer: 1, explain: 'The leading shoe is pulled into the drum, so the brake helps apply itself.' },
    { q: 'Brake fade happens when…', choices: ['The brakes are too cold', 'The brakes get so hot that the pads lose grip', 'The fluid runs out', 'The tires are worn'], answer: 1, explain: 'Past a certain temperature the pad friction drops, so the same pedal push brakes less.' },
    { q: 'True or false: drum brakes are more sensitive to a drop in pad friction than disc brakes.', choices: TF, answer: 0, explain: 'The self-energizing effect swings strongly with friction, so drums can go from grabby to weak quickly.' },
  ],
  abs: [
    { q: 'What problem does ABS prevent?', choices: ['Engine overheating', 'Wheels locking up and skidding', 'Flat tires', 'Brake pads wearing'], answer: 1, explain: 'It stops the wheels from locking so you keep steering control and grip.' },
    { q: 'A locked, skidding tire has…', choices: ['More grip than a rolling tire at its best', 'Less grip than a tire rolling at a little slip', 'Exactly zero grip always', 'Infinite grip'], answer: 1, explain: 'Grip peaks when the tire is slipping just a little (around 15%), and falls when it skids.' },
    { q: 'How does ABS know a wheel is about to lock?', choices: ['It listens for squealing', 'Wheel-speed sensors', 'The driver tells it', 'The fuel gauge'], answer: 1, explain: 'A wheel-speed sensor reports each wheel’s speed so the computer can spot one slowing too fast.' },
    { q: 'True or false: with ABS you should pump the brake pedal yourself.', choices: TF, answer: 1, explain: 'Press firmly and hold. The ABS pumps the brakes for you, much faster than a foot can.' },
  ],
  final: [
    { station: 'stopping', q: 'Braking turns kinetic energy into…', choices: ['Light', 'Heat', 'Sound only', 'Electricity'], answer: 1, explain: 'Friction makes heat.' },
    { station: 'stopping', q: 'Going from 50 to 100 km/h makes the braking distance about…', choices: ['2×', '3×', '4×', '10×'], answer: 2, explain: 'Distance goes with speed squared.' },
    { station: 'stopping', q: 'Stopping distance is…', choices: ['Braking distance only', 'Reaction distance + braking distance', 'Reaction distance only', 'Twice the braking distance'], answer: 1, explain: 'You travel during your reaction time too.' },
    { station: 'discs-drums', q: 'Which part clamps the pads in a disc brake?', choices: ['Drum', 'Shoe', 'Caliper', 'Alternator'], answer: 2, explain: 'The caliper holds the pistons and pads.' },
    { station: 'discs-drums', q: 'Drum brakes get extra force from…', choices: ['Self-energizing action', 'A bigger pedal', 'Extra fluid', 'Cooling fins'], answer: 0, explain: 'The turning drum drags the leading shoe in tighter.' },
    { station: 'discs-drums', q: 'Very hot brakes that stop poorly show…', choices: ['Brake fade', 'ABS', 'Low tire pressure', 'A full tank'], answer: 0, explain: 'Pad friction drops at high temperature.' },
    { station: 'abs', q: 'ABS keeps the tire slipping at about…', choices: ['0%', '15–20%', '50%', '100%'], answer: 1, explain: 'That is near the peak of tire grip.' },
    { station: 'abs', q: 'On ice, an ABS stop compared with locked wheels is generally…', choices: ['Shorter and steerable', 'Longer', 'Identical', 'Impossible'], answer: 0, explain: 'The rolling-ish tire grips better than a skidding one, and you can steer.' },
    { station: 'abs', q: 'True or false: ABS lets you brake harder than the tires can grip.', choices: TF, answer: 1, explain: 'It cannot beat grip. It helps you use the grip you have.' },
    { station: 'discs-drums', q: 'Brake hydraulics (from the Hydraulics bay) pushes on…', choices: ['Caliper pistons or wheel cylinders', 'The fuel pump', 'The radiator', 'The battery'], answer: 0, explain: 'Fluid pressure moves the pistons that apply the pads or shoes.' },
  ],
};
