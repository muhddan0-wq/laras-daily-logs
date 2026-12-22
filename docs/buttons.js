// Draws sewing buttons. Used for the app's own buttons and for the button stickers.
export const SHAPES = ['round', 'heart', 'flower', 'star', 'bunny'];
// main colour, darker rim, icon or thread
export const COLOURS = {
  rose: ['#d9809a', '#b9607a', '#fffaf3'], blush: ['#f6cdd4', '#e3a4b1', '#a44d68'], butter: ['#f7dd97', '#dcb45c', '#8a5a2b'],
  sage: ['#c3d3b8', '#93ab86', '#4d6647'], lilac: ['#d5cdea', '#aa9dcd', '#5f5189'], cream: ['#fbf1df', '#dcc7a8', '#a44d68'], cocoa: ['#a5786a', '#7a5347', '#fff3e6'],
};
export function shapePath(shape, r) {
  const p = new Path2D(), T = Math.PI * 2;
  if (shape === 'heart') { p.moveTo(0, r * .98); p.bezierCurveTo(-r * .5, r * .62, -r * 1.16, r * .12, -r * 1.02, -r * .46); p.bezierCurveTo(-r * .88, -r * 1.02, -r * .26, -r * 1.04, 0, -r * .58); p.bezierCurveTo(r * .26, -r * 1.04, r * .88, -r * 1.02, r * 1.02, -r * .46); p.bezierCurveTo(r * 1.16, r * .12, r * .5, r * .62, 0, r * .98); }
  else if (shape === 'flower') { for (let i = 0; i <= 120; i++) { const a = i / 120 * T, k = r * (.9 + .1 * Math.cos(a * 6)); p[i ? 'lineTo' : 'moveTo'](Math.cos(a) * k, Math.sin(a) * k); } p.closePath(); }
  else if (shape === 'star') { for (let i = 0; i <= 150; i++) { const a = i / 150 * T - Math.PI / 2, k = r * (.86 + .16 * Math.cos(a * 5 + Math.PI / 2 * 5)); p[i ? 'lineTo' : 'moveTo'](Math.cos(a) * k, Math.sin(a) * k); } p.closePath(); }
  else if (shape === 'bunny') { p.arc(0, r * .2, r * .78, 0, T); for (const s of [-1, 1]) { p.moveTo(s * r * .4 + r * .2, -r * .62); p.ellipse(s * r * .4, -r * .62, r * .2, r * .42, s * .16, 0, T); } }
  else if (shape === 'pill') { p.roundRect(-r * 2, -r * .5, r * 4, r, r * .46); }
  else p.arc(0, 0, r, 0, T);
  return p;
}
// icon: leaves the middle clear for a picture. Otherwise it gets holes and a cross of thread.
export function drawButton(shape, colour, { icon = false, pattern, thread = true, px = 220, aspect = 1 } = {}) {
  const [main, rim, ink] = COLOURS[colour] ?? COLOURS.rose, c = document.createElement('canvas'), pill = shape === 'pill';
  c.width = px; c.height = pill ? Math.round(px * aspect) : px;
  const g = c.getContext('2d'), r = px * .47, cy = shape === 'bunny' ? r * .2 : 0;
  g.translate(px / 2, c.height / 2);
  let body = shapePath(shape, r);
  if (pill) { body = new Path2D(); body.roundRect(-px * .485, -c.height * .46, px * .97, c.height * .92, c.height * .44); }
  g.fillStyle = main; g.fill(body); g.save(); g.clip(body);
  if (pattern === 'gingham') { g.fillStyle = '#ffffff55'; for (let i = -6; i < 6; i++) { g.fillRect(i * px * .13, -px, px * .065, px * 2); g.fillRect(-px, i * px * .13, px * 2, px * .065); } }
  if (pattern === 'dots') { g.fillStyle = '#fff8'; for (let y = -5; y < 6; y++) for (let x = -5; x < 6; x++) { g.beginPath(); g.arc((x + (y & 1) / 2) * px * .16, y * px * .13, px * .026, 0, 7); g.fill(); } }
  g.strokeStyle = rim; g.globalAlpha = .55; g.lineWidth = px * (pill ? .016 : .05); g.stroke(body); g.globalAlpha = 1; g.restore();
  if (pill) { g.strokeStyle = '#ffffffb0'; g.lineWidth = px * .008; g.setLineDash([px * .026, px * .018]); g.lineCap = 'round'; const s = new Path2D(), m = c.height * .15; s.roundRect(-px * .485 + m, -c.height * .46 + m, px * .97 - 2 * m, c.height * .92 - 2 * m, c.height * .3); g.stroke(s); return c; }
  const dish = r * (shape === 'round' ? .7 : shape === 'heart' || shape === 'star' ? .54 : .58);
  g.translate(0, cy); g.beginPath(); g.arc(0, shape === 'heart' ? -r * .08 : 0, dish, 0, 7); g.fillStyle = rim; g.globalAlpha = .28; g.fill(); g.globalAlpha = .6; g.lineWidth = px * .012; g.strokeStyle = '#fff'; g.stroke(); g.globalAlpha = 1;
  if (icon) return c;
  if (shape === 'heart') g.translate(0, -r * .08);
  const h = dish * .36, holes = shape === 'bunny' ? [[-h * 1.1, 0], [h * 1.1, 0]] : [[-h, -h], [h, -h], [-h, h], [h, h]];
  g.fillStyle = '#5b3f3bcc'; for (const [x, y] of holes) { g.beginPath(); g.arc(x, y, dish * (shape === 'bunny' ? .2 : .17), 0, 7); g.fill(); }
  if (thread && shape !== 'bunny') { g.lineCap = 'round'; for (const [w, col] of [[.17, '#5b3f3b55'], [.13, ink]]) { g.strokeStyle = col; g.lineWidth = dish * w; g.beginPath(); g.moveTo(-h, -h); g.lineTo(h, h); g.moveTo(h, -h); g.lineTo(-h, h); g.stroke(); } }
  return c;
}
