const TF = ['True', 'False'];
export const INSPECTION = {
  sensors: [
    { q: 'Why does the computer supply 5 volts to most sensors?', choices: ['So the sensor has a reference voltage to vary', 'To charge the battery', 'To power the starter', 'To warm the sensor up'], answer: 0, explain: 'The sensor changes how much of the 5 volts comes back as its signal.' },
    { q: 'A coolant sensor wire breaks. The signal reads 5 volts. What does the computer conclude?', choices: ['A wiring fault, and it stores a high-input code', 'The engine is extremely hot', 'The engine is perfectly fine', 'The battery is dead'], answer: 0, explain: 'Readings outside the valid window (about 0.2 to 4.8 volts) are treated as a fault.' },
    { q: 'A corroded connector adds resistance to a sensor circuit. What is most likely?', choices: ['A wrong but believable reading, perhaps with no code', 'An immediate big code', 'No change at all', 'The sensor becomes more accurate'], answer: 0, explain: 'Resistance shifts the signal while keeping it inside the valid window.' },
    { q: 'As an engine warms up, the voltage from a thermistor coolant sensor…', choices: ['Falls', 'Rises', 'Stays the same', 'Reverses'], answer: 0, explain: 'The resistance drops as it gets hot, so the divided voltage drops.' },
  ],
  'closed-loop': [
    { q: 'What does the computer use to decide whether to add or remove fuel in closed loop?', choices: ['The front oxygen sensor', 'The radio', 'The tire pressure', 'The wipers'], answer: 0, explain: 'The oxygen sensor shows whether the exhaust is rich or lean.' },
    { q: 'Both fuel trims are +20% at idle and +4% at 2,500 rpm. What is the most likely cause?', choices: ['A vacuum leak', 'A weak fuel pump', 'A dirty airflow sensor', 'A worn tire'], answer: 0, explain: 'A leak adds a steady amount of air, which matters most when the metered airflow is small.' },
    { q: 'Both trims are about +17% at every speed. What is more likely?', choices: ['An airflow sensor reading low', 'A vacuum leak', 'A leaking injector', 'A stuck thermostat'], answer: 0, explain: 'A fixed percentage error does not change with engine speed.' },
    { q: 'What is the difference between short-term and long-term trim?', choices: ['Short-term reacts in seconds, long-term learns slowly', 'Short-term is bigger always', 'Long-term is only for diesel', 'They are the same thing'], answer: 0, explain: 'Short-term trims make quick corrections, and long-term trims hold the average.' },
  ],
  'live-data': [
    { q: 'What is live data?', choices: ['Sensor readings shown by the scan tool as the engine runs', 'The owner’s manual', 'A list of stored codes only', 'The service history'], answer: 0, explain: 'It shows what the computer sees right now.' },
    { q: 'Why look at live data at both idle and cruise?', choices: ['Some faults show up in only one condition', 'To use more fuel', 'Because idle readings are wrong', 'It makes no difference'], answer: 0, explain: 'A vacuum leak, for example, shows at idle and fades at cruise.' },
    { q: 'The computer stays in open loop on a warm engine. What should you suspect?', choices: ['The coolant temperature reading is too low (stuck-open thermostat or bad sensor)', 'The tires are worn', 'The horn is broken', 'The windshield is dirty'], answer: 0, explain: 'Closed loop starts only after the engine is warm.' },
    { q: 'True or false: normal ranges let you spot a reading that does not make sense.', choices: TF, answer: 0, explain: 'Comparing readings with expected values is the heart of live-data diagnosis.' },
  ],
  final: [
    { station: 'sensors', q: 'Which sensor tells the computer how far open the throttle is?', choices: ['TPS', 'ECT', 'MAF', 'O2'], answer: 0, explain: 'The throttle position sensor.' },
    { station: 'sensors', q: 'A signal that reads 0 volts is probably…', choices: ['Shorted to ground', 'Perfect', 'An open circuit pulled up to 5 volts', 'A drift'], answer: 0, explain: 'A short to ground forces the signal to 0 V.' },
    { station: 'sensors', q: 'The valid signal window for most sensors is about…', choices: ['0.2 to 4.8 volts', '0 to 12 volts', '10 to 15 volts', '100 to 200 volts'], answer: 0, explain: 'Outside that window the computer sets a code.' },
    { station: 'sensors', q: 'An airflow sensor reading is too low. What will the computer do?', choices: ['Add too little fuel until the trims correct it', 'Shut the engine off', 'Add too much spark', 'Nothing at all'], answer: 0, explain: 'The oxygen sensor sees a lean mixture and the trims add fuel.' },
    { station: 'closed-loop', q: 'Fuel trims of +25% or more can no longer correct a lean condition, so the computer sets…', choices: ['A lean code such as P0171', 'No code ever', 'A tire code', 'A battery code'], answer: 0, explain: 'The trims have run out of range.' },
    { station: 'closed-loop', q: 'A leaking injector gives…', choices: ['Negative fuel trims', 'Positive fuel trims', 'No trim change', 'Higher airflow readings'], answer: 0, explain: 'The computer removes fuel to cancel the extra.' },
    { station: 'closed-loop', q: 'Which trim learns slowly?', choices: ['Long-term', 'Short-term', 'Both react instantly', 'Neither learns'], answer: 0, explain: 'The long-term trim holds the average correction.' },
    { station: 'live-data', q: 'Fuel pressure falls from 330 to 210 kPa as load rises. This points to…', choices: ['A weak fuel pump or clogged filter', 'A vacuum leak', 'A thermostat fault', 'A bad tire'], answer: 0, explain: 'Demand rises with load, and a weak pump cannot keep up.' },
    { station: 'live-data', q: 'Coolant stays at 62 °C, the computer is in open loop and the heater is weak. What do you suspect?', choices: ['A thermostat stuck open', 'A vacuum leak', 'A weak pump', 'A dirty MAF'], answer: 0, explain: 'The engine never warms up.' },
    { station: 'live-data', q: 'Why is a healthy reference car useful?', choices: ['It shows what normal values look like', 'It is always faster', 'It never needs fuel', 'It does not use a computer'], answer: 0, explain: 'You need to know normal before you can spot abnormal.' },
  ],
};
