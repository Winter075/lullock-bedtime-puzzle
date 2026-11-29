// Mouse and keyboard for Lullock: click a petal or use the arrow keys.
import { CENTER, VIEW } from './config.js';

function logicalPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / VIEW.width, rect.height / VIEW.height);
  return {
    x: (event.clientX - rect.left - (rect.width - VIEW.width * scale) / 2) / scale,
    y: (event.clientY - rect.top - (rect.height - VIEW.height * scale) / 2) / scale,
  };
}

export function createInput(canvas, world, sound, status, onResize) {
  function announce() {
    status.textContent = world.state.hint;
  }

  canvas.addEventListener('pointerdown', (event) => {
    sound.start();
    const point = logicalPoint(canvas, event);
    const index = world.petalAt(point.x, point.y, CENTER, CENTER.radius);
    if (index >= 0) world.turn(index);
    sound.setDim(world.state.dim, world.state.soundOn);
    announce();
  });

  window.addEventListener('keydown', (event) => {
    sound.start();
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      world.turn(world.state.selected);
    } else if (event.key.toLowerCase() === 'm') {
      world.state.soundOn = !world.state.soundOn;
      world.state.hint = world.state.soundOn ? 'Sound on' : 'Sound off';
    } else if (event.key === 'Tab') {
      event.preventDefault();
      world.state.selected = (world.state.selected + 1) % 8;
      world.state.hint = `Petal ${world.state.selected + 1} selected`;
    }
    sound.setDim(world.state.dim, world.state.soundOn);
    announce();
  });

  window.addEventListener('resize', onResize);
  return { announce };
}
