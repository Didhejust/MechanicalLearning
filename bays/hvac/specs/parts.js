// Parts of the A/C refrigeration loop (station 1).
export const PARTS = {
  compressor: { name: 'Compressor', does: 'Driven by the engine belt through a clutch. It sucks in cool low-pressure gas and squeezes it into hot, high-pressure gas.',
    analogy: 'Like a bicycle pump that gets hot as you squeeze the air.',
    wrong: 'A weak compressor cannot build pressure, so the low side is too high and the high side is too low. A seized one can break the belt.' },
  condenser: { name: 'Condenser', does: 'A radiator at the front of the car. Air flowing through takes heat out of the hot gas, which turns into a warm, high-pressure liquid.',
    analogy: 'Like the coils behind a fridge that feel warm.',
    wrong: 'A blocked or dirty condenser, or a failed fan at idle, makes the high-side pressure climb and cooling drop.' },
  valve: { name: 'Expansion valve (or orifice tube)', does: 'A tiny restriction. The liquid squirts through it, its pressure collapses, and part of it boils. That makes it very cold.',
    analogy: 'Like a spray can getting cold as the pressure inside drops.',
    wrong: 'If it clogs, almost no refrigerant gets through, so the low side goes into a vacuum and the vents blow warm.' },
  evaporator: { name: 'Evaporator', does: 'A radiator behind the dash. Cold refrigerant boils inside it and absorbs heat from the cabin air that the blower pushes across. Water in the air also condenses on it.',
    analogy: 'Like a cold glass of water that sweats on a hot day.',
    wrong: 'A dirty or leaking evaporator gives a musty smell, weak cooling or a loss of refrigerant.' },
  drier: { name: 'Receiver-drier', does: 'Stores some liquid refrigerant and has a drying agent that traps moisture. Moisture mixed with refrigerant would freeze and corrode.',
    analogy: 'Like the little silica packet in a new pair of shoes.',
    wrong: 'It must be replaced whenever the system is opened, because it saturates with moisture.' },
};
