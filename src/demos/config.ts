export type DemoId = 'fleet' | 'auv' | 'dispenser' | 'jetbot' | 'line';

interface Config {
  alt: string; // what the picture shows, for screen readers
  hint: string;
  readout: string; // label in front of the live number
  buttons: { act: string; label: string; more?: boolean }[]; // more: project page only
  range?: { name: string; label: string; min: number; max: number; step: number; value: number; unit: string };
}

export const demos: Record<DemoId, Config> = {
  fleet: {
    alt: 'Simulation seen from above: three cars drive in a triangle behind a target.',
    hint: 'Move over the track to lead the cars. Only the front car sees the target. The other two hold the triangle from what their neighbours share.',
    readout: 'Formation error',
    buttons: [
      { act: 'knock', label: 'Knock a car away' },
      { act: 'link', label: "Cut one car's radio", more: true },
    ],
  },
  auv: {
    alt: 'Simulation seen from the side: an underwater vehicle uses its thrusters to stay at a target depth.',
    hint: 'Set a depth, then disturb it. The line behind the vehicle is its recent depth.',
    readout: 'Depth now',
    buttons: [
      { act: 'push', label: 'Push it down' },
      { act: 'power', label: 'Switch controller off', more: true },
    ],
    range: { name: 'depth', label: 'Target depth', min: 0.4, max: 2.4, step: 0.1, value: 1.2, unit: ' m' },
  },
  dispenser: {
    alt: 'Simulation: a pump fills a beaker on a scale up to a target weight.',
    hint: 'Pour with the scale in the loop, then ignore the scale and compare the error.',
    readout: 'Error',
    buttons: [
      { act: 'pour', label: 'Pour again' },
      { act: 'scale', label: 'Ignore the scale' },
    ],
    range: { name: 'grams', label: 'Target weight', min: 20, max: 120, step: 5, value: 80, unit: ' g' },
  },
  jetbot: {
    alt: 'Simulation seen from above: a small robot drives between round obstacles, measuring distances with five rays.',
    hint: 'It starts knowing nothing, so it crashes. Train it, then click the floor to add or remove obstacles.',
    readout: 'Crashes',
    buttons: [
      { act: 'train', label: 'Train it' },
      { act: 'forget', label: 'Forget everything' },
    ],
  },
  line: {
    alt: 'Simulation: pallets travel around a conveyor loop and stop at four robot stations.',
    hint: 'Each dot on a pallet is a finished step. Stop a station and watch the others carry on.',
    readout: 'Pallets finished',
    buttons: [{ act: 'stop', label: 'Stop a station' }],
    range: { name: 'pallets', label: 'Pallets', min: 1, max: 4, step: 1, value: 4, unit: '' },
  },
};
