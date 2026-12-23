// Little things that fly about: petals, hearts, sparkles, butterflies and flakes of wax. The layer only runs while something is on it.
const calm = matchMedia('(prefers-reduced-motion:reduce)');
let canvas, g, bits = [], last = 0;
const wings = ['butterfly-pink', 'butterfly-lilac', 'butterfly-sage'].map(n => { const i = new Image(); i.src = `art/stickers/${n}.webp`; return i; });
const between = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
const DRAW = {
  petal: b => { g.scale(1, .55 + .45 * Math.sin(b.t * 5 + b.p)); g.beginPath(); g.moveTo(0, b.s); g.bezierCurveTo(-b.s, b.s * .3, -b.s * .8, -b.s, 0, -b.s * .7); g.bezierCurveTo(b.s * .8, -b.s, b.s, b.s * .3, 0, b.s); g.fill(); },
  heart: b => { const s = b.s / 9; g.scale(s, s); g.beginPath(); g.moveTo(0, 9); g.bezierCurveTo(-13, 0, -12, -9, -6, -10); g.bezierCurveTo(-3, -10.5, -1, -9, 0, -6); g.bezierCurveTo(1, -9, 3, -10.5, 6, -10); g.bezierCurveTo(12, -9, 13, 0, 0, 9); g.fill(); },
  spark: b => { const s = b.s * (.6 + .4 * Math.sin(b.t * 9 + b.p)); g.beginPath(); g.moveTo(0, -s); g.quadraticCurveTo(s * .1, -s * .1, s, 0); g.quadraticCurveTo(s * .1, s * .1, 0, s); g.quadraticCurveTo(-s * .1, s * .1, -s, 0); g.quadraticCurveTo(-s * .1, -s * .1, 0, -s); g.fill(); },
  butterfly: b => { const i = b.img; if (!i.naturalWidth) return; g.scale(.35 + .65 * Math.abs(Math.sin(b.t * 9 + b.p)), 1); g.drawImage(i, -b.s, -b.s * i.naturalHeight / i.naturalWidth, b.s * 2, b.s * 2 * i.naturalHeight / i.naturalWidth); },
  flake: b => { g.beginPath(); b.shape.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x * b.s, y * b.s)); g.closePath(); g.fill(); },
};
function tick(now) {
  const dt = Math.min(.034, (now - last) / 1000 || .016), k = canvas.width / canvas.clientWidth; last = now;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, canvas.width, canvas.height);
  for (const b of bits) {
    if ((b.t += dt) < 0) continue;
    b.vy += b.fall * dt; b.vx *= 1 - b.drag * dt; b.vy *= 1 - b.drag * dt;
    b.x += (b.vx + Math.sin(b.t * 2.4 + b.p) * b.sway) * dt; b.y += b.vy * dt; b.r += b.spin * dt;
    g.setTransform(k, 0, 0, k, b.x * k, b.y * k); g.rotate(b.r); g.globalAlpha = Math.min(1, b.t * 8, (b.life - b.t) * 2.5); g.fillStyle = b.c; DRAW[b.kind](b);
  }
  bits = bits.filter(b => b.t < b.life);
  if (bits.length) requestAnimationFrame(tick); else g.clearRect(0, 0, canvas.width, canvas.height), canvas.hidden = true;
}
const host = () => document.querySelector('#pop[open]') ?? document.querySelector('#app');
function add(list) {
  if (calm.matches) return;
  if (!canvas) { canvas = document.createElement('canvas'); canvas.id = 'fx'; canvas.setAttribute('aria-hidden', 'true'); g = canvas.getContext('2d'); }
  if (canvas.parentNode !== host()) { bits = []; host().append(canvas); } // an open sheet lies over everything else, so the bits have to fly inside it
  canvas.hidden = false; const k = Math.min(2, devicePixelRatio || 1), w = Math.round(canvas.clientWidth * k), h = Math.round(canvas.clientHeight * k);
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  if (!bits.length) { last = performance.now(); requestAnimationFrame(tick); }
  bits.push(...list); if (bits.length > 140) bits.splice(0, bits.length - 140);
}
const LOOK = {
  petals: { kind: 'petal', n: 46, c: ['#f4a3b6', '#fbd3dc', '#f7b8a8', '#fff0f1'], s: [6, 12], fall: 210, sway: 46 },
  hearts: { kind: 'heart', n: 30, c: ['#ee7d98', '#f4a3b6', '#d9809a', '#fbd3dc'], s: [6, 14], fall: 60, sway: 26 },
  sparkles: { kind: 'spark', n: 40, c: ['#f3c767', '#fff0c4', '#f9b9c6', '#cfc5e8'], s: [5, 13], fall: 90, sway: 14 },
  butterflies: { kind: 'butterfly', n: 11, c: ['#fff'], s: [17, 30], fall: -70, sway: 95 },
};
// x and y are screen positions
const local = (x, y) => { const r = host().getBoundingClientRect(); return [x - r.left, y - r.top]; };
export function burst(name, x, y, { n, wide = 120 } = {}) {
  const L = LOOK[name]; if (!L) return; [x, y] = local(x, y); const slow = name === 'butterflies';
  add(Array.from({ length: n ?? L.n }, () => ({ kind: L.kind, c: pick(L.c), img: pick(wings), s: between(...L.s), x: x + between(-wide, wide), y: y + between(-90, 90), vx: between(-150, 150), vy: slow ? between(-190, -60) : between(-430, -110), fall: L.fall, drag: .9, sway: L.sway, spin: slow ? 0 : between(-2.6, 2.6), r: slow ? between(-.5, .5) : between(0, 6), p: between(0, 6), t: -between(0, .45), life: between(1.5, 2.6) })));
}
export function flakes(x, y, c) {
  [x, y] = local(x, y);
  add(Array.from({ length: 5 }, () => { const a = between(0, 6.3), v = between(30, 130), k = 3 + Math.floor(Math.random() * 3); return { kind: 'flake', c, s: between(2.5, 7), shape: Array.from({ length: k }, (_, i) => [Math.cos(i / k * 6.283) * between(.6, 1.1), Math.sin(i / k * 6.283) * between(.6, 1.1)]), x: x + Math.cos(a) * 14, y: y + Math.sin(a) * 14, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 70, fall: 560, drag: .4, sway: 0, spin: between(-9, 9), r: a, p: 0, t: 0, life: between(.6, 1.1) }; }));
}
export const isCalm = () => calm.matches;
