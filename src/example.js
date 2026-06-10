// Ready-to-load example programs, built with small helpers so the serialized
// Blockly state stays readable. Each example is { id, name, state }.

const numShadow = (n) => ({ shadow: { type: 'math_number', fields: { NUM: n } } });

// Statement blocks
const clearscreen = () => ({ type: 'kos_clearscreen' });
const print = (text) => ({
  type: 'kos_print',
  inputs: { VALUE: { block: { type: 'text', fields: { TEXT: text } } } },
});
const throttle = (v) => ({ type: 'kos_lock_throttle', inputs: { VALUE: numShadow(v) } });
const unlockThrottle = () => ({ type: 'kos_unlock_throttle' });
const steer = (dirBlock) => ({ type: 'kos_lock_steering', inputs: { VALUE: { block: dirBlock } } });
const unlockSteering = () => ({ type: 'kos_unlock_steering' });
const stage = () => ({ type: 'kos_stage' });
const wait = (s) => ({ type: 'kos_wait', inputs: { SECONDS: numShadow(s) } });

// Value blocks
const heading = (compass, pitch) => ({
  type: 'kos_heading',
  inputs: { COMPASS: numShadow(compass), PITCH: numShadow(pitch) },
});
const shipValue = (suffix) => ({ type: 'kos_ship_value', fields: { SUFFIX: suffix } });

// wait until SHIP:<suffix> <op> <n>
const waitUntilShip = (suffix, op, n) => ({
  type: 'kos_wait_until',
  inputs: {
    CONDITION: {
      block: {
        type: 'logic_compare',
        fields: { OP: op },
        inputs: { A: { block: shipValue(suffix) }, B: numShadow(n) },
      },
    },
  },
});

// Link a flat list of statement nodes into a `next` chain and return the head.
function chain(blocks) {
  for (let i = blocks.length - 1; i > 0; i--) {
    blocks[i - 1].next = { block: blocks[i] };
  }
  return blocks[0];
}

function workspaceOf(blocks) {
  const head = chain(blocks);
  head.x = 40;
  head.y = 40;
  return { blocks: { languageVersion: 0, blocks: [head] } };
}

export const examples = [
  {
    id: 'launch',
    name: 'Launch to space',
    state: workspaceOf([
      clearscreen(),
      print('Launching!'),
      throttle(1),
      steer(heading(90, 90)),
      stage(),
      waitUntilShip('ALTITUDE', 'GT', 70000),
      unlockSteering(),
      unlockThrottle(),
      print('Reached space!'),
    ]),
  },
  {
    id: 'gravity-turn',
    name: 'Gravity turn to orbit',
    state: workspaceOf([
      clearscreen(),
      print('Gravity turn launch'),
      throttle(1),
      steer(heading(90, 90)),
      stage(),
      waitUntilShip('ALTITUDE', 'GT', 1000),
      steer(heading(90, 60)),
      waitUntilShip('ALTITUDE', 'GT', 10000),
      steer(heading(90, 30)),
      waitUntilShip('APOAPSIS', 'GT', 80000),
      throttle(0),
      unlockSteering(),
      print('Coasting to apoapsis'),
    ]),
  },
  {
    id: 'countdown',
    name: 'Countdown & stage',
    state: workspaceOf([
      clearscreen(),
      print('T-minus 3...'),
      wait(1),
      print('2...'),
      wait(1),
      print('1...'),
      wait(1),
      print('Liftoff!'),
      throttle(1),
      stage(),
    ]),
  },
];

// Backwards-compatible default used on first load.
export const exampleWorkspace = examples[0].state;
