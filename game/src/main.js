// Boot Lullock. ?shot=start|dim|breath stages a still frame for screenshots;
// without it the session runs its ordinary gentle loop.
import { createInput } from './input.js';
import { createRenderer } from './render.js';
import { stageShot } from './shots.js';
import { createSound } from './sound.js';
import { createWorld } from './world.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const world = createWorld();
const renderer = createRenderer(canvas);
const sound = createSound();
const shot = new URLSearchParams(window.location.search).get('shot');

function announce() {
  status.textContent = world.state.hint;
}

if (shot) {
  stageShot(shot, world);
  renderer.draw(world.state);
  requestAnimationFrame(() => {
    renderer.draw(world.state);
    window.__shotReady = true;
  });
  announce();
} else {
  const controls = createInput(canvas, world, sound, announce, () => renderer.resize());
  let last = performance.now();
  let lastBreath = world.state.breath.label;
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    world.update(dt);
    sound.setDim(world.state.dim, world.state.soundOn);
    if (world.state.breath.label !== lastBreath && sound.ready) {
      sound.breathTone(world.state.breath.label === 'Breathe in');
      lastBreath = world.state.breath.label;
    }
    renderer.draw(world.state);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  controls.announce();
}
