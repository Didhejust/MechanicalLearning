// Parts of the quarter-car suspension diagram (station 1).
export const PARTS = {
  spring: { name: 'Coil spring', does: 'Holds the car up and squashes when the wheel hits a bump, then pushes back out. A stiffer spring (higher spring rate) squashes less.',
    analogy: 'Like the spring in a pogo stick.',
    wrong: 'A broken or sagging spring makes the car sit low, clunk over bumps and change its alignment.' },
  shock: { name: 'Shock absorber (damper)', does: 'Slows the spring down by forcing oil through tiny holes, so the car settles after a bump instead of bouncing.',
    analogy: 'Like pushing a spoon through honey: it moves, but the honey fights back.',
    wrong: 'A worn shock leaks oil and the car keeps bouncing after bumps and takes longer to stop.' },
  tire: { name: 'Tire', does: 'Follows the road surface and is the only part that touches it. It is also a little springy.',
    analogy: 'Like a small soft cushion under the wheel.',
    wrong: 'Low or worn tires bounce, grip less and wear unevenly.' },
  body: { name: 'Car body (sprung mass)', does: 'Everything the spring holds up. Good suspension keeps this part calm while the wheel moves up and down under it.',
    analogy: 'Like a cup of coffee you want to carry smoothly while walking over bumps.',
    wrong: 'An overloaded car sits lower and uses up its spring travel.' },
};
