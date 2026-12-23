// Our garden: a place to decorate, with the two of them living in it. The sky follows the real time of day.
// Her garden, the food on the menu and how well fed they are are kept in the settings, so they are in every backup.
import { S, el, pill, pop, sewn, soon, toast, picSrc, saveSettings, pickPicture, pickUs, showPage, showList, pagesNow, go } from './app.js';
import { chibi, POSES } from './chibi.js';
import { isCalm } from './fx.js';
import { THINGS, ALL, SCENES, FOOD, MOST, within, cleanMenu, tummy, sizeOf } from './kept.js';

const STICKER = ['bunny', 'frog', 'snail', 'mochi', 'mushroom', 'bee'], src = n => STICKER.includes(n) ? `art/stickers/${n}.webp` : `art/garden/${n}.webp`;
/* how well fed: one of them, or both */
const size = who => sizeOf(tummy(S.fed[who]));
export const sizes = () => [size(0), size(1)];

const MOOD = { '-2': n => `${n} is starving, very dramatically`, '-1': n => `${n} is a bit hungry`, 0: n => `${n} is happy`, 1: n => `${n} is getting round`, 2: n => `${n} is a ball now. Maybe stop?` };
const mood = who => MOOD[size(who)](S.us[who].name);
const BOTH = { '-2': 'we are both starving, very dramatically', '-1': 'we are both a bit hungry', 1: 'we are both getting round', 2: 'we are both balls now' };
// The line on the way in: whoever needs it most.
export const news = () => { const [a, b] = sizes(); return a === b ? BOTH[a] ?? 'come and see us' : mood(a && (!b || a < b) ? 0 : 1); };

let G, q, H, top0, sel = null, tab = 'us', hour = null, tagT, editing = false, taking = false, playing = false, night = 0;
const nodes = new Map(), W = () => G.clientWidth, deep = () => H - top0 - 40, X = x => x * W(), Y = y => top0 + y * deep(), far = y => .6 + .5 * y;
const garden = () => S.garden;

function build() {
  G = document.querySelector('#garden'); q = s => G.querySelector(s);
  const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  G.innerHTML = `<div class="sky"></div><div class="sun"></div><div class="clouds"></div><img class="far" alt=""><img class="ground" alt=""><div class="items"></div>
    <div class="tint"></div><div class="glow"><div class="moon"></div></div><canvas class="air" aria-hidden="true"></canvas>
    <button class="ico gback" aria-label="Back to all pages">${icon('M15 5l-7 7 7 7')}</button><div class="gname"><b>Our garden</b><span></span></div><button class="gtag" hidden></button>
    <section class="gcard gtray" hidden aria-label="Decorate"><div class="strip gtabs"></div><div class="strip gthings"></div></section>
    <section class="gcard gfood" hidden aria-label="Feed"><div class="strip gwho"></div><p class="gsay" role="status"></p><div class="strip gthings"></div></section>
    <section class="gcard gair" hidden aria-label="Sky and weather"><div class="strip gweather"></div><label>peek at another time: <b></b><input type="range" min="0" max="24" step=".1"></label><div class="strip"><button class="pill glive">back to now</button></div></section>
    <button class="corner gpen" aria-label="Decorate the garden">${icon(ICON.gpen)}</button><button class="corner gfeed" aria-label="Feed us">${icon(ICON.gfeed)}</button><button class="corner gsky" aria-label="Sky and weather">${icon(ICON.gsky)}</button>`;
  sewn(q('.gback')).onclick = soon(showList);
  for (const [b, card] of Object.entries(CARDS)) sewn(q(b)).onclick = soon(() => open(q(card).hidden ? card : ''));
  q('.gair input').oninput = e => { hour = +e.target.value; sky(); }; q('.glive').onclick = () => { hour = null; sky(); };
  [60, 128, 26, 92, 158, 4].forEach((top, i) => { const c = el('img', { className: 'cl', src: 'art/garden/cloud.webp', alt: '' }); c.style.cssText = `top:${top}px;width:${[150, 112, 190, 170, 140, 160][i]}px;animation-duration:${[120, 160, 140, 110, 180, 150][i]}s;animation-delay:${-[30, 110, 80, 14, 60, 130][i]}s`; q('.clouds').append(c); });
  for (let i = 0; i < 38; i++) { const s = el('div', { className: 'twink' }); s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 18}%;scale:${.4 + Math.random() * .8};animation-delay:${-Math.random() * 6}s`; q('.glow').prepend(s); }
  for (const a of [...A, PAIR]) { a.el = el('div', { className: 'actor' + (a === PAIR ? ' both' : '') }); a.el.onclick = () => { if (editing) { tab = 'us'; pick(null); } else if (!q('.gfood').hidden && a !== PAIR) { eater = a.who; table(); } else hearts(a.el); }; q('.items').append(a.el); }
  addEventListener('resize', () => playing && layout());
  pop.addEventListener('close', () => { if (playing) { for (const a of [...A, PAIR]) a.now = ''; live(before || 'roam'); } }); // she may have changed how they look
}
const ICON = { gpen: 'M4 20l1-5L16 4l4 4L9 19zM13 7l4 4', gfeed: 'M3 12h18a9 8 0 01-5 7H8a9 8 0 01-5-7zM9 8q-2-2 0-4M14 8q-2-2 0-4', gsky: 'M7 18a4 4 0 010-8 5.5 5.5 0 0110.5-1.5A4.700 4.700 0 0117.500 18zM12 2v2M4.500 5l1.500 1.500' };
const CARDS = { '.gpen': '.gtray', '.gfeed': '.gfood', '.gsky': '.gair' };

export function openGarden() {
  if (!G) build();
  for (const f of S.fed) if (!f.at) { f.at = Date.now(); saveSettings(); }
  hour = null; sel = null; tab = 'us'; go('garden'); playing = true;
  for (const it of [...nodes.keys()]) unmount(it);
  scenery(); layout(); open(''); for (const a of [...A, PAIR]) a.now = ''; A[0].x = .4; A[1].x = .56; A[0].y = A[1].y = .56;
  last = performance.now(); cancelAnimationFrame(frame); frame = requestAnimationFrame(tick); begin();
}
export function leaveGarden() { if (!playing) return; playing = false; cancelAnimationFrame(frame); stop(); bits = []; for (const a of [...A, PAIR]) { a.el.replaceChildren(); a.now = ''; } }
function layout() {
  H = G.clientHeight; top0 = H * .37; const u = W() / 390;
  q('.far').style.top = top0 - 168 * u + 'px'; q('.ground').style.cssText = `top:${top0 - 14}px;height:${H - top0 + 20}px`;
  for (const it of garden().items) nodes.has(it) ? put(it) : mount(it);
  sky();
}
const scenery = () => { q('.far').src = `art/garden/far-${garden().scene}.webp`; q('.ground').src = `art/garden/ground-${garden().scene}.webp`; };

/* things in their place: further away is smaller */
function put(it) {
  const d = nodes.get(it), [, wide, how, lamps] = ALL[it.n], w = wide * far(it.y) * it.k, y = Y(it.y);
  d.style.cssText = `left:${X(it.x)}px;top:${y}px;width:${w}px;z-index:${Math.round(y) - (how === 'flat' ? 60 : 0)}`; d.classList.toggle('flip', it.f);
  d.lamps.forEach((m, i) => { const [a, b, r] = lamps[i], s = r * far(it.y) * it.k * 2, h = d.offsetHeight; m.style.cssText = `left:${X(it.x) - w / 2 + (it.f ? 1 - a : a) * w - s / 2}px;top:${y - h + b * h - s / 2}px;width:${s}px;height:${s}px`; });
}
function mount(it) {
  const [name, , how, lamps] = ALL[it.n], a = el('img', { src: src(it.n), alt: '', draggable: false }), d = el('button', { className: 'it' }, a); d.setAttribute('aria-label', name);
  if (how === 'sway') { a.classList.add('sway'); a.style.animationDelay = -Math.random() * 6 + 's'; }
  nodes.set(it, d); d.lamps = (lamps ?? []).map(() => { const m = el('div', { className: 'lamp' }); q('.glow').append(m); return m; }); a.onload = () => nodes.has(it) && put(it);
  const shift = (x, y) => { it.x = within(x, 0, 1, .5); it.y = within(y, 0, 1, .5); put(it); };
  d.onpointerdown = e => {
    if (!editing) return; e.preventDefault(); d.setPointerCapture(e.pointerId); pick(it); const x0 = e.clientX, y0 = e.clientY, { x, y } = it;
    d.onpointermove = m => shift(x + (m.clientX - x0) / W(), y + (m.clientY - y0) / deep()); d.onpointerup = d.onpointercancel = () => { d.onpointermove = null; saveSettings(); };
  };
  d.onkeydown = e => { const m = { ArrowLeft: [-.02, 0], ArrowRight: [.02, 0], ArrowUp: [0, -.02], ArrowDown: [0, .02] }[e.key]; if (!m || !editing) return; e.preventDefault(); shift(it.x + m[0], it.y + m[1]); saveSettings(); };
  d.onclick = () => {
    if (editing) return pick(it);
    if (how === 'pal') { a.classList.remove('hop'); void d.offsetWidth; a.classList.add('hop'); hearts(d); } else if (Object.hasOwn(THINGS.flowers, it.n)) { hearts(d, 3); remember(it, d); }
  };
  q('.items').append(d); put(it);
}
function unmount(it) { const d = nodes.get(it); d.lamps.forEach(m => m.remove()); d.remove(); nodes.delete(it); }
// Every flower holds some of her pages. Tapping it again shows the next one, and tapping the label opens that page.
const turnOf = new Map();
async function remember(it, d) {
  const flowers = garden().items.filter(i => Object.hasOwn(THINGS.flowers, i.n)), at = flowers.indexOf(it), pages = (await pagesNow()).filter((_, i) => i % flowers.length === at), t = q('.gtag'); if (!playing) return;
  const n = turnOf.get(it) ?? 0, p = pages[n % (pages.length || 1)]; turnOf.set(it, n + 1);
  const date = p && new Date(p.created).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }), day = p && new Date(p.created).toLocaleDateString('en-GB', { weekday: 'long' });
  t.replaceChildren(el('b', { textContent: p ? p.title || day : 'a little bud' }), p ? `${date}, tap to open` : 'waiting for a new page'); t.onclick = () => p && showPage(p); t.hidden = false;
  const r = d.getBoundingClientRect(), g = G.getBoundingClientRect(), half = t.offsetWidth / 2 + 8; t.style.left = Math.max(half, Math.min(g.width - half, r.left - g.left + r.width / 2)) + 'px'; t.style.top = Math.max(120, r.top - g.top - 6) + 'px';
  clearTimeout(tagT); tagT = setTimeout(() => { t.hidden = true; }, 4200);
}

/* the drawers */
function open(card) {
  editing = card === '.gtray'; taking = false; if (sel) nodes.get(sel)?.classList.remove('picked'); sel = null; q('.gtag').hidden = true;
  for (const [b, c] of Object.entries(CARDS)) { const on = c === card; q(c).hidden = !on; q(b).setAttribute('aria-expanded', on); q(b).querySelector('path').setAttribute('d', on ? 'M6 6l12 12M18 6L6 18' : ICON[b.slice(1)]); }
  if (editing) tray();
  if (card === '.gfood') { eater = size(0) < size(1) ? 0 : size(1) < size(0) ? 1 : eater; table(); live('dinner'); } else if (before === 'dinner' && playing) begin();
}
function pick(it) { nodes.get(sel)?.classList.remove('picked'); sel = it; nodes.get(it)?.classList.add('picked'); tray(); }
function tray() {
  const T = q('.gtabs'), B = q('.gtray .gthings'), at = T.scrollLeft;
  if (sel) {
    const it = sel, set = f => () => { f(); put(it); saveSettings(); }; B.hidden = true;
    return T.replaceChildren(pill('smaller', set(() => { it.k = Math.max(.5, it.k * .88); })), pill('bigger', set(() => { it.k = Math.min(1.8, it.k * 1.14); })), pill('turn round', set(() => { it.f = !it.f; })), pill('put away', () => { garden().items.splice(garden().items.indexOf(it), 1); unmount(it); sel = null; saveSettings(); tray(); }), pill('done', () => pick(null)));
  }
  B.hidden = false; T.replaceChildren(...['us', ...Object.keys(THINGS), 'scenery'].map(k => pill(k, () => { tab = k; B.scrollLeft = 0; tray(); }, k === tab))); T.scrollLeft = at;
  const tile = (n, name, fn, wide) => { const b = el('button', { className: wide ? 'wide' : '', onclick: fn }, el('img', { src: wide ? n : src(n), alt: '' })); b.setAttribute('aria-label', name); return b; };
  if (tab === 'us') return B.replaceChildren(pill('change our emoji or how we look', () => pickUs((pose, who) => { asked = [pose, who]; open(''); live('emoji'); })), ...Object.keys(ASK).map(k => pill(ASK[k], () => { open(''); live(k); })));
  if (tab === 'scenery') return B.replaceChildren(...Object.keys(SCENES).map(k => { const b = tile(`art/garden/far-${k}.webp`, SCENES[k], () => { garden().scene = k; saveSettings(); scenery(); sky(); tray(); }, true); b.setAttribute('aria-pressed', garden().scene === k); return b; }));
  B.replaceChildren(...Object.keys(THINGS[tab]).map(n => tile(n, 'Add ' + THINGS[tab][n][0], () => {
    if (garden().items.length >= MOST) return toast('The garden is full. Put something away first');
    const it = { n, x: .35 + Math.random() * .3, y: .2 + Math.random() * .15, k: 1, f: false }; garden().items.push(it); mount(it); saveSettings(); pick(it);
  })));
}

/* feeding */
let eater = 1;
function table() {
  q('.gsay').textContent = mood(eater); q('.gwho').replaceChildren(...S.us.map((u, i) => pill('feed ' + u.name, () => { eater = i; table(); }, i === eater)));
  const food = s => { const im = el('img', { alt: '' }), b = el('button', { className: taking ? 'off_' : '', onclick: () => { if (!taking) return eat(s, b); S.menu.splice(S.menu.indexOf(s), 1); saveSettings(); taking = taking && S.menu.length > 0; table(); } }, im); picSrc(s).then(u => { if (u) im.src = u; else b.remove(); }); b.setAttribute('aria-label', taking ? 'Take this off the menu' : s.startsWith('s:') ? 'Feed ' + s.slice(2).replace('-', ' ') : 'Feed your own food'); return b; };
  const B = q('.gfood .gthings'), at = B.scrollLeft, add = el('button', { className: 'add', textContent: '+ our own food', onclick: () => pickPicture(s => { if (!S.menu.includes(s) && !FOOD.includes(s)) S.menu.push(s); S.menu = cleanMenu(S.menu); saveSettings(); table(); }, false, true) });
  B.replaceChildren(...(taking ? S.menu : [...S.menu, ...FOOD]).map(food), add, ...(S.menu.length ? [pill(taking ? 'done' : 'take one off', () => { taking = !taking; table(); })] : [])); B.scrollLeft = at;
}
async function eat(s, from) {
  const who = eater, one = A[who], other = A[1 - who], was = size(who), n = tummy(S.fed[who]); S.fed[who] = { at: Date.now(), n: Math.min(10, n + (n <= -1 ? 1.5 : 1)) }; saveSettings(); // counted straight away, so it stays even if she closes the app now
  stop(); G.querySelectorAll('.bite').forEach(b => b.remove());
  const r = from.getBoundingClientRect(), g = G.getBoundingClientRect(), im = el('img', { className: 'bite', src: from.querySelector('img').src, alt: '' }), k = far(one.y), mx = X(one.x), my = Y(one.y) - 51 * k, at = (x, y, z) => `translate(${x}px,${y}px) scale(${z})`; G.append(im);
  try {
    if (PAIR.on) apart(); pose(one, 'eat'); size(1 - who) === -2 ? pose(other, 'starve', 'me too!') : pose(other, 'love');
    const fly = im.animate([{ transform: at(r.left - g.left + r.width / 2, r.top - g.top + r.height / 2, 1.2) }, { transform: at((r.left - g.left + mx) / 2, my - 70, 1.3), offset: .5 }, { transform: at(mx, my, .8) }], { duration: isCalm() ? 1 : 520, easing: 'ease-in-out', fill: 'forwards' });
    await hold(.55); fly.commitStyles?.(); fly.cancel();
    for (const z of [.6, .4, .2]) { im.style.transform = at(mx + (z * 20 - 8), my, z); crumbs(mx, my); await hold(.42); }
    im.remove(); const now = size(who); if (!q('.gfood').hidden) q('.gsay').textContent = mood(eater);
    const [p, say] = now === 2 ? ['burp', 'BUUURP'] : now === -2 ? ['starve', 'more!'] : was < 0 ? ['love', 'thank you'] : now > was ? ['jump', 'oops'] : [['jump', 'yum!'], ['laugh', 'so good'], ['love', 'nom nom']][Math.floor(Math.random() * 3)];
    pose(one, p, say); hearts(one.el, 6); await hold(2.6); q('.gfood').hidden ? begin() : live('dinner');
  } catch (e) { im.remove(); if (e !== OVER) throw e; }
}

/* the two of them. Each act is a little story: walk somewhere, do something, and wander off again. */
const OVER = Symbol('over'), A = [{ who: 0, x: .4, y: .56 }, { who: 1, x: .56, y: .56 }], PAIR = { who: 2, x: .5, y: .56, on: false };
let waits = [], asked = ['wave', 2], before = '';
const hold = s => new Promise((ok, no) => waits.push({ t: s, ok, no }));
const reach = (a, s = 9) => new Promise((ok, no) => waits.push({ t: s, a, ok, no }));
function stop() { const w = waits; waits = []; for (const a of A) a.to = null; w.forEach(x => x.no(OVER)); }
function pose(a, name, say = '') {
  const key = [name, say, sizes()].join(); if (a.now !== key) { a.now = key; a.el.innerHTML = chibi(name, a.who, S.us, say, sizes()); a.el.style.setProperty('--d', 0); }
  if (a !== PAIR) a.el.hidden = false; stand(a);
}
function stand(a) { const y = Y(a.y); a.el.style.transform = `translate(${X(a.x)}px,${y}px) scale(${far(a.y)})`; a.el.style.zIndex = Math.round(y) + (a.who === 0 ? 1 : 0); }
const HALF = y => 33.3 * far(y) / W(); // how far each of them stands from the middle when they are together
function together(name, say = '') { PAIR.on = true; PAIR.x = (A[0].x + A[1].x) / 2; PAIR.y = A[0].y; pose(PAIR, name, say); PAIR.el.hidden = false; A.forEach(a => { a.el.hidden = true; }); }
function apart() { PAIR.on = false; PAIR.el.hidden = true; A[0].x = PAIR.x - HALF(PAIR.y); A[1].x = PAIR.x + HALF(PAIR.y); A[0].y = A[1].y = PAIR.y; A.forEach(a => pose(a, 'stand')); }
const ponds = () => garden().items.filter(i => i.n === 'pond').map(i => { const w = 98 * i.k * far(i.y); return { x: X(i.x), y: Y(i.y) - w * .46, a: w + 16, b: w * .46 + 14 }; });
const wet = (x, y, p) => Math.hypot((x - p.x) / p.a, (y - p.y) / p.b);
function spot(a = .14, b = .86, c = .22, d = .84) { for (let i = 0; i < 30; i++) { const s = { x: a + Math.random() * (b - a), y: c + Math.random() * (d - c) }; if (ponds().every(p => wet(X(s.x), Y(s.y), p) > 1.25)) return s; } return { x: .3, y: .7 }; }
const PACE = { '-2': 20, '-1': 36, 0: 46, 1: 38, 2: 26 };
function walk(a, to, how = 'walk', pace) { pose(a, how); a.to = to; a.v = pace ?? PACE[size(a.who)]; return reach(a, how === 'walk' ? 12 : 5); }
// Somewhere nothing stands in front of them.
function clearing() { for (let i = 0; i < 40; i++) { const s = spot(.28, .72, .3, .8); if (!garden().items.some(t => ALL[t.n][2] !== 'flat' && Math.abs(t.x - s.x) < .24 + ALL[t.n][1] * t.k / 900 && t.y > s.y - .03 && t.y < s.y + ALL[t.n][1] * t.k / 420)) return s; } return spot(.3, .7, .36, .8); }
async function meet() { const s = clearing(), h = HALF(s.y); await Promise.all([walk(A[0], { x: s.x - h, y: s.y }), walk(A[1], { x: s.x + h, y: s.y })]); A[0].x = s.x - h; A[1].x = s.x + h; A[0].y = A[1].y = s.y; }
async function pairUp(name, secs, say) { await meet(); together(name, say); await hold(secs); apart(); }
const pickOne = l => l[Math.floor(Math.random() * l.length)];
const ACTS = {
  roam: () => Promise.all(A.map(async (a, i) => { for (let n = 0; n < 2; n++) { if (i) await hold(.4 + Math.random()); await walk(a, spot()); const p = pickOne(['stand', 'stand', 'wave', 'love', ...(size(a.who) === 2 ? ['burp', 'fart'] : [])]); pose(a, size(a.who) === -1 ? 'pout' : p); await hold(1.6 + Math.random() * 2.4); } })),
  peek: () => pairUp('peek', 9.6),
  gaze: async () => { await meet(); together('gaze'); for (let i = 0; i < 4; i++) { await hold(4.5); if (night > .6 && garden().weather === 'clear') bits.push({ k: 'shoot', x: W() * (.3 + Math.random() * .5), y: 40 + Math.random() * 70, s: 1, t: 0, life: 1.1 }); } apart(); },
  // While the food is out they stand just above it, waiting.
  dinner: async () => { const y = within((q('.gfood').offsetTop - 30 - top0) / deep(), .02, .8, .3); await Promise.all(A.map((a, i) => walk(a, { x: .36 + i * .28, y }, 'walk', 130))); for (const a of A) pose(a, ...({ '-2': ['starve', 'feed me'], '-1': ['pout', 'hungry'] }[size(a.who)] ?? ['stand'])); await hold(3600); },
  hug: () => pairUp('hug', 20),
  tickle: async () => { await meet(); together('tickle'); await hold(4.5); together('tickled'); await hold(4.5); together('hug'); await hold(2.4); apart(); },
  tag: async () => {
    if (isCalm()) return pairUp('lean', 12);
    let [r, c] = Math.random() < .5 ? A : [A[1], A[0]];
    for (let n = 0; n < 3; n++) {
      const fast = a => size(a.who) === 2 ? 118 : 150; pose(c, 'jump', "you're it!"); pose(r, 'stand'); await hold(.9);
      const run = (async () => { for (let i = 0; i < 3; i++) await walk(r, spot(.12, .88, .3, .84), 'run', fast(r)); pose(r, 'laugh'); })(); run.catch(() => {});
      await hold(.7); pose(c, 'chase'); c.to = r; c.v = fast(c) * .86; await Promise.all([run, reach(c, 16)]);
      pose(c, 'jump', 'got you!'); pose(r, 'laugh', 'aaah'); hearts(r.el, 4); await hold(1.7); [r, c] = [c, r];
    }
  },
  emoji: async () => { const [p, who] = asked, say = POSES[p].say; if (POSES[p].two) return pairUp(p, 14, say); pose(A[who], p, say); pose(A[1 - who], 'stand'); await hold(12); },
  // Nobody fed them. If only one is starving, the other keeps walking over to see if they are all right.
  starve: async () => { if (size(0) === size(1)) return pairUp('starving', 14, 'feed us'); const [thin, pal] = size(1) === -2 ? [A[1], A[0]] : A; pose(thin, 'starve', 'feed me'); await walk(pal, { x: thin.x + (thin.x > .5 ? -.24 : .24), y: thin.y }); pose(pal, 'cry', 'oh no'); await hold(6); pose(pal, 'stand'); await walk(thin, { x: within(thin.x + Math.random() * .3 - .15, .2, .8, .5), y: thin.y }); },
};
const ASK = { hug: 'a long hug', tickle: 'tickle', tag: 'play tag', gaze: 'lie down and look at the sky', peek: 'look at the floor', roam: 'just wander' };
function next() {
  if (sizes().includes(-2)) return 'starve';
  if (before !== 'roam') return 'roam';
  const dry = garden().weather !== 'rain'; return pickOne(['peek', 'tickle', 'hug', ...(isCalm() ? [] : ['tag']), ...(dry ? night > .6 ? ['gaze', 'gaze', 'gaze'] : ['gaze'] : [])].filter(a => a !== lastAct));
}
let lastAct = '';
const begin = () => live(sizes().includes(-2) ? 'starve' : 'roam');
async function live(first) {
  stop(); if (PAIR.on) apart(); PAIR.el.hidden = true; q('.gtag').hidden = true;
  try { for (let a = first; playing; a = next()) { before = a; if (a !== 'roam') lastAct = a; await ACTS[a](); } } catch (e) { if (e !== OVER) { console.error(e); } }
}
function step(dt) {
  for (const a of A) {
    if (!a.to) continue; const t = a.to, dx = X(t.x) - X(a.x), dy = Y(t.y) - Y(a.y), l = Math.hypot(dx, dy), by = a.v * dt;
    if (l <= (t.el ? 46 * far(a.y) : by) || isCalm()) { if (!t.el) { a.x = t.x; a.y = t.y; } a.to = null; } else {
      let x = X(a.x) + dx / l * by, y = Y(a.y) + dy / l * by; const d = Math.abs(dx) < 6 ? 0 : dx > 0 ? 1 : -1; a.el.style.setProperty('--d', d); a.el.classList.toggle('left', d < 0);
      for (const p of ponds()) { const w = wet(x, y, p); if (w < 1) { x = p.x + (x - p.x) / (w || 1) - (y - p.y) * .02; y = p.y + (y - p.y) / (w || 1) + (x - p.x) * .02; } } // round the pond, not through it
      a.x = x / W(); a.y = (y - top0) / deep();
    }
    stand(a);
  }
  const done = waits.filter(w => (w.t -= dt) <= 0 || (w.a && !w.a.to)); if (done.length) { waits = waits.filter(w => !done.includes(w)); for (const w of done) { if (w.a) w.a.to = null; w.ok(); } }
}

/* the sky. For each hour: top, middle and low colours, the light that falls on everything, and how much it is night */
const DAY = [[0, 0x232a58, 0x3c4480, 0x7672ae, 0x6870ac, 1], [5, 0x2a3164, 0x4b4f8e, 0x8a7fb6, 0x7076b0, 1], [6.5, 0x8f9fd8, 0xf6c5cf, 0xfde0c4, 0xf0dce2, .3], [8.5, 0xa4d2ef, 0xcde8f5, 0xf9f3e4, 0xffffff, 0], [16, 0xa4d2ef, 0xcde8f5, 0xf9f3e4, 0xffffff, 0], [18.2, 0x9fa8dc, 0xf7b9b4, 0xfddcae, 0xffebe0, .15], [19.7, 0x5a5f9e, 0xb98cb8, 0xf3b3a8, 0xbaa4ce, .65], [21.2, 0x232a58, 0x3c4480, 0x7672ae, 0x6870ac, 1], [24, 0x232a58, 0x3c4480, 0x7672ae, 0x6870ac, 1]];
const rgb = n => [n >> 16, n >> 8 & 255, n & 255], mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), css = a => `rgb(${a.map(v => Math.round(Math.max(0, Math.min(255, v)))).join()})`, arc = t => Math.sin(Math.max(0, Math.min(1, t)) * Math.PI);
const clock = () => { const d = new Date(); return hour ?? d.getHours() + d.getMinutes() / 60; }, PART = h => h < 5 || h >= 21 ? 'night' : h < 8 ? 'early morning' : h < 12 ? 'morning' : h < 16.5 ? 'afternoon' : h < 19 ? 'sunset' : 'evening';
function sky() {
  const { weather, scene } = garden(), h = clock(), i = Math.max(1, DAY.findIndex(d => d[0] >= h)), a = DAY[i - 1], b = DAY[i], t = (h - a[0]) / (b[0] - a[0]), grey = { clear: 0, cloudy: .42, rain: .62 }[weather]; night = a[5] + (b[5] - a[5]) * t;
  const haze = mix([206, 217, 230], [66, 72, 116], night), light = mix(mix(rgb(a[4]), rgb(b[4]), t), mix([228, 234, 244], [98, 106, 164], night), grey * .8), col = k => mix(mix(rgb(a[k]), rgb(b[k]), t), haze, grey).map((v, j) => v / (light[j] / 255)); // the light is laid over the sky too, so take it out first
  q('.sky').style.background = `linear-gradient(${css(col(1))},${css(col(2))} 26%,${css(col(3))} 48%)`; q('.tint').style.background = css(light); G.style.setProperty('--n', night.toFixed(2)); G.classList.toggle('dark', night > .3);
  const p = (h - 5.6) / 13.8, m = ((h + 24 - 18.8) % 24) / 11.6;
  q('.sun').style.cssText = `left:${(.3 + p * .66) * W()}px;top:${top0 * (.95 - arc(p) * .62)}px;opacity:${p > 0 && p < 1 ? 1 - grey : 0}`; q('.moon').style.cssText = `left:${(.45 + m * .45) * W()}px;top:${top0 * (.72 - arc(m) * .4)}px;opacity:${(1 - grey) * Math.max(0, Math.min(1, (arc(m) - .3) * 4))}`;
  G.querySelectorAll('.twink').forEach(s => { s.style.visibility = grey ? 'hidden' : ''; }); G.querySelectorAll('.cl').forEach((c, i) => { c.style.opacity = i < 2 ? .85 : grey ? .9 : 0; });
  const wet_ = scene === 'snow' ? 'soft snow' : 'gentle rain', NAME = { clear: 'clear skies', cloudy: 'cloudy', rain: wet_ };
  q('.gname span').textContent = `${PART(h)}, ${NAME[weather]}`; q('.gair b').textContent = PART(h); q('.gair input').value = h; q('.glive').setAttribute('aria-pressed', hour === null);
  q('.gweather').replaceChildren(...Object.keys(NAME).map(k => pill(NAME[k], () => { garden().weather = k; saveSettings(); sky(); }, weather === k)));
}

/* the air: fireflies, butterflies, petals, rain, snow and hearts. Slow and few. */
let bits = [], last = 0, frame = 0, minute = 0;
const R = (a, b) => a + Math.random() * (b - a);
function hearts(d, n = 5) { if (isCalm()) return; const r = d.getBoundingClientRect(), o = G.getBoundingClientRect(); for (let i = 0; i < n; i++) bits.push({ k: 'heart', x: r.left - o.left + r.width * R(.25, .75), y: r.top - o.top + r.height * .25, vx: R(-10, 10), vy: R(-46, -26), s: R(4, 7), t: -i * .12, life: 1.8, c: ['#ee7d98', '#f4a3b6', '#fbd3dc'][i % 3] }); }
function crumbs(x, y) { if (!isCalm()) for (let i = 0; i < 4; i++) bits.push({ k: 'crumb', x, y, vx: R(-40, 40), vy: R(-60, -20), s: R(1.4, 2.8), t: 0, life: .6, c: '#c98f5a' }); }
const DRAW = {
  fly(g, b, dt) { b.x += Math.sin(b.t * .7 + b.p) * 14 * dt; b.y += Math.cos(b.t * .5 + b.p) * 12 * dt; const a = Math.max(0, Math.sin(b.t * 1.3 + b.p)) * Math.max(0, Math.min(1, b.t, b.life - b.t)), q = g.createRadialGradient(b.x, b.y, 0, b.x, b.y, 11 * b.s); q.addColorStop(0, `rgba(255,246,190,${a})`); q.addColorStop(.25, `rgba(255,228,130,${a * .55})`); q.addColorStop(1, 'rgba(255,228,130,0)'); g.fillStyle = q; g.fillRect(b.x - 16, b.y - 16, 32, 32); },
  wing(g, b, dt) { b.x += Math.sin(b.t * .5 + b.p) * 26 * dt; b.y += Math.cos(b.t * .8 + b.p) * 18 * dt; g.translate(b.x, b.y); g.rotate(Math.sin(b.t + b.p) * .4); g.scale(b.s, b.s); g.fillStyle = b.c; const f = .35 + .65 * Math.abs(Math.sin(b.t * 5)); for (const m of [-1, 1]) { g.save(); g.scale(m * f, 1); g.beginPath(); g.ellipse(5, -3, 5.5, 4.5, -.5, 0, 7); g.ellipse(4, 4, 3.8, 3.2, .5, 0, 7); g.fill(); g.restore(); } g.fillStyle = '#7b5a4c'; g.fillRect(-.7, -5, 1.4, 11); },
  petal(g, b, dt) { b.y += 24 * b.s * dt; b.x += Math.sin(b.t + b.p) * 20 * dt; g.translate(b.x, b.y); g.rotate(b.t + b.p); g.globalAlpha = .85; g.fillStyle = '#f9c3d0'; g.beginPath(); g.ellipse(0, 0, 5 * b.s, 3 * b.s, 0, 0, 7); g.fill(); },
  flake(g, b, dt) { b.y += 22 * b.s * dt; b.x += Math.sin(b.t * .8 + b.p) * 12 * dt; g.globalAlpha = .85; g.fillStyle = '#fff'; g.beginPath(); g.arc(b.x, b.y, 2.4 * b.s, 0, 7); g.fill(); },
  drop(g, b, dt) { if (b.y < b.end) { b.y += 300 * b.s * dt; b.x -= 24 * dt; g.strokeStyle = night > .5 ? '#c9d6ff66' : '#7fa3cc77'; g.lineWidth = 1.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(b.x, b.y); g.lineTo(b.x + 1.2, b.y - 13 * b.s); g.stroke(); return; } b.w = (b.w ?? 0) + dt; g.strokeStyle = `rgba(255,255,255,${Math.max(0, .6 - b.w)})`; g.lineWidth = 1.2; g.beginPath(); g.ellipse(b.x, b.y, 3 + b.w * 16, 1.2 + b.w * 6, 0, 0, 7); g.stroke(); if (b.w > .55) b.gone = true; },
  shoot(g, b) { const k = b.t / b.life, x = b.x - k * 170, y = b.y + k * 60, q = g.createLinearGradient(x, y, x + 62, y - 22); g.globalAlpha = Math.sin(k * Math.PI); q.addColorStop(0, '#fff'); q.addColorStop(1, '#fff0'); g.strokeStyle = q; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 62, y - 22); g.stroke(); },
  crumb(g, b, dt) { b.vy += 260 * dt; b.x += b.vx * dt; b.y += b.vy * dt; g.fillStyle = b.c; g.beginPath(); g.arc(b.x, b.y, b.s, 0, 7); g.fill(); },
  heart(g, b, dt) { b.x += b.vx * dt; b.y += b.vy * dt; const s = b.s; g.translate(b.x, b.y); g.globalAlpha = Math.max(0, Math.min(1, b.t * 6, (b.life - b.t) * 2)); g.fillStyle = b.c; g.beginPath(); g.moveTo(0, s); g.bezierCurveTo(-s * 1.5, 0, -s * 1.3, -s, -s * .65, -s * 1.1); g.bezierCurveTo(-s * .3, -s * 1.1, -s * .1, -s, 0, -s * .6); g.bezierCurveTo(s * .1, -s, s * .3, -s * 1.1, s * .65, -s * 1.1); g.bezierCurveTo(s * 1.3, -s, s * 1.5, 0, 0, s); g.fill(); },
};
function tick(now) {
  frame = requestAnimationFrame(tick); if (now - last < 30) return; const dt = Math.min(.06, (now - last) / 1000); last = now; step(dt);
  if ((minute += dt) > 60) { minute = 0; if (hour === null) sky(); }
  if (isCalm()) return;
  const cv = q('.air'), g = cv.getContext('2d'), w = cv.clientWidth, h = cv.clientHeight, k = Math.min(2, devicePixelRatio || 1), cw = Math.round(w * k), ch = Math.round(h * k); if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
  const rain = garden().weather === 'rain', snow = garden().scene === 'snow', want = { fly: night > .6 && !rain && !snow ? 14 : 0, wing: night < .4 && !rain && !snow ? 3 : 0, petal: garden().scene === 'blossom' ? 9 : 0, drop: rain && !snow ? 46 : 0, flake: snow ? rain ? 60 : 14 : 0 };
  for (const n in want) { const have = bits.filter(b => b.k === n); if (have.length < want[n] && Math.random() < .35) bits.push({ k: n, x: R(0, w), y: n === 'fly' || n === 'wing' ? R(top0, h - 80) : -10, end: R(top0, h), s: R(.7, 1.3), t: 0, p: R(0, 6), life: n === 'fly' ? R(7, 14) : 60, c: pickOne(['#f7b8c8', '#d3c3ec', '#fbdf8c']) }); if (have.length > want[n]) have[0].gone = true; }
  g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h);
  for (const b of bits) if ((b.t += dt) >= 0 && b.t < b.life) { g.save(); DRAW[b.k](g, b, dt); g.restore(); }
  bits = bits.filter(b => !b.gone && b.t < b.life && b.y < h + 20);
}
