const TF = ['True', 'False'];
export const INSPECTION = {
  'four-strokes': [
    { q: 'What is the correct order of the four strokes?', choices: ['Power, intake, exhaust, compression', 'Intake, compression, power, exhaust', 'Compression, intake, exhaust, power', 'Exhaust, power, compression, intake'], answer: 1, explain: 'Suck, squeeze, bang, blow: intake, compression, power, exhaust.' },
    { q: 'During which stroke does the spark plug fire?', choices: ['Intake', 'At the end of compression, just before the power stroke', 'Exhaust', 'It fires all the time'], answer: 1, explain: 'The spark lights the squeezed mixture so the burn pushes the piston down in the power stroke.' },
    { q: 'How many times does the crankshaft turn for one complete four-stroke cycle?', choices: ['Once', 'Twice', 'Four times', 'Half a turn'], answer: 1, explain: 'Four strokes of 180° each add up to 720°, which is two full turns.' },
    { q: 'What does the camshaft do?', choices: ['Makes the spark', 'Opens the valves at the right time', 'Pumps the fuel', 'Cools the piston'], answer: 1, explain: 'Cam lobes push the valves open.' },
    { q: 'True or false: both valves are closed during the power stroke.', choices: TF, answer: 0, explain: 'The sealed cylinder lets the burning gas push the piston down with full force.' },
  ],
  'compression-displacement': [
    { q: 'Displacement is…', choices: ['The weight of the engine', 'The total volume the pistons sweep in all cylinders', 'The size of the fuel tank', 'How much fuel is burned'], answer: 1, explain: 'It is the swept volume of every cylinder added together, usually in litres.' },
    { q: 'You make the bore wider and keep everything else the same. What happens to displacement?', choices: ['It goes down', 'It stays the same', 'It goes up', 'It becomes zero'], answer: 2, explain: 'A wider cylinder holds more volume, so displacement rises.' },
    { q: 'A compression ratio of 10:1 means…', choices: ['The engine has 10 cylinders', 'The mixture is squeezed to one tenth of its starting volume', 'The engine makes 10 horsepower', 'The fuel is 10% ethanol'], answer: 1, explain: 'Cylinder volume at the bottom divided by volume at the top is 10.' },
    { q: 'What can happen if the compression ratio is too high for the fuel?', choices: ['Engine knock', 'Better tire grip', 'A louder horn', 'Nothing at all'], answer: 0, explain: 'Hot, squeezed fuel can light by itself, causing knock.' },
    { q: 'Higher octane fuel is mainly better at…', choices: ['Resisting knock', 'Making more heat per litre', 'Lasting longer in the tank', 'Making the engine quieter at idle'], answer: 0, explain: 'Octane measures how well fuel resists igniting too early.' },
  ],
  'torque-power': [
    { q: 'Which is the right formula for horsepower?', choices: ['Torque × rpm ÷ 5252', 'Torque + rpm', 'Torque ÷ rpm', 'rpm × weight'], answer: 0, explain: 'Torque in lb-ft times rpm, divided by 5252.' },
    { q: 'At 5252 rpm, how do torque (lb-ft) and horsepower compare?', choices: ['Torque is double', 'They are equal', 'Horsepower is zero', 'Horsepower is double'], answer: 1, explain: 'Put 5252 into the formula and the rpm cancels the divisor.' },
    { q: 'An engine makes the same torque at 3000 and 6000 rpm. What about power?', choices: ['The same', 'Twice as much at 6000', 'Half as much at 6000', 'Zero at 6000'], answer: 1, explain: 'Power is torque times rpm, so doubling rpm doubles power.' },
    { q: 'Which feels like strong pulling power at low speed, such as towing?', choices: ['High torque at low rpm', 'A high redline', 'A high compression ratio only', 'A light flywheel'], answer: 0, explain: 'Torque at low rpm gets heavy loads moving.' },
  ],
  final: [
    { station: 'four-strokes', q: 'Suck, squeeze, bang, blow matches which strokes?', choices: ['Intake, compression, power, exhaust', 'Power, intake, exhaust, compression', 'Exhaust, power, intake, compression', 'Compression, exhaust, intake, power'], answer: 0, explain: 'Intake, compression, power, exhaust.' },
    { station: 'four-strokes', q: 'How many crank turns are in one four-stroke cycle?', choices: ['1', '2', '3', '4'], answer: 1, explain: '720 degrees is two turns.' },
    { station: 'four-strokes', q: 'Which part turns the piston’s up-and-down motion into spinning?', choices: ['Camshaft', 'Crankshaft', 'Valve', 'Spark plug'], answer: 1, explain: 'The crankshaft, via the connecting rod.' },
    { station: 'four-strokes', q: 'The exhaust valve opens…', choices: ['At the start of intake', 'At the end of the power stroke', 'During compression', 'Never'], answer: 1, explain: 'It lets burned gas out as the piston rises.' },
    { station: 'four-strokes', q: 'Which part opens the valves?', choices: ['Piston', 'Camshaft', 'Flywheel', 'Radiator'], answer: 1, explain: 'Lobes on the camshaft push the valves open.' },
    { station: 'compression-displacement', q: 'Displacement is…', choices: ['The total swept volume of the pistons', 'The engine’s weight', 'The fuel burned each hour', 'The size of the intake'], answer: 0, explain: 'Swept volume of all the cylinders.' },
    { station: 'compression-displacement', q: 'A 12:1 compression ratio on 87 octane fuel will likely…', choices: ['Knock', 'Make less heat', 'Have no effect', 'Run on water'], answer: 0, explain: 'The fuel cannot resist that much squeezing.' },
    { station: 'compression-displacement', q: 'To raise the compression ratio you could…', choices: ['Make the combustion chamber smaller', 'Make the combustion chamber bigger', 'Use a smaller fuel tank', 'Wash the pistons'], answer: 0, explain: 'A smaller clearance volume squeezes the mixture more.' },
    { station: 'torque-power', q: 'Horsepower equals…', choices: ['Torque × rpm ÷ 5252', 'Torque ÷ rpm', 'Torque + 5252', 'rpm × 5252'], answer: 0, explain: 'Using torque in lb-ft.' },
    { station: 'torque-power', q: 'Where do the torque and horsepower lines cross (in lb-ft and hp)?', choices: ['At 5252 rpm', 'At 1000 rpm', 'At the redline', 'They never cross'], answer: 0, explain: 'That is where rpm ÷ 5252 equals one.' },
  ],
};
