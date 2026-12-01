const TF = ['True', 'False'];
export const INSPECTION = {
  thinking: [
    { q: 'What is the first step of the diagnostic loop?', choices: ['Verify the complaint', 'Replace the likely part', 'Clear the codes', 'Order parts'], answer: 0, explain: 'You have to see the problem yourself before you can fix it.' },
    { q: 'A test shows your theory was wrong. What do you do?', choices: ['Go back and form a new theory using the new evidence', 'Replace the part anyway', 'Hand the car back', 'Clear the codes and hope'], answer: 0, explain: 'The loop repeats: new evidence leads to a new theory.' },
    { q: 'Why is swapping parts a poor way to diagnose?', choices: ['It is slow and expensive and does not tell you why it failed', 'It is always illegal', 'Parts never fail', 'It makes the car heavier'], answer: 0, explain: 'A test tells you the answer. A swap only tells you if you were lucky.' },
    { q: 'After a repair you should…', choices: ['Repeat the original test and check for new codes', 'Just clear the codes', 'Return the keys immediately', 'Change the oil'], answer: 0, explain: 'Verify the repair actually fixed the complaint.' },
  ],
  'reading-codes': [
    { q: 'In the code P0420, what does the first letter P mean?', choices: ['Powertrain', 'Parking', 'Pressure', 'Pending'], answer: 0, explain: 'P is powertrain: engine, transmission and emissions.' },
    { q: 'The second character is 0. What does it tell you?', choices: ['A generic code that means the same on every make', 'The fault is serious', 'There are zero faults', 'It is a manufacturer code'], answer: 0, explain: 'A 0 (and usually a 2 in P-codes) means generic. A 1 means manufacturer-specific.' },
    { q: 'A scan tool shows code P0420. What does it tell you?', choices: ['Which system or circuit has a problem, but not the exact part', 'Exactly which part to replace', 'That the engine is about to fail', 'That the owner caused it'], answer: 0, explain: 'A code is a starting point. You still have to test to find the cause.' },
    { q: 'Why shouldn’t you just clear a code and send the car away?', choices: ['The fault is still there, so the code will return', 'It voids the warranty immediately', 'It damages the computer', 'It cannot be cleared'], answer: 0, explain: 'Clearing the code does not repair anything.' },
  ],
  'case-files': [
    { q: 'You are diagnosing a problem. What makes a good test?', choices: ['One that can prove a theory right or wrong', 'The cheapest part to replace', 'The one that takes the longest', 'Any test, it does not matter'], answer: 0, explain: 'Good tests give decisive evidence.' },
    { q: 'A test result that shows something is NOT the problem is…', choices: ['Useful, because it narrows the search', 'A waste of time', 'Always wrong', 'A reason to give up'], answer: 0, explain: 'Rule-outs shrink the list of possible causes.' },
    { q: 'Which is an example of a symptom?', choices: ['The brake pedal feels soft', 'A torn diaphragm', 'Air in the lines', 'A bad relay'], answer: 0, explain: 'A symptom is what the owner notices. The cause is what you find.' },
    { q: 'Where would you look to learn more about a system after a case?', choices: ['The matching station in the system’s bay', 'Nowhere, you are done', 'Only the owner’s manual', 'The tire'], answer: 0, explain: 'Each case links back to the station that explains the system.' },
  ],
  final: [
    { station: 'thinking', q: 'Which order is the diagnostic loop?', choices: ['Verify, gather, theory, test, repair, verify again', 'Repair, test, verify, theory', 'Theory, repair, gather, test', 'Test, test, test, repair'], answer: 0, explain: 'Verify, gather information, form a theory, test it, repair, verify.' },
    { station: 'thinking', q: 'A root cause is…', choices: ['The real reason for the problem', 'The first thing you notice', 'The part that is easiest to reach', 'The cheapest repair'], answer: 0, explain: 'Fix the root cause so the fault does not return.' },
    { station: 'thinking', q: 'A voltage drop test across a cable shows 1.2 V while cranking. That means…', choices: ['High resistance in that cable', 'A perfect cable', 'A flat battery only', 'The starter is fine'], answer: 0, explain: 'A big drop means the cable or connection is wasting voltage.' },
    { station: 'thinking', q: 'Which is a symptom?', choices: ['A shaking steering wheel', 'A bent rim', 'A worn bearing', 'A loose nut'], answer: 0, explain: 'A symptom is what you notice. The causes come from testing.' },
    { station: 'reading-codes', q: 'P1000 is a…', choices: ['Manufacturer-specific code', 'Generic code', 'Body code', 'Network code'], answer: 0, explain: 'A 1 in the second place means manufacturer-specific for P-codes.' },
    { station: 'reading-codes', q: 'C0035 is a code for the…', choices: ['Chassis (for example a wheel speed sensor)', 'Engine', 'Network', 'Body'], answer: 0, explain: 'C means chassis: brakes, ABS, steering and suspension.' },
    { station: 'reading-codes', q: 'A pending code means…', choices: ['The fault was seen once and is not confirmed yet', 'The repair is waiting for parts', 'The code was cleared', 'The code is generic'], answer: 0, explain: 'It may become a stored code if the fault repeats.' },
    { station: 'case-files', q: 'A pedal firms up after pumping and bubbles appear when bleeding. The most likely cause is…', choices: ['Air in the brake lines', 'Worn pads', 'A bad alternator', 'A stuck thermostat'], answer: 0, explain: 'That is the classic sign of air in a hydraulic brake system.' },
    { station: 'case-files', q: 'The car overheats at idle but cools down at speed and the fan does not run. The most likely cause is…', choices: ['The fan circuit, such as a relay', 'Low tire pressure', 'A weak battery', 'Bad spark plugs'], answer: 0, explain: 'Cooling at speed shows airflow is the issue, and the fan provides airflow at idle.' },
    { station: 'case-files', q: 'The battery tests good, the alternator charges and the car still goes flat overnight. Check for…', choices: ['A parasitic draw', 'A bad tire', 'A worn belt', 'A weak horn'], answer: 0, explain: 'Something is staying on and drawing current while the car is off.' },
  ],
};
