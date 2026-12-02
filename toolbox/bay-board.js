// Single source of truth for every bay (system) in the shop.
// To add a bay: copy bays/_blueprint to bays/<id>/ and add/flip an entry here.
export const CATEGORIES = [
  { id: 'fluid-power', label: 'Fluid Power' },
  { id: 'engine', label: 'Engine' },
  { id: 'drivetrain', label: 'Drivetrain' },
  { id: 'chassis', label: 'Chassis' },
  { id: 'electrical', label: 'Electrical & EV' },
  { id: 'diagnostics', label: 'Diagnostics' },
];

export const BAYS = [
  { id: 'hydraulics', category: 'fluid-power', related: ['pneumatics', 'brakes', 'diesel'], title: 'Hydraulic Systems', blurb: 'How liquid under pressure lifts tons, stops cars and moves excavator arms.',
    decal: 'toolbox/decals/hydraulics.svg', path: 'bays/hydraulics/', stations: 5, status: 'open' },
  { id: 'pneumatics', category: 'fluid-power', related: ['hydraulics', 'brakes', 'diesel'], title: 'Pneumatics & Air Brakes', blurb: 'Compressed air, truck brakes and why spring brakes fail safe.',
    decal: 'toolbox/decals/pneumatics.svg', path: 'bays/pneumatics/', stations: 4, status: 'open' },
  { id: 'engine', category: 'engine', related: ['fuel-ignition', 'cooling', 'diesel', 'transmission'], title: 'Engine Basics', blurb: 'Four strokes, compression and what makes torque and horsepower.',
    decal: 'toolbox/decals/engine.svg', path: 'bays/engine/', stations: 4, status: 'open' },
  { id: 'fuel-ignition', category: 'engine', related: ['engine', 'diagnostics', 'diesel'], title: 'Fuel, Ignition & Emissions', blurb: 'Air-fuel ratio, spark timing and how the exhaust gets cleaned.',
    decal: 'toolbox/decals/fuel-ignition.svg', path: 'bays/fuel-ignition/', stations: 4, status: 'open' },
  { id: 'diesel', category: 'engine', related: ['engine', 'hydraulics', 'pneumatics', 'fuel-ignition'], title: 'Diesel & Turbochargers', blurb: 'Compression ignition, boost and heavy-duty exhaust systems.',
    decal: 'toolbox/decals/diesel.svg', path: 'bays/diesel/', stations: 4, status: 'open' },
  { id: 'cooling', category: 'engine', related: ['engine', 'diesel'], title: 'Engine Cooling', blurb: 'Radiators, coolant and keeping an engine from overheating.',
    decal: 'toolbox/decals/cooling.svg', path: 'bays/cooling/', stations: 4, status: 'open' },
  { id: 'transmission', category: 'drivetrain', related: ['engine', 'driveline'], title: 'Transmissions', blurb: 'Gears, clutches and how engine power reaches the wheels.',
    decal: 'toolbox/decals/transmission.svg', path: 'bays/transmission/', stations: 4, status: 'open' },
  { id: 'driveline', category: 'drivetrain', related: ['transmission', 'suspension', 'ev-hybrid'], title: 'Driveline & Differentials', blurb: 'Driveshafts, differentials and 4WD/AWD layouts.',
    decal: 'toolbox/decals/driveline.svg', path: 'bays/driveline/', stations: 4, status: 'open' },
  { id: 'brakes', category: 'chassis', related: ['hydraulics', 'pneumatics', 'ev-hybrid'], title: 'Braking Systems', blurb: 'Discs, drums, ABS and what happens when you press the pedal.',
    decal: 'toolbox/decals/brakes.svg', path: 'bays/brakes/', stations: 4, status: 'open' },
  { id: 'suspension', category: 'chassis', related: ['hydraulics', 'brakes', 'driveline'], title: 'Suspension & Steering', blurb: 'Springs, shocks, alignment and how the wheels turn.',
    decal: 'toolbox/decals/suspension.svg', path: 'bays/suspension/', stations: 4, status: 'open' },
  { id: 'electrical', category: 'electrical', related: ['ev-hybrid', 'diagnostics'], title: 'Electrical & Charging', blurb: 'Batteries, alternators and the wiring that ties it together.',
    decal: 'toolbox/decals/electrical.svg', path: 'bays/electrical/', stations: 4, status: 'open' },
  { id: 'ev-hybrid', category: 'electrical', related: ['electrical', 'brakes', 'engine', 'driveline'], title: 'EV & Hybrid', blurb: 'Battery packs, electric motors and regenerative braking.',
    decal: 'toolbox/decals/ev-hybrid.svg', path: 'bays/ev-hybrid/', stations: 4, status: 'open' },
  { id: 'diagnostics', category: 'diagnostics', related: ['hydraulics', 'brakes', 'transmission', 'cooling', 'electrical', 'engine', 'fuel-ignition', 'diesel', 'pneumatics', 'suspension', 'driveline', 'ev-hybrid'], title: 'Diagnostics', blurb: 'Think like a tech: read codes and solve case files.',
    decal: 'toolbox/decals/diagnostics.svg', path: 'bays/diagnostics/', stations: 4, status: 'open' },
];
