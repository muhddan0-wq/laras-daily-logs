// Little moments that come from outside the garden: her own photos on the wall, a page from this day some time ago, and rain.
import { el, picSrc, pagesNow, showPage, S, saveSettings } from './app.js';
import { THINGS, thisDay, ago } from './kept.js';
import { isCalm } from './fx.js';
import { roach } from './spot.js';
import { rel, aim, A, BUG, C, PAIR, reach, hold, walk, hop, pose, face, together, apart, hearts, crumbs, withSpot, down, tag, find, node, within, clearing, HALF, X, Y, W, far, pickOne, maybe, settle, isEditing, here } from './garden.js';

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
/* about once an hour there is a cockroach in the house. Spot is the only one who stays calm */
const CORNERS = [[.12, .26], [.88, .3], [.86, .84], [.14, .82]], AFTER = 36e5; // an hour, more or less
const crawl = (to, v) => { BUG.to = to; BUG.v = v; return reach(BUG, 6); };
const rattle = () => { const d = node(pickOne(here().items)); if (d) { d.classList.remove('hop'); void d.offsetWidth; d.classList.add('hop'); } };
// They run from corner to corner with it behind them. `who`: whoever is running, each a corner apart.
async function chased(who, laps, pace, says) {
  for (let i = 0; i < laps; i++) {
    const runs = who.map((a, j) => { const [x, y] = CORNERS[(i + j * 2) % 4], go = walk(a, { x, y }, 'flee', pace); if (says[i]?.[j]) pose(a, 'flee', says[i][j]); return go; });
    crawl(who[i % who.length], pace * .8).catch(() => {}); rattle(); await Promise.all(isCalm() ? [...runs, hold(1.6)] : runs); // with movement off they are there at once
  }
}
async function lipas() {
  S.outings.roach = Date.now() + AFTER * (.7 + Math.random() * .6); saveSettings();
  const [L, D] = A, look = (...who) => who.forEach(a => face(a, BUG.x)), rest = clearing(.3, .7); BUG.el?.remove(); BUG.el = el('div', { className: 'actor bug', innerHTML: `<svg viewBox="-34 -46 84 50" aria-label="a cockroach" role="img">${roach}</svg>` });
  try {
    await Promise.all([walk(L, clearing()), walk(D, clearing()), walk(C, rest, 'catwalk', 60)]); pose(L, 'stand', ''); pose(D, 'whistle', 'la la la'); pose(C, 'catloaf', '');
    const side = L.x > .5 ? 0 : 1; Object.assign(BUG, { x: side, y: L.y, up: 0, z: 0, on: true, to: null }); document.querySelector('#garden .room .items').append(BUG.el); await crawl({ x: L.x + (side ? .2 : -.2), y: within(L.y + .02, 0, 1, .5) }, 90);
    pose(L, 'stand', 'hm?'); look(L); await hold(1.6); pose(L, 'stand', 'what is th-'); look(L); await hold(1.3); pose(L, 'gasp', 'LIPAS!!!'); pose(D, 'gasp', 'WHERE'); await hold(1.3);
    // Lara first, and he thinks it is funny
    pose(D, 'laugh', 'it likes you!'); await chased([L], 4, 165, [['AAAAAH!!'], ["it's following ME"], ['DO SOMETHING'], ['FREAKING BILLIANA!!']]);
    BUG.to = null; pose(L, 'gasp', '...it stopped'); pose(D, 'laugh', 'hahaha'); face(BUG, D.x); await hold(1.8); pose(L, 'stand', ''); look(L); crawl(D, 60).catch(() => {}); pose(D, 'stand', 'why is it looking at me'); look(D); await hold(2); pose(C, 'catmeh', '');
    await chased([D, L], 5, 175, [['NO NO NO NO', 'hahaha- AAAH'], ['SHOO!', 'not THIS way'], ['', 'AAAAAH!!'], ['get the slipper!', ''], ['YOU get it!', 'I am NOT stopping']]);
    BUG.to = null; pose(L, 'gasp', 'bil. are those WINGS'); pose(D, 'gasp', 'no. no no no'); await hold(2); BUG.el.classList.add('flies'); BUG.up = 84;
    await chased([L, D], 5, 195, [['IT FLIES!!', 'IT FLIES!!'], ['WHY DOES IT FLY', ''], ['', 'every man for himself'], ['AAAAAH!!', 'AAAAAH!!'], ['SPOOOT!', 'SPOT HELP']]);
    // it lands next to the wrong cat
    const m = C.x > .5 ? -1 : 1; let safe; for (let i = 0; i < 30; i++) { safe = clearing(); if (Math.abs(safe.x - C.x) > .28) break; } const h = HALF(safe.y); crawl({ x: within(C.x + m * .3, .06, .94, .5), y: C.y }, 120).catch(() => {}); await Promise.all(A.map((a, i) => walk(a, { x: safe.x + (i ? h : -h), y: safe.y }, 'flee', 190))); together('hug', 'hold me'); BUG.el.classList.remove('flies'); BUG.up = 0; await hold(2.4);
    await crawl({ x: C.x + m * .1, y: C.y }, 40); await hold(1.6); BUG.on = false; BUG.el.hidden = true; pose(C, 'catpin', ''); C.el.style.setProperty('--tw', '.12s'); together('hug', '...Spot?'); await hold(2.6);
    apart(); pose(L, 'jump', 'SPOT!!'); pose(D, 'love', 'our hero'); hearts(C.el, 6); await hold(2.6); pose(L, 'love', 'we are safe'); pose(D, 'stuffed', 'my heart...'); await hold(2.6);
    // she only puts her paws on it, and it takes a very long time
    const by = i => ({ x: within(C.x + (i ? 1 : -1) * 104 * far(C.y) / W(), .1, .9, .5), y: within(C.y + .01, 0, 1, .5) }), watch = async (tw, a, b, secs = 3.2) => { if (tw) C.el.style.setProperty('--tw', tw); pose(L, ...a); pose(D, ...b); face(L, C.x); face(D, C.x); await hold(secs); };
    await Promise.all(A.map((a, i) => walk(a, by(i), 'walk', 70))); await watch('.2s', ['stand', ''], ['stand', 'is it dead?']); await watch('', ['gasp', 'the legs are moving'], ['stand', '']); await watch('.4s', ['stand', ''], ['stand', '...still moving']); await watch('', ['bored', 'bil. Spot. finish it'], ['stand', '']);
    pose(C, 'catpin', 'no.'); await watch('.7s', ['gasp', ''], ['gasp', 'no??'], 2.6); pose(C, 'catpin', ''); await watch('', ['stand', 'she is just... holding it'], ['stand', '']); await watch('1.1s', ['stand', ''], ['gasp', 'it WAVED at me']); await watch('', ['cry', "don't look at it"], ['gasp', '']); await watch('1.8s', ['bored', '...'], ['bored', 'how long has it been']); await watch('', ['bored', 'four minutes'], ['bored', '']); await watch('3s', ['stand', ''], ['cry', 'this is a horror film']);
    C.el.style.setProperty('--tw', '1e5s'); await watch('', ['stand', '...'], ['stand', '...'], 2.6); await watch('', ['stand', ''], ['stand', 'is it over?'], 2.4); await watch('', ['cry', 'so slow. so SLOW'], ['stand', '']); await watch('', ['stand', ''], ['cry', 'rest in peace, lipas']);
    pose(C, 'catmeh', 'what?'); pose(L, 'pet', 'thank you, Spot'); pose(D, 'love', ''); face(L, C.x); hearts(C.el, 6); await hold(3.2); pose(L, 'love', ''); pose(D, 'love', 'scary, but thank you'); hearts(C.el, 5); await hold(3); pose(C, 'catblep', 'blep'); pose(L, 'stand', 'who cleans it up?'); pose(D, 'stand', ''); await hold(2.6); pose(L, 'laugh', 'not me!'); pose(D, 'gasp', 'not ME'); await hold(2.8);
  } finally { BUG.on = false; BUG.to = null; BUG.el.remove(); C.el.style.removeProperty('--tw'); }
}

export const moments = () => ({
  lipas: withSpot(lipas),
  thisday: async () => {
    const m = memory; if (!m) return; const [to, by] = A, at = clearing(undefined, undefined, [2.1]), side = at.m; let card;
    await Promise.all([walk(to, at), walk(by, { x: at.x + side * 2.1 * 62 * far(at.y) / W(), y: at.y })]); face(by, to.x); face(to, by.x); pose(by, 'note', 'remember this?'); pose(to, 'stand', 'hm?');
    try { card = await holdUp(m, ago(m.months) + ', tap to open'); await hold(3); pose(by, 'note', ''); pose(to, 'love', 'awww'); hearts(to.el, 5); await hold(4); await close('lean', 5, 'that was a good day'); together('hug', ''); hearts(PAIR.el, 6); await hold(6); apart('love'); } finally { card?.remove(); }
    await hold(1.2);
  },
  look: async () => {
    const it = pickOne(here().items.filter(i => node(i)?.shots?.length)); if (!it) return; aim(it); const one = pickOne(node(it).shots); let card;
    try { await close('lean', 1.8, 'look, us!', { x: within(rel(it), .2, .8, .5), y: .3 }); card = await holdUp(one, when(one.page)); together('lean', pickOne(['remember this?', 'my favourite one', 'we are so cute'])); await hold(5); hearts(PAIR.el, 5); together('hug', ''); await hold(5); apart('love'); } finally { card?.remove(); }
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
