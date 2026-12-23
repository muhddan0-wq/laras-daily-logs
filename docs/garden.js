// Our garden and our house: two places to decorate, with the two of them and Spot living there. The sky follows the real time of day.
// Any house in the garden is a door to the same home. Through its window is the garden itself, only smaller.
// Her garden, her house, the food on the menu and how well fed they are are kept in the settings, so they are in every backup.
import { S, el, pill, pop, sewn, soon, toast, picSrc, saveSettings, pickPicture, pickUs, showPage, showList, pagesNow, go } from './app.js';
import { chibi, POSES } from './chibi.js';
import { isCalm } from './fx.js';
import { THINGS, ROOM, INDOORS, ALL, SCENES, WALLS, FLOORS, FOOD, TREATS, MOST, within, cleanMenu, tummy, sizeOf, slimmer } from './kept.js';
import { SHOWS } from './shows.js';
import { waiting, readLetter, NAMES } from './letters.js';

const STICKER = ['bunny', 'frog', 'snail', 'mochi', 'mushroom', 'bee'], src = n => STICKER.includes(n) ? `art/stickers/${n}.webp` : `art/${Object.hasOwn(INDOORS, n) || TREATS.includes(n) ? 'house' : 'garden'}/${n}.webp`;
/* how well fed: one of them, or both */
const size = who => sizeOf(tummy(S.fed[who]));
export const sizes = () => [size(0), size(1)];

const MOOD = { '-2': n => `${n} is starving, very dramatically`, '-1': n => `${n} is a bit hungry`, 0: n => `${n} is happy`, 1: n => `${n} is getting round`, 2: n => `${n} is a ball now. Maybe stop?` };
const mood = who => MOOD[size(who)](S.us[who].name);
const BOTH = { '-2': 'we are both starving, very dramatically', '-1': 'we are both a bit hungry', 1: 'we are both getting round', 2: 'we are both balls now' };
// The line on the way in: whoever needs it most.
export const news = () => { const [a, b] = sizes(); return a === b ? BOTH[a] ?? 'come and see us' : mood(a && (!b || a < b) ? 0 : 1); };

let place = 'garden', view = null; // view: where the window is, and which part of the garden it shows
let G, q, H, top0, sel = null, tab = '', part = 'us', hour = null, tagT, editing = false, taking = false, playing = false, night = 0;
const FLAT = ['flat', 'nest', 'bowl'], nodes = new Map(), W = () => G.clientWidth, deep = () => H - top0 - 40, X = x => x * W(), Y = y => top0 + y * deep(), far = y => .6 + .5 * y;
const garden = () => S.garden, inside = () => place === 'house', here = () => inside() ? S.home : S.garden, indoors = it => Object.hasOwn(INDOORS, it.n), stage = home => q(home ? '.room .items' : '.outside .items');

function build() {
  G = document.querySelector('#garden'); q = s => G.querySelector(s);
  const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  G.innerHTML = `<div class="outside"><div class="sky"></div><div class="sun"></div><div class="clouds"></div><img class="far" alt=""><img class="ground" alt=""><div class="items"></div>
    <div class="tint"></div><div class="glow"><div class="moon"></div></div></div>
    <div class="room" hidden><img class="wall" alt=""><img class="floor" alt=""><canvas class="breeze" aria-hidden="true"></canvas><img class="frame" src="art/house/window.webp" alt=""><div class="items"></div></div><div class="rtint" hidden></div><div class="rglow" hidden></div><canvas class="air" aria-hidden="true"></canvas>
    <button class="ico gback" aria-label="Back to all pages">${icon('M15 5l-7 7 7 7')}</button><div class="gname"><b></b><span></span></div><button class="gtag" hidden></button>
    <section class="gcard gtray" hidden aria-label="Decorate"><div class="strip gtabs"></div><div class="strip gthings"></div></section>
    <section class="gcard gfood" hidden aria-label="Feed"><div class="strip gwho"></div><p class="gsay" role="status"></p><div class="strip gthings"></div></section>
    <section class="gcard gair" hidden aria-label="Sky and weather"><div class="strip gweather"></div><label>peek at another time: <b></b><input type="range" min="0" max="24" step=".1"></label><div class="strip"><button class="pill glive">back to now</button></div></section>
    <section class="gcard gacts" hidden aria-label="What shall we do"><div class="glist"></div><div class="gparts"></div></section>
    <button class="corner gpen" aria-label="Decorate">${icon(ICON.gpen)}</button><button class="corner gfeed" aria-label="Feed us">${icon(ICON.gfeed)}</button><button class="corner gsky" aria-label="Sky and weather">${icon(ICON.gsky)}</button><button class="corner gact" aria-label="What shall we do">${icon(ICON.gact)}</button><div class="door"></div>`;
  sewn(q('.gback')).onclick = soon(() => inside() ? door('garden') : showList());
  for (const [b, card] of Object.entries(CARDS)) sewn(q(b)).onclick = soon(() => open(q(card).hidden ? card : ''));
  q('.gair input').oninput = e => { hour = +e.target.value; sky(); }; q('.glive').onclick = () => { hour = null; sky(); };
  [60, 128, 26, 92, 158, 4].forEach((top, i) => { const c = el('img', { className: 'cl', src: 'art/garden/cloud.webp', alt: '' }); c.style.cssText = `top:${top}px;width:${[150, 112, 190, 170, 140, 160][i]}px;animation-duration:${[120, 160, 140, 110, 180, 150][i]}s;animation-delay:${-[30, 110, 80, 14, 60, 130][i]}s`; q('.clouds').append(c); });
  for (let i = 0; i < 38; i++) { const s = el('div', { className: 'twink' }); s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 18}%;scale:${.4 + Math.random() * .8};animation-delay:${-Math.random() * 6}s`; q('.glow').prepend(s); }
  for (const a of ALL3) { a.el = el('div', { className: 'actor' + (a === PAIR ? ' both' : a === C ? ' puss' : '') }); a.el.onclick = () => { if (editing) open('.gacts'); else if (!q('.gfood').hidden && a !== PAIR) { eater = a.who; table(); } else if (a === C) pester(); else if (giving) live('take'); else hearts(a.el); }; stage().append(a.el); }
  G.addEventListener('click', e => { if (!q('.gacts').hidden && !e.target.closest('.gacts,.corner')) open(''); }, true); // tapping anywhere else puts the menu away
  addEventListener('resize', () => playing && layout());
  pop.addEventListener('close', () => { if (playing) { for (const a of ALL3) a.now = ''; live(before || 'roam'); } }); // she may have changed how they look
}
const ICON = { gact: 'M12 20C6 16 3.500 12.500 3.500 9A4.300 4.300 0 0112 7.500 4.300 4.300 0 0120.500 9C20.500 12.500 18 16 12 20z', gpen: 'M4 20l1-5L16 4l4 4L9 19zM13 7l4 4', gfeed: 'M3 12h18a9 8 0 01-5 7H8a9 8 0 01-5-7zM9 8q-2-2 0-4M14 8q-2-2 0-4', gsky: 'M7 18a4 4 0 010-8 5.5 5.5 0 0110.5-1.5A4.700 4.700 0 0117.500 18zM12 2v2M4.500 5l1.500 1.500' };
const CARDS = { '.gpen': '.gtray', '.gfeed': '.gfood', '.gsky': '.gair', '.gact': '.gacts' };

export function openGarden(first, to = 'garden') {
  if (!G) build();
  for (const f of S.fed) if (!f.at) { f.at = Date.now(); saveSettings(); }
  hour = null; go('garden'); playing = true;
  for (const it of [...nodes.keys()]) unmount(it);
  scenery(); move(to); if (first) live(first); last = performance.now(); cancelAnimationFrame(frame); frame = requestAnimationFrame(tick);
  const home = garden().items.find(i => Object.hasOwn(THINGS.homes, i.n)); if (home && !S.home.been && !waiting()) setTimeout(() => playing && !inside() && !editing && tag(nodes.get(home), 'our house', 'tap it to go in', () => door('house', nodes.get(home))), 900);
}
// Back to wherever the letter was handed over, and a letter that comes in while she is already there.
export const backHere = first => openGarden(first, place);
export const delivery = () => { if (playing && !moving && Object.values(CARDS).every(c => q(c).hidden)) live('letter'); return playing; };
// Everyone goes to the other place: the garden or the house.
function move(to) {
  stop(); stop('cat'); place = to; tvOff(); sel = null; tab = '';
  for (const n of ['.room', '.rtint', '.rglow']) q(n).hidden = !inside(); G.classList.toggle('home', inside()); q('.gname b').textContent = inside() ? 'Our home' : 'Our garden'; q('.gback').setAttribute('aria-label', inside() ? 'Back to the garden' : 'Back to all pages');
  PAIR.on = false; PAIR.el.hidden = true; for (const a of ALL3) { a.now = ''; a.up = a.z = 0; stage(inside()).append(a.el); } const [x, y] = inside() ? [.72, .72] : [.48, .56]; Object.assign(A[0], { x: x - .08, y }); Object.assign(A[1], { x: x + .08, y }); Object.assign(C, inside() ? { x: .56, y: .47 } : { x: .3, y: .62 });
  if (inside() && !S.home.been) { S.home.been = true; saveSettings(); }
  layout(); open(''); entering = true; begin(); entering = false; cat('sit');
}
// Through a door: up to the house, a soft white moment, and there we are.
let moving = false;
async function door(to, d) {
  if (moving) return; moving = true; const v = q('.door'), o = q('.outside'), fade = (a, b, t, delay = 0) => v.animate([{ opacity: a }, { opacity: b }], { duration: isCalm() ? 160 : t, delay, fill: 'both' }).finished; let zoom;
  try {
    if (to === 'house') room();
    if (d && !isCalm()) { o.style.transformOrigin = `${d.offsetLeft}px ${d.offsetTop - d.offsetHeight * .2}px`; zoom = o.animate([{ transform: 'none' }, { transform: 'scale(2.4)' }], { duration: 640, easing: 'ease-in', fill: 'forwards' }); }
    await fade(0, 1, 420, d ? 220 : 0); if (to === 'house') await Promise.race([Promise.all(['.wall', '.floor', '.frame'].map(n => q(n).decode().catch(() => {}))), new Promise(ok => setTimeout(ok, 1500))]);
    zoom?.cancel(); o.style.transformOrigin = ''; if (playing) move(to); await fade(1, 0, 460);
  } finally { moving = false; }
}
export function leaveGarden() { if (!playing) return; playing = false; cancelAnimationFrame(frame); stop(); stop('cat'); tvOff(); bits = []; for (const a of ALL3) { a.el.replaceChildren(); a.now = ''; } }
function layout() {
  H = G.clientHeight; top0 = H * .37; const u = W() / 390;
  q('.far').style.top = top0 - 168 * u + 'px'; q('.ground').style.cssText = `top:${top0 - 14}px;height:${H - top0 + 20}px`;
  for (const it of [...garden().items, ...(inside() ? S.home.items : [])]) nodes.has(it) ? put(it) : mount(it);
  if (inside()) room(); peep(); sky();
}
const scenery = () => { q('.far').src = `art/garden/far-${garden().scene}.webp`; q('.ground').src = `art/garden/ground-${garden().scene}.webp`; };

const room = () => { q('.wall').src = `art/house/wall-${S.home.wall}.webp`; q('.floor').src = `art/house/floor-${S.home.floor}.webp`; q('.wall').style.top = top0 + 24 - W() * 380 / 390 + 'px'; q('.floor').style.cssText = `top:${top0 + 24}px;height:${H - top0 - 24}px`; };
// The window. The garden is not drawn again: the real one is shrunk and cut to the shape of the glass.
function peep() {
  const o = q('.outside'); if (!inside()) { o.style.cssText = ''; view = null; return; }
  const n = q('.gname'), y = Math.max(76, n.offsetTop + n.offsetHeight - 8), h = Math.min(200 * W() / 390, top0 + 4 - y), w = h * 260 / 220, x = W() * .4 - w / 2, px = x + w * 50 / 260, py = y + h * 14 / 220, pw = w * 160 / 260, ph = h * 176 / 220, s = pw / W() * 1.12, rw = pw / s, rh = ph / s, ox = (W() - rw) / 2, oy = top0 - rh * .44;
  q('.frame').style.cssText = `left:${x}px;top:${y}px;width:${w}px`; view = { s, x: px - ox * s, y: py - oy * s, ox, oy, rw, rh };
  o.style.cssText = `transform:translate(${view.x}px,${view.y}px) scale(${s});clip-path:inset(${oy}px ${W() - ox - rw}px ${H - oy - rh}px ${ox}px round 50% 50% 0 0/34% 34% 0 0)`;
}

/* things in their place: further away is smaller, except on the wall */
function put(it) {
  const d = nodes.get(it), [, wide, how, lamps] = ALL[it.n], hung = how === 'wall', size_ = hung ? it.k * top0 / 312 : far(it.y) * it.k, w = wide * size_, y = hung ? it.y * top0 : Y(it.y);
  d.style.cssText = `left:${X(it.x)}px;top:${y}px;width:${w}px;z-index:${hung ? 5 : FLAT.includes(how) ? 6 + Math.round(it.y * 20) : Math.round(y)}`; d.classList.toggle('flip', it.f);
  if (d.cover) d.cover.style.cssText = `left:${X(it.x)}px;top:${y}px;width:${w}px;z-index:${Math.round(y) + 5}`;
  d.lamps.forEach((m, i) => { const [a, b, r] = lamps[i], s = r * size_ * 2, h = d.offsetHeight; m.style.cssText = `left:${X(it.x) - w / 2 + (it.f ? 1 - a : a) * w - s / 2}px;top:${y - h + b * h - s / 2}px;width:${s}px;height:${s}px`; });
}
function mount(it) {
  const [name, , how, lamps] = ALL[it.n], a = el('img', { src: src(it.n), alt: '', draggable: false }), d = el('button', { className: 'it' }, a); d.setAttribute('aria-label', name);
  if (how === 'sway') { a.classList.add('sway'); a.style.animationDelay = -Math.random() * 6 + 's'; }
  nodes.set(it, d); d.lamps = (lamps ?? []).map(() => { const m = el('div', { className: 'lamp', hidden: it.on === false }); q(indoors(it) ? '.rglow' : '.glow').append(m); return m; });
  if (how === 'bed') { d.cover = el('img', { className: 'it quilt', src: `art/house/${it.n.replace('bed', 'cover')}.webp`, alt: '', hidden: true }); stage(true).append(d.cover); }
  if (how === 'tv') d.append(el('div', { className: 'telly', hidden: true })); a.onload = () => nodes.has(it) && put(it);
  const shift = (x, y) => { it.x = within(x, 0, 1, .5); it.y = within(y, 0, 1, .5); put(it); };
  d.onpointerdown = e => {
    if (!editing) return; e.preventDefault(); d.setPointerCapture(e.pointerId); pick(it); const x0 = e.clientX, y0 = e.clientY, { x, y } = it, tall = how === 'wall' ? top0 : deep();
    d.onpointermove = m => shift(x + (m.clientX - x0) / W(), y + (m.clientY - y0) / tall); d.onpointerup = d.onpointercancel = () => { d.onpointermove = null; saveSettings(); };
  };
  d.onkeydown = e => { const m = { ArrowLeft: [-.02, 0], ArrowRight: [.02, 0], ArrowUp: [0, -.02], ArrowDown: [0, .02] }[e.key]; if (!m || !editing) return; e.preventDefault(); shift(it.x + m[0], it.y + m[1]); saveSettings(); };
  d.onclick = () => {
    if (editing) return pick(it); if (Object.hasOwn(THINGS.homes, it.n)) return door('house', d); if (indoors(it)) return use(it, d);
    if (how === 'pal') { a.classList.remove('hop'); void d.offsetWidth; a.classList.add('hop'); hearts(d); } else if (Object.hasOwn(THINGS.flowers, it.n)) { hearts(d, 3); remember(it, d); }
  };
  stage(indoors(it)).append(d); put(it);
}
// Tapping something in the house uses it.
function use(it, d) {
  const how = ALL[it.n][2];
  if (d.lamps.length) { it.on = !it.on; d.lamps.forEach(m => { m.hidden = !it.on; }); saveSettings(); sky(); }
  else if (how === 'couch') live('sofa', it); else if (how === 'bed') live('sleep', it); else if (how === 'tv') tvOn === it ? turnOver() : live('tv', it);
  else if (how === 'nest') { hearts(d, 2); if (!C.busy) cat('nap', it); } else if (how === 'bowl') live('ice'); else { d.classList.remove('hop'); void d.offsetWidth; d.classList.add('hop'); }
}
function unmount(it) { const d = nodes.get(it); d.cover?.remove(); d.lamps.forEach(m => m.remove()); d.remove(); nodes.delete(it); }
// Every flower holds some of her pages. Tapping it again shows the next one, and tapping the label opens that page.
const turnOf = new Map();
async function remember(it, d) {
  const flowers = garden().items.filter(i => Object.hasOwn(THINGS.flowers, i.n)), at = flowers.indexOf(it), pages = (await pagesNow()).filter((_, i) => i % flowers.length === at); if (!playing || inside()) return;
  const n = turnOf.get(it) ?? 0, p = pages[n % (pages.length || 1)]; turnOf.set(it, n + 1);
  const date = p && new Date(p.created).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }), day = p && new Date(p.created).toLocaleDateString('en-GB', { weekday: 'long' });
  tag(d, p ? p.title || day : 'a little bud', p ? `${date}, tap to open` : 'waiting for a new page', () => p && showPage(p));
}
// A little label over something.
function tag(d, title, line, fn, stay) {
  const t = q('.gtag'); t.replaceChildren(el('b', { textContent: title }), line); t.onclick = fn; t.hidden = false;
  const r = d.getBoundingClientRect(), g = G.getBoundingClientRect(), half = t.offsetWidth / 2 + 8; t.style.left = Math.max(half, Math.min(g.width - half, r.left - g.left + r.width / 2)) + 'px'; t.style.top = Math.max(120, r.top - g.top - 6) + 'px';
  clearTimeout(tagT); if (!stay) tagT = setTimeout(() => { t.hidden = true; }, 4200);
}

/* the drawers */
function open(card) {
  editing = card === '.gtray'; taking = false; if (sel) nodes.get(sel)?.classList.remove('picked'); sel = null; q('.gtag').hidden = true;
  for (const [b, c] of Object.entries(CARDS)) { const on = c === card; q(c).hidden = !on; q(b).setAttribute('aria-expanded', on); q(b).querySelector('path').setAttribute('d', on ? 'M6 6l12 12M18 6L6 18' : ICON[b.slice(1)]); }
  if (editing) tray(); if (card === '.gacts') { acts(); if (before === 'roam') live('roam'); } // out from behind the menu
  if (card === '.gfood') { eater = size(0) < size(1) ? 0 : size(1) < size(0) ? 1 : eater; table(); live('dinner'); } else if (before === 'dinner' && playing) begin();
}
function pick(it) { nodes.get(sel)?.classList.remove('picked'); sel = it; nodes.get(it)?.classList.add('picked'); tray(); }
function tray() {
  const T = q('.gtabs'), B = q('.gtray .gthings'), at = T.scrollLeft;
  if (sel) {
    const it = sel, set = f => () => { f(); put(it); saveSettings(); }; B.hidden = true;
    return T.replaceChildren(pill('smaller', set(() => { it.k = Math.max(.5, it.k * .88); })), pill('bigger', set(() => { it.k = Math.min(1.8, it.k * 1.14); })), pill('turn round', set(() => { it.f = !it.f; })), pill('put away', () => { here().items.splice(here().items.indexOf(it), 1); unmount(it); sel = null; saveSettings(); sky(); tray(); }), pill('done', () => pick(null)));
  }
  const shop = inside() ? ROOM : THINGS, tabs = [...Object.keys(shop), ...(inside() ? ['walls', 'floors'] : ['scenery'])]; if (!tabs.includes(tab)) tab = tabs[0]; B.hidden = false; T.replaceChildren(...tabs.map(k => pill(k, () => { tab = k; B.scrollLeft = 0; tray(); }, k === tab))); T.scrollLeft = at;
  const tile = (n, name, fn, wide) => { const b = el('button', { className: wide ? 'wide' : '', onclick: fn }, el('img', { src: wide ? n : src(n), alt: '' })); b.setAttribute('aria-label', name); return b; };
  const paper = (part, set) => B.replaceChildren(...Object.keys(set).map(k => { const b = tile(`art/house/${part}-${k}.webp`, set[k], () => { S.home[part] = k; saveSettings(); room(); tray(); }, true); b.setAttribute('aria-pressed', S.home[part] === k); return b; }));
  if (tab === 'walls') return paper('wall', WALLS); if (tab === 'floors') return paper('floor', FLOORS);
  if (tab === 'scenery') return B.replaceChildren(...Object.keys(SCENES).map(k => { const b = tile(`art/garden/far-${k}.webp`, SCENES[k], () => { garden().scene = k; saveSettings(); scenery(); sky(); tray(); }, true); b.setAttribute('aria-pressed', garden().scene === k); return b; }));
  B.replaceChildren(...Object.keys(shop[tab]).map(n => tile(n, 'Add ' + shop[tab][n][0], () => {
    if (here().items.length >= MOST) return toast('There is no room left. Put something away first');
    const it = { n, x: .35 + Math.random() * .3, y: (ALL[n][2] === 'wall' ? .5 : .2) + Math.random() * .15, k: 1, f: false, ...(inside() && { on: true }) }; here().items.push(it); mount(it); saveSettings(); sky(); pick(it);
  })));
}

/* what they can do: a small see-through menu that opens upwards. It stays open, so she can watch one and try the next. */
function acts() {
  q('.glist').replaceChildren(...Object.keys(ASK[part]).filter(can).map(k => { const b = pill(ASK[part][k], () => live(k), k === before); b.dataset.act = k; return b; }),
    ...(part === 'us' ? [pill('all our emotes', () => pickUs((pose, who) => { asked = [pose, who]; open(''); live('emoji'); }))] : part === 'here' ? [pill(inside() ? 'go to the garden' : 'go in the house', () => { open(''); door(inside() ? 'garden' : 'house'); })] : []));
  q('.gparts').replaceChildren(...Object.entries({ us: 'us', spot: 'Spot', here: inside() ? 'at home' : 'outside' }).map(([k, name]) => pill(name, () => { part = k; acts(); }, k === part)));
}

/* feeding. Spot is always fat, so nothing about her is counted or saved: she just gets her treats. */
let eater = 1;
const eaters = () => [...S.us.map(u => u.name), 'Spot'], fed = w => w === 2 ? 'Spot is round and proud of it' : mood(w);
function table() {
  q('.gsay').textContent = fed(eater); q('.gwho').replaceChildren(...eaters().map((n, i) => pill('feed ' + n, () => { eater = i; table(); }, i === eater)));
  const food = s => { const im = el('img', { alt: '' }), b = el('button', { className: taking ? 'off_' : '', onclick: () => { if (!taking) return eat(s, b); S.menu.splice(S.menu.indexOf(s), 1); saveSettings(); taking = taking && S.menu.length > 0; table(); } }, im); picSrc(s).then(u => { if (u) im.src = u; else b.remove(); }); b.setAttribute('aria-label', taking ? 'Take this off the menu' : s.startsWith('s:') ? 'Feed ' + s.slice(2).replace('-', ' ') : 'Feed your own food'); return b; };
  const B = q('.gfood .gthings'), at = B.scrollLeft;
  if (eater === 2) { taking = false; return B.replaceChildren(...TREATS.map(n => { const b = el('button', { onclick: () => eat(n, b) }, el('img', { src: src(n), alt: '' })); b.setAttribute('aria-label', 'Feed Spot ' + n); return b; })); }
  const add = el('button', { className: 'add', textContent: '+ our own food', onclick: () => pickPicture(s => { if (!S.menu.includes(s) && !FOOD.includes(s)) S.menu.push(s); S.menu = cleanMenu(S.menu); saveSettings(); table(); }, false, true) });
  B.replaceChildren(...(taking ? S.menu : [...S.menu, ...FOOD]).map(food), add, ...(S.menu.length ? [pill(taking ? 'done' : 'take one off', () => { taking = !taking; table(); })] : [])); B.scrollLeft = at;
}
async function eat(s, from) {
  const pen = s === 's:ozempic', who = eater, puss = who === 2, one = puss ? C : A[who], was = puss ? 0 : size(who); if (!puss) { const n = tummy(S.fed[who]); S.fed[who] = { at: Date.now(), n: pen ? slimmer(n) : Math.min(10, n + (n <= -1 ? 1.5 : 1)) }; saveSettings(); } // counted straight away, so it stays even if she closes the app now
  stop(); G.querySelectorAll('.bite').forEach(b => b.remove());
  const r = from.getBoundingClientRect(), g = G.getBoundingClientRect(), im = el('img', { className: 'bite', src: from.querySelector('img').src, alt: '' }), k = far(one.y), mx = X(one.x) - (puss ? 6 * k : 0), my = Y(one.y) - one.up - (puss ? 34 : pen ? 22 : 51) * k, at = (x, y, z) => `translate(${x}px,${y}px) scale(${z})`; G.append(im);
  try {
    await withSpot(async () => {
      if (PAIR.on) apart(); if (!pen) pose(one, puss ? 'cateat' : 'eat'); if (puss) A.forEach(a => pose(a, 'love', '')); else { const other = A[1 - who]; size(1 - who) === -2 ? pose(other, 'starve', 'me too!') : pose(other, 'love'); pose(C, 'catsit', ''); }
      const fly = im.animate([{ transform: at(r.left - g.left + r.width / 2, r.top - g.top + r.height / 2, 1.2) }, { transform: at((r.left - g.left + mx) / 2, my - 70, 1.3), offset: .5 }, { transform: at(mx, my, .8) }], { duration: isCalm() ? 1 : 520, easing: 'ease-in-out', fill: 'forwards' });
      await hold(.55); fly.commitStyles?.(); fly.cancel();
      if (pen) { im.style.transform = at(mx + 24 * k, my, .8); await hold(.35); pose(one, 'gasp', 'ooh!'); await hold(1.3); } else for (const z of [.6, .4, .2]) { im.style.transform = at(mx + (z * 20 - 8), my, z); crumbs(mx, my); await hold(.42); }
      im.remove(); const now = puss ? 0 : size(who); if (!q('.gfood').hidden) q('.gsay').textContent = fed(eater);
      if (puss) pose(C, ...(s === 'ice' ? ['catice'] : pickOne([['catmew', 'mrrp!'], ['catrub'], ['catmeh', 'more.']])));
      else if (pen) pose(one, ...(now < was ? ['jump', now > 0 ? 'getting there!' : now ? 'so skinny!' : 'skinny again!'] : now === -2 ? ['starve', 'food please'] : ['love', 'already skinny']));
      else pose(one, ...(now === 2 ? ['burp', 'BUUURP'] : now === -2 ? ['starve', 'more!'] : was < 0 ? ['love', 'thank you'] : now > was ? ['jump', 'oops'] : pickOne([['jump', 'yum!'], ['laugh', 'so good'], ['love', 'nom nom']])));
      hearts(one.el, 6); await hold(puss ? 3.6 : 2.6);
    })(); q('.gfood').hidden ? begin() : live('dinner');
  } catch (e) { im.remove(); if (e !== OVER) throw e; }
}

/* the two of them and Spot. Each act is a little story: walk somewhere, do something, and wander off again. */
const OVER = Symbol('over'), A = [{ who: 0, x: .4, y: .56, up: 0, z: 0 }, { who: 1, x: .56, y: .56, up: 0, z: 0 }], PAIR = { who: 2, x: .5, y: .56, up: 0, z: 0, on: false };
// Spot lives her own life (cat, below) until an act needs her: then `busy` is set, and she waits with the others instead.
const C = { who: 3, x: .3, y: .62, up: 0, z: 0, busy: false }, ALL3 = [...A, PAIR, C];
let waits = [], asked = ['wave', 2], before = '';
const hold = (s, g = 'us') => new Promise((ok, no) => waits.push({ t: s, g, ok, no }));
const reach = (a, s = 9, g = 'us') => new Promise((ok, no) => waits.push({ t: s, a, g, ok, no }));
function stop(g = 'us') { const w = waits.filter(x => x.g === g); waits = waits.filter(x => x.g !== g); for (const a of g === 'cat' ? [C] : C.busy ? [...A, C] : A) a.to = null; w.forEach(x => x.no(OVER)); }
const withSpot = act => async (...x) => { stop('cat'); const me = C.busy = Symbol(); try { await act(...x); } finally { if (C.busy === me) { C.busy = false; if (playing) cat('sit'); } } };
function pose(a, name, say = POSES[name].cat ? undefined : '') {
  const key = [name, say, a === C ? '' : sizes()].join(); if (a.now !== key) { a.now = key; a.el.innerHTML = chibi(name, a.who, S.us, say, sizes()); a.el.style.setProperty('--d', 0); }
  if (a !== PAIR) a.el.hidden = false; stand(a);
}
function stand(a) { const y = Y(a.y), half = (a === PAIR ? 84 : a === C ? 0 : 44) * far(a.y), x = Math.max(half, Math.min(W() - half, X(a.x))); a.el.style.transform = `translate(${x}px,${y - a.up}px) scale(${far(a.y)})`; a.el.style.zIndex = Math.round(y) + a.z + (a.who === 0 ? 1 : 0); }
// Up onto the couch or the bed, and down again.
function hop(a, x, y, up, z = 0) { Object.assign(a, { x, y, up, z }); a.el.classList.add('hopping'); stand(a); setTimeout(() => a.el.classList.remove('hopping'), 420); }
const down = a => a.up && hop(a, a.x, within(a.y + .05, 0, 1, .5), 0);
const face = (a, x) => { const d = Math.sign(x - a.x); a.el.style.setProperty('--d', d); a.el.classList.toggle('left', d < 0); };
const HALF = y => 37.4 * far(y) / W(); // how far each of them stands from the middle when they are together
function together(name, say = '') { PAIR.on = true; PAIR.x = (A[0].x + A[1].x) / 2; PAIR.y = A[0].y; PAIR.up = A[0].up; PAIR.z = A[0].z; pose(PAIR, name, say); PAIR.el.classList.toggle('seated', PAIR.up > 0); PAIR.el.hidden = false; A.forEach(a => { a.el.hidden = true; }); }
function apart(name = 'stand') { PAIR.on = false; PAIR.el.hidden = true; A[0].x = PAIR.x - HALF(PAIR.y); A[1].x = PAIR.x + HALF(PAIR.y); A[0].y = A[1].y = PAIR.y; A.forEach(a => pose(a, name)); }
const ponds = () => here().items.filter(i => i.n === 'pond').map(i => { const w = 98 * i.k * far(i.y); return { x: X(i.x), y: Y(i.y) - w * .46, a: w + 16, b: w * .46 + 14 }; });
const wet = (x, y, p) => Math.hypot((x - p.x) / p.a, (y - p.y) / p.b);
// While the menu is up they keep to the side it leaves free. In the house that is the floor between the couch and the bed.
const free = () => q('.gacts').hidden ? 1 : 1 - 200 / W();
function spot(a = .14, b = .86, c = .22, d = .84) { if (free() < 1) { b = Math.min(b, free() - .17); a = Math.min(a, b - .1); if (inside()) [c, d] = [.2, .38]; } for (let i = 0; i < 30; i++) { const s = { x: a + Math.random() * (b - a), y: c + Math.random() * (d - c) }; if (ponds().every(p => wet(X(s.x), Y(s.y), p) > 1.25)) return s; } return { x: .3, y: .7 }; }
const PACE = { '-2': 20, '-1': 36, 0: 46, 1: 38, 2: 26 };
function walk(a, to, how = a === C ? 'catwalk' : 'walk', pace) { if (a.up) hop(a, a.x, within(a.y + .05, 0, 1, .5), 0); a.z = 0; pose(a, how); a.to = to; a.v = pace ?? (a === C ? 30 : PACE[size(a.who)]); return reach(a, how === 'run' || how === 'chase' ? 5 : 12, a === C && !C.busy ? 'cat' : 'us'); }
// Somewhere nothing stands in front of them. `more`: who else stands in the row, counted in steps to the side; `m` is which side.
function clearing(a = inside() ? .2 : .28, b = inside() ? .8 : .72, more = [], side) { if (free() < 1 && more.length) a = .1; const flat = ['wall', ...FLAT]; for (let i = 0; i < 400; i++) { const s = spot(a, b, .3, .84); if (more.length) s.m = side ?? (Math.random() < .5 ? -1 : 1); const row = [s, ...more.map(n => beside(s, n))]; if (row.every(s => s.x > .07 && s.x < free() - .055) && !row.some(s => here().items.some(t => !flat.includes(ALL[t.n][2]) && Math.abs(t.x - s.x) < (more.length ? .11 : .24) + ALL[t.n][1] * t.k / 900 && t.y > s.y - .03 && t.y < s.y + ALL[t.n][1] * t.k / 420))) return s; } return inside() ? spot(.62, .78, .6, .84) : spot(.3, .7, .36, .8); }
async function meet() { const s = clearing(), h = HALF(s.y); await Promise.all([walk(A[0], { x: s.x - h, y: s.y }), walk(A[1], { x: s.x + h, y: s.y })]); A[0].x = s.x - h; A[1].x = s.x + h; A[0].y = A[1].y = s.y; }
async function pairUp(name, secs, say) { await meet(); together(name, say); await hold(secs); apart(); }
const pickOne = l => l[Math.floor(Math.random() * l.length)], maybe = n => Math.random() < n;
// Something in the house to sit on, sleep in or watch.
const find = how => pickOne(S.home.items.filter(i => ALL[i.n][2] === how));

/* on the couch. With Spot there are three ways to sit: her at the end, her in the middle, or her along the top, glaring. */
async function settle(it, her) {
  const d = nodes.get(it), w = d.offsetWidth / W(), h = d.offsetHeight, y = within(it.y + .05, 0, 1, .2), [l, r, c] = her ? pickOne([[-.21, .02, .27], [-.22, .22, 0], [-.12, .11, null]]) : [-.12, .11, null], at = o => within(it.x + o * w, .05, .95, .5);
  await Promise.all([walk(A[0], { x: at(l), y }), walk(A[1], { x: at(r), y }), ...(her ? [walk(C, { x: at(c ?? .3), y }, 'catwalk', 70)] : [])]);
  [l, r].forEach((o, i) => { hop(A[i], it.x + o * w, it.y, h * .29, 2); pose(A[i], 'sit'); });
  if (her) { hop(C, it.x + (c ?? 0) * w, it.y, h * (c === null ? .74 : .29), c === null ? 1 : 4); pose(C, c === null ? 'catperch' : 'catwatch'); }
  await hold(.7); return r - l < .3; // are they next to each other?
}
let tvOn = null, channel = 0;
const watching = () => SHOWS[channel];
function show() { const s = nodes.get(tvOn)?.querySelector('.telly'); if (!s) return; s.innerHTML = `<svg viewBox="0 0 100 74" preserveAspectRatio="xMidYMid slice" role="img" aria-label="On TV: ${watching().name}">${watching().art}</svg>`; s.hidden = false; q('.gname span').textContent = 'watching ' + watching().name; }
function turnOver() { channel = (channel + 1) % SHOWS.length; show(); }
function tvOff() { if (!tvOn) return; const s = nodes.get(tvOn)?.querySelector('.telly'); tvOn = null; if (s) s.hidden = true; if (playing) sky(); }
async function watch(it, her) {
  const tv = it ?? find('tv'), close = await settle(find('couch'), her); [...A, ...(her ? [C] : [])].forEach(a => face(a, tv.x)); tvOn = tv; channel = Math.floor(Math.random() * SHOWS.length); show();
  try {
    for (let i = 0; i < 9; i++) {
      if (i && i % 3 === 0) turnOver(); const s = watching(), who = Math.floor(Math.random() * 2);
      if (i % 3 === 2 && close) together(s.scary ? 'hug' : pickOne(['lean', 'lean', 'kiss', 'hug']), s.scary ? "it's okay" : ''); // the end of every show is a cuddle
      else { const [p, say] = s.us[i % 3], [p2] = maybe(.6) ? [p] : ['snack']; pose(A[who], p, say); pose(A[1 - who], p2 === 'cry' ? 'love' : p2, ''); if (her) pose(C, ...pickOne([s.cat, ['catwatch', ''], ['catslump', '']])); [...A, C].forEach(a => face(a, tv.x)); }
      if (her && i % 3 === 2) hearts(C.el, 1); await hold(4.6); if (PAIR.on) apart('sit');
    }
  } finally { tvOff(); }
}

const YIPS = ['yip!', 'yip! yip!', 'mrrp! yip!', 'ice?? yip!'];
let begging = false, giving = null, entering = false;
const beside = (a, far_ = 1) => { const m = a.m ?? (a.x > .5 ? -1 : 1); return { x: a.x + m * far_ * 62 * far(a.y) / W(), y: within(a.y + .012, 0, 1, .5) }; };
// The other one stands a little further along and watches.
const aside = async (a, to) => { const b = A[1 - a.who]; await walk(b, to); pose(b, 'stand'); face(b, a.x); };
const ACTS = {
  roam: () => Promise.all(A.map(async (a, i) => { for (let n = 0; n < 2; n++) { if (i) await hold(.4 + Math.random()); await walk(a, inside() ? clearing(.12, .88) : spot()); const p = pickOne(['stand', 'stand', 'wave', 'love', ...ALONE, ...(night > .6 ? ['yawn', 'yawn'] : []), ...(size(a.who) === 2 ? ['burp', 'fart'] : [])]); pose(a, size(a.who) === -1 ? 'pout' : p); await hold(1.6 + Math.random() * 2.4 + (ALONE.includes(p) ? 2 : 0)); } })),
  peek: () => pairUp('peek', 9.6),
  gaze: async () => { await meet(); together('gaze'); for (let i = 0; i < 4; i++) { await hold(4.5); if (night > .6 && garden().weather === 'clear') bits.push({ k: 'shoot', x: W() * (.3 + Math.random() * .5), y: 40 + Math.random() * 70, s: 1, t: 0, life: 1.1 }); } apart(); },
  // While the food is out they stand just above it, waiting. Spot sits in the middle and begs.
  dinner: withSpot(async () => { const y = within((q('.gfood').offsetTop - 30 - top0) / deep(), .02, .8, .3); await Promise.all([...A.map((a, i) => walk(a, { x: .26 + i * .48, y }, 'walk', 130)), walk(C, { x: .51, y }, 'catwalk', 130)]); for (const a of A) pose(a, ...({ '-2': ['starve', 'feed me'], '-1': ['pout', 'hungry'] }[size(a.who)] ?? ['stand'])); pose(C, 'catmew', 'mrrp?'); await hold(3600); }),
  hug: () => pairUp('hug', 20),
  // Whoever wrote the letter comes all the way over with it, and holds it out until it is taken.
  letter: async () => {
    const p = waiting(); if (!p) return; const from = p.letter.from, by = A[from], to = A[1 - from], at = clearing(undefined, undefined, [1.6]); if (entering) Object.assign(by, { x: at.m > 0 ? .95 : .05, y: at.y });
    await Promise.all([walk(to, at), walk(by, beside(at, 1.6), 'walk', 40)]); face(by, to.x); face(to, by.x); giving = p;
    try { for (let i = 0; ; i++) { pose(by, 'note', i % 2 ? 'open it!' : 'for you!'); pose(to, i ? 'love' : 'jump', i ? '' : 'for me?'); if (!i) hearts(to.el, 4); if (Object.values(CARDS).every(c => q(c).hidden)) tag(by.el, 'a letter from ' + NAMES[from], 'tap to open', () => live('take'), true); await hold(6); } } finally { giving = null; q('.gtag').hidden = true; }
  },
  take: async () => { const p = waiting(); if (!p) return; const by = A[p.letter.from], to = A[1 - p.letter.from]; pose(by, 'love', ''); pose(to, 'note', ''); hearts(to.el, 6); await hold(1.3); readLetter(p); },
  silly: () => pairUp('silly', 11, 'blehhh'),
  spin: () => pairUp('spin', 10.4, 'wheeee'),
  play: () => pairUp(pickOne(['five', 'piggy', 'pat', 'dance', 'kiss', 'lean', 'bonk']), 8.5),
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
  emoji: async () => { const [p, who] = asked, say = POSES[p].say; if (POSES[p].cat) return withSpot(async () => { down(C); pose(C, p, say); await hold(12); })(); if (POSES[p].two) return pairUp(p, 14, say); A.forEach(down); pose(A[who], p, say); pose(A[1 - who], 'stand'); await hold(12); },
  // Nobody fed them. If only one is starving, the other keeps walking over to see if they are all right.
  starve: async () => { if (size(0) === size(1) || !sizes().includes(-2)) return pairUp('starving', 14, 'feed us'); const [thin, pal] = size(1) === -2 ? [A[1], A[0]] : A; if (thin.up) await walk(thin, clearing()); pose(thin, 'starve', 'feed me'); await walk(pal, { x: thin.x + (thin.x > .5 ? -.24 : .24), y: thin.y }); pose(pal, 'cry', 'oh no'); await hold(6); pose(pal, 'stand'); await walk(thin, { x: within(thin.x + Math.random() * .3 - .15, .2, .8, .5), y: thin.y }); },
  // Spot comes over, rolls onto her back, and gets what she came for.
  rub: withSpot(async () => {
    const [a, b] = maybe(.5) ? A : [A[1], A[0]]; const at = clearing(undefined, undefined, [1, 2.2]); await Promise.all([walk(a, at), walk(b, beside(at, 2.2))]); pose(a, 'stand'); pose(b, 'stand');
    await walk(C, beside(at), 'catwalk', 56); face(a, C.x); pose(C, 'catmew', 'mrrp?'); await hold(2.4); pose(C, 'catrub', ''); await hold(1); pose(a, 'pet', 'belly!'); face(a, C.x); hearts(C.el, 3); await hold(3);
    const m = Math.sign(C.x - a.x); await walk(b, { x: within(C.x + m * 66 * far(a.y) / W(), .08, .92, .5), y: a.y }, 'walk', 80); pose(b, 'pet', ''); face(b, C.x); pose(C, 'catrub', 'prrrrr'); hearts(C.el, 5); await hold(6); pose(C, 'catroll', ''); [a, b].forEach(p => { pose(p, 'love', ''); }); await hold(3);
  }),
  // She does not care. She really does not. Until they stop.
  snub: withSpot(async () => {
    const a = pickOne(A), row = clearing(undefined, undefined, [1, -1.1]); await walk(C, row); pose(C, 'catmeh', '');
    await Promise.all([walk(a, beside(row), 'walk', 60), aside(a, beside(row, -1.1))]); pose(a, 'pet', 'pspsps'); face(a, C.x); await hold(2.6); pose(C, 'catmeh', 'whatever'); await hold(2.4); hearts(C.el, 1); await hold(2.6); hearts(C.el, 2); await hold(1.6);
    pose(a, 'stand'); face(a, C.x); await hold(1.6); pose(C, 'catmeh', '...hey'); await hold(2.4); pose(C, 'catmew', "don't stop"); await hold(2.4); pose(a, 'laugh', 'haha'); await hold(1.6); pose(a, 'pet', ''); face(a, C.x); pose(C, 'catrub', ''); hearts(C.el, 6); await hold(5);
  }),
  // Short yips until somebody gives in. Tapping her gives her the ice too.
  ice: withSpot(async () => {
    const a = pickOne(A), at = clearing(undefined, undefined, [1, -1.1], -1); await Promise.all([walk(a, at), aside(a, beside(at, -1.1))]); pose(a, 'stand'); await walk(C, beside(at), 'catwalk', 56); face(a, C.x); begging = true;
    try { for (let i = 0; i < 4 && begging; i++) { pose(C, 'catyip', YIPS[i]); if (i === 2) { pose(a, 'laugh', 'again?'); face(a, C.x); } await hold(2.4); } } finally { begging = false; }
    pose(a, 'give', 'okay, ice!'); await hold(1.8); pose(a, 'love', ''); pose(C, 'catice'); hearts(C.el, 5); await hold(8);
  }),
  sofa: withSpot(async it => {
    const close = await settle(it ?? find('couch'), true), chat = [['sit', 'hehe'], ['snack', ''], ['laugh', 'haha'], ['sit', 'comfy'], ['yawn', ''], ['blow', '']];
    for (let i = 0; i < 6; i++) { if (i % 2 && close) together(pickOne(['lean', 'hug', 'kiss', 'smooch'])); else { pose(A[0], ...pickOne(chat)); pose(A[1], ...pickOne(chat)); } if (maybe(.6)) pose(C, ...pickOne([['catslump'], ['catloaf'], ['catmeh', ''], ['catwatch'], ['catbelly']])); await hold(5); if (PAIR.on) apart('sit'); }
  }),
  tv: it => maybe(.5) ? withSpot(watch)(it, true) : watch(it, false), // Spot joins half the time
  sleep: withSpot(async at => {
    const it = at ?? find('bed'), d = nodes.get(it), w = d.offsetWidth / W(), h = d.offsetHeight, side = o => within(it.x + o * w, .06, .94, .5);
    await Promise.all([walk(A[0], { x: side(-.4), y: it.y }), walk(A[1], { x: side(.62), y: it.y })]); A.forEach(a => pose(a, 'yawn', '')); await hold(2.8);
    A.forEach((a, i) => { hop(a, it.x + (i ? .19 : -.19) * w, it.y, h * .42, 1); pose(a, 'nap'); }); d.cover.hidden = false;
    try {
      if (maybe(.75)) { await walk(C, { x: side(.62), y: it.y }, 'catwalk', 60); hop(C, it.x, it.y, h * .13, 8); pose(C, pickOne(['catcurl', 'catloaf', 'catbelly'])); } else { await walk(C, clearing()); pose(C, 'catbelly'); }
      await hold(48); pose(C, 'catmew', 'mrrp!'); A.forEach(a => pose(a, 'nap')); await hold(2);
    } finally { d.cover.hidden = true; }
    A.forEach((a, i) => { hop(a, side(i ? .62 : -.4), it.y, 0); pose(a, 'yawn', i ? '' : 'morning'); }); await hold(3);
  }),
};
const ALONE = ['crazy', 'robot', 'guitar', 'hula', 'boba'];
const ASK = {
  us: { hug: 'a long hug', tickle: 'tickle', silly: 'crazy face', spin: 'spin around', starve: 'cry for food', roam: 'just wander' },
  spot: { rub: "rub Spot's belly", snub: 'pet Spot', ice: 'Spot wants ice' },
  here: { sofa: 'sit on the couch', tv: 'watch TV', sleep: 'go to sleep', tag: 'play tag', gaze: 'look at the sky', peek: 'look at the floor' },
};
// What there is to do here: the house needs the couch, the TV and the bed for theirs, and running and lying on the grass are for outside.
const can = a => ({ sofa: () => inside() && find('couch'), tv: () => inside() && find('couch') && find('tv'), sleep: () => inside() && find('bed'), tag: () => !inside(), gaze: () => !inside(), peek: () => !inside() })[a]?.() ?? !['sofa', 'tv', 'sleep'].includes(a);
function next() {
  if (waiting()) return 'letter';
  if (sizes().includes(-2)) return 'starve';
  if (before !== 'roam') return 'roam';
  const dry = garden().weather !== 'rain', late = night > .6, list = ['silly', 'spin', 'play', 'play', 'rub', 'snub', 'ice', 'tickle', 'hug', ...(inside() ? ['sofa', 'sofa', 'tv', 'tv', 'tv', ...(late ? ['sleep', 'sleep', 'sleep', 'sleep'] : [])] : ['peek', ...(isCalm() ? [] : ['tag']), ...(dry ? late ? ['gaze', 'gaze', 'gaze'] : ['gaze'] : [])])];
  return pickOne(list.filter(a => a !== lastAct && can(a)));
}
let lastAct = '';
const begin = () => live(waiting() ? 'letter' : sizes().includes(-2) ? 'starve' : 'roam');
async function live(first, it) {
  stop(); if (PAIR.on) apart(); PAIR.el.hidden = true; q('.gtag').hidden = true;
  try { for (let a = first; playing; a = next(), it = undefined) { before = a; if (a !== 'roam') lastAct = a; G.querySelectorAll('.glist [data-act]').forEach(b => b.setAttribute('aria-pressed', b.dataset.act === a)); await ACTS[a](it); } } catch (e) { if (e !== OVER) { console.error(e); } }
}

/* Spot, when nobody needs her: mostly asleep */
const NAPS = ['catloaf', 'catbelly', 'catcurl', 'catslump'], rest = (p, s, say) => { pose(C, p, say); return hold(s, 'cat'); };
const CAT = {
  sit: () => { down(C); return rest('catsit', 3 + Math.random() * 3, ''); },
  nap: async it => {
    it ??= inside() && maybe(.6) ? find('nest') : null; if (!it) { await walk(C, clearing()); return rest(pickOne(NAPS), 16 + Math.random() * 14); }
    await walk(C, { x: it.x, y: within(it.y + .02, 0, 1, .5) }); const d = nodes.get(it); if (!d) return; const high = it.n === 'tower'; hop(C, it.x, it.y, d.offsetHeight * (high ? .76 : .28), high ? 3 : 1); await rest(high ? 'catloaf' : pickOne(NAPS), 20 + Math.random() * 14); down(C);
  },
  flop: () => rest('catflop', 8, 'hm.'), roll: () => rest('catroll', 5, ''), stroll: () => walk(C, inside() ? clearing(.12, .88) : spot()), mew: () => { down(C); return rest('catmew', 2.4, 'mrrp?'); }, snob: () => rest('catmeh', 5, ''),
};
const mostly = ['nap', 'nap', 'nap', 'nap', 'sit', 'flop', 'roll', 'roll', 'stroll', 'stroll', 'mew', 'snob'];
async function cat(first, it) {
  if (C.busy) return; stop('cat');
  try { for (let a = first; playing && !C.busy; a = pickOne(mostly), it = undefined) await CAT[a](it); } catch (e) { if (e !== OVER) console.error(e); }
}
// A tap on Spot: ice if she is asking for it, otherwise she lets you know she noticed.
function pester() { if (begging) { begging = false; hearts(C.el, 3); waits.filter(w => w.g === 'us' && !w.a).forEach(w => { w.t = 0; }); return; } hearts(C.el, maybe(.5) ? 1 : 4); if (!C.busy) cat(pickOne(['mew', 'snob', 'roll'])); }

function step(dt) {
  for (const a of [...A, C]) {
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
  q('.sky').style.background = `linear-gradient(${css(col(1))},${css(col(2))} 26%,${css(col(3))} 48%)`; 
  // In the house the room's own light falls on everything, the window too, so the garden outside gets the rest. The more lamps are on, the warmer it is.
  const lit = inside() ? S.home.items.filter(i => i.on && ALL[i.n][3]).length : 0, warm = lit ? Math.min(.85, .55 + .1 * lit) : 0, indoor = mix(mix(light, [255, 255, 255], .24), [255, 230, 212], night * warm);
  q('.tint').style.background = css(inside() ? light.map((v, i) => v / indoor[i] * 255) : light); q('.rtint').style.background = css(indoor); q('.rglow').style.opacity = .3 + .7 * night; G.style.setProperty('--b', (inside() ? night * (1 - warm) * .6 : night).toFixed(2)); G.style.setProperty('--n', night.toFixed(2)); G.classList.toggle('dark', night > .3);
  const p = (h - 5.6) / 13.8, m = ((h + 24 - 18.8) % 24) / 11.6;
  q('.sun').style.cssText = `left:${(.3 + p * .66) * W()}px;top:${top0 * (.95 - arc(p) * .62)}px;opacity:${p > 0 && p < 1 ? 1 - grey : 0}`; q('.moon').style.cssText = `left:${(.45 + m * .45) * W()}px;top:${top0 * (.72 - arc(m) * .4)}px;opacity:${(1 - grey) * Math.max(0, Math.min(1, (arc(m) - .3) * 4))}`;
  G.querySelectorAll('.twink').forEach(s => { s.style.visibility = grey ? 'hidden' : ''; }); G.querySelectorAll('.cl').forEach((c, i) => { c.style.opacity = i < 2 ? .85 : grey ? .9 : 0; });
  const wet_ = scene === 'snow' ? 'soft snow' : 'gentle rain', NAME = { clear: 'clear skies', cloudy: 'cloudy', rain: wet_ };
  if (tvOn) show(); else q('.gname span').textContent = `${PART(h)}, ${NAME[weather]}`; q('.gair b').textContent = PART(h); q('.gair input').value = h; q('.glive').setAttribute('aria-pressed', hour === null);
  q('.gweather').replaceChildren(...Object.keys(NAME).map(k => pill(NAME[k], () => { garden().weather = k; saveSettings(); sky(); }, weather === k)));
}

/* the air: fireflies, butterflies, petals, rain, snow and hearts. Slow and few. */
let bits = [], last = 0, frame = 0, minute = 0;
const R = (a, b) => a + Math.random() * (b - a);
function hearts(d, n = 5) { if (isCalm()) return; const r = d.getBoundingClientRect(), o = G.getBoundingClientRect(); for (let i = 0; i < n; i++) bits.push({ k: 'heart', x: r.left - o.left + r.width * R(.25, .75), y: r.top - o.top + r.height * .25, vx: R(-10, 10), vy: R(-46, -26), s: R(4, 7), t: -i * .12, life: 1.8, c: ['#ee7d98', '#f4a3b6', '#fbd3dc'][i % 3] }); }
function crumbs(x, y) { if (!isCalm()) for (let i = 0; i < 4; i++) bits.push({ k: 'crumb', x, y, vx: R(-40, 40), vy: R(-60, -20), s: R(1.4, 2.8), t: 0, life: .6, c: '#c98f5a' }); }
const PETALS = ['#f9c3d0', '#f4a3b6', '#fff0f3', '#fbd3dc'], NEAR = ['heart', 'crumb'];
const DRAW = {
  fly(g, b, dt) { b.x += Math.sin(b.t * .7 + b.p) * 14 * dt; b.y += Math.cos(b.t * .5 + b.p) * 12 * dt; const a = Math.max(0, Math.sin(b.t * 1.3 + b.p)) * Math.max(0, Math.min(1, b.t, b.life - b.t)), q = g.createRadialGradient(b.x, b.y, 0, b.x, b.y, 11 * b.s); q.addColorStop(0, `rgba(255,246,190,${a})`); q.addColorStop(.25, `rgba(255,228,130,${a * .55})`); q.addColorStop(1, 'rgba(255,228,130,0)'); g.fillStyle = q; g.fillRect(b.x - 16, b.y - 16, 32, 32); },
  wing(g, b, dt) { b.x += Math.sin(b.t * .5 + b.p) * 26 * dt; b.y += Math.cos(b.t * .8 + b.p) * 18 * dt; g.translate(b.x, b.y); g.rotate(Math.sin(b.t + b.p) * .4); g.scale(b.s, b.s); g.fillStyle = b.c; const f = .35 + .65 * Math.abs(Math.sin(b.t * 5)); for (const m of [-1, 1]) { g.save(); g.scale(m * f, 1); g.beginPath(); g.ellipse(5, -3, 5.5, 4.5, -.5, 0, 7); g.ellipse(4, 4, 3.8, 3.2, .5, 0, 7); g.fill(); g.restore(); } g.fillStyle = '#7b5a4c'; g.fillRect(-.7, -5, 1.4, 11); },
  // a round bee: straight for a bit, then somewhere else
  bee(g, b, dt) { const a = Math.sin(b.t * .9 + b.p) * 2.6 + b.p; b.x += Math.cos(a) * 30 * dt; b.y += (Math.sin(a) * 16 + Math.sin(b.t * 9) * 12) * dt; g.translate(b.x, b.y); g.scale(Math.cos(a) < 0 ? -b.s : b.s, b.s); g.fillStyle = '#ffffffcc'; const f = Math.sin(b.t * 60) * 1.4; g.beginPath(); g.ellipse(-2, -6 + f / 2, 3, 4.6, -.4, 0, 7); g.ellipse(2.5, -6 - f / 2, 3, 4.6, .4, 0, 7); g.fill(); g.fillStyle = '#f7cf62'; g.beginPath(); g.ellipse(0, 0, 7, 5, 0, 0, 7); g.fill(); g.fillStyle = '#5a4a4f'; g.fillRect(-3.4, -4.3, 2, 8.6); g.fillRect(.6, -4.8, 2, 9.6); g.beginPath(); g.arc(5, -.8, .9, 0, 7); g.fill(); },
  petal(g, b, dt) { b.y += 24 * b.s * dt; b.x += Math.sin(b.t + b.p) * 20 * dt; g.translate(b.x, b.y); g.rotate(b.t + b.p); g.globalAlpha = .85; g.fillStyle = PETALS[Math.floor(b.p) % 4]; g.beginPath(); g.ellipse(0, 0, 5.5 * b.s, 3.3 * b.s, 0, 0, 7); g.fill(); },
  flake(g, b, dt) { b.y += 22 * b.s * dt; b.x += Math.sin(b.t * .8 + b.p) * 12 * dt; g.globalAlpha = .85; g.fillStyle = '#fff'; g.beginPath(); g.arc(b.x, b.y, 2.4 * b.s, 0, 7); g.fill(); },
  drop(g, b, dt) { if (b.y < b.end) { b.y += 300 * b.s * dt; b.x -= 24 * dt; g.strokeStyle = night > .5 ? '#c9d6ff66' : '#7fa3cc77'; g.lineWidth = view ? 4 : 1.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(b.x, b.y); g.lineTo(b.x + 1.2, b.y - 13 * b.s); g.stroke(); return; } b.w = (b.w ?? 0) + dt; g.strokeStyle = `rgba(255,255,255,${Math.max(0, .6 - b.w)})`; g.lineWidth = 1.2; g.beginPath(); g.ellipse(b.x, b.y, 3 + b.w * 16, 1.2 + b.w * 6, 0, 0, 7); g.stroke(); if (b.w > .55) b.gone = true; },
  shoot(g, b) { const k = b.t / b.life, x = b.x - k * 170, y = b.y + k * 60, q = g.createLinearGradient(x, y, x + 62, y - 22); g.globalAlpha = Math.sin(k * Math.PI); q.addColorStop(0, '#fff'); q.addColorStop(1, '#fff0'); g.strokeStyle = q; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 62, y - 22); g.stroke(); },
  crumb(g, b, dt) { b.vy += 260 * dt; b.x += b.vx * dt; b.y += b.vy * dt; g.fillStyle = b.c; g.beginPath(); g.arc(b.x, b.y, b.s, 0, 7); g.fill(); },
  heart(g, b, dt) { b.x += b.vx * dt; b.y += b.vy * dt; const s = b.s; g.translate(b.x, b.y); g.globalAlpha = Math.max(0, Math.min(1, b.t * 6, (b.life - b.t) * 2)); g.fillStyle = b.c; g.beginPath(); g.moveTo(0, s); g.bezierCurveTo(-s * 1.5, 0, -s * 1.3, -s, -s * .65, -s * 1.1); g.bezierCurveTo(-s * .3, -s * 1.1, -s * .1, -s, 0, -s * .6); g.bezierCurveTo(s * .1, -s, s * .3, -s * 1.1, s * .65, -s * 1.1); g.bezierCurveTo(s * 1.3, -s, s * 1.5, 0, 0, s); g.fill(); },
};
function tick(now) {
  frame = requestAnimationFrame(tick); if (now - last < 30) return; const dt = Math.min(.06, (now - last) / 1000); last = now; step(dt);
  if ((minute += dt) > 60) { minute = 0; if (hour === null) sky(); }
  if (isCalm()) return;
  const w = W(), h = G.clientHeight, k = Math.min(2, devicePixelRatio || 1), cw = Math.round(w * k), ch = Math.round(h * k), clean = cv => { const g = cv.getContext('2d'); if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; } g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h); return g; }, near = clean(q('.air')), away = view ? clean(q('.breeze')) : near; // in the house, the weather stays behind the window and the furniture
  const rain = garden().weather === 'rain', snow = garden().scene === 'snow', want = { fly: night > .6 && !rain && !snow ? 14 : 0, wing: night < .4 && !rain && !snow ? 6 : 0, bee: night < .4 && !rain && !snow ? 4 : 0, petal: snow ? 0 : garden().scene === 'blossom' ? 20 : 11, drop: rain && !snow ? 46 : 0, flake: snow ? rain ? 60 : 14 : 0 };
  for (const n in want) { const have = bits.filter(b => b.k === n); if (have.length < want[n] && Math.random() < .35) bits.push({ k: n, x: R(0, w), y: ['fly', 'wing', 'bee'].includes(n) ? R(top0, h - 80) : -10, end: R(top0, h), s: R(.7, 1.3), t: 0, p: R(0, 6), life: n === 'fly' ? R(7, 14) : 60, c: pickOne(['#f7b8c8', '#d3c3ec', '#fbdf8c']) }); if (have.length > want[n]) have[0].gone = true; }
  for (const b of bits) if ((b.t += dt) >= 0 && b.t < b.life) {
    const g = NEAR.includes(b.k) ? near : away; g.save(); if (g !== near) { g.translate(view.x, view.y); g.scale(view.s, view.s); g.beginPath(); g.rect(view.ox, view.oy, view.rw, view.rh); g.clip(); }
    DRAW[b.k](g, b, dt); g.restore();
  }
  bits = bits.filter(b => !b.gone && b.t < b.life && b.y < h + 20);
}
