// Plain-language definitions used by <dfn data-term="..."> on the Hydraulic Cylinder & Pump Calculator page.
export const GLOSSARY = {
  bore: 'The inside diameter of the cylinder. The piston area, and so the push, comes from it.',
  'rod-diameter': 'The diameter of the piston rod. On the retract stroke the oil acts only on the ring-shaped area left around the rod, so the pull is smaller and the speed higher.',
  'annulus': 'The ring-shaped area around the rod on the rod side of a piston.',
  'relief-valve': 'A valve that opens at a set pressure. It sets the highest force the system can produce.',
  displacement: 'The volume of oil a pump delivers or a motor swallows in one turn, in cubic centimetres per revolution.',
  'volumetric-efficiency': 'The fraction of the theoretical flow that a pump actually delivers. Some oil leaks back inside, especially at high pressure.',
  'overall-efficiency': 'The fraction of the shaft power that comes out as hydraulic power. It includes leakage and friction.',
  'mechanical-efficiency': 'The fraction of the theoretical torque that a motor delivers. Friction takes the rest.',
  'pressure-rating': 'The highest working pressure a component is built for. Never exceed it, and remember that the relief valve must be set below it.',
  torque: 'A twisting force. A motor’s torque comes from the pressure drop across it times its displacement.',
  'line-velocity': 'How fast the oil travels in a hose or pipe. Too fast means heat, noise and pressure loss. Too slow means the line is larger than it needs to be.',
  'suction-line': 'The line that brings oil to the pump inlet. It must be large enough for slow oil, or the pump can cavitate.',
  'return-line': 'The line that carries oil back to the tank.',
  'pressure-line': 'The line that carries oil at working pressure from the pump to the valves.',
  'rule-of-thumb': 'A simple guideline that is usually about right but not exact. The component maker’s data always wins.',
};
