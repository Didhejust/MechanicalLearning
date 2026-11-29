const TF = ['True', 'False'];
export const INSPECTION = {
  heat: [
    { q: 'About how much of the fuel energy actually moves the car?', choices: ['Almost all of it', 'About a third', 'About 5%', 'None'], answer: 1, explain: 'Roughly 30% becomes motion. The rest leaves as heat in the exhaust, the coolant and elsewhere.' },
    { q: 'If the cooling system stopped, what would happen?', choices: ['Nothing, engines like heat', 'The coolant would heat up quickly and the engine would overheat', 'The engine would get colder', 'The car would go faster'], answer: 1, explain: 'The coolant takes about a third of the fuel energy as heat. With nowhere to put it, the temperature climbs fast.' },
    { q: 'True or false: a harder-working engine makes more waste heat.', choices: TF, answer: 0, explain: 'More fuel burned means more heat for the cooling system to remove.' },
  ],
  loop: [
    { q: 'What does the thermostat do?', choices: ['Pumps the coolant', 'Stays closed when cold, then opens to send coolant to the radiator', 'Cleans the coolant', 'Cools the air'], answer: 1, explain: 'It lets the engine warm up quickly, then holds the temperature steady.' },
    { q: 'Why does the fan matter most when you are stopped in traffic?', choices: ['Air no longer rushes through the radiator, so the fan has to move it', 'It makes noise', 'It warms the cabin', 'It cools the tires'], answer: 0, explain: 'At speed the car’s motion pushes air through the radiator. Stopped, you need the fan.' },
    { q: 'A thermostat stuck closed will cause…', choices: ['Overheating', 'A cold engine', 'Better fuel economy', 'Nothing'], answer: 0, explain: 'Coolant never reaches the radiator, so the heat has nowhere to go.' },
    { q: 'True or false: with the thermostat closed, coolant skips the radiator through the bypass.', choices: TF, answer: 0, explain: 'The bypass keeps coolant moving inside the engine while it warms up.' },
  ],
  coolant: [
    { q: 'What does antifreeze do besides stopping freezing?', choices: ['Raises the boiling point', 'Lowers the boiling point', 'Makes the coolant thicker than oil', 'Nothing'], answer: 0, explain: 'The mix boils at a higher temperature than plain water.' },
    { q: 'What does a pressure cap do?', choices: ['Raises the coolant boiling point by holding pressure', 'Lowers the pressure to zero', 'Filters the coolant', 'Measures temperature'], answer: 0, explain: 'Higher pressure means the coolant must get hotter before it boils.' },
    { q: 'Plain water coolant in a very cold winter can…', choices: ['Freeze and crack the engine block', 'Run better', 'Get hotter', 'Turn to oil'], answer: 0, explain: 'Water expands when it freezes, which can split metal.' },
    { q: 'True or false: you should open a hot radiator cap right after a boil-over.', choices: TF, answer: 1, explain: 'Never. The system is under pressure and scalding coolant can spray out. Let it cool first.' },
  ],
  final: [
    { station: 'heat', q: 'Most of the fuel energy ends up as…', choices: ['Motion', 'Heat', 'Light', 'Sound'], answer: 1, explain: 'Roughly two thirds is waste heat.' },
    { station: 'heat', q: 'Which carries the most heat away besides the exhaust?', choices: ['The coolant', 'The tires', 'The seats', 'The battery'], answer: 0, explain: 'About 30% of fuel energy goes into the coolant.' },
    { station: 'heat', q: 'True or false: engines run best when kept as cold as possible.', choices: TF, answer: 1, explain: 'They run best warm, which the thermostat helps maintain.' },
    { station: 'loop', q: 'The part pushing coolant around the loop is the…', choices: ['Water pump', 'Thermostat', 'Cap', 'Fan'], answer: 0, explain: 'The water pump is driven by the engine.' },
    { station: 'loop', q: 'Where is the heat finally released?', choices: ['In the radiator, into the air', 'In the tank', 'In the pump', 'Into the oil'], answer: 0, explain: 'Air flowing through the radiator carries it away.' },
    { station: 'loop', q: 'A thermostat stuck open usually makes the engine…', choices: ['Run too cold', 'Overheat', 'Louder', 'Faster'], answer: 0, explain: 'Coolant always goes through the radiator, so the engine struggles to warm up.' },
    { station: 'coolant', q: 'Antifreeze mixed with water…', choices: ['Lowers freezing point and raises boiling point', 'Raises both', 'Lowers both', 'Changes nothing'], answer: 0, explain: 'It protects in both hot and cold weather.' },
    { station: 'coolant', q: 'Higher system pressure means a…', choices: ['Higher boiling point', 'Lower boiling point', 'Lower freezing point only', 'Lower coolant level'], answer: 0, explain: 'Pressure keeps the liquid from boiling until it is hotter.' },
    { station: 'coolant', q: 'True or false: a stronger antifreeze share is always better, up to 100%.', choices: TF, answer: 1, explain: 'Protection is best around 50–70% and gets worse beyond that, and pure antifreeze cools poorly.' },
    { station: 'loop', q: 'Low coolant level makes the cooling system…', choices: ['Less effective', 'More effective', 'Quieter', 'Unchanged'], answer: 0, explain: 'Less coolant means less heat carried to the radiator.' },
  ],
};
