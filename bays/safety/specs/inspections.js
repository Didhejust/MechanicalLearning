const TF = ['True', 'False'];
export const INSPECTION = {
  crash: [
    { q: 'Doubling the speed of a car multiplies the energy to be absorbed in a crash by…', choices: ['Four', 'Two', 'Eight', 'Nothing'], answer: 0, explain: 'Kinetic energy goes with the square of the speed.' },
    { q: 'Why are crumple zones designed to crush?', choices: ['They stretch the time and distance of the stop, which lowers the force on the occupants', 'They make the car lighter', 'They look nice', 'They stop the car from moving'], answer: 0, explain: 'A longer stop means a smaller deceleration for the same speed.' },
    { q: 'A car stops from 50 km/h in 0.6 m. About how many g is that?', choices: ['About 16 g', 'About 1 g', 'About 100 g', 'About 2 g'], answer: 0, explain: 'Deceleration = v² ÷ (2 × distance) = 193 ÷ 1.2 ≈ 161 m/s², or 16 g.' },
    { q: 'What happens to a rigid car with no crumple zone in a crash?', choices: ['It stops in a very short distance, so the deceleration is far higher', 'It stops more gently', 'Nothing', 'It speeds up'], answer: 0, explain: 'A very short stopping distance means a very large deceleration.' },
    { q: 'True or false: hitting a wall at 50 km/h is like falling from a building roughly 10 m high.', choices: TF, answer: 0, explain: 'The height of the fall that gives the same speed is v² ÷ 2g, about 10 m.' },
  ],
  restraints: [
    { q: 'What is the second collision?', choices: ['An unrestrained occupant hitting the inside of the car after the car has stopped', 'A second car hitting the first', 'A crash on the way home', 'A rear crash'], answer: 0, explain: 'The occupant keeps going at the original speed until something stops them.' },
    { q: 'What does a seatbelt pretensioner do?', choices: ['It pulls the slack out of the belt in the first milliseconds', 'It lengthens the belt', 'It warns you to belt up', 'It cools the belt'], answer: 0, explain: 'That holds the occupant firmly and early.' },
    { q: 'Why is an airbag called a supplemental restraint?', choices: ['It works together with the seatbelt and does not replace it', 'It is optional', 'It supplies air', 'It is extra weight'], answer: 0, explain: 'It is designed for a belted occupant.' },
    { q: 'About how long does a frontal airbag take to inflate?', choices: ['About 40 milliseconds', 'About 4 seconds', 'About 4 minutes', 'It does not inflate'], answer: 0, explain: 'That is a few hundredths of a second.' },
    { q: 'After a serious crash the seatbelts should be…', choices: ['Inspected and replaced if they were loaded or have a used pretensioner', 'Used as they are', 'Washed', 'Cut shorter'], answer: 0, explain: 'The webbing may be stretched and the pretensioner can only fire once.' },
    { q: 'You should position the head restraint…', choices: ['Close behind the head, about as high as the top of the ears', 'As low as it will go', 'Removed', 'Far behind the head'], answer: 0, explain: 'It limits how far the head can go back in a rear impact.' },
  ],
  assist: [
    { q: 'What is time to collision?', choices: ['The gap divided by how fast it is closing', 'The time to the next service', 'The time it takes to brake', 'The length of a crash'], answer: 0, explain: 'It is how long you have before the vehicles meet if nothing changes.' },
    { q: 'Automatic emergency braking helps most when…', choices: ['The driver has not reacted in time', 'The road is empty', 'The car is parked', 'The brakes are off'], answer: 0, explain: 'It can brake earlier than a human can react.' },
    { q: 'In fog a forward camera and radar may…', choices: ['See objects later, so the system works less well', 'See farther than normal', 'Work exactly as in clear weather', 'Turn off the fog'], answer: 0, explain: 'The detection range falls, so there is less time to act.' },
    { q: 'After a windshield replacement, the forward camera needs…', choices: ['Calibration', 'A new battery', 'Nothing', 'More fuel'], answer: 0, explain: 'A camera that points a little differently can misjudge distances.' },
    { q: 'What does stability control compare?', choices: ['The steering the driver asks for and the way the car is actually turning', 'The tire price and the fuel', 'Left and right headlights', 'The brake pads'], answer: 0, explain: 'It compares the intended yaw rate with the actual one.' },
    { q: 'True or false: driver assistance systems let you drive faster than the road conditions allow.', choices: TF, answer: 1, explain: 'They are aids with limits, not a substitute for attention and sensible speed.' },
  ],
  final: [
    { station: 'crash', q: 'A longer crush distance, at the same speed, gives…', choices: ['A lower deceleration', 'A higher deceleration', 'The same deceleration', 'A faster crash'], answer: 0, explain: 'Deceleration is v² ÷ 2d.' },
    { station: 'crash', q: 'The energy of a crash depends most strongly on…', choices: ['The speed', 'The paint', 'The tires’ brand', 'The radio'], answer: 0, explain: 'Energy goes with the square of the speed.' },
    { station: 'crash', q: 'A rigid passenger compartment is…', choices: ['Good: it keeps its shape while the crumple zones crush', 'Bad: it should crumple too', 'Useless', 'The same as a crumple zone'], answer: 0, explain: 'The safety cell protects the space around the occupants.' },
    { station: 'restraints', q: 'An unbelted occupant in a 50 km/h crash experiences a deceleration…', choices: ['Many times higher than a belted one', 'About the same', 'Lower', 'None'], answer: 0, explain: 'They stop over a few centimetres against the interior.' },
    { station: 'restraints', q: 'Which part holds the occupant firmly and early by pulling the belt tight?', choices: ['The pretensioner', 'The head restraint', 'The horn', 'The mirror'], answer: 0, explain: 'It removes the slack in the first milliseconds.' },
    { station: 'restraints', q: 'A load limiter…', choices: ['Lets the belt pay out a little to cap the chest load', 'Locks the belt completely', 'Limits the fuel', 'Warns of a heavy load'], answer: 0, explain: 'It keeps the peak force below an injury level.' },
    { station: 'restraints', q: 'The airbag warning light stays on. What should you do?', choices: ['Have the system checked: the airbags may be disabled', 'Ignore it', 'Cut the wire', 'Probe the airbag wiring with a test lamp'], answer: 0, explain: 'The system should only be tested with the proper equipment: the airbag circuits can fire.' },
    { station: 'assist', q: 'AEB brakes when…', choices: ['A collision is likely and the driver has not reacted in time', 'The radio is loud', 'The car is parked', 'It starts to rain'], answer: 0, explain: 'It uses the time to collision.' },
    { station: 'assist', q: 'A dirty or blocked sensor on the front of the car…', choices: ['Can reduce or disable the assistance systems', 'Makes them work better', 'Has no effect', 'Improves the range'], answer: 0, explain: 'Keep the sensors and the windshield area clean.' },
    { station: 'assist', q: 'Stability control cannot…', choices: ['Create grip that the tires do not have', 'Brake a single wheel', 'Cut power', 'Detect a skid'], answer: 0, explain: 'If the speed is too high for the road, no system can save you.' },
  ],
};
