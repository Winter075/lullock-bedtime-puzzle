// Lullock's small, fixed set of numbers: eight petals, one slow turn each.
export const VIEW = { width: 1280, height: 720 };
export const PETALS = 8;
export const TURN_SECONDS = 1.6;
export const CENTER = { x: 726, y: 352, radius: 206 };
export const PALETTE = {
  night: '#171826',
  plum: '#2a2137',
  haze: '#3b3050',
  lilac: '#c6b3d8',
  cream: '#f2e8d8',
  gold: '#e6c78f',
  teal: '#7fb6ad',
};

export function petalAngles() {
  // A gentle scramble: every petal is a quarter- or half-turn away from home.
  return [2, 4, 1, 6, 3, 5, 2, 7].map((step) => step * (Math.PI * 2 / PETALS));
}
