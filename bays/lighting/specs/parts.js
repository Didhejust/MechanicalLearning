// Parts of the headlamp circuit (station 1).
export const PARTS = {
  battery: { name: 'Battery and alternator', does: 'Provide the 12 to 14 volts that push current through the circuit. The alternator raises the voltage to about 14 volts while the engine runs.',
    analogy: 'Like the pump that pushes water around a heating system.',
    wrong: 'A weak battery or failing alternator lowers the voltage and dims every light, especially halogens, whose light falls steeply as voltage drops.' },
  fuse: { name: 'Fuse', does: 'A thin strip of metal that melts if too much current flows, so a short circuit cannot overheat the wires and start a fire.',
    analogy: 'Like the safety valve on a pressure cooker.',
    wrong: 'A blown fuse means something drew too much current. Replace it with the same rating, and if it keeps blowing, look for a short.' },
  switch: { name: 'Headlight switch', does: 'The driver’s control. In a modern car it only carries a tiny current to tell the relay when to turn the lamps on.',
    analogy: 'Like a light switch that controls a big machine through a smaller one.',
    wrong: 'Worn contacts give flickering or no lights. If the switch carried the full lamp current directly, it would burn out and the wires behind the dash would heat up.' },
  relay: { name: 'Relay', does: 'A small current through a coil pulls a heavy contact closed. The short, thick wires of the relay circuit carry the big lamp current with very little voltage loss.',
    analogy: 'Like a light-touch button that starts a big motor.',
    wrong: 'A failed relay makes the lamps go out although the fuse and switch are fine. You may hear it click without the lights coming on.' },
  lamp: { name: 'Headlamp bulb', does: 'Turns electricity into light. Halogen bulbs heat a wire until it glows, while HID and LED lamps make light much more efficiently.',
    analogy: 'Like a small heater that happens to glow.',
    wrong: 'A burnt-out filament breaks the circuit. Dim light from a good bulb usually means low voltage reaching it, from a corroded connector or ground.' },
};
