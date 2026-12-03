// Pure air-conditioning and climate calculations (no DOM). Simplified teaching models using R-134a numbers.

// ---------- Refrigerant: pressure vs temperature (R-134a, absolute kPa) ----------
export const R134A = [[-30, 85], [-20, 133], [-10, 201], [0, 293], [10, 415], [20, 572], [30, 770], [40, 1017], [50, 1318], [60, 1682], [70, 2117], [80, 2633]];
export const ATM_KPA = 101.325;
/** Boiling/condensing pressure (kPa absolute) at a temperature, interpolating the table on a log scale. */
export function satPressureKpa(tC) {
  const t = Math.max(R134A[0][0], Math.min(R134A[R134A.length - 1][0], tC));
  for (let i = 1; i < R134A.length; i++) if (t <= R134A[i][0]) { const [t0, p0] = R134A[i - 1], [t1, p1] = R134A[i]; return Math.exp(Math.log(p0) + ((Math.log(p1) - Math.log(p0)) * (t - t0)) / (t1 - t0)); }
  return R134A[R134A.length - 1][1];
}
/** The temperature at which the refrigerant boils or condenses at a pressure (kPa absolute). */
export function satTempC(pKpa) {
  const p = Math.max(R134A[0][1], Math.min(R134A[R134A.length - 1][1], pKpa));
  for (let i = 1; i < R134A.length; i++) if (p <= R134A[i][1]) { const [t0, p0] = R134A[i - 1], [t1, p1] = R134A[i]; return t0 + ((t1 - t0) * (Math.log(p) - Math.log(p0))) / (Math.log(p1) - Math.log(p0)); }
  return R134A[R134A.length - 1][0];
}
export const gaugePsi = (absKpa) => (absKpa - ATM_KPA) * 0.145038;
export const absFromGaugePsi = (psi) => psi / 0.145038 + ATM_KPA;

// ---------- The refrigeration cycle ----------
/** 0..1 amount of air moving through the condenser: the fan and the vehicle's own speed both help. */
export const condenserAirflow = ({ fanOn, speedKmh }) => Math.min(1, (fanOn ? 0.45 : 0) + (speedKmh / 120) * 0.8);
/** How much hotter than the outside air the condenser runs. Less airflow means a hotter condenser. */
export const condenserDeltaT = (airflow) => 12 + 28 * (1 - airflow) ** 2;
export const EVAP_C = 3; // the evaporator is held just above freezing so it does not ice up
export const HIGH_CUTOUT_KPA = 2500;
export const highPressureCutout = (highKpa) => highKpa > HIGH_CUTOUT_KPA;
/** Practical efficiency: about 45% of the ideal (Carnot) value. COP = cooling power / compressor power. */
export const cop = (evapC, condC) => (0.45 * (evapC + 273.15)) / (condC - evapC);
export function cycle({ ambientC, speedKmh = 0, fanOn = true, compressorOn = true }) {
  if (!compressorOn) { const p = satPressureKpa(ambientC); return { on: false, evapC: ambientC, condC: ambientC, lowKpa: p, highKpa: p, lowPsi: gaugePsi(p), highPsi: gaugePsi(p), hotGasC: ambientC, liquidC: ambientC, mistC: ambientC, coolGasC: ambientC, cop: 0, cutout: false, airflow: condenserAirflow({ fanOn, speedKmh }) }; }
  const airflow = condenserAirflow({ fanOn, speedKmh }), condC = ambientC + condenserDeltaT(airflow);
  const lowKpa = satPressureKpa(EVAP_C), highKpa = satPressureKpa(condC), cut = highPressureCutout(highKpa);
  return { on: !cut, evapC: EVAP_C, condC, lowKpa, highKpa, lowPsi: gaugePsi(lowKpa), highPsi: gaugePsi(highKpa), hotGasC: condC + 28, liquidC: condC - 5, mistC: EVAP_C, coolGasC: EVAP_C + 8, cop: cop(EVAP_C, condC), cutout: cut, airflow };
}

// ---------- Gauges and faults ----------
export const FAULTS = { none: 'No fault', restriction: 'Blocked expansion device', weak: 'Weak compressor', blocked: 'Condenser airflow blocked', air: 'Air or moisture in the system' };
/** Pressures a technician would read on the manifold gauges. chargePct is the refrigerant charge as a percent of full (100 = correct). */
export function gaugeReadings({ ambientC, fault = 'none', chargePct = 100, speedKmh = 0, fanOn = true }) {
  const base = cycle({ ambientC, speedKmh, fanOn }); let low = base.lowKpa, high = base.highKpa;
  const c = Math.max(0.3, Math.min(1.5, chargePct / 100));
  low *= c <= 1 ? 0.5 + 0.5 * c : 1 + 0.9 * (c - 1); high *= c <= 1 ? 0.6 + 0.4 * c : 1 + 0.7 * (c - 1);
  if (fault === 'restriction') { low = Math.max(ATM_KPA * 0.55, low * 0.3); high *= 1.05; }
  if (fault === 'weak') { low *= 1.45; high *= 0.7; }
  if (fault === 'blocked') { high *= 1.45; low *= 1.2; }
  if (fault === 'air') { high *= 1.25; low *= 1.1; }
  high = Math.min(high, 3100);
  // Vent air: a healthy system gives about 7 °C. A low charge, a weak compressor or a hot condenser all let the air stay warmer.
  const penalty = Math.max(0, 0.95 - c) * 45 + Math.max(0, c - 1.1) * 40 + ({ none: 0, weak: 21, blocked: 13, air: 9, restriction: 0 }[fault] || 0);
  const ventC = fault === 'restriction' ? ambientC - 6 : Math.min(ambientC, EVAP_C + 4 + penalty);
  return { lowKpa: low, highKpa: high, lowPsi: gaugePsi(low), highPsi: gaugePsi(high), ventC, base };
}
/** What the pattern of the two gauges suggests (for the lesson's hints). Compare with the readings a healthy system would give in the same conditions. */
export function gaugePattern(readings, ambientC, speedKmh = 0, fanOn = true) {
  const ref = gaugeReadings({ ambientC, speedKmh, fanOn }), lo = readings.lowPsi / ref.lowPsi, hi = readings.highPsi / ref.highPsi;
  if (readings.lowPsi < 5) return 'restriction';
  if (hi > 1.35) return 'blocked';
  if (lo < 0.8 && hi < 0.85) return 'undercharged';
  if (lo > 1.25 && hi < 0.85) return 'weak';
  if (lo > 1.3 && hi > 1.1) return 'overcharged';
  if (lo > 1.03 && hi > 1.15) return 'air';
  return 'normal';
}

// ---------- Heating, ventilation and fogging ----------
export const MODES = { face: 'Face vents', feet: 'Floor vents', defrost: 'Windshield (defrost)' };
/** Saturation vapour pressure of water (kPa) at a temperature (°C), Magnus formula. */
export const vapourSatKpa = (tC) => 0.6112 * Math.exp((17.62 * tC) / (243.12 + tC));
/** Moisture content of air (grams of water per kilogram of dry air) from temperature and relative humidity (%). */
export const moistureGperKg = (tC, rh) => { const e = (rh / 100) * vapourSatKpa(tC); return (622 * e) / (101.3 - e); };
export const vapourPressureFromW = (w) => (101.3 * w) / (622 + w);
/** Dew point (°C) of air with a given moisture content. Glass colder than this fogs up. */
export function dewPointFromW(w) { const g = Math.log(vapourPressureFromW(w) / 0.6112); return (243.12 * g) / (17.62 - g); }
export const dewPointC = (tC, rh) => dewPointFromW(moistureGperKg(tC, rh));
export const relativeHumidity = (tC, w) => Math.min(100, (100 * vapourPressureFromW(w)) / vapourSatKpa(tC));
/** Moisture content of the cabin air. People add moisture, recirculating traps it, and the cold evaporator (AC) wrings it out. */
export function cabinMoisture({ outsideC, outsideRH, occupants, recirc, acOn }) {
  const wOut = moistureGperKg(outsideC, outsideRH), wSat = moistureGperKg(EVAP_C, 100);
  const gain = occupants * (recirc ? (acOn ? 0.9 : 2.2) : 0.6);
  const base = acOn ? (recirc ? wSat : Math.min(wOut, wSat)) : wOut; // recirculating air passes the cold evaporator again and again, so it dries down
  return base + gain;
}
/** Air temperature coming out of the evaporator, and out of the heater core. */
export const evapOutC = ({ airInC, acOn }) => (acOn ? Math.min(airInC, EVAP_C + 2) : airInC);
export const heaterEff = (blower) => Math.max(0.35, 0.78 - 0.08 * (blower - 1));
export const heaterOutC = ({ airC, coolantC, blower }) => airC + heaterEff(blower) * Math.max(0, coolantC - 12 - airC);
/** blend 0 = all cold air, 1 = all heated air. */
export const ventTempC = ({ blend, coldC, hotC }) => (1 - blend) * coldC + blend * hotC;
export function cabinTempC({ outsideC, ventC, blower, occupants }) { const k = 0.35 + 0.1 * blower; return outsideC + (ventC - outsideC) * k + 1.0 * occupants; }
/** Temperature of the inside surface of the windshield. Air blown on it warms it up. */
export const glassTempC = ({ outsideC, cabinC, mode, blower }) => outsideC + (cabinC - outsideC) * ((mode === 'defrost' ? 0.5 : 0.28) + 0.03 * blower);
export function fogStatus(glassC, dewC) { if (glassC < dewC - 1) return 'fogged'; if (glassC < dewC + 1) return 'misting'; return 'clear'; }
/** The whole cabin model in one call, for the lesson and the tests. */
export function climate({ outsideC, outsideRH, dial, mode, acOn, recirc, blower, occupants, coolantC }) {
  const w = cabinMoisture({ outsideC, outsideRH, occupants, recirc, acOn });
  const airIn = recirc ? outsideC + 8 : outsideC;
  const cold = evapOutC({ airInC: airIn, acOn });
  const hot = heaterOutC({ airC: cold, coolantC, blower });
  const blend = Math.max(0, Math.min(1, dial));
  const vent = ventTempC({ blend, coldC: cold, hotC: hot });
  const cabin = cabinTempC({ outsideC, ventC: vent, blower, occupants });
  const dew = dewPointFromW(w), glass = glassTempC({ outsideC, cabinC: cabin, mode, blower });
  return { w, rh: relativeHumidity(cabin, w), coldC: cold, hotC: hot, ventC: vent, cabinC: cabin, dewC: dew, glassC: glass, fog: fogStatus(glass, dew) };
}
