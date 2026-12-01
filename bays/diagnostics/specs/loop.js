// The diagnostic loop and a worked example for station 1.
export const NODES = {
  verify: { label: '1. Verify the complaint', does: 'Confirm the problem yourself. Drive it, listen, look. A fault you cannot find cannot be fixed.', mistake: 'Trusting the description and starting repairs without ever seeing the problem.' },
  gather: { label: '2. Gather information', does: 'Check the history, read the fault codes, look up service bulletins and do a quick visual inspection.', mistake: 'Ignoring the easy checks, like fluid levels, loose connectors and obvious damage.' },
  theory: { label: '3. Form a theory', does: 'List the likely causes, from most likely to least likely, using what you know about how the system works.', mistake: 'Locking on to the first idea and never considering anything else.' },
  test: { label: '4. Test the theory', does: 'Choose a test that can prove the theory right or wrong. Measure instead of guessing.', mistake: 'Swapping parts to see if the problem goes away instead of testing.' },
  repair: { label: '5. Repair', does: 'Fix the cause, not just the symptom, following the safe procedure.', mistake: 'Clearing the code without fixing the fault. It will come back.' },
  confirm: { label: '6. Verify the repair', does: 'Repeat the original test drive, check that the complaint is gone and that no new codes appear.', mistake: 'Handing the car back without checking it.' },
};
export const LOOP_ORDER = ['verify', 'gather', 'theory', 'test', 'repair', 'confirm'];
export const EXAMPLE = {
  title: 'Example: the engine cranks slowly in the morning',
  start: 's1',
  steps: {
    s1: { node: 'verify', text: 'You turn the key. The engine does crank slowly, and the dash lights dim a little while it does. Complaint confirmed.', next: 's2' },
    s2: { node: 'gather', text: 'The battery is six years old. There are no fault codes. The cables look tight and there is some green crust on the battery post.', next: 's3' },
    s3: { node: 'theory', text: 'Most likely: a weak battery. Which step do you take first?', choices: [{ label: 'Test the battery voltage and load', next: 's4a' }, { label: 'Replace the starter', next: 's4x' }] },
    s4x: { node: 'test', text: 'Replacing a part is not a test. It is expensive and the problem could be somewhere else. Go back and choose a real test.', next: 's3' },
    s4a: { node: 'test', text: 'The battery reads 12.6 V at rest and holds 10 V under load. That is healthy. What now?', choices: [{ label: 'The battery is fine, so form a new theory', next: 's3b' }, { label: 'Replace the battery anyway', next: 's4y' }] },
    s4y: { node: 'test', text: 'The test said the battery is good. Replacing it would waste money and the slow crank would stay. Go back to the evidence.', next: 's3b' },
    s3b: { node: 'theory', text: 'New theory: a high-resistance connection, such as a corroded cable or ground, is wasting voltage on the way to the starter.', choices: [{ label: 'Measure the voltage drop across the cables', next: 's4b' }] },
    s4b: { node: 'test', text: 'With the engine cranking, the ground cable shows a 1.2 V drop. It should be under 0.3 V. The cable is the problem.', choices: [{ label: 'Theory confirmed: repair the cable', next: 's5' }] },
    s5: { node: 'repair', text: 'You replace the corroded ground cable and clean the connections.', next: 's6' },
    s6: { node: 'confirm', text: 'The engine now cranks briskly, the dash lights stay bright and there are no codes. The loop is complete.', next: 'done' },
  },
};
