const TF = ['True', 'False'];
export const INSPECTION = {
  'air-fuel-ratio': [
    { q: 'What air-fuel ratio do gasoline engines usually aim for?', choices: ['5 to 1', '14.7 to 1', '50 to 1', '1 to 1'], answer: 1, explain: 'About 14.7 parts air to 1 part fuel burns all the fuel cleanly.' },
    { q: 'A “rich” mixture has…', choices: ['Extra air', 'Extra fuel', 'Extra oil', 'Extra coolant'], answer: 1, explain: 'Rich means more fuel than the air can burn.' },
    { q: 'Which mixture usually gives the most power?', choices: ['A little rich of ideal', 'Very lean', 'Exactly zero fuel', 'Extremely rich'], answer: 0, explain: 'A slightly rich mixture burns fast and makes the most power, at the cost of fuel.' },
    { q: 'True or false: a slightly lean mixture can give better fuel economy.', choices: TF, answer: 0, explain: 'Extra air helps burn all the fuel, but go too lean and the engine misfires.' },
  ],
  'spark-injection': [
    { q: 'What does 30° BTDC mean?', choices: ['The spark fires 30° of crank rotation before the piston reaches the top', 'The engine is 30 degrees hot', 'The fuel is 30 octane', 'The valve opens 30 mm'], answer: 0, explain: 'BTDC means before top dead centre.' },
    { q: 'Why is the spark fired before the piston reaches the top?', choices: ['The fuel needs time to burn so the pressure peaks just after the top', 'To save electricity', 'To cool the plug', 'To open the valves'], answer: 0, explain: 'The burn takes a little time, so we start it early.' },
    { q: 'What happens if the spark is far too early?', choices: ['Knock and lost torque', 'More power than ever', 'The injector stops', 'Nothing'], answer: 0, explain: 'The burning pushes against the rising piston.' },
    { q: 'A longer injector pulse width means…', choices: ['Less fuel', 'More fuel', 'Colder fuel', 'A higher octane'], answer: 1, explain: 'The longer the injector is open, the more fuel it sprays.' },
  ],
  'emissions-check-engine': [
    { q: 'What does the catalytic converter do?', choices: ['Turns harmful exhaust gases into harmless ones', 'Makes the engine louder', 'Cools the fuel', 'Filters the oil'], answer: 0, explain: 'Special metals inside speed up chemical reactions that clean the exhaust.' },
    { q: 'The rear oxygen sensor’s signal looks the same as the front one. What is likely wrong?', choices: ['The catalytic converter is failing', 'The battery is flat', 'The tires are worn', 'The oil is low'], answer: 0, explain: 'A working converter uses up the oxygen, so the rear signal should be steady.' },
    { q: 'A vacuum leak lets in extra air. The mixture becomes…', choices: ['Rich', 'Lean', 'Frozen', 'Unchanged'], answer: 1, explain: 'Extra air with the same fuel makes the mixture lean.' },
    { q: 'True or false: a fault code tells you exactly which part to replace.', choices: TF, answer: 1, explain: 'A code points to a system and a symptom. You still have to test to find the cause.' },
  ],
  final: [
    { station: 'air-fuel-ratio', q: 'The ideal air-fuel ratio for gasoline is…', choices: ['14.7 : 1', '8 : 1', '22 : 1', '1 : 1'], answer: 0, explain: 'That is the stoichiometric ratio.' },
    { station: 'air-fuel-ratio', q: 'Lambda 1.2 means the mixture is…', choices: ['Lean', 'Rich', 'Perfect', 'Not burning'], answer: 0, explain: 'Lambda above 1 means extra air.' },
    { station: 'air-fuel-ratio', q: 'A very rich mixture mostly causes…', choices: ['Black smoke and wasted fuel', 'Better economy', 'Cleaner exhaust', 'A colder engine'], answer: 0, explain: 'Unburned fuel and carbon monoxide leave the tailpipe.' },
    { station: 'air-fuel-ratio', q: 'Which pollutant is most linked to a hot, slightly lean burn?', choices: ['NOx', 'Water', 'Nitrogen', 'Oxygen'], answer: 0, explain: 'High flame temperature makes nitrogen oxides.' },
    { station: 'spark-injection', q: 'Spark timing is measured…', choices: ['In degrees of crankshaft rotation', 'In litres', 'In volts', 'In kilograms'], answer: 0, explain: 'It is the crank angle before top dead centre.' },
    { station: 'spark-injection', q: 'Higher octane fuel allows…', choices: ['More spark advance before knock', 'A smaller tank', 'A lower idle', 'Lower tire pressure'], answer: 0, explain: 'It resists knock for longer.' },
    { station: 'spark-injection', q: 'At 6000 rpm compared with 3000 rpm, the time available for each injector pulse is…', choices: ['Shorter', 'Longer', 'The same', 'Infinite'], answer: 0, explain: 'Each cycle is shorter, so the injector is open for a larger share of it.' },
    { station: 'emissions-check-engine', q: 'The front oxygen sensor’s voltage in normal driving…', choices: ['Flips quickly between low and high', 'Stays at zero', 'Stays at 12 V', 'Never changes'], answer: 0, explain: 'The computer keeps nudging the mixture rich then lean around ideal.' },
    { station: 'emissions-check-engine', q: 'P0420 means…', choices: ['Catalyst efficiency below threshold', 'Brake pad worn', 'Tire pressure low', 'Oil pressure low'], answer: 0, explain: 'The converter is not cleaning well enough.' },
    { station: 'emissions-check-engine', q: 'The check-engine light is on. What should you do first?', choices: ['Read the stored fault codes and then test', 'Ignore it', 'Replace the converter', 'Add oil'], answer: 0, explain: 'Codes point you toward the system to test.' },
  ],
};
