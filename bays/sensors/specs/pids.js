// The live-data items (PIDs) a scan tool shows. normal is a [low, high] range, or one range per driving condition.
export const PIDS = [
  { id: 'rpm', label: 'Engine speed', unit: 'rpm', normal: { idle: [700, 850], cruise: [2400, 2600], accel: [3400, 3700] } },
  { id: 'ect', label: 'Coolant temperature', unit: '°C', normal: [85, 100] },
  { id: 'map', label: 'Manifold pressure (MAP)', unit: 'kPa', normal: { idle: [28, 42], cruise: [40, 62], accel: [75, 100] } },
  { id: 'maf', label: 'Airflow (MAF)', unit: 'g/s', normal: { idle: [2.5, 3.5], cruise: [12.5, 17], accel: [33, 45] } },
  { id: 'tps', label: 'Throttle position', unit: '%', normal: { idle: [8, 18], cruise: [14, 26], accel: [35, 70] } },
  { id: 'stft', label: 'Short-term fuel trim', unit: '%', normal: [-8, 8] },
  { id: 'ltft', label: 'Long-term fuel trim', unit: '%', normal: [-8, 8] },
  { id: 'o2', label: 'Front oxygen sensor', unit: '', text: 'Switching' },
  { id: 'loop', label: 'Fuel control mode', unit: '', text: 'Closed loop' },
  { id: 'fuelp', label: 'Fuel rail pressure', unit: 'kPa', normal: [340, 420] },
];
