// Soft, low-contrast painting for Lullock. The screenshots show the room going
// quiet: the same ring brighter at the start, dimmed mid-session, then breathing.
import { CENTER, PALETTE, PETALS, VIEW } from './config.js';

const TAU = Math.PI * 2;
const STARS = [[90, 90], [1180, 120], [260, 180], [1040, 240], [430, 80], [880, 70], [1205, 400], [60, 430]];

function rounded(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawRoom(ctx, state) {
  const gradient = ctx.createLinearGradient(0, 0, 0, VIEW.height);
  gradient.addColorStop(0, '#2c243b');
  gradient.addColorStop(0.5, '#1d1c2e');
  gradient.addColorStop(1, '#12131f');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);

  const haze = ctx.createRadialGradient(CENTER.x, CENTER.y, 30, CENTER.x, CENTER.y, 430);
  haze.addColorStop(0, 'rgba(168,145,196,0.20)');
  haze.addColorStop(1, 'rgba(168,145,196,0)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);

  for (let i = 0; i < STARS.length; i += 1) {
    const [x, y] = STARS[i];
    const shimmer = 0.25 + 0.22 * Math.sin(state.time * 0.35 + i);
    ctx.fillStyle = `rgba(236,222,244,${shimmer})`;
    ctx.beginPath(); ctx.arc(x, y, 1.6, 0, TAU); ctx.fill();
  }
}

function drawPuzzle(ctx, state) {
  const { x, y, radius } = CENTER;
  ctx.save();
  ctx.translate(x, y);

  ctx.strokeStyle = 'rgba(212,194,228,0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(0, 0, radius + 46, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, radius - 64, 0, TAU); ctx.stroke();
  for (let i = 0; i < 64; i += 1) {
    const angle = (i / 64) * TAU;
    const long = i % 8 === 0;
    ctx.strokeStyle = long ? 'rgba(226,206,176,0.36)' : 'rgba(212,194,228,0.12)';
    ctx.lineWidth = long ? 2 : 1;
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * (radius + 34), Math.sin(angle) * (radius + 34));
    ctx.lineTo(Math.cos(angle) * (radius + (long ? 50 : 42)), Math.sin(angle) * (radius + (long ? 50 : 42)));
    ctx.stroke();
  }

  for (let i = 0; i < PETALS; i += 1) {
    const petal = state.petals[i];
    const angle = (i / PETALS) * TAU;
    const px = Math.cos(angle) * radius;
    const py = Math.sin(angle) * radius;
    const home = Math.min(((petal.angle % TAU) + TAU) % TAU, TAU - (((petal.angle % TAU) + TAU) % TAU)) < 0.12;

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(angle + Math.PI / 2 + petal.angle);
    ctx.shadowColor = home ? 'rgba(231,200,148,0.45)' : 'transparent';
    ctx.shadowBlur = home ? 20 : 0;
    ctx.fillStyle = home ? '#6c5a76' : '#4d435f';
    rounded(ctx, -22, -15, 44, 30, 13);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = home ? 'rgba(242,224,190,0.65)' : 'rgba(203,186,221,0.28)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = home ? PALETTE.gold : 'rgba(211,196,226,0.62)';
    ctx.beginPath(); ctx.arc(0, -8, home ? 4.2 : 3, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(20,17,30,0.45)';
    ctx.fillRect(-11, 4, 22, 2);
    ctx.restore();
  }

  const inner = ctx.createRadialGradient(0, 0, 10, 0, 0, radius - 52);
  inner.addColorStop(0, 'rgba(93,79,112,0.55)');
  inner.addColorStop(1, 'rgba(35,30,50,0.15)');
  ctx.fillStyle = inner;
  ctx.beginPath(); ctx.arc(0, 0, radius - 52, 0, TAU); ctx.fill();

  ctx.fillStyle = 'rgba(244,229,206,0.86)';
  ctx.beginPath(); ctx.arc(-8, -2, 42, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(48,39,62,0.95)';
  ctx.beginPath(); ctx.arc(10, -12, 40, 0, TAU); ctx.fill();

  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(236,220,242,0.60)';
  ctx.font = '13px Georgia';
  ctx.fillText('E I G H T   S M A L L   T U R N S', 0, radius - 92);
  ctx.textAlign = 'left';
  ctx.restore();
}

function drawDim(ctx, dim) {
  ctx.fillStyle = `rgba(8,8,16,${dim * 0.58})`;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
}

function drawWords(ctx, state) {
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 46px Georgia';
  ctx.fillText('Lullock', 62, 104);
  ctx.fillStyle = PALETTE.teal;
  ctx.font = 'bold 13px Arial';
  ctx.fillText('A BEDTIME PUZZLE', 64, 132);
  ctx.fillStyle = 'rgba(236,224,244,0.66)';
  ctx.font = '18px Georgia';
  ctx.fillText('One slow turn, then another.', 64, 188);
  ctx.fillText('Nothing to win. Nowhere to be.', 64, 216);

  ctx.fillStyle = 'rgba(226,212,236,0.42)';
  ctx.font = 'bold 12px Arial';
  ctx.fillText('NO SCORE   ·   NO TIMER   ·   NO FAIL', 64, 254);

  for (let i = 0; i < PETALS; i += 1) {
    const petal = state.petals[i];
    const normalized = ((petal.angle % TAU) + TAU) % TAU;
    const done = Math.min(normalized, TAU - normalized) < 0.12;
    ctx.fillStyle = done ? PALETTE.gold : 'rgba(220,204,232,0.22)';
    ctx.beginPath(); ctx.arc(66 + i * 30, 306, done ? 6 : 4.5, 0, TAU); ctx.fill();
  }

  ctx.fillStyle = 'rgba(244,233,218,0.82)';
  ctx.font = '19px Georgia';
  ctx.fillText(state.hint, 64, 622);
  ctx.fillStyle = 'rgba(205,193,219,0.50)';
  ctx.font = '13px Arial';
  ctx.fillText('CLICK A PETAL  ·  ← → TURN  ·  M SOUND', 64, 654);

  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(205,193,219,0.48)';
  ctx.font = '12px Arial';
  ctx.fillText(`THE ROOM IS ${Math.round(state.dim * 100)}% QUIETER`, VIEW.width - 62, 654);
  ctx.textAlign = 'left';
}

function drawBreathing(ctx, state) {
  if (state.phase === 'play') return;
  const breath = state.breath;
  const inhaling = breath.label === 'Breathe in';
  const swell = inhaling ? breath.progress : 1 - breath.progress;
  const radius = 86 + swell * 106;
  const { x, y } = CENTER;

  ctx.strokeStyle = `rgba(232,201,151,${0.16 + 0.30 * (1 - Math.abs(swell - 0.5) * 2)})`;
  ctx.lineWidth = 16;
  ctx.beginPath(); ctx.arc(x, y, radius, 0, TAU); ctx.stroke();
  ctx.strokeStyle = 'rgba(240,221,192,0.28)';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(x, y, radius + 22, 0, TAU); ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '38px Georgia';
  ctx.fillText(state.phase === 'rest' ? 'Good night' : breath.label, x, y - 4);
  ctx.fillStyle = 'rgba(235,217,240,0.66)';
  ctx.font = '16px Arial';
  ctx.fillText(state.phase === 'rest' ? 'The puzzle can wait until morning.' : 'in for four  ·  out for six', x, y + 30);
  for (let i = 0; i < 4; i += 1) {
    ctx.fillStyle = i < breath.cycle ? PALETTE.gold : 'rgba(230,214,238,0.24)';
    ctx.beginPath(); ctx.arc(x - 24 + i * 16, y + 66, 4, 0, TAU); ctx.fill();
  }
  ctx.textAlign = 'left';
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  function resize() {
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(window.innerWidth * ratio);
    canvas.height = Math.round(window.innerHeight * ratio);
  }
  resize();

  function draw(state) {
    const scale = Math.min(canvas.width / VIEW.width, canvas.height / VIEW.height);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#0f1019';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(scale, 0, 0, scale,
      (canvas.width - VIEW.width * scale) / 2,
      (canvas.height - VIEW.height * scale) / 2);
    drawRoom(ctx, state);
    drawPuzzle(ctx, state);
    drawDim(ctx, state.dim);
    drawWords(ctx, state);
    drawBreathing(ctx, state);
  }
  return { draw, resize };
}
