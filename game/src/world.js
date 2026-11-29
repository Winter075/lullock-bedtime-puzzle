// The whole session: one slow rotating puzzle that dims and quietens with every
// turn, then closes on a short breathing cue. There is no score and no failure.
import { PETALS, TURN_SECONDS, petalAngles } from './config.js';

const TAU = Math.PI * 2;

function easeInOut(t) {
  return 0.5 - 0.5 * Math.cos(Math.PI * t);
}

export function createWorld() {
  const state = {
    petals: [], turns: 0, dim: 0.04, time: 0,
    phase: 'play', breath: { cycle: 0, progress: 0, label: 'Breathe in' },
    soundOn: true, hint: 'Turn a petal when you are ready',
    selected: 0,
  };

  function reset() {
    state.petals = petalAngles().map((angle, index) => ({
      index, angle, anim: null, home: index === 0 ? angle : null,
    }));
    // The first petal starts at home so the ring reads as a puzzle immediately.
    state.petals[0].angle = 0;
    state.turns = 0;
    state.dim = 0.04;
    state.time = 0;
    state.phase = 'play';
    state.breath = { cycle: 0, progress: 0, label: 'Breathe in' };
    state.hint = 'Turn a petal when you are ready';
    state.selected = 0;
  }

  function aligned(petal) {
    const normalized = ((petal.angle % TAU) + TAU) % TAU;
    return Math.min(normalized, TAU - normalized) < 0.06;
  }

  function solvedCount() {
    return state.petals.filter(aligned).length;
  }

  function turn(index) {
    if (state.phase !== 'play') return;
    const petal = state.petals[index];
    if (!petal || petal.anim) return;
    petal.anim = { from: petal.angle, to: petal.angle + TAU / PETALS, start: state.time };
    state.turns += 1;
    state.dim = Math.min(0.62, 0.04 + state.turns * 0.045);
    state.selected = index;
    state.hint = `A slow turn · ${solvedCount()} of ${PETALS} marks at rest`;
  }

  function beginBreathing() {
    state.phase = 'breath';
    state.breath = { cycle: 0, progress: 0, label: 'Breathe in' };
    state.hint = 'Let the ring breathe with you';
  }

  function update(dt) {
    state.time += dt;
    for (const petal of state.petals) {
      if (!petal.anim) continue;
      const t = Math.min(1, (state.time - petal.anim.start) / TURN_SECONDS);
      petal.angle = petal.anim.from + (petal.anim.to - petal.anim.from) * easeInOut(t);
      if (t >= 1) {
        petal.angle = petal.anim.to;
        petal.anim = null;
      }
    }
    if (state.phase === 'play' && state.petals.every((petal) => !petal.anim) && solvedCount() === PETALS) {
      beginBreathing();
    }
    if (state.phase === 'breath') {
      const breath = state.breath;
      breath.progress += dt / 6;
      if (breath.progress >= 1) {
        breath.progress = 0;
        breath.cycle += 1;
        breath.label = breath.label === 'Breathe in' ? 'Breathe out' : 'Breathe in';
      }
      if (breath.cycle >= 4) {
        state.phase = 'rest';
        state.hint = 'Good night';
      }
    }
  }

  function petalAt(x, y, center, radius) {
    const dx = x - center.x;
    const dy = y - center.y;
    const distance = Math.hypot(dx, dy);
    if (distance < radius * 0.48 || distance > radius * 1.16) return -1;
    const theta = Math.atan2(dy, dx);
    const sector = Math.floor(((theta + Math.PI / PETALS + TAU) % TAU) / (TAU / PETALS));
    return sector % PETALS;
  }

  reset();
  return { state, reset, turn, update, petalAt, aligned, solvedCount, beginBreathing };
}
