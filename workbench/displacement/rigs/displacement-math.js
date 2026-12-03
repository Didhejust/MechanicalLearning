// Pure engine displacement and compression ratio math for the Workbench calculator. No DOM.
export const CC_PER_CI = 16.387064;   // cubic centimetres in one cubic inch
export const MM_PER_IN = 25.4;
export const FT_PER_MIN_PER_MS = 196.850394;
export const ccToCi = (cc) => cc / CC_PER_CI;
export const ccToLitres = (cc) => cc / 1000;

/** Swept volume of one cylinder in cc, from bore and stroke in mm. */
export const cylinderVolumeCc = (boreMm, strokeMm) => (Math.PI / 4) * boreMm * boreMm * strokeMm / 1000;
export const displacementCc = (boreMm, strokeMm, cylinders) => cylinderVolumeCc(boreMm, strokeMm) * cylinders;
export const boreStrokeRatio = (boreMm, strokeMm) => boreMm / strokeMm;
export function squareness(ratio) {
  if (ratio > 1.05) return { id: 'oversquare', label: 'Oversquare (bore wider than stroke): free-revving, room for big valves' };
  if (ratio < 0.95) return { id: 'undersquare', label: 'Undersquare (long stroke): strong low-speed torque, lower rev limit' };
  return { id: 'square', label: 'Close to square: a balance of torque and revs' };
}
/** Average piston speed in m/s: the piston travels two strokes per revolution. */
export const meanPistonSpeedMs = (strokeMm, rpm) => (2 * strokeMm * rpm) / 60000;
export function pistonSpeedBand(ms) {
  if (ms < 15) return { id: 'relaxed', label: 'Relaxed: easy on the engine' };
  if (ms < 20) return { id: 'normal', label: 'Normal for a road engine' };
  if (ms < 25) return { id: 'high', label: 'High: performance engines with strong parts' };
  return { id: 'extreme', label: 'Extreme: racing engines only' };
}
/** Largest rpm that keeps mean piston speed at a given limit, for a stroke. */
export const rpmForPistonSpeed = (strokeMm, ms) => (ms * 60000) / (2 * strokeMm);

/**
 * Volume left above the piston at top dead centre, in cc.
 * chamberCc: combustion chamber in the head. dishCc: positive for a dished piston, negative for a domed piston.
 * gasketBoreMm and gasketThicknessMm: the compressed head gasket. deckMm: how far the piston sits below the block deck at TDC (negative if it sticks up).
 */
export function clearanceVolumeCc({ boreMm, chamberCc, dishCc = 0, gasketBoreMm = boreMm, gasketThicknessMm = 0, deckMm = 0 }) {
  const gasket = (Math.PI / 4) * gasketBoreMm * gasketBoreMm * gasketThicknessMm / 1000;
  const deck = (Math.PI / 4) * boreMm * boreMm * deckMm / 1000;
  return { chamberCc, dishCc, gasketCc: gasket, deckCc: deck, totalCc: chamberCc + dishCc + gasket + deck };
}
export const compressionRatio = (sweptCc, clearanceCc) => (sweptCc + clearanceCc) / clearanceCc;
/** The total clearance volume needed to reach a target compression ratio. */
export const clearanceForRatio = (sweptCc, ratio) => sweptCc / (ratio - 1);
/** The chamber volume needed in the head to reach the target, given everything else. */
export function chamberForRatio({ boreMm, strokeMm, targetRatio, dishCc = 0, gasketBoreMm = boreMm, gasketThicknessMm = 0, deckMm = 0 }) {
  const swept = cylinderVolumeCc(boreMm, strokeMm), others = clearanceVolumeCc({ boreMm, chamberCc: 0, dishCc, gasketBoreMm, gasketThicknessMm, deckMm }).totalCc;
  return clearanceForRatio(swept, targetRatio) - others;
}
/** Rough octane guide for a compression ratio. A guide only: the maker's rating wins. */
export function octaneGuide(ratio) {
  if (ratio < 9) return { id: 'regular', label: 'Regular fuel is usually fine' };
  if (ratio < 10.5) return { id: 'mid', label: 'Regular or mid-grade, depending on the engine' };
  if (ratio < 12) return { id: 'premium', label: 'Premium fuel is usually needed' };
  return { id: 'high', label: 'High-octane or race fuel, or direct injection and careful tuning' };
}
export const PRESETS = [
  { id: 'i4-16', name: '1.6 L four', boreMm: 79, strokeMm: 81.5, cylinders: 4, rpm: 6500 },
  { id: 'i4-20', name: '2.0 L four', boreMm: 86, strokeMm: 86, cylinders: 4, rpm: 6500 },
  { id: 'v6-35', name: '3.5 L V6', boreMm: 94, strokeMm: 84, cylinders: 6, rpm: 6500 },
  { id: 'v8-57', name: '5.7 L V8', boreMm: 99.2, strokeMm: 92, cylinders: 8, rpm: 6000 },
  { id: 'v8-62', name: '6.2 L V8', boreMm: 103.25, strokeMm: 92, cylinders: 8, rpm: 6200 },
];
