// Pure engine calculations (no DOM). Simplified teaching models, not engineering-grade.
const MM3_PER_CC = 1000;

/** Swept volume of one cylinder in cc (bore and stroke in mm). */
export const cylinderVolumeCc = (boreMm, strokeMm) => (Math.PI / 4) * boreMm * boreMm * strokeMm / MM3_PER_CC;
/** Total engine displacement in cc. */
export const displacement = (boreMm, strokeMm, cylinders) => cylinderVolumeCc(boreMm, strokeMm) * cylinders;
export const ccToLitres = (cc) => cc / 1000;
/** Compression ratio = (swept + clearance) / clearance, volumes per cylinder in cc. */
export const compressionRatio = (sweptCc, clearanceCc) => (sweptCc + clearanceCc) / clearanceCc;
/** Clearance volume needed for a target compression ratio. */
export const clearanceForRatio = (sweptCc, ratio) => sweptCc / (ratio - 1);
/** Highest compression ratio this fuel handles before knock (simplified). */
export const safeMaxRatio = (octane) => 10 + 0.375 * (octane - 87);
export const knocks = (ratio, octane) => ratio > safeMaxRatio(octane);

/** Distance (mm) the piston is below top dead centre at crank angle (degrees from TDC). */
export function pistonDepth(angleDeg, strokeMm, rodMm) {
  const r = strokeMm / 2, th = (angleDeg * Math.PI) / 180;
  const x = r * Math.cos(th) + Math.sqrt(rodMm * rodMm - r * r * Math.sin(th) * Math.sin(th));
  return (r + rodMm) - x;
}
/** Position of the piston pin above the crank centre (mm). */
export function pistonHeight(angleDeg, strokeMm, rodMm) { return strokeMm / 2 + rodMm - pistonDepth(angleDeg, strokeMm, rodMm); }

export const STROKES = ['Intake', 'Compression', 'Power', 'Exhaust'];
/** Cycle angle 0..720 where 0 is top of the intake stroke. */
export const normCycle = (a) => ((a % 720) + 720) % 720;
export const strokeIndex = (a) => Math.floor(normCycle(a) / 180);
export const strokeName = (a) => STROKES[strokeIndex(a)];
/** Crank angle from TDC (0..360) for a given cycle angle: the crank turns twice per cycle. */
export const crankAngle = (cycleDeg) => normCycle(cycleDeg) % 360;
/** Valve timing (simplified, cycle degrees): intake opens at 0, closes 200; exhaust opens 520, closes 720. */
export const intakeOpen = (a) => normCycle(a) < 200;
export const exhaustOpen = (a) => normCycle(a) >= 520;
export const sparkAt = (a) => Math.abs(normCycle(a) - 350) < 12; // a little before top of compression stroke end (TDC at 360)

/** Power in horsepower from torque (lb-ft) and rpm. */
export const horsepower = (torqueLbFt, rpm) => (torqueLbFt * rpm) / 5252;
export const lbFtToNm = (t) => t * 1.355818;
export const hpToKw = (hp) => hp * 0.745700;
/** Power in kW from torque in N·m and rpm. */
export const kw = (torqueNm, rpm) => (torqueNm * rpm * 2 * Math.PI) / 60 / 1000;
/** rpm where torque (lb-ft) and horsepower are numerically equal. */
export const CROSSOVER_RPM = 5252;

/** A simple hump-shaped torque curve (lb-ft). */
export function torqueCurve(rpm, { peak = 200, peakRpm = 4000, spread = 3800 } = {}) {
  const d = (rpm - peakRpm) / spread;
  return peak * Math.max(0.3, 1 - 0.55 * d * d);
}
export const ENGINES = {
  economy: { label: 'Small economy car', peak: 130, peakRpm: 3800, spread: 3600, redline: 6500 },
  truck: { label: 'Pickup truck', peak: 340, peakRpm: 3000, spread: 3200, redline: 5500 },
  sport: { label: 'Sports car', peak: 280, peakRpm: 5500, spread: 3600, redline: 8000 },
};
export const torqueFor = (key, rpm) => torqueCurve(rpm, ENGINES[key]);
