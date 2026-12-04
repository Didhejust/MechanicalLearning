const TF = ['True', 'False'];
export const INSPECTION = {
  oil: [
    { q: 'What do the two numbers in 5W-30 describe?', choices: ['How the oil flows when cold and how thick it stays when hot', 'The pressure and the temperature', 'The brand and the grade', 'The age and the mileage'], answer: 0, explain: 'The number before the W (for winter) is the cold behaviour and the second number is the hot thickness.' },
    { q: 'What happens to oil viscosity as it warms up?', choices: ['It falls: the oil gets thinner', 'It rises', 'It stays the same', 'It turns to water'], answer: 0, explain: 'All oils thin as they warm up. Multigrade oils thin less than single grade ones.' },
    { q: 'Why does most engine wear happen at a cold start?', choices: ['Thick cold oil takes time to reach every part', 'The engine is too hot', 'The battery is flat', 'The tires are cold'], answer: 0, explain: 'Parts run with little oil until it flows.' },
    { q: 'Hot oil that is too thin can…', choices: ['Let metal parts touch under load', 'Fill the filter', 'Raise the oil level', 'Cool the engine'], answer: 0, explain: 'The oil film becomes too thin to keep the parts apart.' },
    { q: 'True or false: a heavier oil is always better protection.', choices: TF, answer: 1, explain: 'Too thick an oil flows slowly when cold and adds drag. Use the grade the maker specifies.' },
  ],
  service: [
    { q: 'What does the bypass valve in an oil filter do?', choices: ['Lets oil flow around a clogged filter so the engine is not starved', 'Cools the oil', 'Filters better', 'Lowers the oil level'], answer: 0, explain: 'A clogged filter would starve the engine, so the valve opens, at the price of unfiltered oil.' },
    { q: 'Which is an example of severe service?', choices: ['Mostly short trips or towing', 'A long motorway journey every weekend', 'Parking in a garage', 'Driving in daylight'], answer: 0, explain: 'Short trips never fully warm the engine, and towing adds load. Both need shorter intervals.' },
    { q: 'A service schedule lists 10,000 km or 12 months. You drive 4,000 km a year. When is the oil due?', choices: ['After 12 months', 'After 10,000 km', 'After 24 months', 'Never'], answer: 0, explain: 'Whichever limit comes first applies. Oil ages even when you do not drive much.' },
    { q: 'A badly clogged cabin air filter causes…', choices: ['Weak airflow from the vents and fogging', 'Higher engine power', 'Brake fade', 'A flat tire'], answer: 0, explain: 'Less air gets through to the blower.' },
    { q: 'Why change the oil even if it still looks clean?', choices: ['The additives wear out', 'It is lighter', 'The filter is full of gold', 'The law says so'], answer: 0, explain: 'The chemicals that fight wear and acids are used up over time.' },
    { q: 'You drive on dusty dirt roads. Which item needs the shortest interval?', choices: ['The engine air filter', 'The spark plugs', 'The tires', 'The windshield'], answer: 0, explain: 'Dust clogs the air filter quickly.' },
  ],
  fluids: [
    { q: 'Milky engine oil is a sign of…', choices: ['Water or coolant in the oil, often a head gasket failure', 'New oil', 'Overfilling', 'A good engine'], answer: 0, explain: 'Coolant mixing with oil makes a milky emulsion.' },
    { q: 'Brake fluid must be replaced every couple of years because…', choices: ['It absorbs water, which lowers its boiling point', 'It turns into oil', 'It gets lighter', 'It loses its colour only'], answer: 0, explain: 'Wet fluid can boil in hard braking and the pedal goes soft.' },
    { q: 'The engine oil is above the MAX mark. What is the risk?', choices: ['The crankshaft whips the oil into foam', 'Nothing', 'Better cooling', 'More power'], answer: 0, explain: 'Foam does not lubricate well.' },
    { q: 'Transmission fluid is dark brown and smells burnt. This points to…', choices: ['Overheating or worn clutches', 'A fresh fluid change', 'Too much oil', 'A bad tire'], answer: 0, explain: 'Burnt fluid means the transmission has overheated.' },
    { q: 'When should you open a radiator cap?', choices: ['Only when the engine is cold', 'While the engine is hot', 'At speed', 'Never, ever'], answer: 0, explain: 'Hot, pressurised coolant can spray out and scald.' },
    { q: 'Gritty, glittery oil on the dipstick means…', choices: ['Metal particles from badly worn parts', 'Normal wear', 'Added cleaner', 'Brand-new oil'], answer: 0, explain: 'Have the engine checked before driving further.' },
  ],
  final: [
    { station: 'oil', q: 'Which oil flows best when cold?', choices: ['0W-20', '20W-50', '15W-40', 'They are all the same'], answer: 0, explain: 'The lowest W number means the best cold flow.' },
    { station: 'oil', q: 'A cold engine start is hard on an engine because…', choices: ['Oil takes time to reach all the parts', 'The oil is too hot', 'There is too much oil', 'The filter is open'], answer: 0, explain: 'Thick cold oil circulates slowly.' },
    { station: 'oil', q: 'Which factor matters most for the oil you choose?', choices: ['The grade the maker specifies', 'The colour of the can', 'The price', 'The size of the bottle'], answer: 0, explain: 'The maker designed the engine for a certain viscosity.' },
    { station: 'service', q: 'Schedules usually give distance and time. Which applies?', choices: ['Whichever comes first', 'Always the distance', 'Always the time', 'The longer one'], answer: 0, explain: 'Both distance and age wear things out.' },
    { station: 'service', q: 'An oil filter bypass valve opens when…', choices: ['The filter is too clogged or the oil too thick', 'The engine is off', 'The oil is new', 'The tank is full'], answer: 0, explain: 'It protects the engine from oil starvation.' },
    { station: 'service', q: 'Which job suits “due soon” for a car with 28,000 km on the clock and a 30,000 km air filter interval?', choices: ['The engine air filter', 'The tires', 'The battery', 'The mirrors'], answer: 0, explain: 'It is almost at its interval.' },
    { station: 'service', q: 'A clogged fuel filter can cause…', choices: ['Hesitation under load', 'Brighter lights', 'Colder air', 'A quieter engine'], answer: 0, explain: 'The engine is starved of fuel at higher demand.' },
    { station: 'fluids', q: 'Which fluid absorbs water from the air?', choices: ['Brake fluid', 'Engine oil', 'Washer fluid', 'Diesel'], answer: 0, explain: 'Brake fluid is hygroscopic.' },
    { station: 'fluids', q: 'An oily film on top of the coolant means…', choices: ['Oil is leaking into the coolant: possible head gasket failure', 'A healthy system', 'A new fill', 'Too much antifreeze'], answer: 0, explain: 'It needs a proper diagnosis.' },
    { station: 'fluids', q: 'The dipstick level is between MIN and MAX. That means…', choices: ['The level is correct', 'The fluid is new', 'The fluid is clean', 'The engine is cool'], answer: 0, explain: 'The level is right, though you still need to check the condition.' },
  ],
};
