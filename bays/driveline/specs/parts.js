// Parts of the differential cutaway (station 2).
export const PARTS = {
  pinion: { name: 'Pinion gear', does: 'The small gear on the end of the driveshaft. It turns the big ring gear and turns the power through 90 degrees.',
    analogy: 'Like a small pedal sprocket turning a big wheel: the small gear spins fast, the big one slowly with more force.',
    wrong: 'A worn pinion bearing makes a whine that changes when you accelerate or let off.' },
  ring: { name: 'Ring gear', does: 'The large gear bolted to the carrier. Together with the pinion it forms the final drive that reduces speed and multiplies torque.',
    analogy: 'Like a big merry-go-round pushed by a small gear.',
    wrong: 'Wrong gear mesh or worn teeth cause howling and eventually broken teeth.' },
  carrier: { name: 'Carrier', does: 'The cage that spins with the ring gear and holds the spider gears. It turns at the average speed of the two wheels.',
    analogy: 'Like a roundabout that carries two small gears around with it.',
    wrong: 'Cracked carriers are rare but make the axle lock up.' },
  spider: { name: 'Spider gears', does: 'Small gears that sit between the two side gears. They stay still relative to the carrier on a straight road and spin when one wheel turns faster than the other.',
    analogy: 'Like a see-saw that lets one wheel move ahead of the other while both still get pushed.',
    wrong: 'Worn or broken spider gears make clunks in turns and can leave the car with no drive.' },
  side: { name: 'Side gears and axles', does: 'Each side gear is splined to an axle that leads to a wheel. The spider gears push on both side gears equally.',
    analogy: 'Like two people at either end of a see-saw each getting the same push.',
    wrong: 'A broken axle shaft means that wheel has no drive, and an open differential may then spin freely.' },
};
