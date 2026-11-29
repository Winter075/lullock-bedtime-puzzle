// Three camera positions into one real session: the first turns, the room
// dimmed near the end, and the closing breathing cue.
import { PETALS, petalAngles } from './config.js';

const TAU = Math.PI * 2;

export function stageShot(name, world) {
  const state = world.state;
  world.reset();
  if (name === 'dim') {
    state.petals.forEach((petal, index) => {
      petal.angle = index < 7 ? 0 : petalAngles()[index];
    });
    state.turns = 9;
    state.dim = 0.46;
    state.selected = 7;
    state.hint = 'The room is softer now. Keep turning.';
  } else if (name === 'breath') {
    state.petals.forEach((petal) => { petal.angle = 0; });
    state.turns = 12;
    state.dim = 0.62;
    state.phase = 'breath';
    state.breath = { cycle: 2, progress: 0.35, label: 'Breathe out' };
    state.hint = 'Let the ring breathe with you';
  } else {
    state.hint = 'Turn a petal when you are ready';
  }
}
