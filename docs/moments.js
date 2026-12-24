// Little moments that come from outside the garden: her own photos on the wall, a page from this day some time ago, and rain.
import { el, picSrc, pagesNow, showPage, S, saveSettings } from './app.js';
import { THINGS, thisDay, ago } from './kept.js';
import { A, C, PAIR, hold, walk, hop, pose, face, together, apart, hearts, crumbs, withSpot, down, tag, find, node, within, clearing, HALF, X, Y, W, far, pickOne, maybe, settle, isEditing, here } from './garden.js';

/* her photos in the frames. Where the holes are, in parts of the drawing: across, down, wide, high */
const HOLES = { frames: [[13, 17, 46, 60], [84, 10, 50, 38], [90, 67, 36, 24]].map(([x, y, w, h]) => [x / 150, y / 100, w / 150, h / 100]), bigframe: [[22 / 120, 22 / 140, 76 / 120, 82 / 140]] };
export const framed = it => Object.hasOwn(HOLES, it.n);
const photos = async () => (await pagesNow()).flatMap(p => p.items.filter(i => i.k === 'photo' && i.src?.startsWith('m:')).map(i => ({ page: p, src: i.src })));
let turn = Math.floor(Math.random() * 1e4); // other photos each time she comes in
export async function hang(it, d) {
  const l = await photos(); if (!l.length) return; d.shots = [];
  for (const [x, y, w, h] of HOLES[it.n]) {
    const one = l[turn++ % l.length], u = await picSrc(one.src); if (!u) continue; const im = el('img', { className: 'shot', src: u, alt: 'A photo from ' + when(one.page), draggable: false });
    im.style.cssText = `left:${x * 100}%;top:${y * 100}%;width:${w * 100}%;height:${h * 100}%`; im.onclick = e => { if (isEditing()) return; e.stopPropagation(); showPage(one.page); }; d.shots.push(one); d.append(im);
  }
}
const when = p => new Date(p.created).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
// One photo held up large for a moment. Tapping it opens its page.
async function holdUp(one, line) { const u = one.src && await picSrc(one.src), b = el('button', { className: 'gsnap', onclick: () => showPage(one.page) }, ...(u ? [el('img', { src: u, alt: '' })] : []), el('b', { textContent: one.page.title || when(one.page) }), el('span', { textContent: line })); document.querySelector('#garden').append(b); return b; }
const close = async (name, secs, say, at) => { const s = at ?? clearing(), h = HALF(s.y); await Promise.all(A.map((a, i) => walk(a, { x: s.x + (i ? h : -h), y: s.y }))); A.forEach((a, i) => Object.assign(a, { x: s.x + (i ? h : -h), y: s.y })); together(name, say); await hold(secs); };

let memory = null; export const remembered = () => memory;
export const lookBack = async () => { memory = thisDay(await pagesNow()) ?? null; const d = new Date().toDateString(); if (!memory || S.outings.day === d) return false; S.outings.day = d; saveSettings(); return true; }; // true: not told yet today

const wetCat = async () => { const home = here().items.find(i => Object.hasOwn(THINGS.homes, i.n)) ?? { x: .1, y: .1 }; pose(C, 'catfreeze', 'wet.'); await hold(1); await walk(C, { x: within(home.x, .1, .9, .5), y: within(home.y + .04, 0, 1, .2) }, 'catzoom', 290); pose(C, 'catmeh', 'no.'); };
export const moments = () => ({
  thisday: async () => {
    const m = memory; if (!m) return; const [to, by] = A, at = clearing(undefined, undefined, [2.1]), side = at.m; let card;
    await Promise.all([walk(to, at), walk(by, { x: at.x + side * 2.1 * 62 * far(at.y) / W(), y: at.y })]); face(by, to.x); face(to, by.x); pose(by, 'note', 'remember this?'); pose(to, 'stand', 'hm?');
    try { card = await holdUp(m, ago(m.months) + ', tap to open'); await hold(3); pose(by, 'note', ''); pose(to, 'love', 'awww'); hearts(to.el, 5); await hold(4); await close('lean', 5, 'that was a good day'); together('hug', ''); hearts(PAIR.el, 6); await hold(6); apart('love'); } finally { card?.remove(); }
    await hold(1.2);
  },
  look: async () => {
    const it = pickOne(here().items.filter(i => node(i)?.shots?.length)); if (!it) return; const one = pickOne(node(it).shots); let card;
    try { await close('lean', 1.8, 'look, us!', { x: within(it.x, .2, .8, .5), y: .3 }); card = await holdUp(one, when(one.page)); together('lean', pickOne(['remember this?', 'my favourite one', 'we are so cute'])); await hold(5); hearts(PAIR.el, 5); together('hug', ''); await hold(5); apart('love'); } finally { card?.remove(); }
    await hold(1.2);
  },
  /* rain. One umbrella is enough for two */
  brolly: async () => {
    const [a, b] = maybe(.5) ? A : [A[1], A[0]]; pose(a, 'stand', 'oh, rain!'); pose(b, 'love', 'come here'); face(a, b.x); await hold(2); await close('brolly', 3, 'come closer');
    for (let i = 0; i < 3; i++) { const s = clearing(.24, .76); together('brolly', ''); await walk(PAIR, s, 'brolly', 26); together('brolly', ['', 'I like the rain', 'your shoulder is wet'][i]); if (i) hearts(PAIR.el, 3); await hold(4); } together('kiss', ''); await hold(2.6); apart('love'); await hold(1);
  },
  puddle: withSpot(async () => {
    const at = clearing(undefined, undefined, [1.7]), m = at.m, mid = { x: at.x + m * .85 * 62 * far(at.y) / W(), y: at.y }, d = el('i', { className: 'puddle' }); d.style.cssText = `left:${X(mid.x)}px;top:${Y(mid.y)}px;width:${170 * far(mid.y)}px`; document.querySelector('#garden .outside .items').append(d);
    try {
      await Promise.all([walk(A[0], at), walk(A[1], { x: at.x + m * 1.7 * 62 * far(at.y) / W(), y: at.y }), walk(C, { x: within(mid.x + .02, .1, .9, .5), y: within(mid.y + .13, 0, 1, .5) }, 'catwalk', 60)]); pose(C, 'catsit', ''); pose(A[0], 'gasp', 'a puddle!'); await hold(1.6); pose(A[0], 'stand', ''); pose(A[1], 'stand', "don't you dare"); await hold(1.8);
      const splash = (n = 1) => { for (let i = 0; i < 4 * n; i++) crumbs(X(mid.x) + (i % 4 - 1.500) * 24, Y(mid.y) - 4, '#bfe0f0'); d.classList.remove('hop'); void d.offsetWidth; d.classList.add('hop'); };
      hop(A[0], mid.x, mid.y, 54); pose(A[1], 'gasp', ''); pose(A[0], 'jump', 'WHEEE'); await hold(.45); hop(A[0], mid.x, mid.y, 0); pose(A[0], 'jump', ''); splash(2); pose(A[1], 'gasp', 'my shoes!'); wetCat().catch(() => {}); await hold(2.2); pose(A[1], 'gasp', ''); pose(A[0], 'laugh', 'sorry!'); await hold(1.6); pose(A[0], 'laugh', ''); pose(A[1], 'cross', 'oh, it is ON'); await hold(1.4);
      const h = HALF(mid.y); for (let i = 0; i < 4; i++) { A.forEach((a, j) => { hop(a, mid.x + (j ? h : -h), mid.y, (i + j) % 2 ? 44 : 0); pose(a, 'jump', i ? '' : j ? '' : 'SPLASH!'); }); splash(); await hold(.62); } A.forEach(a => { hop(a, a.x, a.y, 0); pose(a, 'laugh', a.who ? 'hahaha' : ''); }); await hold(2.4); await close('hug', 4, 'so wet', mid); hearts(PAIR.el, 4); apart('love'); await hold(1);
    } finally { d.remove(); }
  }),
  cocoa: withSpot(async () => {
    const it = find('couch'); await settle(it, false); pose(A[0], 'sit', "it's so cosy"); pose(A[1], 'sit', 'cocoa?'); await hold(2.4); together('cocoa', ''); const x = within(it.x + .3, .1, .9, .5); walk(C, { x, y: within(it.y + .16, 0, 1, .4) }, 'catwalk', 50).then(() => pose(C, pickOne(['catcurl', 'catloaf']), ''), () => {});
    for (const t of ['', 'listen to the rain', '', 'one marshmallow for me', '']) { await hold(5); together('cocoa', t); hearts(PAIR.el, 1); } await hold(4); apart('sit'); await hold(1);
  }),
});
