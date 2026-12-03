const TF = ['True', 'False'];
export const INSPECTION = {
  cycle: [
    { q: 'What does the compressor do to the refrigerant?', choices: ['Squeezes the gas, raising its pressure and temperature', 'Cools it by spraying water', 'Turns it into air', 'Filters it'], answer: 0, explain: 'Compression makes the gas hot and high-pressure.' },
    { q: 'Where does the refrigerant boil and soak up heat from the cabin air?', choices: ['In the evaporator', 'In the condenser', 'In the compressor', 'In the blower'], answer: 0, explain: 'The cold, low-pressure refrigerant boils in the evaporator behind the dash.' },
    { q: 'Why does a failed condenser fan make the high-side pressure climb at idle?', choices: ['Less airflow means the condenser cannot shed its heat', 'The compressor spins faster', 'The refrigerant gets heavier', 'The evaporator ices up'], answer: 0, explain: 'A hotter condenser means a higher condensing pressure.' },
    { q: 'True or false: the A/C removes heat from the cabin and dumps it outside through the condenser.', choices: TF, answer: 0, explain: 'The system moves heat. It does not create cold from nothing.' },
  ],
  gauges: [
    { q: 'The low-side gauge reads very low, near a vacuum, while the high side is normal. What is most likely?', choices: ['A blocked expansion device', 'An overcharge', 'A weak compressor', 'A dirty cabin filter'], answer: 0, explain: 'Almost no refrigerant gets through the restriction, so the low side is pulled down.' },
    { q: 'Both gauges read low and the vents are warm. What is most likely?', choices: ['Low refrigerant charge, usually from a leak', 'A blocked condenser', 'An overcharge', 'Too much airflow'], answer: 0, explain: 'There is not enough refrigerant to carry the heat.' },
    { q: 'The low side is high and the high side is low. What is most likely?', choices: ['A weak compressor', 'A blocked condenser', 'A clogged drier', 'Low coolant'], answer: 0, explain: 'The compressor cannot build pressure difference.' },
    { q: 'Why must refrigerant never be vented into the air?', choices: ['It harms the environment and it is illegal, so it must be recovered by a certified technician', 'It would ruin the compressor', 'It is flammable in every case', 'It makes the engine stall'], answer: 0, explain: 'Refrigerant is recovered and reused or disposed of properly.' },
  ],
  climate: [
    { q: 'On a cold, wet day the windows fog up when you recirculate the air. Why?', choices: ['The recirculated air traps moisture from breath and clothes, raising the dew point above the glass temperature', 'The glass gets colder', 'The heater core leaks', 'The compressor is too strong'], answer: 0, explain: 'Fog forms when the glass is colder than the dew point of the cabin air.' },
    { q: 'What is the best way to clear a fogged windshield quickly?', choices: ['Defrost mode with the A/C on and fresh air, with the heat up', 'Recirculation with no heat', 'Wipers only', 'Switching everything off'], answer: 0, explain: 'The A/C dries the air, and the heat warms the glass above the dew point.' },
    { q: 'What do the blend doors do?', choices: ['Mix hot and cold air to set the temperature', 'Choose between face and floor vents', 'Filter the air', 'Switch the compressor'], answer: 0, explain: 'The mode doors choose where the air goes.' },
    { q: 'Why is the heater weak when the engine has just started?', choices: ['The coolant that feeds the heater core is still cold', 'The blower is broken', 'The A/C compressor is on', 'The cabin filter is clean'], answer: 0, explain: 'The heater uses engine heat, which takes time to build.' },
  ],
  final: [
    { station: 'cycle', q: 'In what order does the refrigerant pass through the parts?', choices: ['Compressor, condenser, expansion valve, evaporator', 'Evaporator, condenser, compressor, valve', 'Condenser, compressor, evaporator, valve', 'Compressor, valve, condenser, evaporator'], answer: 0, explain: 'Compress, condense, expand, evaporate.' },
    { station: 'cycle', q: 'The high side of the system is…', choices: ['Hot and at high pressure', 'Cold and at low pressure', 'Hot and at low pressure', 'Cold and at high pressure'], answer: 0, explain: 'From the compressor outlet to the expansion valve.' },
    { station: 'cycle', q: 'A healthy system on a mild day shows roughly…', choices: ['30 psi low side and 140 psi high side', '300 psi low and 30 psi high', '0 psi on both sides', '1,000 psi on both sides'], answer: 0, explain: 'The low side is about 25 to 40 psi and the high side about 125 to 175 psi in those conditions.' },
    { station: 'cycle', q: 'The compressor clutch is there to…', choices: ['Connect the compressor to the engine only when cooling is needed', 'Cool the refrigerant', 'Measure pressure', 'Filter moisture'], answer: 0, explain: 'The compressor otherwise freewheels.' },
    { station: 'gauges', q: 'Both gauges read high, with the high side very high. What do you check first?', choices: ['Condenser airflow: fan, blockage and debris', 'The cabin filter', 'The blower', 'The mode doors'], answer: 0, explain: 'Poor condenser airflow raises the high side.' },
    { station: 'gauges', q: 'An overcharged system shows…', choices: ['Both gauges higher than normal', 'Both gauges lower than normal', 'The low gauge in a vacuum', 'No change'], answer: 0, explain: 'Extra refrigerant raises the pressures and reduces cooling.' },
    { station: 'gauges', q: 'Which tool finds a slow refrigerant leak?', choices: ['UV dye or an electronic leak detector', 'A tire gauge', 'A multimeter alone', 'A dipstick'], answer: 0, explain: 'The dye glows under UV light at the leak.' },
    { station: 'climate', q: 'Dew point is…', choices: ['The temperature at which water vapour in the air turns to liquid', 'The temperature of the heater core', 'The coldest the A/C can get', 'The temperature of the glass'], answer: 0, explain: 'Glass colder than this fogs.' },
    { station: 'climate', q: 'The A/C helps clear a foggy windshield because it…', choices: ['Removes moisture from the air', 'Cools the glass', 'Adds moisture', 'Heats the cabin'], answer: 0, explain: 'Moisture condenses on the cold evaporator and drains away.' },
    { station: 'climate', q: 'Before working on an A/C system you should…', choices: ['Use eye protection and gloves, and leave refrigerant handling to a certified technician', 'Open the lines to release the pressure', 'Run the system with the lines open', 'Weld the lines'], answer: 0, explain: 'Refrigerant can freeze skin and eyes and must be recovered.' },
  ],
};
