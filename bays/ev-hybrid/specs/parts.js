// Parts of the battery pack diagram (station 1).
export const PARTS = {
  cells: { name: 'Battery cells', does: 'Thousands of small cells store the energy. Wiring them in series raises the voltage, and wiring strings of them in parallel raises the capacity.',
    analogy: 'Like a huge box of AA batteries, wired up in rows and columns.',
    wrong: 'One weak cell drags down its whole string and can shorten the pack’s range.' },
  bms: { name: 'Battery management system (BMS)', does: 'A small computer that watches the voltage and temperature of every group of cells, balances them and tells the car how much energy is left.',
    analogy: 'Like a teacher keeping an eye on every student in the class.',
    wrong: 'A faulty BMS can show the wrong range or switch the car off to protect the pack.' },
  contactors: { name: 'Contactors (main switches)', does: 'Heavy relays that connect the pack to the car. They open when the car is off, and automatically after a crash or fault.',
    analogy: 'Like the main breaker in a house.',
    wrong: 'A stuck contactor can leave the high-voltage system live, so technicians always verify it is dead before working.' },
  cable: { name: 'Orange high-voltage cable', does: 'Carries hundreds of volts and big currents from the pack to the inverter and motor. The orange colour warns that it is dangerous.',
    analogy: 'Like a power line in your car, not a normal wire.',
    wrong: 'Damaged insulation can be deadly. Never touch, cut or probe orange cables unless you are trained and the system is locked out.' },
  cooling: { name: 'Cooling plate', does: 'A plate with liquid coolant flowing through it that carries heat away from the cells so the pack stays at a safe temperature while charging and driving.',
    analogy: 'Like a tiny radiator under the battery.',
    wrong: 'A cooling leak or failed pump can overheat cells and limit power or charging.' },
};
