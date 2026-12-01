const TF = ['True', 'False'];
export const INSPECTION = {
  'springs-shocks': [
    { q: 'What does a shock absorber do?', choices: ['Slows down the spring’s bouncing', 'Holds the car up', 'Turns the wheels', 'Cools the tires'], answer: 0, explain: 'The spring holds the car up. The shock (damper) stops it bouncing on and on.' },
    { q: 'You fit stiffer springs and change nothing else. What happens to the body’s bounce frequency?', choices: ['It goes up', 'It goes down', 'It stays the same', 'It stops'], answer: 0, explain: 'Frequency rises with the square root of spring rate.' },
    { q: 'A car keeps bouncing several times after a bump. What is most likely worn?', choices: ['The shock absorbers', 'The windshield', 'The air filter', 'The horn'], answer: 0, explain: 'Without damping the spring keeps bouncing.' },
    { q: 'True or false: more damping is always better.', choices: TF, answer: 1, explain: 'Too much damping passes the bump’s sharp edge to the body and feels harsh.' },
  ],
  alignment: [
    { q: 'Camber is the tilt of the wheel seen from…', choices: ['The front', 'The side', 'Above', 'Behind the exhaust'], answer: 0, explain: 'From the front you see whether the top leans in or out.' },
    { q: 'Tires wearing mostly on the inside edge point to…', choices: ['Too much negative camber', 'Too much air', 'A good alignment', 'A worn shock only'], answer: 0, explain: 'A wheel tilted inward loads its inner edge.' },
    { q: 'The car pulls to the left. One possible cause is…', choices: ['More positive camber on the left', 'More positive camber on the right', 'Wider tires', 'A full tank'], answer: 0, explain: 'The car leans toward the side with more positive camber.' },
    { q: 'Tire tread blocks look feathered. The most likely alignment problem is…', choices: ['Toe', 'Caster', 'Ride height', 'Wheel balance only'], answer: 0, explain: 'Toe makes the tire scrub sideways as it rolls.' },
  ],
  'steering-systems': [
    { q: 'In a rack-and-pinion system, the pinion is…', choices: ['A small gear turned by the steering wheel', 'The toothed bar', 'The tire', 'The brake'], answer: 0, explain: 'The pinion turns and moves the rack sideways.' },
    { q: 'A steering ratio of 16:1 means…', choices: ['16° of steering wheel turns the road wheels 1°', '16 turns lock to lock', '16 tires', 'The car is 16 feet long'], answer: 0, explain: 'The steering wheel moves 16 times as far as the road wheels.' },
    { q: 'Your hydraulic power steering stops working because the engine stalls. The steering is…', choices: ['Still possible but much heavier', 'Locked', 'Easier', 'Reversed'], answer: 0, explain: 'The rack still connects to the wheels, but you lose the pump’s help.' },
    { q: 'Electric power steering usually gives…', choices: ['Less help at higher speeds', 'More help at higher speeds', 'No help ever', 'The same help at all speeds'], answer: 0, explain: 'The computer reduces assist as speed rises so the car feels stable.' },
  ],
  final: [
    { station: 'springs-shocks', q: 'The spring’s job is to…', choices: ['Hold the car up and absorb bumps', 'Slow the bouncing', 'Steer the car', 'Cool the brakes'], answer: 0, explain: 'The shock handles the slowing down.' },
    { station: 'springs-shocks', q: 'Damping ratio around 0.3 to 0.5 feels…', choices: ['Comfortable and controlled', 'Very bouncy', 'Locked solid', 'Weightless'], answer: 0, explain: 'That is the usual comfort range.' },
    { station: 'springs-shocks', q: 'Frequency of body bounce depends on…', choices: ['Spring rate and mass', 'Tire colour', 'Fuel type', 'Road name'], answer: 0, explain: 'f = (1 ÷ 2π) × √(k ÷ m).' },
    { station: 'springs-shocks', q: 'The unsprung mass includes…', choices: ['Wheel and tire', 'Passengers', 'Engine', 'Seats'], answer: 0, explain: 'Anything not held up by the springs.' },
    { station: 'alignment', q: 'Positive camber means…', choices: ['The top of the wheel leans outward', 'The top leans inward', 'The wheels point inward', 'The wheels are flat'], answer: 0, explain: 'Seen from the front, top tilted out.' },
    { station: 'alignment', q: 'Toe is measured…', choices: ['From above', 'From the front', 'From behind', 'With the car lifted'], answer: 0, explain: 'Looking down you see if the wheel fronts point in or out.' },
    { station: 'alignment', q: 'Caster mostly helps…', choices: ['The wheels return to straight', 'Tire tread wear', 'Spring rate', 'Brake cooling'], answer: 0, explain: 'Like a shopping trolley wheel trailing behind its pivot.' },
    { station: 'steering-systems', q: 'The tie rods connect…', choices: ['The rack to the steering arms', 'The shocks to the springs', 'The engine to the tires', 'The pedal to the valve'], answer: 0, explain: 'They carry the rack’s sideways motion to the wheels.' },
    { station: 'steering-systems', q: 'More road wheel angle with the same wheelbase gives…', choices: ['A smaller turning radius', 'A larger turning radius', 'No change', 'No turn at all'], answer: 0, explain: 'Turning radius = wheelbase ÷ tan(angle).' },
    { station: 'steering-systems', q: 'Before working under a car lifted by a jack, you should…', choices: ['Support it on jack stands', 'Trust the jack alone', 'Remove a tire first', 'Start the engine'], answer: 0, explain: 'A jack can slip or fail. Jack stands hold the car safely.' },
  ],
};
