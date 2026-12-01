// Pure diagnostics logic (no DOM): code decoding, case scoring and branching, loop validation.

// ---------- OBD-II trouble codes ----------
export const SYSTEMS = { P: 'Powertrain (engine and transmission)', B: 'Body (airbags, locks, lights, climate)', C: 'Chassis (brakes, ABS, steering, suspension)', U: 'Network (communication between modules)' };
export const P_SUBSYSTEMS = {
  0: 'Fuel and air metering and auxiliary emission controls', 1: 'Fuel and air metering', 2: 'Fuel and air metering (injector circuit)', 3: 'Ignition system or misfire',
  4: 'Auxiliary emission controls', 5: 'Vehicle speed, idle control and auxiliary inputs', 6: 'Computer and output circuits', 7: 'Transmission', 8: 'Transmission', 9: 'Transmission', A: 'Hybrid / electric propulsion', B: 'Hybrid / electric propulsion', C: 'Hybrid / electric propulsion',
};
export const isValidCode = (s) => /^[PBCU][0-3][0-9A-F]{3}$/i.test(String(s).trim());
/** Generic codes are the same on every make. Manufacturer codes mean something different for each maker. */
export function codeKind(code) {
  const c = String(code).toUpperCase(), sys = c[0], second = c[1], third = c[2];
  if (sys === 'P') {
    if (second === '0' || second === '2') return 'generic';
    if (second === '1') return 'manufacturer';
    return 'ABCDEF'.includes(third) || '456789'.includes(third) ? 'generic' : 'manufacturer'; // P30xx to P33xx are manufacturer, P34xx and up generic
  }
  return second === '0' ? 'generic' : 'manufacturer';
}
export function decodeCode(raw) {
  const code = String(raw).trim().toUpperCase();
  if (!isValidCode(code)) return null;
  const sys = code[0], kind = codeKind(code), third = code[2];
  return {
    code, system: sys, systemName: SYSTEMS[sys], kind,
    kindName: kind === 'generic' ? 'Generic (same on every make)' : 'Manufacturer-specific (look it up for this make)',
    subsystem: sys === 'P' ? (P_SUBSYSTEMS[third] || 'Powertrain') : null, subsystemDigit: third, faultNumber: code.slice(3),
    parts: [{ ch: code[0], what: SYSTEMS[sys] }, { ch: code[1], what: kind === 'generic' ? 'Generic code' : 'Manufacturer code' }, { ch: third, what: sys === 'P' ? (P_SUBSYSTEMS[third] || 'Subsystem') : 'Subsystem' }, { ch: code.slice(3), what: 'Fault number' }],
  };
}

// ---------- Case files ----------
export const testById = (c, id) => c.tests.find((t) => t.id === id);
/** A test is locked until every test it requires has been performed. */
export const canRun = (test, done) => (test.requires || []).every((r) => done.includes(r));
export const lockedBy = (c, test, done) => (test.requires || []).filter((r) => !done.includes(r)).map((r) => testById(c, r).label);
export const keyTests = (c) => c.tests.filter((t) => t.key);
export const keyFound = (c, done) => keyTests(c).filter((t) => done.includes(t.id)).length;
/** Minutes spent on tests that gave neither key evidence nor a useful rule-out. */
export const wastedMinutes = (c, done) => done.map((id) => testById(c, id)).filter((t) => t && !t.key && !t.useful).reduce((s, t) => s + t.minutes, 0);
export const totalMinutes = (c, done) => done.map((id) => testById(c, id)).filter(Boolean).reduce((s, t) => s + t.minutes, 0);
export const ratingFor = (score) => (score >= 90 ? 'Master tech' : score >= 70 ? 'Solid tech' : score >= 50 ? 'Getting there' : 'Keep practising');
/**
 * Score a case. Correct diagnosis = 60. Up to 40 more for evidence and efficiency:
 * the share of key tests you ran times how little time you wasted. A correct guess without enough key evidence earns only 30.
 * A wrong diagnosis earns up to 10 for good process.
 */
export function scoreCase(c, done, diagnosisId) {
  const dx = c.diagnoses.find((d) => d.id === diagnosisId), correct = !!(dx && dx.correct);
  const kf = keyFound(c, done), kt = keyTests(c).length, wasted = wastedMinutes(c, done);
  const evidence = kt ? kf / kt : 1, efficiency = Math.max(0, 1 - wasted / c.budget);
  const enough = kf >= c.needKey;
  let diagnosisPoints = 0, processPoints = 0, bonus = 0;
  if (correct) {
    diagnosisPoints = enough ? 60 : 30; bonus = enough ? Math.round(40 * evidence * efficiency) : 0;
  } else processPoints = Math.round(10 * evidence * efficiency);
  const total = diagnosisPoints + bonus + processPoints;
  return { correct, diagnosisPoints, bonus, processPoints, total, rating: ratingFor(total), keyFound: kf, keyTotal: kt, wasted, minutes: totalMinutes(c, done), lucky: correct && !enough, explanation: dx ? dx.why : '' };
}
/** Structural checks for a case. Returns a list of problems (empty = good). */
export function validateCase(c) {
  const bad = [], ids = new Set(c.tests.map((t) => t.id));
  if (ids.size !== c.tests.length) bad.push('duplicate test ids');
  if (c.diagnoses.filter((d) => d.correct).length !== 1) bad.push('needs exactly one correct diagnosis');
  if (keyTests(c).length < c.needKey) bad.push('fewer key tests than needKey');
  for (const t of c.tests) { for (const r of t.requires || []) if (!ids.has(r)) bad.push(`${t.id} requires unknown ${r}`); if (!t.result || !t.minutes) bad.push(`${t.id} needs a result and minutes`); }
  const reachable = (t, seen = new Set()) => { if (!t || seen.has(t.id)) return false; seen.add(t.id); return (t.requires || []).every((r) => reachable(testById(c, r), new Set(seen))); };
  for (const t of c.tests) if (!reachable(t)) bad.push(`${t.id} can never be unlocked`);
  return bad;
}
/** Perfect play: the key tests in order, with their prerequisites, then the right answer. */
export function perfectPath(c) {
  const done = [], add = (t) => { if (done.includes(t.id)) return; for (const r of t.requires || []) add(testById(c, r)); done.push(t.id); };
  keyTests(c).forEach(add);
  return done;
}

// ---------- The diagnostic loop example ----------
/** Check an example script: every next/choice target exists, nodes are known, and the end can be reached from every step. */
export function validateExample(ex, nodeIds) {
  const bad = [], steps = ex.steps;
  const targets = (s) => (s.choices ? s.choices.map((c) => c.next) : [s.next]);
  if (!steps[ex.start]) bad.push('missing start step');
  for (const [id, s] of Object.entries(steps)) {
    if (!nodeIds.includes(s.node)) bad.push(`${id}: unknown node ${s.node}`);
    for (const t of targets(s)) if (t !== 'done' && !steps[t]) bad.push(`${id}: unknown target ${t}`);
  }
  const reaches = (id, seen = new Set()) => { if (id === 'done') return true; if (!steps[id] || seen.has(id)) return false; seen.add(id); return targets(steps[id]).some((t) => reaches(t, seen)); };
  for (const id of Object.keys(steps)) if (!reaches(id)) bad.push(`${id}: cannot reach the end`);
  return bad;
}
