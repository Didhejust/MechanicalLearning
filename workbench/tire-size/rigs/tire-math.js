// Pure tire-size math for the Workbench calculator. No DOM, no vehicle database. Everything is geometry.
export const MM_PER_IN = 25.4;
export const MILE_M = 1609.344;
const round = (x, dp = 1) => Math.round(x * 10 ** dp) / 10 ** dp;
export const roundHalf = (x) => Math.round(x * 2) / 2;

// ---- parsing ----
const METRIC = /^(P|LT|ST|T)?\s*(\d{3})\s*\/\s*(\d{2})\s*(?:ZR|R|D|-)?\s*(\d{2})(?:\s+\d{2,3}(?:\/\d{2,3})?\s*[A-Z]{1,2})?\s*$/i;
const FLOT = /^(\d{2}(?:\.\d+)?)\s*[xX×]\s*(\d{1,2}(?:\.\d{1,2})?)\s*(?:R|-)?\s*(\d{2})\s*(LT)?\s*$/i;
/** Parse a size such as 265/70R17, P225/45R17, LT265/75R16, 225/45ZR17, 225/45-17, 33x12.50R15 or 35X12.50R20LT. Returns null when it is not a believable size. */
export function parseSize(text) {
  const s = String(text ?? '').trim().replace(/\s+/g, ' ');
  let m = METRIC.exec(s);
  if (m) {
    const [, prefix, w, a, r] = m, width = +w, aspect = +a, rim = +r;
    if (width < 125 || width > 425 || aspect < 20 || aspect > 95 || rim < 10 || rim > 30) return null;
    return { system: 'metric', prefix: (prefix || '').toUpperCase(), widthMm: width, aspect, rimIn: rim };
  }
  m = FLOT.exec(s);
  if (m) {
    const D = parseFloat(m[1]), section = parseFloat(m[2]), rim = +m[3];
    if (D < 20 || D > 50 || section < 6 || section > 20 || rim < 10 || rim > 30 || D * MM_PER_IN <= rim * MM_PER_IN + 2 * 20) return null;
    const widthMm = section * MM_PER_IN, diameterMm = D * MM_PER_IN;
    return { system: 'flotation', prefix: m[4] ? 'LT' : '', widthMm, aspect: round(((diameterMm - rim * MM_PER_IN) / 2 / widthMm) * 100, 0), rimIn: rim, diameterMm, sectionIn: section, diameterIn: D };
  }
  return null;
}
/** A friendly explanation of why a string did not parse. */
export function explainParseError(text) {
  const s = String(text ?? '').trim();
  if (!s) return 'Type the size printed on your tire sidewall, for example 225/45R17.';
  if (/^\d{2,3}\s*\/\s*\d{2}\s*R?\s*\d{2}/i.test(s) && !parseSize(s)) return 'Those numbers do not look like a real tire size. Check the width (three digits), the aspect ratio (two digits) and the wheel diameter in inches.';
  if (/[xX]/.test(s)) return 'For a flotation size use the form 33x12.50R15: overall diameter, section width, wheel diameter.';
  return 'That does not look like a tire size yet. Try a metric size like 265/70R17 or a flotation size like 33x12.50R15.';
}

// ---- geometry ----
export const sidewallMm = (t) => (t.system === 'flotation' ? (t.diameterMm - t.rimIn * MM_PER_IN) / 2 : (t.widthMm * t.aspect) / 100);
export const diameterMm = (t) => (t.system === 'flotation' ? t.diameterMm : t.rimIn * MM_PER_IN + 2 * sidewallMm(t));
export const circumferenceMm = (t) => Math.PI * diameterMm(t);
export const revsPerKm = (t) => 1e6 / circumferenceMm(t);
export const revsPerMile = (t) => (MILE_M * 1000) / circumferenceMm(t);
export const label = (t) => (t.system === 'flotation' ? `${round(t.diameterIn ?? diameterMm(t) / MM_PER_IN, 1)}x${t.sectionIn.toFixed(2)}R${t.rimIn}${t.prefix === 'LT' ? 'LT' : ''}` : `${t.prefix}${t.widthMm}/${t.aspect}R${t.rimIn}`);

/** Effects of changing from tire a to tire b. Positive means b is bigger. */
export function compare(a, b) {
  const dA = diameterMm(a), dB = diameterMm(b), sA = sidewallMm(a), sB = sidewallMm(b);
  return {
    dDiaMm: dB - dA, dDiaPct: (dB / dA - 1) * 100, dWidthMm: b.widthMm - a.widthMm, dWidthPct: (b.widthMm / a.widthMm - 1) * 100,
    dSideMm: sB - sA, dSidePct: (sB / sA - 1) * 100, rideHeightMm: (dB - dA) / 2,
    // At the same road speed the engine turns slower with a taller tire.
    gearingPct: (dA / dB - 1) * 100,
  };
}
/** The true speed when the speedometer shows `indicated` and the tire has changed from a to b. */
export const speedoActual = (indicated, a, b) => (indicated * diameterMm(b)) / diameterMm(a);

/** Approximate range of rim widths (inches) for a tire section width: about 70 to 90 percent of the section width. The tire maker's chart wins. */
export function rimWidthRangeIn(widthMm) { const sec = widthMm / MM_PER_IN; return [roundHalf(sec * 0.7), roundHalf(sec * 0.9)]; }

// ---- equivalents ----
/** All sizes whose diameter is within tolerancePct of the given size, nearest first. */
export function findEquivalents(size, { tolerancePct = 3, rimRange, widthStep = 10, maxWidthDiffMm = null } = {}) {
  const [r0, r1] = rimRange || [size.rimIn - 2, size.rimIn + 3], dRef = diameterMm(size), out = [];
  const push = (t) => {
    const d = diameterMm(t), pct = (d / dRef - 1) * 100;
    if (Math.abs(pct) > tolerancePct) return;
    if (t.widthMm === size.widthMm && t.aspect === size.aspect && t.rimIn === size.rimIn) return;
    if (maxWidthDiffMm != null && Math.abs(t.widthMm - size.widthMm) > maxWidthDiffMm) return;
    out.push({ size: t, label: label(t), diameterMm: d, diffMm: d - dRef, diffPct: pct, rimWidthIn: rimWidthRangeIn(t.widthMm), trueKmhAt100: (100 * d) / dRef, trueMphAt60: (60 * d) / dRef, rim: t.rimIn });
  };
  if (size.system === 'flotation' || dRef / MM_PER_IN >= 30 && size.system === 'flotation') {
    for (let D = 31; D <= 37; D++) for (const sec of [9.5, 10.5, 11.5, 12.5, 13.5, 14.5]) for (let rim = Math.max(15, r0); rim <= Math.min(22, r1); rim++) {
      const dmm = D * MM_PER_IN, wmm = sec * MM_PER_IN;
      push({ system: 'flotation', prefix: size.prefix, widthMm: wmm, aspect: round(((dmm - rim * MM_PER_IN) / 2 / wmm) * 100, 0), rimIn: rim, diameterMm: dmm, sectionIn: sec, diameterIn: D });
    }
  } else {
    for (let rim = Math.max(14, r0); rim <= Math.min(24, r1); rim++) for (let w = 155; w <= 355; w += widthStep) for (let a = 25; a <= 85; a += 5) push({ system: 'metric', prefix: size.prefix === 'P' || size.prefix === 'LT' ? '' : size.prefix, widthMm: w, aspect: a, rimIn: rim });
  }
  return out.sort((x, y) => Math.abs(x.diffPct) - Math.abs(y.diffPct) || Math.abs(x.size.widthMm - size.widthMm) - Math.abs(y.size.widthMm - size.widthMm));
}
/** Traffic light for a diameter difference. */
export const grade = (pct) => (Math.abs(pct) <= 1.5 ? { id: 'close', label: 'Very close' } : Math.abs(pct) <= 3 ? { id: 'ok', label: 'Close enough' } : { id: 'far', label: 'Too different' });

// ---- wheel fitment ----
/**
 * Backspacing (inches) = half the wheel width + the offset + a half inch for the rim flange (a common convention).
 * Positive offset means the mounting face sits toward the outside of the wheel, which pulls the wheel IN toward the suspension.
 * Edge changes are in mm: "inward" is toward the suspension and "outward" is toward the fender. Positive = moves that way.
 */
export function wheelFit({ oldWidthIn, oldOffsetMm, newWidthIn, newOffsetMm, oldTireWidthMm, newTireWidthMm }) {
  const hw = (w) => (w * MM_PER_IN) / 2, bs = (w, o) => w / 2 + o / MM_PER_IN + 0.5;
  const dHalf = hw(newWidthIn) - hw(oldWidthIn), dOff = newOffsetMm - oldOffsetMm, dTireHalf = (newTireWidthMm - oldTireWidthMm) / 2;
  const fit = {
    backspacingOldIn: bs(oldWidthIn, oldOffsetMm), backspacingNewIn: bs(newWidthIn, newOffsetMm),
    wheel: { inwardMm: dHalf + dOff, outwardMm: dHalf - dOff },
    tire: { inwardMm: dTireHalf + dOff, outwardMm: dTireHalf - dOff },
    flags: [],
  };
  if (fit.tire.inwardMm > 5 || fit.wheel.inwardMm > 5) fit.flags.push('inner-closer');
  if (fit.tire.outwardMm > 10 || fit.wheel.outwardMm > 10) fit.flags.push('poke');
  if (fit.tire.outwardMm < -10) fit.flags.push('tucked');
  return fit;
}
