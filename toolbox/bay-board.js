// Single source of truth for every bay (system) in the shop.
// To add a bay: copy bays/_blueprint to bays/<id>/ and add/flip an entry here.
export const BAYS = [
  { id: 'hydraulics', title: 'Hydraulic Systems', blurb: 'How liquid under pressure lifts tons, stops cars and moves excavator arms.',
    decal: 'toolbox/decals/hydraulics.svg', path: 'bays/hydraulics/', status: 'open' },
  { id: 'brakes', title: 'Braking Systems', blurb: 'Discs, drums, ABS and what happens when you press the pedal.',
    decal: 'toolbox/decals/brakes.svg', path: 'bays/brakes/', status: 'coming-soon' },
  { id: 'transmission', title: 'Transmissions', blurb: 'Gears, clutches and how engine power reaches the wheels.',
    decal: 'toolbox/decals/transmission.svg', path: 'bays/transmission/', status: 'coming-soon' },
  { id: 'cooling', title: 'Engine Cooling', blurb: 'Radiators, coolant and keeping an engine from overheating.',
    decal: 'toolbox/decals/cooling.svg', path: 'bays/cooling/', status: 'coming-soon' },
  { id: 'electrical', title: 'Electrical & Charging', blurb: 'Batteries, alternators and the wiring that ties it together.',
    decal: 'toolbox/decals/electrical.svg', path: 'bays/electrical/', status: 'coming-soon' },
];
