// Registry of practical calculators on the Workbench. Same pattern as bay-board.js.
// status: 'open' (page exists) or 'soon' (placeholder card). related: bay ids from bay-board.js.
export const TOOLS = [
  { id: 'tire-size', title: 'Tire & Rim Size Calculator', blurb: 'Enter your tire size and see which other tire and rim sizes keep the same overall diameter, and what a wheel change does to fitment.',
    decal: 'toolbox/decals/tire-size.svg', path: 'workbench/tire-size/', status: 'open', related: ['tires', 'suspension', 'transmission', 'brakes'] },
  { id: 'gear-ratio', title: 'Gear Ratio Calculator', blurb: 'Engine speed in every gear from your tire size, gear ratios and axle ratio, and what a regear or a tire change would do.',
    decal: 'toolbox/decals/gear-ratio.svg', path: 'workbench/gear-ratio/', status: 'open', related: ['transmission', 'driveline', 'engine', 'tires'] },
  { id: 'torque-units', title: 'Torque Specs & Unit Converter', blurb: 'Convert torque, pressure, speed, fuel economy and more, estimate bolt torque for ordinary fasteners, and set a torque wrench for an extension.',
    decal: 'toolbox/decals/torque-units.svg', path: 'workbench/torque-units/', status: 'open', related: ['engine', 'brakes', 'suspension', 'tires'] },
  { id: 'displacement', title: 'Engine Displacement Calculator', blurb: 'Bore, stroke and cylinders to displacement, compression ratio and piston speed, and what an overbore or stroker would change.',
    decal: 'toolbox/decals/displacement.svg', path: 'workbench/displacement/', status: 'open', related: ['engine', 'fuel-ignition', 'diesel'] },
  { id: 'hydraulic-calc', title: 'Hydraulic Cylinder & Pump Calculator', blurb: 'Cylinder force and speed, pump flow and power, motor speed and torque, and a hose oil-speed check.',
    decal: 'toolbox/decals/hydraulic-calc.svg', path: 'workbench/hydraulic-calc/', status: 'open', related: ['heavy-hydraulics', 'hydraulics', 'pneumatics', 'diesel'] },
];
