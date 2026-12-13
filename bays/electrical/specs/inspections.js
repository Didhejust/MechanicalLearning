const TF = ['True', 'False'];
export const INSPECTION = {
  ohm: [
    { q: 'A 12 V battery drives current through a 4 Ω lamp. What is the current?', choices: ['0.33 A', '3 A', '48 A', '8 A'], answer: 1, explain: 'I = V ÷ R = 12 ÷ 4 = 3 A.' },
    { q: 'You double the resistance but keep the same voltage. The current…', choices: ['Doubles', 'Halves', 'Stays the same', 'Becomes zero'], answer: 1, explain: 'I = V ÷ R, so more resistance means less current.' },
    { q: 'In the water analogy, which matches voltage?', choices: ['Water pressure', 'Pipe width', 'Water flow rate', 'The tank size'], answer: 0, explain: 'Voltage is the push (pressure), current is the flow, resistance is a narrow pipe.' },
    { q: 'A 12 V lamp draws 5 A. How much power does it use?', choices: ['2.4 W', '17 W', '60 W', '600 W'], answer: 2, explain: 'Power = volts × amps = 12 × 5 = 60 W.' },
  ],
  circuits: [
    { q: 'Why are car headlights wired in parallel?', choices: ['To look good', 'Each gets full voltage and one can fail without the other going out', 'To use less wire', 'So they are dimmer'], answer: 1, explain: 'In parallel, each branch is independent and gets the full battery voltage.' },
    { q: 'Three identical lamps are wired in series on one battery. Compared with one lamp alone, each is…', choices: ['Brighter', 'The same', 'Dimmer', 'Off'], answer: 2, explain: 'The voltage is shared between them, so each gets a third.' },
    { q: 'What does a fuse protect?', choices: ['The battery from going flat', 'The wiring from overheating when current is too high', 'The bulbs from dust', 'The engine from stalling'], answer: 1, explain: 'It melts and opens the circuit before the wires get hot enough to start a fire.' },
    { q: 'True or false: you can safely replace a blown 10 A fuse with a 30 A fuse to stop it blowing.', choices: TF, answer: 1, explain: 'The fuse blew for a reason. A bigger fuse lets wires carry more current than they are built for.' },
  ],
  charging: [
    { q: 'What does the alternator do?', choices: ['Stores energy', 'Generates electricity when driven by the engine', 'Starts the engine', 'Cools the battery'], answer: 1, explain: 'A belt turns it and it recharges the battery and runs the car’s electrics.' },
    { q: 'You idle in traffic with the lights, heater and rear defrost all on. The battery will probably…', choices: ['Charge faster', 'Slowly drain', 'Stay exactly the same', 'Explode'], answer: 1, explain: 'At idle the alternator makes little current, so demand can exceed supply and the battery covers the gap.' },
    { q: 'What happens if the alternator belt breaks?', choices: ['Nothing', 'The battery supplies everything until it runs flat', 'The engine stops at once', 'The headlights get brighter'], answer: 1, explain: 'With no alternator, the car runs on battery alone for a limited time.' },
    { q: 'True or false: a battery rated 60 Ah can supply about 3 A for 20 hours.', choices: TF, answer: 0, explain: '60 Ah ÷ 3 A = 20 hours, which is how the rating is measured. At much higher currents a real battery lasts less than the simple sum.' },
  ],
  final: [
    { station: 'ohm', q: 'Ohm’s law says…', choices: ['V = I × R', 'V = I + R', 'V = R ÷ I', 'V = I ÷ R'], answer: 0, explain: 'Voltage equals current times resistance.' },
    { station: 'ohm', q: 'A 6 Ω lamp on 12 V draws…', choices: ['0.5 A', '2 A', '6 A', '72 A'], answer: 1, explain: '12 ÷ 6 = 2 A.' },
    { station: 'ohm', q: 'Power in watts is…', choices: ['Volts × amps', 'Volts ÷ amps', 'Amps ÷ volts', 'Volts + amps'], answer: 0, explain: 'P = V × I.' },
    { station: 'circuits', q: 'In a series circuit, one open switch…', choices: ['Stops all current', 'Does nothing', 'Doubles the current', 'Dims only that lamp'], answer: 0, explain: 'There is only one path, so any break stops everything.' },
    { station: 'circuits', q: 'A short circuit causes…', choices: ['A very large current', 'No current', 'A dim light', 'A cold wire'], answer: 0, explain: 'Almost no resistance means a huge current.' },
    { station: 'circuits', q: 'A fuse should be rated…', choices: ['Just above the normal current of the circuit', 'As large as possible', 'At 1 A for everything', 'Higher than the wire can take'], answer: 0, explain: 'It should blow before the wiring is overloaded.' },
    { station: 'charging', q: 'The regulator keeps the charging voltage at about…', choices: ['5 V', '14.4 V', '48 V', '240 V'], answer: 1, explain: 'Slightly above battery voltage, so it charges without overcharging.' },
    { station: 'charging', q: 'At idle, the alternator output is…', choices: ['Low', 'At its maximum', 'Zero always', 'Higher than at 4000 rpm'], answer: 0, explain: 'It makes more current as engine speed rises.' },
    { station: 'charging', q: 'True or false: a flat battery can be a sign of a failed alternator.', choices: TF, answer: 0, explain: 'If the alternator is not recharging it, the battery runs down.' },
    { station: 'charging', q: 'A battery’s “amp-hour” rating tells you its…', choices: ['Capacity', 'Voltage', 'Weight', 'Resistance'], answer: 0, explain: 'How much charge it can supply.' },
  ],
};
