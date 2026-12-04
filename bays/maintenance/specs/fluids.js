// Fluid condition data for station 3. severity: ok, watch, act, stop. color is a swatch for the diagram.
export const FLUIDS = {
  oil: { name: 'Engine oil', dipstick: true, conditions: [
    { id: 'healthy', label: 'Amber to brown, smooth', color: '#b9822b', severity: 'ok', meaning: 'Normal engine oil. It darkens with use because it is carrying away soot and dirt. That is its job.', action: 'Nothing to do. Change it on the schedule.' },
    { id: 'black', label: 'Black but smooth', color: '#1e1b17', severity: 'watch', meaning: 'Very dark oil is common in diesels and in oil near the end of its life. Colour alone is not a sign of trouble.', action: 'Check the date and the distance since the last change, and change it if it is due.' },
    { id: 'milky', label: 'Milky, like chocolate milk', color: '#c8b49a', severity: 'stop', meaning: 'Water or coolant has mixed into the oil. The usual cause is a failed head gasket or a cracked head. A little milkiness under the filler cap from short trips can be condensation.', action: 'Do not drive. Milky oil on the dipstick plus losing coolant needs urgent repair.' },
    { id: 'fuel', label: 'Thin, smells of petrol', color: '#8a6a30', severity: 'act', meaning: 'Fuel is getting past the rings or injectors into the oil and thinning it. It weakens the oil film.', action: 'Change the oil and have the cause found: short trips, a leaking injector or a rich mixture.' },
    { id: 'glitter', label: 'Glittery or gritty', color: '#6e5a37', severity: 'stop', meaning: 'Metal particles are in the oil. Bearings or other parts are wearing badly.', action: 'Stop driving and have the engine checked. Rub a drop between your fingers: grit is a bad sign.' },
    { id: 'foamy', label: 'Foamy or frothy', color: '#d9b36a', severity: 'act', meaning: 'Air is whipped into the oil, usually from overfilling. Froth lubricates poorly.', action: 'Check the level. Drain the excess, and look for other causes if it was not overfilled.' },
  ] },
  coolant: { name: 'Coolant (check only when cold)', dipstick: false, conditions: [
    { id: 'healthy', label: 'Bright and clear', color: '#2fae4a', severity: 'ok', meaning: 'Healthy coolant is clear and brightly coloured, whether it is green, orange or pink.', action: 'Nothing to do. Replace it on the schedule.' },
    { id: 'rust', label: 'Rusty brown', color: '#8b4a1f', severity: 'act', meaning: 'The corrosion inhibitors are used up and the cooling system is rusting inside.', action: 'Flush and refill with the correct coolant, and check for leaks.' },
    { id: 'oily', label: 'Oily film on top', color: '#6b6a3c', severity: 'stop', meaning: 'Oil is getting into the coolant, often from a failed head gasket or oil cooler.', action: 'Do not drive. Have the cause found.' },
    { id: 'sludge', label: 'Brown sludge', color: '#5a3b24', severity: 'stop', meaning: 'Oil and coolant have mixed into sludge or the wrong coolants were mixed. It can block the radiator and heater.', action: 'Have the system flushed and the cause repaired.' },
    { id: 'low', label: 'Low level', color: '#2fae4a', severity: 'act', meaning: 'Coolant is being lost to a leak or burnt in the engine. Low coolant can overheat the engine.', action: 'Top up when cold and find the leak.' },
  ] },
  brake: { name: 'Brake fluid', dipstick: false, conditions: [
    { id: 'new', label: 'Clear to light amber', color: '#e8c36a', severity: 'ok', meaning: 'New brake fluid is nearly clear. It boils at a high temperature.', action: 'Nothing to do. Replace it every two years.' },
    { id: 'dark', label: 'Dark brown', color: '#4a2f1a', severity: 'act', meaning: 'Old fluid that has absorbed water and picked up dirt from rubber parts. Its boiling point has fallen.', action: 'Replace it. Test strips can show the water content.' },
    { id: 'low', label: 'Level below MIN', color: '#e8c36a', severity: 'act', meaning: 'Either the pads are worn and the calipers have moved out, or fluid is leaking.', action: 'Check the pads and look for leaks before topping up.' },
  ] },
  atf: { name: 'Automatic transmission fluid', dipstick: true, conditions: [
    { id: 'red', label: 'Bright red, clear', color: '#c4252a', severity: 'ok', meaning: 'Healthy ATF is red or pink and smells slightly sweet.', action: 'Nothing to do.' },
    { id: 'brown', label: 'Dark brown, smells burnt', color: '#4b2a1c', severity: 'act', meaning: 'Overheated fluid and worn clutch material. The transmission has been working hard or slipping.', action: 'Have the fluid changed and the transmission checked.' },
    { id: 'pink', label: 'Pink and milky', color: '#e49aa6', severity: 'stop', meaning: 'Coolant from the radiator transmission cooler has leaked into the fluid. It quickly destroys the clutches.', action: 'Do not drive. Repair the cooler and flush the transmission.' },
    { id: 'metal', label: 'Metal flecks', color: '#b04a2a', severity: 'stop', meaning: 'Metal from worn gears or clutch plates is in the fluid.', action: 'Have the transmission inspected.' },
  ] },
  steering: { name: 'Power steering fluid', dipstick: false, conditions: [
    { id: 'clear', label: 'Clear amber or red', color: '#d89a3c', severity: 'ok', meaning: 'Healthy power steering fluid.', action: 'Nothing to do.' },
    { id: 'foam', label: 'Foamy', color: '#e0c086', severity: 'act', meaning: 'Air is getting in, usually from a leak on the suction side. The steering may whine or feel uneven.', action: 'Find and fix the leak and bleed the system.' },
    { id: 'dark', label: 'Dark and gritty', color: '#3b2a1b', severity: 'act', meaning: 'Old fluid with particles from the pump or hoses.', action: 'Flush the system and check the pump.' },
  ] },
};
export const SEVERITY = { ok: 'Fine', watch: 'Keep an eye on it', act: 'Needs attention soon', stop: 'Stop driving' };
