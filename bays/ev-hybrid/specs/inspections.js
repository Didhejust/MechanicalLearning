const TF = ['True', 'False'];
export const INSPECTION = {
  'battery-pack': [
    { q: 'What happens to pack voltage when you add more cells in series?', choices: ['It goes up', 'It goes down', 'It stays the same', 'It becomes AC'], answer: 0, explain: 'Series voltages add: each cell adds about 3.7 V.' },
    { q: 'What does adding strings of cells in parallel increase?', choices: ['Capacity (energy), at the same voltage', 'Voltage only', 'The car’s weight only', 'Nothing'], answer: 0, explain: 'Parallel strings add capacity (amp-hours) without changing voltage.' },
    { q: 'What colour are high-voltage cables in an electric car?', choices: ['Orange', 'Green', 'White', 'Black'], answer: 0, explain: 'Orange warns of high voltage. Treat them as dangerous.' },
    { q: 'True or false: a car with a bigger battery always goes twice as far, because the extra weight does not matter.', choices: TF, answer: 1, explain: 'Extra weight uses more energy per km, so the gain is less than proportional.' },
  ],
  'electric-motor': [
    { q: 'What makes the rotor of an AC motor spin?', choices: ['A rotating magnetic field from the stator', 'A fuel explosion', 'A belt', 'A spark'], answer: 0, explain: 'Three-phase currents create a magnetic field that rotates and drags the rotor with it.' },
    { q: 'Why can electric cars manage with one gear?', choices: ['A motor delivers torque over a very wide speed range', 'They are slow', 'They have no wheels', 'The battery is heavy'], answer: 0, explain: 'Torque is high from zero rpm and the motor can spin to 12,000 rpm or more.' },
    { q: 'Compared with a combustion engine, an electric motor gives its maximum torque…', choices: ['From zero rpm', 'Only at high rpm', 'Only at the redline', 'Only when warm'], answer: 0, explain: 'That is why electric cars feel so quick off the line.' },
    { q: 'Above the motor’s base speed, torque…', choices: ['Falls, because power is the limit', 'Rises', 'Stays flat', 'Reverses'], answer: 0, explain: 'Power is torque × speed. At constant power, torque falls as speed rises.' },
  ],
  'regen-hybrids': [
    { q: 'How does regenerative braking work?', choices: ['The motor acts as a generator and charges the battery', 'The brakes make electricity directly', 'The tires store energy', 'The engine starts'], answer: 0, explain: 'The motor resists the car’s motion and sends the energy back to the battery.' },
    { q: 'Why do EVs still need friction brakes?', choices: ['Regen is limited at low speed, high demand and a full battery', 'Regen never works', 'They look better', 'Friction brakes charge the battery'], answer: 0, explain: 'The computer blends regen and friction so the stop is always strong enough.' },
    { q: 'In a series hybrid, what drives the wheels?', choices: ['Only the electric motor', 'Only the engine', 'Both always', 'Neither'], answer: 0, explain: 'The engine only turns a generator.' },
    { q: 'In a parallel hybrid, at highway cruise the car often…', choices: ['Runs mostly on the engine', 'Runs only on the battery', 'Switches the engine off and rolls', 'Needs no energy'], answer: 0, explain: 'The engine is efficient at steady load, so it drives the wheels directly.' },
  ],
  final: [
    { station: 'battery-pack', q: 'More cells in series gives…', choices: ['Higher voltage', 'Lower voltage', 'Less energy only', 'AC power'], answer: 0, explain: 'Voltages add in series.' },
    { station: 'battery-pack', q: 'Pack energy (kWh) depends on…', choices: ['Voltage and capacity together', 'Colour', 'Tire size', 'Only the cable length'], answer: 0, explain: 'Energy = voltage × amp-hours.' },
    { station: 'battery-pack', q: 'Before working near the high-voltage system you should…', choices: ['Follow the shutdown procedure and use trained, insulated methods', 'Cut the orange cable to test it', 'Assume it is safe because the car is off', 'Touch the cable quickly'], answer: 0, explain: 'High voltage can kill. Only trained people should work on it, with the system locked out.' },
    { station: 'battery-pack', q: 'Which makes range worse?', choices: ['Higher speed', 'Lower speed', 'Smoother driving', 'A lighter car'], answer: 0, explain: 'Air drag grows with the square of speed.' },
    { station: 'electric-motor', q: 'The stator’s job is to…', choices: ['Create a rotating magnetic field', 'Spin as the output shaft', 'Store energy', 'Cool the battery'], answer: 0, explain: 'The rotor then follows the field.' },
    { station: 'electric-motor', q: 'An electric motor’s torque curve is flat up to…', choices: ['The base speed', 'The redline', 'Zero rpm only', '100 rpm'], answer: 0, explain: 'Then constant power takes over.' },
    { station: 'electric-motor', q: 'The inverter…', choices: ['Turns battery DC into three-phase AC for the motor', 'Cools the pack', 'Charges the 12 V battery only', 'Opens the doors'], answer: 0, explain: 'It also controls the motor’s speed and torque.' },
    { station: 'regen-hybrids', q: 'Regen works best…', choices: ['In moderate braking at moderate speed with room in the battery', 'With a full battery', 'Right at a standstill', 'Only in reverse'], answer: 0, explain: 'A full battery or a near-stopped car limits regen.' },
    { station: 'regen-hybrids', q: 'A parallel hybrid differs from a series hybrid because…', choices: ['The engine can drive the wheels directly', 'It has no battery', 'It has no motor', 'It has no wheels'], answer: 0, explain: 'In a series hybrid the engine only turns a generator.' },
    { station: 'regen-hybrids', q: 'During braking a hybrid’s battery is…', choices: ['Charged by regen', 'Always discharged', 'Disconnected', 'Replaced'], answer: 0, explain: 'Regen puts motion energy back into the battery.' },
  ],
};
