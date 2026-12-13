const TF = ['True', 'False'];
export const INSPECTION = {
  ujoints: [
    { q: 'A U-joint bent at an angle, with a steady input speed, gives an output that…', choices: ['Speeds up and slows down twice per turn', 'Is perfectly steady', 'Stops', 'Reverses'], answer: 0, explain: 'The speed variation grows with the joint angle.' },
    { q: 'Which makes the speed variation bigger?', choices: ['A larger joint angle', 'A smaller joint angle', 'A longer driveshaft', 'A lighter wheel'], answer: 0, explain: 'The variation is about (1 ÷ cos α) − cos α.' },
    { q: 'Why do many driveshafts have a U-joint at each end?', choices: ['The second joint cancels the first joint’s speed variation', 'To double the torque', 'To save weight', 'To change gear'], answer: 0, explain: 'With equal angles and aligned yokes the variations cancel.' },
    { q: 'The final drive ratio is 3.5:1 and the wheels turn at 800 rpm. About how fast does the driveshaft turn?', choices: ['2,800 rpm', '230 rpm', '800 rpm', '3.5 rpm'], answer: 0, explain: '800 × 3.5 = 2,800 rpm.' },
  ],
  differential: [
    { q: 'Why does a car need a differential?', choices: ['The outer wheel travels farther in a turn, so it must spin faster', 'To make the car heavier', 'To cool the axle', 'To steer the wheels'], answer: 0, explain: 'The two wheels follow different circles when turning.' },
    { q: 'In a turn, which wheel turns faster?', choices: ['The outside wheel', 'The inside wheel', 'They are the same', 'The wheel with the newest tire'], answer: 0, explain: 'The outer wheel has a bigger circle to follow.' },
    { q: 'One drive wheel is on ice and the other on dry pavement. With an open differential…', choices: ['The icy wheel spins and the car goes nowhere', 'The car drives away normally', 'Both wheels lock', 'The grippy wheel gets all the power'], answer: 0, explain: 'An open differential gives equal torque to both wheels, and the icy wheel can only hold a tiny torque.' },
    { q: 'What does a limited-slip differential do?', choices: ['Lets the wheel with grip deliver more torque', 'Makes both wheels spin freely', 'Switches the engine off', 'Locks the brakes'], answer: 0, explain: 'It resists a large speed difference between the wheels.' },
    { q: 'What happens if you use a locker in a tight turn on dry pavement?', choices: ['The tires scrub and the car resists turning', 'Nothing', 'The car speeds up', 'The ring gear falls off'], answer: 0, explain: 'Both wheels are forced to turn at the same speed even though they need different speeds.' },
  ],
  '4wd-awd': [
    { q: 'Which drivetrain powers only the rear axle?', choices: ['RWD', 'FWD', 'AWD', '4WD'], answer: 0, explain: 'Rear-wheel drive.' },
    { q: 'What is an AWD center differential or clutch for?', choices: ['Letting front and rear axles turn at different speeds and shifting torque to the one with grip', 'Cooling the engine', 'Steering', 'Making the vehicle quieter'], answer: 0, explain: 'It shares torque between the axles as grip changes.' },
    { q: 'Why is part-time 4WD with the center locked a bad idea on dry pavement in a tight turn?', choices: ['The axles are forced to turn together and the driveline binds', 'The tires wear evenly', 'The engine overheats', 'It improves fuel economy'], answer: 0, explain: 'The front axle travels farther than the rear, and grippy ground does not let the tires slip to fix it.' },
    { q: 'True or false: part-time 4WD should be used on slippery roads, not on dry pavement.', choices: TF, answer: 0, explain: 'Slippery surfaces let the tires slip enough to relieve the wind-up.' },
  ],
  final: [
    { station: 'ujoints', q: 'The speed variation of one U-joint is smallest when the joint angle is…', choices: ['Close to zero', 'Large', 'Exactly 45°', 'Reversed'], answer: 0, explain: 'A straight shaft has no variation.' },
    { station: 'ujoints', q: 'Two U-joints with equal angles and aligned yokes give…', choices: ['A steady output speed', 'Double the variation', 'No rotation', 'Reverse rotation'], answer: 0, explain: 'The second joint undoes the first.' },
    { station: 'ujoints', q: 'A final drive ratio increases torque by roughly…', choices: ['The ratio, for example 3.5×', 'Nothing', 'Ten times the rpm', 'A fixed 100 N·m'], answer: 0, explain: 'The ratio multiplies torque and divides speed.' },
    { station: 'ujoints', q: 'A CV joint is designed to…', choices: ['Keep speed steady even when bent', 'Increase variation', 'Lock the wheels', 'Cool the axle'], answer: 0, explain: 'Constant-velocity joints are used on front-drive axles.' },
    { station: 'differential', q: 'The differential carrier turns at…', choices: ['The average of the two wheel speeds', 'The faster wheel speed', 'The slower wheel speed', 'Zero'], answer: 0, explain: 'The spider gears let the two sides differ around that average.' },
    { station: 'differential', q: 'The spider gears spin…', choices: ['Only when the wheels turn at different speeds', 'Always', 'Never', 'Only in reverse'], answer: 0, explain: 'On a straight road they ride along with the carrier.' },
    { station: 'differential', q: 'A locker is best for…', choices: ['Low-grip off-road driving', 'Tight parking-lot turns on pavement', 'Highway cruising', 'Saving fuel'], answer: 0, explain: 'It forces both wheels to turn together for traction.' },
    { station: '4wd-awd', q: 'FWD stands for…', choices: ['Front-wheel drive', 'Four-wheel drive', 'Fast-wheel drive', 'Free-wheel drive'], answer: 0, explain: 'Only the front axle gets power.' },
    { station: '4wd-awd', q: 'AWD differs from part-time 4WD because it…', choices: ['Lets the axles turn at different speeds while managing torque between them', 'Needs the driver to lock a center differential', 'Has only two driven wheels', 'Has no differential'], answer: 0, explain: 'AWD systems let the axles turn at different speeds.' },
    { station: '4wd-awd', q: 'Driveline binding feels like…', choices: ['The vehicle hopping or resisting in tight turns', 'Smoother steering', 'A louder engine', 'Faster acceleration'], answer: 0, explain: 'Wind-up stores energy and releases it in jerks.' },
  ],
};
