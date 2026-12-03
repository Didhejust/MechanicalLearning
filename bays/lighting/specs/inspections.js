const TF = ['True', 'False'];
export const INSPECTION = {
  lamps: [
    { q: 'Which lamp type makes the most light for each watt?', choices: ['LED or HID', 'Halogen', 'They are all the same', 'An old filament bulb'], answer: 0, explain: 'LED and HID lamps make about three to four times as much light per watt as halogen.' },
    { q: 'A halogen headlight gets 10% less voltage. Roughly how much light is lost?', choices: ['About a third', 'About 10%', 'Almost none', 'All of it'], answer: 0, explain: 'Halogen light falls with about the 3.4th power of the voltage, so a 10% drop loses roughly a third.' },
    { q: 'Why do headlights use a relay?', choices: ['So the thin switch wires do not carry the big lamp current', 'To make the bulbs brighter than rated', 'To save fuel', 'To cool the bulbs'], answer: 0, explain: 'The relay uses short thick wires for the heavy current and the dash switch only carries a small control current.' },
    { q: 'Headlights are dim and the wires near a connector feel hot. The likely cause is…', choices: ['A corroded connector with high resistance', 'Too high a battery voltage', 'A new bulb', 'A stuck relay that is too cold'], answer: 0, explain: 'The resistance wastes power as heat and leaves less voltage for the lamp.' },
    { q: 'True or false: a blown fuse should be replaced with a bigger one if it keeps blowing.', choices: TF, answer: 1, explain: 'Never fit a bigger fuse. A fuse that keeps blowing means a short or overload that must be found and fixed.' },
  ],
  beams: [
    { q: 'You can see a dark-clothed pedestrian at 40 m with low beams. Driving at 80 km/h is…', choices: ['Too fast: you cannot stop in the distance you can see', 'Perfectly safe', 'Safe if you honk', 'Safe on dry roads only'], answer: 0, explain: 'Stopping from 80 km/h takes about 70 m, farther than you can see, which is called overdriving the headlights.' },
    { q: 'Headlights aimed too high mostly cause…', choices: ['Glare for oncoming drivers', 'A shorter view of the road', 'A dead battery', 'Lower fuel use'], answer: 0, explain: 'Light goes into other drivers’ eyes. It can also make low beams look brighter to you while still dazzling others.' },
    { q: 'You load the boot heavily and the nose rises. What should you do?', choices: ['Check the headlamp aim or use the leveling control', 'Nothing', 'Switch to high beams', 'Fit brighter bulbs'], answer: 0, explain: 'A raised nose aims the beams upward. Use the leveling control or adjust the aim.' },
    { q: 'A cloudy, yellowed headlamp lens…', choices: ['Cuts the light reaching the road and shortens your seeing distance', 'Has no effect', 'Makes the bulb last longer', 'Improves the cutoff'], answer: 0, explain: 'Less light gets through, and seeing distance falls with the square root of the intensity.' },
    { q: 'If the light on a target is a quarter as strong, the distance has…', choices: ['Doubled', 'Halved', 'Stayed the same', 'Quadrupled'], answer: 0, explain: 'Light falls with the square of the distance, so double the distance means a quarter of the light.' },
    { q: 'When should you switch from high beams to low beams?', choices: ['When you meet or follow another vehicle', 'Never', 'Only in fog', 'Only in towns'], answer: 0, explain: 'High beams dazzle other drivers.' },
  ],
  circuit: [
    { q: 'Both headlamps are dark. You measure battery voltage at the fuse input but 0 V after it. What failed?', choices: ['The fuse', 'The bulb', 'The ground', 'The alternator'], answer: 0, explain: 'Voltage stops at the fuse, so the fuse is open.' },
    { q: 'You measure 12.6 V at the lamp connector, the ground side reads 0 V and the lamp is dark. What is likely?', choices: ['A burnt-out bulb', 'A blown fuse', 'A dead battery', 'A bad relay'], answer: 0, explain: 'Voltage reaches the lamp and the ground is good, so the break is the filament.' },
    { q: 'The ground side of a dim lamp reads 3 V instead of near 0 V. This points to…', choices: ['A corroded ground connection', 'A good circuit', 'A blown fuse', 'An overcharging alternator'], answer: 0, explain: 'Current through a resistive ground raises the voltage on the ground side.' },
    { q: 'A voltage drop test is done…', choices: ['With the circuit working and current flowing', 'With everything unplugged and the battery out', 'Only on the battery', 'With the key off'], answer: 0, explain: 'Resistance only shows up as lost voltage while current flows.' },
    { q: 'The relay clicks but the lamps stay dark and the fuse is good. The relay output reads 0 V. Likely cause?', choices: ['The relay contacts have failed', 'The headlight switch', 'The battery', 'The bulbs are both fine'], answer: 0, explain: 'The coil is working (it clicks) but the output is dead.' },
  ],
  final: [
    { station: 'lamps', q: 'Which lamp is least efficient?', choices: ['Halogen', 'LED', 'HID', 'They are equal'], answer: 0, explain: 'Halogen makes mostly heat.' },
    { station: 'lamps', q: 'Where does a relay carry the heavy current?', choices: ['Through short thick wires to the lamps', 'Through the dash switch', 'Through the fuse only', 'Through the radio'], answer: 0, explain: 'That keeps voltage loss low.' },
    { station: 'lamps', q: 'Dim halogen lights with 10.7 V at the lamp when the supply is 13.8 V show…', choices: ['A big voltage drop in the wiring', 'A perfect circuit', 'A too-strong bulb', 'A full battery'], answer: 0, explain: 'About 3 V is lost on the way to the lamp.' },
    { station: 'lamps', q: 'The right fuse for a circuit is…', choices: ['The rating the car maker specifies', 'Any larger one', 'A piece of wire', 'None'], answer: 0, explain: 'The fuse protects the wire.' },
    { station: 'beams', q: 'Overdriving headlights means…', choices: ['Going too fast to stop within the distance you can see', 'Using bulbs that are too bright', 'Leaving lights on all day', 'Driving with the lamps unclean'], answer: 0, explain: 'That is the definition.' },
    { station: 'beams', q: 'What helps you see farther at night?', choices: ['Clean, clear lenses and correct aim', 'Slower tires', 'Tinted lenses', 'A dirty windshield'], answer: 0, explain: 'More light on the road means a longer seeing distance.' },
    { station: 'beams', q: 'High beams should be turned off…', choices: ['When other drivers are ahead or coming toward you', 'In the rain only', 'Never', 'Only on bridges'], answer: 0, explain: 'They dazzle other drivers.' },
    { station: 'beams', q: 'Light falling on a target at twice the distance is…', choices: ['A quarter as strong', 'Half as strong', 'The same', 'Double'], answer: 0, explain: 'Inverse square law.' },
    { station: 'circuit', q: 'Where in a circuit do you look first for a voltage drop?', choices: ['Across each connector and the ground while the lamp is on', 'At the battery with the lights off', 'In the trunk', 'On the radio'], answer: 0, explain: 'A big drop across one part points to the fault.' },
    { station: 'circuit', q: 'What causes dim lights with a voltage of 12.5 V at the lamp+ and 3 V on the lamp ground side?', choices: ['A bad ground', 'A bad fuse', 'A bad battery', 'A bad horn'], answer: 0, explain: 'The lamp only gets the difference, about 9.5 V.' },
  ],
};
