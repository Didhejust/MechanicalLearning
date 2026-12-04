const TF = ['True', 'False'];
export const INSPECTION = {
  transfer: [
    { q: 'When you brake hard, the weight of the car…', choices: ['Moves toward the front tires', 'Moves toward the rear tires', 'Stays the same on every tire', 'Leaves the car'], answer: 0, explain: 'The car pitches forward, so the front tires carry more and the rear tires carry less.' },
    { q: 'Which change reduces weight transfer in a turn?', choices: ['A wider track or a lower centre of gravity', 'A taller body', 'A narrower track', 'A heavier roof rack'], answer: 0, explain: 'Transfer is proportional to the height of the centre of gravity divided by the track.' },
    { q: 'In a left turn, which tires carry the most load?', choices: ['The right (outside) tires', 'The left (inside) tires', 'The front tires only', 'All four equally'], answer: 0, explain: 'Weight moves to the outside of the turn.' },
    { q: 'A longer wheelbase makes weight transfer under braking…', choices: ['Smaller', 'Larger', 'No different', 'Impossible'], answer: 0, explain: 'The transfer is divided by the wheelbase.' },
    { q: 'True or false: hard braking can lift the rear tires’ grip and make them easier to lock up.', choices: TF, answer: 0, explain: 'Less load on the rear means less grip, which is why brakes are set to give more force to the front.' },
  ],
  balance: [
    { q: 'Understeer means…', choices: ['The front tires slide first and the car runs wide', 'The rear tires slide first', 'The car turns tighter than you steer', 'The steering is too light'], answer: 0, explain: 'The front loses grip first, so the car does not turn as much as you asked.' },
    { q: 'What is the usual first action if a front-wheel-drive car understeers in a corner?', choices: ['Ease off the accelerator and reduce the steering a little', 'Add more throttle', 'Slam the brakes and add steering', 'Turn the wheel harder'], answer: 0, explain: 'Slowing down gives the front tires grip back. Adding steering or power makes it worse.' },
    { q: 'Lifting off the accelerator in a fast corner can cause…', choices: ['Lift-off oversteer, because weight moves to the front', 'More grip on the rear tires', 'Understeer only', 'No change at all'], answer: 0, explain: 'The rear tires lose load and grip, so the tail can step out.' },
    { q: 'Worn rear tires on an otherwise good car are most likely to cause…', choices: ['Oversteer', 'Understeer', 'No handling change', 'A stronger engine'], answer: 0, explain: 'Less rear grip makes the tail slide first. This is why the best tires go on the rear.' },
    { q: 'A front-heavy car with equal tires usually…', choices: ['Understeers', 'Oversteers', 'Is perfectly neutral', 'Cannot corner'], answer: 0, explain: 'The heavier front axle uses grip faster than the rear, because tires gain grip more slowly than load.' },
    { q: 'On ice, at the same speed and radius as on dry road, a car is…', choices: ['Far more likely to exceed the grip', 'About as safe', 'Safer', 'Unaffected'], answer: 0, explain: 'The grip limit is roughly a tenth, so the same turn needs ten times the grip share.' },
  ],
  rollover: [
    { q: 'A vehicle with a higher centre of gravity and a narrow track has a…', choices: ['Lower stability factor and tips more easily', 'Higher stability factor', 'Stronger engine', 'Better brakes'], answer: 0, explain: 'The static stability factor is track divided by twice the height of the centre of gravity.' },
    { q: 'Why do most rollovers happen after a slide?', choices: ['The tires catch on a curb or soft ground and trip the vehicle', 'The tires melt', 'The engine stops', 'The road tilts'], answer: 0, explain: 'A sliding vehicle suddenly gets much more sideways grip when tripped.' },
    { q: 'What does a heavy load on the roof rack do?', choices: ['Raises the centre of gravity and lowers stability', 'Lowers the centre of gravity', 'Has no effect', 'Increases grip'], answer: 0, explain: 'A weight that high shifts the centre of gravity up a lot.' },
    { q: 'What does ESC do?', choices: ['Brakes individual wheels to bring a skidding vehicle back on course', 'Increases engine power', 'Turns the steering wheel for you', 'Makes the tires stickier'], answer: 0, explain: 'It compares the steering with the actual yaw and brakes a wheel to correct it.' },
    { q: 'Can ESC change the laws of physics?', choices: ['No: it can only help within the grip the tires have', 'Yes: it can go round any corner', 'Yes: it makes ice grippy', 'It makes a car lighter'], answer: 0, explain: 'If the speed exceeds the grip it cannot save you, so slow down.' },
  ],
  final: [
    { station: 'transfer', q: 'Under hard acceleration, weight moves to the…', choices: ['Rear tires', 'Front tires', 'Left tires', 'Right tires'], answer: 0, explain: 'The nose lifts and the rear squats.' },
    { station: 'transfer', q: 'Which has a bigger effect on cornering weight transfer?', choices: ['Centre of gravity height and track', 'Paint colour', 'Tire brand', 'Radio'], answer: 0, explain: 'They set the transfer through height divided by track.' },
    { station: 'transfer', q: 'When the inside tire carries almost no load in a hard corner, it…', choices: ['Is about to lift off the ground', 'Grips better', 'Has more load than before', 'Needs more air'], answer: 0, explain: 'A load of zero means it is no longer pressing on the road.' },
    { station: 'balance', q: 'A neutral car is one where…', choices: ['Front and rear tires reach their grip limits together', 'The steering is light', 'The engine is in the middle', 'There are no tires'], answer: 0, explain: 'That is the balanced case.' },
    { station: 'balance', q: 'Which handling problem is most dangerous to the average driver?', choices: ['Sudden oversteer', 'Mild understeer', 'Heavy steering', 'Noisy tires'], answer: 0, explain: 'A tail slide needs quick, correct steering, which is harder than lifting off in understeer.' },
    { station: 'balance', q: 'Where should the better tires go on an axle-mismatched car?', choices: ['On the rear', 'On the front', 'On the spare', 'On the roof'], answer: 0, explain: 'The rear tires need to keep their grip so that the car understeers rather than oversteers.' },
    { station: 'balance', q: 'If the road is wet, you should…', choices: ['Slow down: the available grip is lower', 'Go as fast as on a dry road', 'Brake harder in a corner', 'Turn off the lights'], answer: 0, explain: 'The same turn uses more of the grip.' },
    { station: 'rollover', q: 'The static stability factor of a vehicle is…', choices: ['Track ÷ (2 × centre of gravity height)', 'Mass ÷ speed', 'Engine power ÷ weight', 'Tire width ÷ rim size'], answer: 0, explain: 'Higher means more stable.' },
    { station: 'rollover', q: 'On a high-grip road, which type of vehicle is more likely to tip than slide?', choices: ['A tall, narrow SUV or van', 'A low sports car', 'A low sedan', 'A bicycle'], answer: 0, explain: 'Its tip limit is lower than the grip limit.' },
    { station: 'rollover', q: 'The best protection against rollover is…', choices: ['Slowing down before the turn and keeping loads low', 'Carrying a heavy roof load', 'Turning off ESC', 'Over-inflating the tires'], answer: 0, explain: 'Speed is the main factor, and a low load helps.' },
  ],
};
