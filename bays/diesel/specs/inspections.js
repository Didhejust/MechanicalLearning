const TF = ['True', 'False'];
export const INSPECTION = {
  'compression-ignition': [
    { q: 'How is the fuel lit in a diesel engine?', choices: ['By a spark plug', 'By heat from squeezing the air', 'By a pilot flame', 'By the battery'], answer: 1, explain: 'Compressing the air makes it hot enough to light the sprayed fuel.' },
    { q: 'What does a diesel cylinder squeeze?', choices: ['A fuel and air mix', 'Air only', 'Fuel only', 'Exhaust'], answer: 1, explain: 'Fuel is sprayed in only at the end of compression.' },
    { q: 'Why do diesels need a higher compression ratio than gasoline engines?', choices: ['To make the air hot enough to ignite the fuel', 'To make the engine quieter', 'To use less oil', 'To cool the fuel'], answer: 0, explain: 'No spark means the squeeze alone must supply the heat.' },
    { q: 'What does a glow plug do?', choices: ['Warms the cylinder on a cold start', 'Makes the spark', 'Pumps fuel', 'Cleans the exhaust'], answer: 0, explain: 'Extra heat helps the fuel ignite in cold weather.' },
  ],
  turbocharger: [
    { q: 'What spins a turbo’s turbine?', choices: ['Exhaust gas', 'A belt', 'A battery', 'Fuel'], answer: 0, explain: 'Hot exhaust leaving the engine drives the turbine.' },
    { q: 'What does the compressor side do?', choices: ['Pushes extra air into the engine', 'Cools the oil', 'Makes the spark', 'Filters fuel'], answer: 0, explain: 'More air lets the engine burn more fuel and make more power.' },
    { q: 'What is turbo lag?', choices: ['The delay while the turbo spins up', 'A broken turbo', 'A cold engine', 'A wastegate leak'], answer: 0, explain: 'The turbo needs exhaust energy and time to reach speed.' },
    { q: 'What does the wastegate do?', choices: ['Limits boost by letting exhaust bypass the turbine', 'Adds fuel', 'Cools the air', 'Opens the valves'], answer: 0, explain: 'Without it the turbo could over-speed and damage the engine.' },
    { q: 'Why does an intercooler help?', choices: ['Cooler air is denser, so more fits in each cylinder', 'It makes the exhaust hotter', 'It spins the turbine', 'It cleans the oil'], answer: 0, explain: 'Compressing air heats it. Cooling it again packs in more oxygen.' },
  ],
  'heavy-duty': [
    { q: 'What does DEF do?', choices: ['Lets the SCR catalyst remove NOx', 'Cleans soot from the filter', 'Cools the engine', 'Lubricates the turbo'], answer: 0, explain: 'DEF is sprayed into the exhaust so NOx turns into nitrogen and water.' },
    { q: 'What is a DPF regeneration?', choices: ['Burning off the soot trapped in the filter', 'Changing the oil', 'Refilling DEF', 'Resetting the radio'], answer: 0, explain: 'Hot exhaust burns the soot into ash and gas.' },
    { q: 'Why do short, slow trips fill a DPF with soot?', choices: ['The exhaust never gets hot enough to burn the soot off', 'The fuel is dirty', 'The turbo is too fast', 'The DEF is too cold'], answer: 0, explain: 'Soot burns off at around 550 °C or more.' },
    { q: 'A PTO is used to…', choices: ['Drive extra equipment such as a hydraulic pump from the engine', 'Turn the wheels', 'Cool the turbo', 'Start the engine'], answer: 0, explain: 'The power take-off borrows engine power for equipment like dump bodies and cranes.' },
  ],
  final: [
    { station: 'compression-ignition', q: 'Diesel fuel ignites because…', choices: ['The squeezed air is hot', 'A spark plug fires', 'The battery heats it', 'The oil is thin'], answer: 0, explain: 'Compression heats the air past the fuel’s ignition temperature.' },
    { station: 'compression-ignition', q: 'A typical diesel compression ratio is closest to…', choices: ['5 to 1', '9 to 1', '17 to 1', '40 to 1'], answer: 2, explain: 'About 15 to 20 to 1.' },
    { station: 'compression-ignition', q: 'In deep winter a diesel will not start. What helps?', choices: ['Glow plugs', 'Larger tires', 'Higher octane', 'A louder horn'], answer: 0, explain: 'Glow plugs warm the cylinder.' },
    { station: 'compression-ignition', q: 'Why can’t a gasoline engine use a 17:1 compression ratio?', choices: ['The fuel and air mix would light itself too early (knock)', 'It needs more oil', 'The valves are too small', 'The spark is too weak'], answer: 0, explain: 'Premixed gasoline would self-ignite before the spark.' },
    { station: 'turbocharger', q: 'A turbo is driven by…', choices: ['Exhaust gas', 'A chain from the crank', 'The alternator', 'The fuel pump'], answer: 0, explain: 'It recycles energy from the exhaust.' },
    { station: 'turbocharger', q: 'At low rpm and light throttle, a turbo usually gives…', choices: ['Very little boost', 'Maximum boost', 'Negative boost', 'Exactly the wastegate setting'], answer: 0, explain: 'There is not enough exhaust energy.' },
    { station: 'turbocharger', q: 'When boost reaches the limit the wastegate…', choices: ['Opens', 'Closes', 'Burns fuel', 'Turns off the engine'], answer: 0, explain: 'It sends some exhaust around the turbine.' },
    { station: 'turbocharger', q: 'More air in each cylinder allows the engine to…', choices: ['Burn more fuel and make more power', 'Use less fuel at the same power only', 'Run without oil', 'Run backwards'], answer: 0, explain: 'Power depends on how much air (and so fuel) you can burn.' },
    { station: 'heavy-duty', q: 'If a truck runs out of DEF…', choices: ['Power is limited until it is refilled', 'Nothing happens', 'The radiator boils', 'The tires lock'], answer: 0, explain: 'Rules require the engine to be derated so it cannot pollute heavily.' },
    { station: 'heavy-duty', q: 'A PTO-driven pump needs more engine torque when…', choices: ['The hydraulic pressure goes up', 'The bed is empty and still', 'The radio is on', 'The tires are cold'], answer: 0, explain: 'Hydraulic power is pressure times flow, so higher pressure takes more torque.' },
  ],
};
