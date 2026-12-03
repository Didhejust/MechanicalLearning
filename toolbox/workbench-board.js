// Registry of practical calculators on the Workbench. Same pattern as bay-board.js.
// status: 'open' (page exists) or 'soon' (placeholder card). related: bay ids from bay-board.js.
export const TOOLS = [
  { id: 'tire-size', title: 'Tire & Rim Size Calculator', blurb: 'Enter your tire size and see which other tire and rim sizes keep the same overall diameter, and what a wheel change does to fitment.',
    decal: 'toolbox/decals/tire-size.svg', path: 'workbench/tire-size/', status: 'open', related: ['tires', 'suspension', 'transmission', 'brakes'] },
  { id: 'gear-ratio', title: 'Gear Ratio Calculator', blurb: 'Final drive, tire size and engine speed at highway speed.',
    decal: 'toolbox/decals/workbench.svg', path: 'workbench/gear-ratio/', status: 'soon', related: ['transmission', 'driveline'] },
  { id: 'torque-units', title: 'Torque Specs & Unit Converter', blurb: 'Convert torque, pressure, length and more, with common torque values.',
    decal: 'toolbox/decals/workbench.svg', path: 'workbench/torque-units/', status: 'soon', related: ['engine'] },
  { id: 'displacement', title: 'Engine Displacement Calculator', blurb: 'Bore, stroke and cylinders to displacement and compression ratio.',
    decal: 'toolbox/decals/workbench.svg', path: 'workbench/displacement/', status: 'soon', related: ['engine'] },
];
