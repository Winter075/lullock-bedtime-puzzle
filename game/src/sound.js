// A very quiet synth pad and breath tone. No audio files: everything is made
// in the browser, and the pad fades as the room dims.
export function createSound() {
  let context = null;
  let master = null;
  let oscillators = [];

  function start() {
    if (context) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    context = new AudioContextClass();
    master = context.createGain();
    master.gain.value = 0;
    const filter = context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 620;
    filter.connect(master);
    master.connect(context.destination);
    for (const frequency of [110, 165.2, 220.4]) {
      const oscillator = context.createOscillator();
      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;
      const gain = context.createGain();
      gain.gain.value = 0.32;
      oscillator.connect(gain).connect(filter);
      oscillator.start();
      oscillators.push(oscillator);
    }
  }

  function setDim(dim, enabled) {
    if (!context || !master) return;
    const target = enabled ? 0.024 * (1 - dim / 0.72) : 0;
    master.gain.setTargetAtTime(Math.max(0.0015, target), context.currentTime, 1.4);
  }

  function breathTone(inhale) {
    if (!context || !master) return;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = inhale ? 294 : 247;
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.linearRampToValueAtTime(0.017, context.currentTime + 1.1);
    gain.gain.linearRampToValueAtTime(0.0001, context.currentTime + 4.8);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 5);
  }

  function toggle() {
    if (context && context.state === 'suspended') context.resume();
    return context;
  }

  return { start, setDim, breathTone, toggle, get ready() { return Boolean(context); } };
}
