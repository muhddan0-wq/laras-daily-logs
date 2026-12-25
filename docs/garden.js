// Our garden and our house: two places to decorate, with the two of them and Spot living there. The sky follows the real time of day.
// Any house in the garden is a door to the same home. Through its window is the garden itself, only smaller.
// Her garden, her house, the food on the menu and how well fed they are are kept in the settings, so they are in every backup.
import { S, el, pill, pop, sewn, soon, toast, picSrc, saveSettings, pickPicture, pickUs, showPage, showList, pagesNow, go } from './app.js';
import { chibi, POSES } from './chibi.js';
import { isCalm } from './fx.js';
import { hush, music, go as spotify } from './music.js';
import * as Spotify from './spotify.js';
import { dropMedia } from './lib.js';
import * as Tunes from './tunes.js';
import { SPAN, TOPS, SMALL, THINGS, ROOM, KITCHEN, INDOORS, ALL, SCENES, WALLS, FLOORS, FOOD, TREATS, MOST, within, cleanMenu, SONGS, SOUVENIRS, tummy, sizeOf, slimmer } from './kept.js';
import { SHOWS } from './shows.js';
import { waiting, readLetter, NAMES } from './letters.js';
import { DISHES, kitchenActs, clearMeal, placeMeal } from './kitchen.js';
import * as Date_ from './dates.js';
import { moments, framed, hang, lookBack, remembered } from './moments.js';
import { nights, suds } from './nights.js';
import * as Pond from './fishing.js';

const STICKER = ['bunny', 'frog', 'snail', 'mochi', 'mushroom', 'bee'], src = n => STICKER.includes(n) ? `art/stickers/${n}.webp` : `art/${Object.hasOwn(INDOORS, n) || TREATS.includes(n) ? 'house' : 'garden'}/${n}.webp`;
/* how well fed: one of them, or both */
const size = who => sizeOf(tummy(S.fed[who]));
export const sizes = () => [size(0), size(1)];

const MOOD = { '-2': n => `${n} is starving, very dramatically`, '-1': n => `${n} is a bit hungry`, 0: n => `${n} is happy`, 1: n => `${n} is getting round`, 2: n => `${n} is a ball now. Maybe stop?` };
const mood = who => MOOD[size(who)](S.us[who].name);
const BOTH = { '-2': 'we are both starving, very dramatically', '-1': 'we are both a bit hungry', 1: 'we are both getting round', 2: 'we are both balls now' };
// The line on the way in: whoever needs it most.
export const news = () => { const [a, b] = sizes(); return a === b ? BOTH[a] ?? 'come and see us' : mood(a && (!b || a < b) ? 0 : 1); };

// What kitchen.js, dates.js and moments.js need from here.
export { toDoor, rel, aim, onGlass, base, looks, dress, sing, BUG, reach, within, crumbs, door, settle, here, A, C, PAIR, hold, walk, hop, pose, face, together, apart, hearts, puffs, withSpot, find, node, far, X, Y, W, pickOne, maybe, clearing, down, tag, onTV, fill, live, idle, HALF };
export const horizon = () => top0, isEditing = () => editing, nudge = () => waits.filter(w => w.g === 'us' && !w.a).forEach(w => { w.t = 0; }); // nudge: on to the next bit
let place = 'garden', view = null; // view: where the window is, and which part of the garden it shows
let G, q, H, top0, sel = null, tab = '', part = 'us', hour = null, tagT, editing = false, taking = false, playing = false, night = 0;
const FLAT = ['flat', 'nest', 'bowl'], nodes = new Map(), W = () => G.clientWidth, deep = () => H - top0 - 40, X = x => (x + base) * W(), Y = y => top0 + y * deep(), far = y => (.6 + .5 * y) * (place === 'trip' ? 1.3 : 1); // on a date we stand closer
const garden = () => S.garden, inside = () => place !== 'garden', cooking = () => place === 'kitchen', onTrip = () => place === 'trip', NOWHERE = { items: [] }, here = () => onTrip() ? NOWHERE : S[place === 'house' ? 'home' : place], node = it => nodes.get(it), indoors = it => Object.hasOwn(INDOORS, it.n), stage = home => q(home && onTrip() ? '.trip .items' : home ? '.room .items' : '.outside .items');

/* The living room and the kitchen are wider than the screen. All stories count x from the left of the piece of room they happen in (`base`), as if it were
   the whole room; things that stand somewhere are saved with their x in the whole room, and `rel` turns that into the x a story needs. */
let base = 0, eye = 0, goal = 0, grab = null, swiped = false, wheeling = 0, own = false; // own: she scrolled there herself, so no slow camera. eye: where we are looking now. goal: where that is going. All in screens. grab: the thing she is dragging
const span = () => SPAN[place] ?? [0, 1], keep = x => within(x, span()[0], span()[1] - 1, 0), rel = it => it.x - base, inView = it => Math.abs(rel(it) - .5) < .5, onGlass = x => (x + base - eye) * W(); // onGlass: for what is laid over the screen instead of in the room
// The next story happens over there. Nobody moves, they are only counted from somewhere else.
function settleAt(to) { const d = to - base; base = to; if (d) for (const a of [...ALL3, BUG]) { a.x -= d; if (a.to && !a.to.el) a.to = { ...a.to, x: a.to.x - d }; } }
// A story about one thing: go there with everybody, if it is not in front of us.
function aim(it) { const x = rel(it); if (x > .1 && x < .9) return; settleAt(keep(it.x - .5)); if (!editing) { goal = base; own = false; } }
// To the door at the end of the living room, with the view going along. Gives the x of that door for whoever runs there.
function toDoor() { own = false; goal = 1; return 1.8 - base; }
function pan() {
  if (!inside() || onTrip()) return; const x = -eye * W(), t = x ? `translate3d(${x}px,0,0)` : ''; for (const n of ['.walls', '.frame', '.room .items', '.rglow']) q(n).style.transform = t; if (view) q('.outside').style.transform = `translate3d(${view.x + x}px,${view.y}px,0) scale(${view.s})`;
}
// She looks somewhere else. If they are only wandering about, they come along.
function look(x) { goal = keep(x); own = true; if (before === 'roam' && playing) live('roam'); }
function camera(dt) {
  if (grab?.by) { const was = eye; eye = goal = keep(eye + grab.by * dt * .8); if (eye !== was) { pan(); grab.to(); } }
  if (eye === goal) return; let to = goal; if (!own && !editing) { const on = goal > eye ? 1 : -1, them = (PAIR.on ? PAIR.x : (A[0].x + A[1].x) / 2) + base - .5 + on * .35; to = on * (them - goal) > 0 ? goal : on * (them - eye) > 0 ? them : eye; } // not faster than the two of them walk
  if (to === eye) return; const d = to - eye, by = Math.min(Math.abs(d) * 5, own ? 9 : .9) * dt; eye = isCalm() || Math.abs(d) < .003 ? to : eye + Math.sign(d) * by; pan();
}
function swipe(e) {
  if (!e.isPrimary || !inside() || q('.blackout') || editing && e.target.closest('.it')) return; const o = q('.room'), x0 = e.clientX, from = eye; let on = false, x = x0, t = e.timeStamp, v = 0;
  o.onpointermove = m => { if (!on && Math.abs(m.clientX - x0) < 10) return; if (!on) { on = true; o.setPointerCapture(m.pointerId); } if (m.timeStamp > t) v = (m.clientX - x) / (m.timeStamp - t); x = m.clientX; t = m.timeStamp; eye = goal = keep(from - (x - x0) / W()); pan(); };
  o.onpointerup = o.onpointercancel = () => { o.onpointermove = o.onpointerup = o.onpointercancel = null; if (on) { swiped = true; setTimeout(() => { swiped = false; }, 300); look(eye - (performance.now() - t > 90 ? 0 : Math.max(-2, Math.min(2, v))) * 300 / W()); } };
}

function build() {
  G = document.querySelector('#garden'); q = s => G.querySelector(s);
  const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  G.innerHTML = `<div class="outside"><div class="sky"></div><div class="sun"></div><div class="clouds"></div><img class="far" alt=""><img class="ground" alt=""><div class="items"></div>
    <div class="tint"></div><div class="glow"><div class="moon"></div></div></div>
    <div class="room" hidden><div class="walls"><img class="wall" alt=""><img class="wall two" alt=""><img class="floor" alt=""><img class="floor two" alt=""></div><canvas class="breeze" aria-hidden="true"></canvas><img class="frame" src="art/house/window.webp" alt=""><div class="items"><button class="way"><img class="into" alt=""><img class="doorleaf" src="art/house/doorleaf.webp" alt=""><b></b></button></div></div><div class="rtint" hidden></div><div class="rglow" hidden></div><div class="trip" hidden><div class="tset"></div><div class="items"></div></div><canvas class="air" aria-hidden="true"></canvas>
    <button class="ico gback" aria-label="Back to all pages">${icon('M15 5l-7 7 7 7')}</button><div class="gname"><b></b><span></span></div><button class="gtag" hidden></button>
    <section class="gcard gtray" hidden aria-label="Decorate"><div class="strip gtabs"></div><div class="strip gthings"></div></section>
    <section class="gcard gfood" hidden aria-label="Feed"><div class="strip gwho"></div><p class="gsay" role="status"></p><div class="strip gthings"></div></section>
    <section class="gcard gair" hidden aria-label="Sky and weather"><div class="strip gweather"></div><label>peek at another time: <b></b><input type="range" min="0" max="24" step=".1"></label><div class="strip"><button class="pill glive">back to now</button></div></section>
    <section class="gcard gdish" hidden aria-label="What shall we cook"><p class="gsay" role="status"></p><div class="strip gthings"></div></section>
    <section class="gcard gsongs" hidden aria-label="What shall we play"><p class="gsay" role="status"></p><div class="strip gthings"></div></section>
    <section class="gcard gdate" hidden aria-label="Where shall we go"><p class="gsay" role="status"></p><div class="strip gthings"></div><div class="gparts"></div></section><section class="pondside" hidden aria-label="Fishing"></section>
    <section class="gcard gacts" hidden aria-label="What shall we do"><div class="glist"></div><div class="gparts"></div></section>
    <button class="corner gpen" aria-label="Decorate">${icon(ICON.gpen)}</button><button class="corner gfeed" aria-label="Feed us">${icon(ICON.gfeed)}</button><button class="corner gsky" aria-label="Sky and weather">${icon(ICON.gsky)}</button><button class="corner gact" aria-label="What shall we do">${icon(ICON.gact)}</button><div class="door"></div>`;
  sewn(q('.gback')).onclick = soon(() => cooking() || onTrip() ? door('house') : inside() ? door('garden') : showList());
  q('.way').onclick = () => { if (editing || moving) return; q('.way').classList.add('open'); door(cooking() ? 'house' : 'kitchen'); }; q('.room').onpointerdown = swipe; q('.room').addEventListener('wheel', e => { e.preventDefault(); if (q('.blackout')) return; clearTimeout(wheeling); eye = goal = keep(eye + (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) / W()); pan(); wheeling = setTimeout(() => look(eye), 160); }, { passive: false }); G.addEventListener('keydown', e => { const m = { ArrowLeft: -.5, ArrowRight: .5 }[e.key]; if (m && inside() && !onTrip() && !q('.blackout') && !e.defaultPrevented && !e.target.closest('input,.gcard')) look(goal + m); });
  for (const [b, card] of Object.entries(CARDS)) sewn(q(b)).onclick = soon(() => open(q(card).hidden ? card : ''));
  q('.gair input').oninput = e => { hour = +e.target.value; sky(); }; q('.glive').onclick = () => { hour = null; sky(); };
  [60, 128, 26, 92, 158, 4].forEach((top, i) => { const c = el('img', { className: 'cl', src: 'art/garden/cloud.webp', alt: '' }); c.style.cssText = `top:${top}px;width:${[150, 112, 190, 170, 140, 160][i]}px;animation-duration:${[120, 160, 140, 110, 180, 150][i]}s;animation-delay:${-[30, 110, 80, 14, 60, 130][i]}s`; q('.clouds').append(c); });
  for (let i = 0; i < 38; i++) { const s = el('div', { className: 'twink' }); s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 18}%;scale:${.4 + Math.random() * .8};animation-delay:${-Math.random() * 6}s`; q('.glow').prepend(s); }
  for (const a of ALL3) { a.el = el('div', { className: 'actor' + (a === PAIR ? ' both' : a === C ? ' puss' : '') }); a.el.onclick = () => { if (editing) open('.gacts'); else if (!q('.gfood').hidden && a !== PAIR) { eater = a.who; table(); } else if (a === C) pester(); else if (giving) live('take'); else if (a === A[0]) geli(); else hearts(a.el); }; stage().append(a.el); }
  G.addEventListener('click', e => { if (swiped) { swiped = false; e.stopPropagation(); return; } if (!['.gacts', '.gdish', '.gsongs', '.gdate'].every(c => q(c).hidden) && !e.target.closest('.gcard,.corner')) open(''); }, true); // tapping anywhere else puts the menu away
  Pond.build(q('.pondside'), () => open('')); q('.trip').onclick = Date_.tapped;
  addEventListener('resize', () => playing && layout());
  Tunes.setUp(() => [...Object.keys(Tunes.TUNES), ...S.songs.flatMap(s => s.id ?? [])], tuned); Spotify.onMusic(n => { if (n?.playing && Tunes.now) Tunes.stop(); else tuned(); }); // only one of them at a time
  pop.addEventListener('close', () => { if (playing && !onTrip()) { for (const a of ALL3) a.now = ''; live(before || 'roam'); } }); // she may have changed how they look
}
const ICON = { gact: 'M12 20C6 16 3.500 12.500 3.500 9A4.300 4.300 0 0112 7.500 4.300 4.300 0 0120.500 9C20.500 12.500 18 16 12 20z', gpen: 'M4 20l1-5L16 4l4 4L9 19zM13 7l4 4', gfeed: 'M3 12h18a9 8 0 01-5 7H8a9 8 0 01-5-7zM9 8q-2-2 0-4M14 8q-2-2 0-4', gsky: 'M7 18a4 4 0 010-8 5.5 5.5 0 0110.5-1.5A4.700 4.700 0 0117.500 18zM12 2v2M4.500 5l1.500 1.500' };
const CARDS = { '.gpen': '.gtray', '.gfeed': '.gfood', '.gsky': '.gair', '.gact': '.gacts' }, idle = () => [...Object.values(CARDS), '.gdish', '.gsongs', '.gdate', '.pondside'].every(c => q(c).hidden);

export function openGarden(first, to = 'garden') {
  if (!G) build();
  for (const f of S.fed) if (!f.at) { f.at = Date.now(); saveSettings(); }
  hour = null; go('garden'); playing = true;
  for (const it of [...nodes.keys()]) unmount(it);
  scenery(); move(to); if (first) live(first); else lookBack().then(yes => { if (yes && playing && !onTrip() && !moving && idle() && !waiting() && before === 'roam') live('thisday'); }).catch(console.error); last = performance.now(); cancelAnimationFrame(frame); frame = requestAnimationFrame(tick);
  const home = garden().items.find(i => Object.hasOwn(THINGS.homes, i.n)); if (home && !S.home.been && !waiting()) setTimeout(() => playing && !inside() && !editing && tag(nodes.get(home), 'our house', 'tap it to go in', () => door('house', nodes.get(home))), 900);
}
// Back to wherever the letter was handed over, and a letter that comes in while she is already there.
export const backHere = first => openGarden(first, onTrip() ? 'house' : place);
export const delivery = () => { if (playing && !moving && !onTrip() && idle()) live('letter'); return playing; };
// Everyone goes to the other place: the garden, the house or the kitchen. Through the door between those two they come out at the far end.
function move(to, first) {
  const from = place; stop(); stop('cat'); tvOff(); place = to; own = false; if (to !== from) base = eye = goal = from === 'house' && to === 'kitchen' ? -1 : from === 'kitchen' && to === 'house' ? 1 : 0; Tunes.hold(!inside()); KITCH.forget(); sel = null; tab = ''; if (inside()) for (const it of [...nodes.keys()]) if (indoors(it) && !here().items.includes(it)) unmount(it);
  for (const n of ['.room', '.rtint', '.rglow']) q(n).hidden = !inside() || onTrip(); q('.trip').hidden = !onTrip(); G.classList.toggle('tripping', onTrip()); G.classList.toggle('home', inside()); q('.gname b').textContent = cooking() ? 'Our kitchen' : inside() ? 'Our home' : 'Our garden'; q('.gback').setAttribute('aria-label', onTrip() ? 'Go home now' : cooking() ? 'Back to the living room' : inside() ? 'Back to the garden' : 'Back to all pages');
  PAIR.on = false; PAIR.el.hidden = true; for (const a of ALL3) { a.now = ''; a.up = a.z = 0; stage(inside()).append(a.el); } const by = to !== from && base, [x, y] = by ? [by < 0 ? .26 : .74, .1] : cooking() ? [.4, .52] : inside() ? [.72, .72] : [.48, .56]; Object.assign(A[0], { x: x - .08, y }); Object.assign(A[1], { x: x + .08, y }); Object.assign(C, by ? { x: by < 0 ? .42 : .58, y: .16 } : cooking() ? { x: .68, y: .5 } : inside() ? { x: .56, y: .47 } : { x: .3, y: .62 });
  if (by) { const w = q('.way'); w.classList.add('open'); setTimeout(() => w.classList.remove('open'), 1100); if (here().items.filter(inView).length < 4) { settleAt(0); goal = 0; if (first) eye = 0; } } // still empty by the door: on to where their things are
  if (place === 'house' && !S.home.been) { S.home.been = true; saveSettings(); }
  layout(); suds(to); open(''); entering = true; first ? live(first) : begin(); entering = false; cat('sit'); tuned();
}
// Through a door: up to the house, a soft white moment, and there we are.
let moving = false;
async function door(to, d, first) {
  if (moving) return; moving = true; const v = q('.door'), o = q('.outside'), fade = (a, b, t, delay = 0) => v.animate([{ opacity: a }, { opacity: b }], { duration: isCalm() ? 160 : t, delay, fill: 'both' }).finished; let zoom;
  try {
    if (to !== 'trip' && to !== 'garden' && !inside()) room(to);
    if (d && !isCalm()) { o.style.transformOrigin = `${d.offsetLeft}px ${d.offsetTop - d.offsetHeight * .2}px`; zoom = o.animate([{ transform: 'none' }, { transform: 'scale(2.4)' }], { duration: 640, easing: 'ease-in', fill: 'forwards' }); }
    await fade(0, 1, 420, d ? 220 : inside() && q('.way').classList.contains('open') ? 340 : 0); q('.way').classList.remove('open'); if (to === 'house' || to === 'kitchen') room(to), await Promise.race([Promise.all(['.wall', '.floor', '.frame', '.into', '.doorleaf'].map(n => q(n).decode().catch(() => {}))), new Promise(ok => setTimeout(ok, 1500))]);
    zoom?.cancel(); o.style.transformOrigin = ''; if (playing) move(to, first); await fade(1, 0, 460);
  } finally { moving = false; }
}
export function leaveGarden() { if (!playing) return; playing = false; cancelAnimationFrame(frame); stop(); stop('cat'); tvOff(); Tunes.stop(); bits = []; for (const a of ALL3) { a.el.replaceChildren(); a.now = ''; } }
function layout() {
  H = G.clientHeight; top0 = H * .37; const u = W() / 390; if (onTrip()) { view = null; Date_.fit(); return sky(); }
  q('.far').style.top = top0 - 168 * u + 'px'; q('.ground').style.cssText = `top:${top0 - 14}px;height:${H - top0 + 20}px`;
  for (const it of [...garden().items, ...(inside() ? here().items : [])]) nodes.has(it) ? put(it) : mount(it);
  if (inside()) room(); peep(); sky();
}
const scenery = () => { q('.far').src = `art/garden/far-${garden().scene}.webp`; q('.ground').src = `art/garden/ground-${garden().scene}.webp`; };

// The door is at the far end: right in the living room, left in the kitchen.
const room = (to = place) => {
  const { wall, floor } = to === 'kitchen' ? S.kitchen : S.home; const cook = to === 'kitchen', side = cook ? 'right:100%' : 'left:100%'; G.querySelectorAll('.wall').forEach((d, i) => { d.src = `art/house/wall-${wall}.webp`; d.style.cssText = `top:${top0 + 24 - W() * 380 / 390}px;${i ? side : ''}`; }); G.querySelectorAll('.floor').forEach((d, i) => { d.src = `art/house/floor-${floor}.webp`; d.style.cssText = `top:${top0 + 24}px;height:${H - top0 - 24}px;${i ? side : ''}`; });
  const w = q('.way'), k = top0 / 312; w.style.cssText = `left:${(cook ? -.8 : 1.8) * W()}px;top:${top0 + 34}px;width:${158 * k}px;font-size:${23 * k}px`; w.querySelector('.into').src = `art/house/way-${cook ? 'room' : 'kitchen'}.webp`; w.querySelector('b').textContent = cook ? 'living room' : 'kitchen'; w.setAttribute('aria-label', cook ? 'Through the door to the living room' : 'Through the door to the kitchen'); };
// The window. The garden is not drawn again: the real one is shrunk and cut to the shape of the glass.
function peep() {
  const o = q('.outside'); if (!inside()) { o.style.cssText = ''; view = null; return; }
  const n = q('.gname'), y = Math.max(76, n.offsetTop + n.offsetHeight - 8), h = Math.min(200 * W() / 390, top0 + 4 - y), w = h * 260 / 220, x = W() * .4 - w / 2, px = x + w * 50 / 260, py = y + h * 14 / 220, pw = w * 160 / 260, ph = h * 176 / 220, s = pw / W() * 1.12, rw = pw / s, rh = ph / s, ox = (W() - rw) / 2, oy = top0 - rh * .44;
  q('.frame').style.cssText = `left:${x}px;top:${y}px;width:${w}px`; view = { s, x: px - ox * s, y: py - oy * s, ox, oy, rw, rh };
  o.style.cssText = `transform:translate(${view.x}px,${view.y}px) scale(${s});clip-path:inset(${oy}px ${W() - ox - rw}px ${H - oy - rh}px ${ox}px round 50% 50% 0 0/34% 34% 0 0)`; pan();
}

/* things in their place: further away is smaller, except on the wall */
// A small thing on a table goes where the table goes: its place is worked out from the picture of the table. If that is not there yet, the table does it later.
const box = t => { const d = nodes.get(t); if (!d) return null; const w = d.offsetWidth, h = d.offsetHeight; return { l: parseFloat(d.style.left) - w / 2, t: parseFloat(d.style.top) - h, w, h, z: +d.style.zIndex }; }, riders = t => t.id ? here().items.filter(i => i.top?.[0] === t.id) : [];
function put(it) {
  const d = nodes.get(it), [, wide, how, lamps] = ALL[it.n], hung = how === 'wall', on = it.top && here().items.find(i => i.id === it.top[0]), b = on && box(on), high = on && ALL[on.n][2] === 'wall'; if (on && !b) return;
  if (on) { it.x = (b.l + it.top[1] * b.w) / W(); it.y = high ? 0 : on.y; } const size_ = hung || high ? it.k * top0 / 312 : far(it.y) * it.k, w = wide * size_, y = on ? b.t + it.top[2] * b.h : hung ? it.y * top0 : Y(it.y);
  const left = it.x * W(); d.style.cssText = `left:${left}px;top:${y}px;width:${w}px;z-index:${on ? b.z + 1 + Math.round(it.top[2] * 10) : hung ? 5 : FLAT.includes(how) ? 6 + Math.round(it.y * 20) : Math.round(y)}`; d.classList.toggle('flip', it.f); riders(it).forEach(r => nodes.has(r) && put(r));
  if (d.cover) d.cover.style.cssText = `left:${left}px;top:${y}px;width:${w}px;z-index:${Math.round(y) + 5}`;
  if (d.seats) d.seats.style.cssText = `left:${left}px;top:${y - 44 * size_}px;width:${w}px;z-index:${Math.round(y) - 20}`; placeMeal();
  d.lamps.forEach((m, i) => { const [a, b, r] = lamps[i], s = r * size_ * 2, h = d.offsetHeight; m.style.cssText = `left:${left - w / 2 + (it.f ? 1 - a : a) * w - s / 2}px;top:${y - h + b * h - s / 2}px;width:${s}px;height:${s}px`; });
}
// Lets go of a small thing at this place on the screen: onto the nearest top under it, if there is one. `slack`: how many pixels beside it still count.
function setOn(it, x, y, slack) {
  let best = null; for (const t of here().items) { const m = TOPS[t.n], b = m && t !== it && box(t); if (!b || x < b.l + (m[0] - .03) * b.w || x > b.l + (m[1] + .03) * b.w || y < b.t + m[2] * b.h - slack || y > b.t + m[3] * b.h + slack) continue; if (!best || b.z > best.b.z) best = { t, b, m }; }
  if (!best) return false; const { t, b, m } = best; t.id ??= 1 + Math.max(0, ...here().items.map(i => i.id ?? 0)); it.top = [t.id, within((x - b.l) / b.w, m[0], m[1], .5), within((y - b.t) / b.h, m[2], m[3], m[2])]; put(it); return true;
}
function mount(it) {
  const [name, , how, lamps] = ALL[it.n], a = el('img', { src: src(it.n), alt: '', draggable: false }), d = el('button', { className: 'it' }, a); d.setAttribute('aria-label', name);
  d.classList.toggle('front', SMALL.has(it.n) || how === 'wall' && !TOPS[it.n]); if (how === 'sway') { a.classList.add('sway'); a.style.animationDelay = -Math.random() * 6 + 's'; }
  nodes.set(it, d); d.lamps = (lamps ?? []).map(() => { const m = el('div', { className: 'lamp', hidden: it.on === false }); q(indoors(it) ? '.rglow' : '.glow').append(m); return m; });
  if (how === 'bed') { d.cover = el('img', { className: 'it quilt', src: `art/house/${it.n.replace('bed', 'cover')}.webp`, alt: '', hidden: true }); stage(true).append(d.cover); }
  if (how === 'dine') { d.seats = el('img', { className: 'it seats' + (it.f ? ' flipped' : ''), src: `art/house/${it.n.replace('dining', 'chairs')}.webp`, alt: '' }); stage(true).append(d.seats); }
  if (how === 'tv') d.classList.toggle('cart', it.n === 'tvcart'), d.append(el('div', { className: 'telly', hidden: true })); a.onload = () => nodes.has(it) && put(it); if (framed(it)) hang(it, d).catch(console.error);
  if (how === 'music') { d.append(el('div', { className: it.n === 'player' ? 'disc' : 'bulbs' }, el('i'), el('i'))); d.classList.add('music'); d.classList.toggle('on', !!tuneOn()); }
  const shift = (x, y, slack) => { if (SMALL.has(it.n) && setOn(it, x, y, slack)) return; delete it.top; it.x = within(x / W(), ...span(), .5); it.y = within(how === 'wall' ? y / top0 : (y - top0) / deep(), 0, 1, .5); put(it); }; // x and y: where its foot is on the screen
  d.onpointerdown = e => {
    if (!editing) return; e.preventDefault(); d.setPointerCapture(e.pointerId); pick(it); const x0 = e.clientX, y0 = e.clientY, from = eye, x = parseFloat(d.style.left), y = parseFloat(d.style.top), g = G.getBoundingClientRect(); let mx = x0, my = y0; const to = () => shift(x + mx - x0 + (eye - from) * W(), y + my - y0, 16);
    d.onpointermove = m => { mx = m.clientX; my = m.clientY; grab = { to, by: Math.abs(mx - x0) < 14 ? 0 : mx < g.left + 40 ? -1 : mx > g.right - 40 ? 1 : 0 }; to(); }; d.onpointerup = d.onpointercancel = () => { d.onpointermove = grab = null; saveSettings(); }; // held at the edge of the screen, the room moves along
  };
  d.onkeydown = e => { const m = { ArrowLeft: [-.02, 0], ArrowRight: [.02, 0], ArrowUp: [0, -.02], ArrowDown: [0, .02] }[e.key]; if (!m || !editing) return; e.preventDefault(); shift(parseFloat(d.style.left) + m[0] * W(), parseFloat(d.style.top) + m[1] * (how === 'wall' ? top0 : deep()), 5); if (Math.abs(it.x - goal - .5) > .5) goal = keep(it.x - .5); saveSettings(); };
  d.onclick = () => {
    if (editing) return pick(it); if (how === 'car') return open('.gdate'); if (it.n === 'pond') return open('.pondside'); if (Object.hasOwn(THINGS.homes, it.n)) return door('house', d); if (indoors(it)) return use(it, d);
    if (how === 'pal') { a.classList.remove('hop'); void d.offsetWidth; a.classList.add('hop'); hearts(d); } else if (Object.hasOwn(THINGS.flowers, it.n)) { hearts(d, 3); remember(it, d); }
  };
  stage(indoors(it)).append(d); put(it);
}
// Tapping something in the house uses it.
function use(it, d) {
  const how = ALL[it.n][2];
  if (how === 'cook' || how === 'dine' && !KITCH.waiting()) { open('.gdish'); if (how === 'dine') q('.gdish .gsay').textContent = 'nothing on the table yet. What shall we cook?'; }
  else if (how === 'music') open('.gsongs'); else if (how === 'dine') live('dine', it); else if (how === 'tv' && cooking()) tvOn !== it ? switchOn(it) : channel === last_ ? tvOff() : turnOver();
  else if (d.lamps.length) { it.on = !it.on; d.lamps.forEach(m => { m.hidden = !it.on; }); saveSettings(); sky(); }
  else if (how === 'couch') live('sofa', it); else if (how === 'bed') live('sleep', it); else if (how === 'tv') tvOn === it ? turnOver() : live('tv', it);
  else if (how === 'nest') { hearts(d, 2); if (!C.busy) cat('nap', it); } else if (how === 'bowl') live('ice'); else if (d.shots?.length) showPage(d.shots[0].page); else { d.classList.remove('hop'); void d.offsetWidth; d.classList.add('hop'); }
}
function unmount(it) { const d = nodes.get(it); d.cover?.remove(); d.seats?.remove(); setTimeout(placeMeal); d.lamps.forEach(m => m.remove()); d.remove(); nodes.delete(it); }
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
  q('.gdish').hidden = card !== '.gdish'; if (card === '.gdish') dishes(); q('.gsongs').hidden = card !== '.gsongs'; if (card === '.gsongs') { dropping = false; songs(); }
  q('.gdate').hidden = card !== '.gdate'; if (card === '.gdate') Date_.dateCard(q('.gdate'), () => { open(''); door('trip'); }); const p = q('.pondside'); if (p.hidden === (card === '.pondside')) { p.hidden = !p.hidden; p.hidden ? Pond.stop() : Pond.start(sizes()); }
  if (card === '.gfood') { eater = size(0) < size(1) ? 0 : size(1) < size(0) ? 1 : eater; table(); live('dinner'); } else if (before === 'dinner' && playing) begin();
}
function pick(it) { nodes.get(sel)?.classList.remove('picked'); sel = it; nodes.get(it)?.classList.add('picked'); tray(); }
function tray() {
  const T = q('.gtabs'), B = q('.gtray .gthings'), at = T.scrollLeft;
  if (sel) {
    const it = sel, set = f => () => { f(); put(it); saveSettings(); }; B.hidden = true;
    return T.replaceChildren(pill('smaller', set(() => { it.k = Math.max(.5, it.k * .88); })), pill('bigger', set(() => { it.k = Math.min(1.8, it.k * 1.14); })), pill('turn round', set(() => { it.f = !it.f; })), pill('put away', () => { for (const r of riders(it)) { delete r.top; put(r); } here().items.splice(here().items.indexOf(it), 1); unmount(it); sel = null; saveSettings(); sky(); tray(); }), pill('done', () => pick(null)));
  }
  const shop = cooking() ? KITCHEN : inside() ? ROOM : THINGS, tabs = [...Object.keys(shop), ...(inside() ? ['walls', 'floors'] : ['scenery'])]; if (!tabs.includes(tab)) tab = tabs[0]; B.hidden = false; T.replaceChildren(...tabs.map(k => pill(k, () => { tab = k; B.scrollLeft = 0; tray(); }, k === tab))); T.scrollLeft = at;
  const tile = (n, name, fn, wide) => { const b = el('button', { className: wide ? 'wide' : '', onclick: fn }, el('img', { src: wide ? n : src(n), alt: '' })); b.setAttribute('aria-label', name); return b; };
  const paper = (part, set) => B.replaceChildren(...Object.keys(set).map(k => { const b = tile(`art/house/${part}-${k}.webp`, set[k], () => { here()[part] = k; saveSettings(); room(); tray(); }, true); b.setAttribute('aria-pressed', here()[part] === k); return b; }));
  if (tab === 'walls') return paper('wall', WALLS); if (tab === 'floors') return paper('floor', FLOORS);
  if (tab === 'scenery') return B.replaceChildren(...Object.keys(SCENES).map(k => { const b = tile(`art/garden/far-${k}.webp`, SCENES[k], () => { garden().scene = k; saveSettings(); scenery(); sky(); tray(); }, true); b.setAttribute('aria-pressed', garden().scene === k); return b; }));
  const mine = Object.keys(shop[tab]).filter(n => !Object.hasOwn(SOUVENIRS, n) || S.outings.gifts.includes(n)); if (!mine.length) return B.replaceChildren(el('p', { className: 'gsay', textContent: 'nothing here yet. Go on a date and bring something home' }));
  B.replaceChildren(...mine.map(n => tile(n, 'Add ' + shop[tab][n][0], () => {
    if (here().items.length >= MOST) return toast('There is no room left. Put something away first');
    const it = { n, x: goal + .35 + Math.random() * .3, y: (ALL[n][2] === 'wall' ? .5 : .2) + Math.random() * .15, k: 1, f: false, ...(inside() && { on: true }) }; here().items.push(it); mount(it); saveSettings(); sky(); pick(it);
  })));
}

/* what they can do: a small see-through menu that opens upwards. It stays open, so she can watch one and try the next. */
function acts() {
  q('.glist').replaceChildren(...Object.keys(ASK[part]).filter(can).map(k => { const b = pill(ASK[part][k], () => k === 'cook' ? open('.gdish') : k === 'date' ? open('.gdate') : k === 'fish' ? open('.pondside') : live(k, k === 'dine' ? find('dine') : k === 'listen'), k === before); b.dataset.act = k; return b; }),
    ...(part === 'us' ? [pill('all our emotes', () => pickUs((pose, who) => { asked = [pose, who]; open(''); live('emoji'); }))] : part === 'here' ? ['garden', 'house', 'kitchen'].filter(p => p !== place && (inside() || p !== 'kitchen')).map(p => pill({ garden: 'go to the garden', house: inside() ? 'go to the living room' : 'go in the house', kitchen: 'go to the kitchen' }[p], () => { open(''); door(p); })) : []));
  q('.gacts .gparts').replaceChildren(...Object.entries({ us: 'us', dance: 'dance', spot: 'Spot', here: 'here' }).map(([k, name]) => pill(name, () => { part = k; acts(); }, k === part)));
}

/* what shall we cook: the dishes in kitchen.js, or a picture of their own */
function dishes() {
  const B = q('.gdish .gthings'), add = el('button', { className: 'add', textContent: '+ our own food', onclick: () => pickPicture(s => { if (!S.menu.includes(s) && !FOOD.includes(s)) S.menu.push(s); S.menu = cleanMenu(S.menu); saveSettings(); open('.gdish'); }, false, true) });
  const tile = (id, name) => { const im = el('img', { alt: '' }), b = el('button', { onclick: () => { open(''); KITCH.order(id); } }, im); b.setAttribute('aria-label', name); if (DISHES[id]) im.src = `art/food/${id}.webp`; else picSrc(id).then(u => { if (u) im.src = u; else b.remove(); }); return b; };
  q('.gdish .gsay').textContent = 'what shall we cook?'; B.replaceChildren(...S.menu.map(s => tile(s, 'Cook your own food')), ...Object.entries(DISHES).map(([id, d]) => tile(id, 'Cook ' + d.name)), add); B.scrollLeft = 0;
}

/* what shall we listen to: the tunes in tunes.js, and songs from Spotify, which stay here with their covers */
let dropping = false;
// Music for the drive. This runs in the tap itself, because an iPhone only lets sound start there. Whatever is on stays on.
export function startMusic() { if (spot_()) return; const mine = S.songs.filter(s => s.uri); if (Tunes.now) return Tunes.hold(false); if (mine.length) spotify(pickOne(mine)); else Tunes.play(pickOne(['beach', 'hop', 'rain'])).catch(console.error); }
const spot_ = () => Spotify.now?.playing && Spotify.now, tuneOn = () => inside() && (Tunes.now || spot_()), tuneName = () => Tunes.TUNES[Tunes.now]?.name ?? S.songs.find(s => s.id && s.id === Tunes.now)?.name ?? (spot_() ? (spot_().track ?? spot_()).title : '');
// The music started, stopped or went on to the next tune.
function tuned() { if (!playing) return; Date_.song(tuneOn() ? { name: tuneName(), art: Tunes.now ? '' : (spot_()?.track ?? spot_())?.art } : null); G.style.setProperty('--beat', (Tunes.beat() || .6) + 's'); G.querySelectorAll('.it.music').forEach(d => d.classList.toggle('on', !!tuneOn())); sky(); if (!q('.gsongs').hidden) songs(); }
// Karaoke: a tune of ours by its name, or a song from the jukebox. In the tap itself, because an iPhone only lets sound start there.
function sing(s) { if (s.uri) { Tunes.stop(); if (spot_()?.uri !== s.uri) spotify(s); } else { hush(); Tunes.play(s.id).catch(console.error); } }
function put_on(id) { hush(); Tunes.play(id).catch(e => { console.error(e); toast('That song would not play'); }); open(''); live(pickOne(SUITS[id] ?? DANCES)); }
// A song picked in Spotify plays, and stays in the jukebox.
const fromSpotify = () => music(null, s => { pop.close(); if (!S.songs.some(x => x.uri === s.uri)) { if (S.songs.length < SONGS) { S.songs.push({ uri: s.uri, title: s.title, artist: s.artist, art: s.art }); saveSettings(); } else toast('The jukebox is full, so this one is not kept. Take one off first'); } playSpotify(s); });
function playSpotify(s) { if (spot_()?.uri !== s.uri) spotify(s); open(''); live(pickOne(DANCES)); }
function songs() {
  const B = q('.gsongs .gthings'), at = B.scrollLeft, tile = (id, name, c) => { const b = el('button', { className: 'song' + (dropping ? ' off_' : ''), onclick: () => dropping ? forget(id) : put_on(id) }, el('i'), el('span', { textContent: name })); b.style.setProperty('--c', c); b.setAttribute('aria-pressed', id === Tunes.now); b.setAttribute('aria-label', (dropping ? 'Take away ' : 'Play ') + name); return b; };
  const forget = async id => { if (!confirm('Take this song out of the jukebox?')) return; if (Tunes.now === id) Tunes.stop(); const file = S.songs.some(s => s.id === id); S.songs = S.songs.filter(s => (s.uri ?? s.id) !== id); saveSettings(); if (file) await dropMedia(id); dropping = dropping && S.songs.length > 0; songs(); };
  // Spotify covers are shown whole, never cut to a round label
  const cover = s => { const b = tile(s.uri, s.title, '#93b98a'), im = el('img', { src: s.art, alt: '' }); b.onclick = () => dropping ? forget(s.uri) : playSpotify(s); b.setAttribute('aria-pressed', spot_()?.uri === s.uri); if (s.art) { im.onerror = () => im.replaceWith(el('i')); b.querySelector('i').replaceWith(im); } return b; };
  const add = el('button', { className: 'add', textContent: '+ Spotify', onclick: fromSpotify }), mine = S.songs.map((s, i) => s.uri ? cover(s) : tile(s.id, s.name, ['#f4a3b6', '#a9c6ea', '#f7dd97', '#cfc0ea'][i % 4])), on = Tunes.now || spot_();
  q('.gsongs .gsay').textContent = dropping ? 'tap a song to take it away' : on ? 'playing ' + tuneName() : 'what shall we play?';
  B.replaceChildren(...(on && !dropping ? [pill('stop the music', () => { Tunes.stop(); Spotify.stop(); open(''); })] : []), ...(dropping ? mine : [add, ...mine, ...Object.entries(Tunes.TUNES).map(([id, t]) => tile(id, t.name, t.c))]), ...(mine.length ? [pill(dropping ? 'done' : 'take one off', () => { dropping = !dropping; songs(); })] : [])); B.scrollLeft = at;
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
// One more bite for one of them. Counted and saved straight away, so it stays even if she closes the app now.
const fill = (who, pen) => { const n = tummy(S.fed[who]); S.fed[who] = { at: Date.now(), n: pen ? slimmer(n) : Math.min(10, n + (n <= -1 ? 1.5 : 1)) }; saveSettings(); };
async function eat(s, from) {
  const pen = s === 's:ozempic', who = eater, puss = who === 2, one = puss ? C : A[who], was = puss ? 0 : size(who); if (!puss) fill(who, pen);
  stop(); G.querySelectorAll('.bite').forEach(b => b.remove());
  const r = from.getBoundingClientRect(), g = G.getBoundingClientRect(), im = el('img', { className: 'bite', src: from.querySelector('img').src, alt: '' }), k = far(one.y), mx = onGlass(one.x) - (puss ? 6 * k : 0), my = Y(one.y) - one.up - (puss ? 34 : pen ? 22 : 51) * k, at = (x, y, z) => `translate(${x}px,${y}px) scale(${z})`; G.append(im);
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
const BUG = { who: 4, x: .5, y: .5, up: 0, z: 0, on: false }; // the cockroach in moments.js. It walks like everybody else
let waits = [], asked = ['wave', 2], before = '';
const hold = (s, g = 'us') => new Promise((ok, no) => waits.push({ t: s, g, ok, no }));
const reach = (a, s = 9, g = 'us') => new Promise((ok, no) => waits.push({ t: s, a, g, ok, no }));
function stop(g = 'us') { const w = waits.filter(x => x.g === g); waits = waits.filter(x => x.g !== g); for (const a of g === 'cat' ? [C] : C.busy ? [...A, C] : A) a.to = null; w.forEach(x => x.no(OVER)); }
const withSpot = act => async (...x) => { stop('cat'); const me = C.busy = Symbol(); try { await act(...x); } finally { if (C.busy === me) { C.busy = false; if (playing) cat('sit'); } } };
// `wears`: something other than their own clothes, for a while
const looks = () => S.us.map((p, i) => A[i].wears ? { ...p, ...A[i].wears } : p);
const dress = (a, on) => { a.wears = on ?? null; a.now = PAIR.now = ''; };
function pose(a, name, say = POSES[name].cat ? undefined : '') {
  const key = [name, say, a === C ? '' : sizes()].join(); if (a.now !== key) { a.now = key; a.as = [name, say]; a.el.innerHTML = chibi(name, a.who, looks(), say, sizes()); a.el.style.setProperty('--d', 0); }
  if (a !== PAIR) a.el.hidden = false; stand(a); if (say) queueMicrotask(() => { onScreen(a.el.querySelector('.c-say')); if (onTrip() && a !== PAIR && a !== C) under(a); });
}
// On a date they talk over each other: whoever speaks last has their words one line lower.
function under(a) { const t = a.el.querySelector('.c-say'), o = A[1 - a.who].el, u = !o.hidden && o.querySelector('.c-say'); if (!t || !u) return; const r = t.getBoundingClientRect(), s = u.getBoundingClientRect(); if (r.left < s.right + 5 && r.right > s.left - 5 && r.top < s.bottom - 4 && r.bottom > s.top + 4) t.setAttribute('y', +t.getAttribute('y') + 42); }
// Words near the edge of the screen move in until they can be read.
function onScreen(t) {
  if (!t?.isConnected) return; const g = G.getBoundingClientRect(), way = (eye - goal) * W(), out = () => { const r = t.getBoundingClientRect(); return Math.min(0, r.left + way - g.left - 6) || Math.max(0, r.right + way - g.right + 6); }, by = out(); if (!by || Math.abs(by) > 150) return; // too far: whoever says it is in another part of the room
  const x = +t.getAttribute('x'), k = by / (t.getBoundingClientRect().width / t.getBBox().width); t.setAttribute('x', x - k); if (Math.abs(out()) > Math.abs(by)) t.setAttribute('x', x + k); // the other way round when they face left
}
function stand(a) { const y = Y(a.y), half = (a === PAIR ? 84 : a === C || a === BUG ? 0 : 44) * far(a.y), [lo, hi] = onTrip() ? [0, Date_.wide] : span(), x = Math.max(lo * W() + half, Math.min(hi * W() - half, X(a.x))); a.el.style.transform = `translate(${x}px,${y - a.up}px) scale(${far(a.y)})`; a.el.style.zIndex = Math.round(y) + a.z + (a.who === 0 ? 1 : 0); a.el.classList.toggle('behind', a.z < 0); }
// Up onto the couch or the bed, and down again.
function hop(a, x, y, up, z = 0) { Object.assign(a, { x, y, up, z }); a.el.classList.add('hopping'); stand(a); setTimeout(() => a.el.classList.remove('hopping'), 420); }
const down = a => a.up && hop(a, a.x, within(a.y + .05, 0, 1, .5), 0);
const face = (a, x) => { const d = Math.sign(x - a.x); a.el.style.setProperty('--d', d); a.el.classList.toggle('left', d < 0); };
const HALF = y => 37.4 * far(y) / W(); // how far each of them stands from the middle when they are together
function together(name, say = '') { PAIR.on = true; PAIR.to = null; PAIR.x = (A[0].x + A[1].x) / 2; PAIR.y = A[0].y; PAIR.up = A[0].up; PAIR.z = A[0].z; pose(PAIR, name, say); PAIR.el.classList.toggle('seated', PAIR.up > 0); PAIR.el.hidden = false; A.forEach(a => { a.el.hidden = true; }); }
function apart(name = 'stand') { PAIR.on = false; PAIR.to = null; PAIR.el.hidden = true; A[0].x = PAIR.x - HALF(PAIR.y); A[1].x = PAIR.x + HALF(PAIR.y); A[0].y = A[1].y = PAIR.y; A.forEach(a => pose(a, name)); }
const ponds = () => here().items.filter(i => i.n === 'pond').map(i => { const w = 98 * i.k * far(i.y); return { x: X(i.x), y: Y(i.y) - w * .46, a: w + 16, b: w * .46 + 14 }; });
const wet = (x, y, p) => Math.hypot((x - p.x) / p.a, (y - p.y) / p.b);
// While the menu is up they keep to the side it leaves free. In the house that is the floor between the couch and the bed.
const free = () => q('.gacts').hidden ? 1 : 1 - 200 / W();
function spot(a = .14, b = .86, c = .22, d = .84) { if (free() < 1) { b = Math.min(b, free() - .17); a = Math.min(a, b - .1); if (inside()) [c, d] = [.2, .38]; } for (let i = 0; i < 30; i++) { const s = { x: a + Math.random() * (b - a), y: c + Math.random() * (d - c) }; if (ponds().every(p => wet(X(s.x), Y(s.y), p) > 1.25)) return s; } return { x: .3, y: .7 }; }
const PACE = { '-2': 20, '-1': 36, 0: 46, 1: 38, 2: 26 };
function walk(a, to, how = a === C ? 'catwalk' : 'walk', pace) { if (a.up) hop(a, a.x, within(a.y + .05, 0, 1, .5), 0); a.z = 0; pose(a, how); a.to = to; const secs = ['run', 'chase', 'flee'].includes(how) ? 5 : 12; a.v = pace ?? (a === C ? 30 : PACE[size(a.who)]); if (!onTrip()) a.v = Math.max(a.v, Math.hypot(X(to.x) - X(a.x), Y(to.y) - Y(a.y)) / secs * 1.15); /* from the other end of the room they hurry a little */ return reach(a, secs, a === C && !C.busy ? 'cat' : 'us'); }
// Somewhere nothing stands in front of them. `more`: who else stands in the row, counted in steps to the side; `m` is which side.
function clearing(a = inside() ? .2 : .28, b = inside() ? .8 : .72, more = [], side) { if (free() < 1 && more.length) a = .1; const flat = ['wall', ...FLAT], tall = t => ALL[t.n][2] === 'car' ? .17 : cooking() ? ((nodes.get(t).offsetHeight || 110) + (nodes.get(t).seats ? 44 : 0)) / deep() : ALL[t.n][1] * t.k / 420; for (let i = 0; i < 400; i++) { const s = spot(a, b, .3, .84); if (more.length) s.m = side ?? (Math.random() < .5 ? -1 : 1); const row = [s, ...more.map(n => beside(s, n))]; if (row.every(s => s.x > .07 && s.x < free() - .055) && !row.some(s => here().items.some(t => !t.top && !flat.includes(ALL[t.n][2]) && Math.abs(rel(t) - s.x) < (more.length ? .11 : .24) + ALL[t.n][1] * t.k / 900 && t.y > s.y - .03 && t.y < s.y + tall(t)))) return s; } return cooking() ? spot(.24, .46, .46, .52) : inside() ? spot(.62, .78, .6, .84) : spot(.3, .7, .36, .8); }
async function meet() { const s = clearing(), h = HALF(s.y); await Promise.all([walk(A[0], { x: s.x - h, y: s.y }), walk(A[1], { x: s.x + h, y: s.y })]); A[0].x = s.x - h; A[1].x = s.x + h; A[0].y = A[1].y = s.y; }
async function pairUp(name, secs, say) { await meet(); together(name, say); await hold(secs); apart(); }
const pickOne = l => l[Math.floor(Math.random() * l.length)], maybe = n => Math.random() < n;
// Lara is very, very ticklish. Touch her and she screams, and then goes on with what she was doing.
async function geli() {
  const a = A[0], was = a.as; if (['gasp', 'geli', 'cross'].includes(was[0])) return; let now; const show = (name, say) => { pose(a, name, say); now = a.now; }, later = s => new Promise(ok => setTimeout(ok, s * 1000)), mine = () => playing && a.now === now && !a.el.hidden; // the story may have gone on in the meantime
  show('gasp', 'AAAAAH!!'); await later(1.1); if (!mine()) return; show('geli', "it's so geli..."); await later(2.2); if (mine()) pose(a, ...was);
}
// Something in the house to sit on, sleep in or watch.
const find = (how, by) => { const l = here().items.filter(i => ALL[i.n][2] === how), near = l.filter(inView); return by ? l.sort((a, b) => Math.abs(a.x - by.x) - Math.abs(b.x - by.x))[0] : pickOne(near.length ? near : l); }; // one we can see first, or the one closest to `by`

/* on the couch. With Spot there are three ways to sit: her at the end, her in the middle, or her along the top, glaring. */
async function settle(it, her) {
  aim(it); const d = nodes.get(it), w = d.offsetWidth / W(), h = d.offsetHeight, y = within(it.y + .05, 0, 1, .2), [l, r, c] = her ? pickOne([[-.21, .02, .27], [-.22, .22, 0], [-.12, .11, null]]) : [-.12, .11, null], at = o => within(rel(it) + o * w, .05, .95, .5);
  await Promise.all([walk(A[0], { x: at(l), y }), walk(A[1], { x: at(r), y }), ...(her ? [walk(C, { x: at(c ?? .3), y }, 'catwalk', 70)] : [])]);
  [l, r].forEach((o, i) => { hop(A[i], rel(it) + o * w, it.y, h * .29, 2); pose(A[i], 'sit'); });
  if (her) { hop(C, rel(it) + (c ?? 0) * w, it.y, h * (c === null ? .74 : .29), c === null ? 1 : 4); pose(C, c === null ? 'catperch' : 'catwatch'); }
  await hold(.7); return r - l < .3; // are they next to each other?
}
let tvOn = null, channel = 0, last_ = 0; // last_: the show after which another tap switches it off
const switchOn = it => { tvOff(); tvOn = it; channel = Math.floor(Math.random() * SHOWS.length); last_ = (channel + SHOWS.length - 1) % SHOWS.length; show(); }, onTV = () => tvOn && { x: rel(tvOn), channel };
const watching = () => SHOWS[channel];
function show() { const s = nodes.get(tvOn)?.querySelector('.telly'); if (!s) return; s.innerHTML = `<svg viewBox="0 0 100 74" preserveAspectRatio="xMidYMid slice" role="img" aria-label="On TV: ${watching().name}">${watching().art}</svg>`; s.hidden = false; q('.gname span').textContent = 'watching ' + watching().name; }
function turnOver() { channel = (channel + 1) % SHOWS.length; show(); }
function tvOff() { if (!tvOn) return; const s = nodes.get(tvOn)?.querySelector('.telly'); tvOn = null; if (s) s.hidden = true; if (playing) sky(); }
async function watch(it, her) {
  const tv = it ?? find('tv'), close = await settle(find('couch', tv), her); [...A, ...(her ? [C] : [])].forEach(a => face(a, rel(tv))); tvOn = tv; channel = Math.floor(Math.random() * SHOWS.length); show();
  try {
    for (let i = 0; i < 9; i++) {
      if (i && i % 3 === 0) turnOver(); const s = watching(), who = Math.floor(Math.random() * 2);
      if (i % 3 === 2 && close) together(s.scary ? 'hug' : pickOne(['lean', 'lean', 'kiss', 'hug']), s.scary ? "it's okay" : ''); // the end of every show is a cuddle
      else { const [p, say] = s.us[i % 3], [p2] = maybe(.6) ? [p] : ['snack']; pose(A[who], p, say); pose(A[1 - who], p2 === 'cry' ? 'love' : p2, ''); if (her) pose(C, ...pickOne([s.cat, ['catwatch', ''], ['catslump', '']])); [...A, C].forEach(a => face(a, rel(tv))); }
      if (her && i % 3 === 2) hearts(C.el, 1); await hold(4.6); if (PAIR.on) apart('sit');
    }
  } finally { tvOff(); }
}

const YIPS = ['yip!', 'yip! yip!', 'mrrp! yip!', 'ice?? yip!'];
let begging = false, giving = null, entering = false;
const beside = (a, far_ = 1) => { const m = a.m ?? (a.x > .5 ? -1 : 1); return { x: a.x + m * far_ * 62 * far(a.y) / W(), y: within(a.y + .012, 0, 1, .5) }; };
// The other one stands a little further along and watches.
const aside = async (a, to) => { const b = A[1 - a.who]; await walk(b, to); pose(b, 'stand'); face(b, a.x); };
const audience = (x, y) => { down(C); return walk(C, { x: x > .5 ? x - .37 : x + .37, y: within(y + .03, 0, 1, .5) }, 'catwalk', 70).then(() => pose(C, pickOne(['catbop', 'catbop', 'catloaf', 'catmeh']), '')); };
const ACTS = {
  roam: () => Promise.all(A.map(async (a, i) => { for (let n = 0; n < 2; n++) { if (i) await hold(.4 + Math.random()); await walk(a, inside() ? clearing(.12, .88) : spot()); const p = tuneOn() && maybe(.75) ? pickOne(MOVES) : pickOne(['stand', 'stand', 'wave', 'love', ...ALONE, ...(night > .6 ? ['yawn', 'yawn'] : []), ...(size(a.who) === 2 ? ['burp', 'fart'] : [])]); pose(a, size(a.who) === -1 ? 'pout' : p); await hold(1.6 + Math.random() * 2.4 + (ALONE.includes(p) || MOVES.includes(p) ? 2.4 : 0)); } })),
  peek: () => pairUp('peek', 9.6),
  gaze: async () => { await meet(); together('gaze'); for (let i = 0; i < 4; i++) { await hold(4.5); if (night > .6 && garden().weather === 'clear') bits.push({ k: 'shoot', x: W() * (.3 + Math.random() * .5), y: 40 + Math.random() * 70, s: 1, t: 0, life: 1.1 }); } apart(); },
  // While the food is out they stand just above it, waiting. Spot sits in the middle and begs.
  dinner: withSpot(async () => { const y = within((q('.gfood').offsetTop - 30 - top0) / deep(), .02, .8, .3); await Promise.all([...A.map((a, i) => walk(a, { x: .26 + i * .48, y }, 'walk', 130)), walk(C, { x: .51, y }, 'catwalk', 130)]); for (const a of A) pose(a, ...({ '-2': ['starve', 'feed me'], '-1': ['pout', 'hungry'] }[size(a.who)] ?? ['stand'])); pose(C, 'catmew', 'mrrp?'); await hold(3600); }),
  hug: () => pairUp('hug', 20),
  // One of them is busy with something nice. The other one comes closer, and closer, and BOO. And then a hug.
  sneak: async () => {
    const [v, s] = maybe(.5) ? A : [A[1], A[0]], at = clearing(undefined, undefined, [3]), to = n => beside(at, n); await Promise.all([walk(v, at), walk(s, to(3))]); const calm = pickOne(['boba', 'guitar', 'whistle', 'hula', 'phones', 'phones', 'groove']), back = () => { v.el.style.setProperty('--d', -at.m); };
    pose(v, calm, ''); pose(s, 'shh', 'shhh'); await hold(2); for (const n of [2.4, 1.8]) { await walk(s, to(n), 'sneak', 24); if (n > 2) { pose(v, 'stand', 'hm?'); face(v, s.x); pose(s, 'whistle', 'la la la'); await hold(2.2); pose(v, calm, ''); back(); pose(s, 'shh', 'hehe'); await hold(1.2); } }
    await walk(s, to(1.15), 'sneak', 20); await hold(.5); pose(s, 'boo', 'BOO!'); pose(v, 'gasp', 'AAAAH!'); hop(v, v.x, v.y, 46 * far(v.y)); await hold(.42); hop(v, v.x, v.y, 0); await hold(1.6); pose(s, 'laugh', 'haha'); pose(v, 'pout', 'hey!'); face(v, s.x); await hold(2.4);
    pose(s, 'love', 'sorry, come here'); await hold(1.8); await meet(); together('hug', 'got you'); hearts(PAIR.el, 7); await hold(6); if (maybe(.5)) { together('kiss', ''); await hold(3); } together('hug', ''); await hold(4); apart('love'); await hold(1.4);
  },
  // Nothing to do, until somebody notices.
  bored: async () => {
    const [a, b] = maybe(.5) ? A : [A[1], A[0]], at = clearing(undefined, undefined, [2.4]); await Promise.all([walk(a, at), walk(b, beside(at, 2.4))]); pose(b, pickOne(ALONE), ''); pose(a, 'bored', a.who ? 'so bored' : 'bil. so bored'); await hold(4); pose(a, 'bored', '...'); await hold(1.6); pose(b, 'stand', 'hm?'); face(b, a.x); await hold(1.6);
    await walk(b, beside(at, 1.15)); face(b, a.x); pose(b, 'love', "what's wrong?"); await hold(2); pose(b, 'love', ''); pose(a, 'bored', "I'm bored"); await hold(2); pose(a, 'bored', ''); pose(b, 'crazy', 'look at me!'); await hold(2.8); pose(a, 'bored', '...'); await hold(1); pose(a, 'bored', ''); pose(b, pickOne(['robot', 'hula', 'guitar']), 'and now?'); await hold(2.6); pose(b, 'love', ''); pose(a, 'laugh', 'okay, haha'); await hold(2.2);
    await meet(); together(a.who ? 'lean' : 'pat', a.who ? "I'm here" : 'there there'); await hold(4.5); together(pickOne(['dance', 'spin', 'piggy']), ''); hearts(PAIR.el, 4); await hold(7); together('hug', 'better?'); hearts(PAIR.el, 5); await hold(5); apart('love'); await hold(1.2);
  },
  // A head on a lap: on the couch, or on the grass. Spot curls up next to them.
  lap: withSpot(async () => {
    const it = inside() && find('couch'), side = pickOne([-1, 1]), nice = ['comfy', '', "don't move", 'five more minutes', '']; if (it) await settle(it, false); else await meet();
    let n = pickOne(['lap', 'lapb']); together(n, 'comfy'); const x = within(PAIR.x + side * (it ? .3 : .27), .1, .9, .5), y = within(PAIR.y + (it ? .06 : .01), 0, 1, .5); walk(C, { x, y }, 'catwalk', 50).then(() => pose(C, pickOne(['catcurl', 'catloaf', 'catbelly']), ''), () => {});
    for (let i = 0; i < 5; i++) { await hold(5); if (i === 2 && maybe(.5)) { together('hug', 'now you'); await hold(2.4); n = n === 'lap' ? 'lapb' : 'lap'; } together(n, nice[i]); if (i % 2) hearts(PAIR.el, 2); }
    apart(it ? 'sit' : 'love'); await hold(1.6);
  }),
  // Somebody picks Spot up. She is heavy, floppy and has no opinion.
  carry: withSpot(async () => {
    let [a, b] = maybe(.5) ? A : [A[1], A[0]], how = pickOne(['carry', 'cradle']); down(C); pose(C, 'catsit', ''); const m = C.x > .5 ? -1 : 1; await Promise.all([walk(a, { x: within(C.x + m * 62 * far(C.y) / W(), .08, .92, .5), y: C.y }), walk(b, clearing(.12, .88))]); face(a, C.x); pose(a, 'pet', 'come here'); pose(b, 'stand'); await hold(1.8);
    try {
      for (let i = 0; i < 2; i++) {
        C.el.hidden = true; pose(a, how, how === 'carry' ? pickOne(['look at her', 'she is so long']) : 'our baby'); hearts(a.el, 4); await hold(3); await walk(a, clearing(.14, .86), how, 26); pose(a, how, pickOne(['so heavy', 'this face', 'look, Lara'.replace('Lara', S.us[1 - a.who].name)])); await hold(2.6);
        await walk(b, { x: within(a.x + (a.x > .5 ? -1 : 1) * 66 * far(a.y) / W(), .08, .92, .5), y: a.y }); face(b, a.x); pose(b, 'love', i ? 'hehe' : 'my turn'); await hold(1.8); if (!i) { pose(a, 'love', ''); [a, b] = [b, a]; how = how === 'carry' ? 'cradle' : 'carry'; }
      }
    } finally { Object.assign(C, { x: within(a.x + (a.x > .5 ? -.16 : .16), .08, .92, .5), y: within(a.y + .02, 0, 1, .5), up: 0, z: 0 }); C.el.hidden = false; }
    pose(a, 'laugh', ''); pose(C, ...pickOne([['catblep', 'blep'], ['catmeh', 'finally'], ['catfreeze', '...']])); await hold(3);
  }),
  // Out of nowhere, at full speed. They can only watch.
  zoom: withSpot(async () => { A.forEach(down); A.forEach(a => pose(a, 'stand', '')); await zoom('us', i => { const a = A[i % 2]; pose(A[1 - a.who], 'stand', ''); pose(a, ...pickOne([['gasp', 'zoomies!'], ['laugh', 'hahaha'], ['gasp', 'careful!'], ['stand', '...']])); A.forEach(p => face(p, C.to?.x ?? C.x)); }); A.forEach(a => pose(a, 'laugh', a.who ? 'silly cat' : '')); await hold(2.4); }),
  // Whoever wrote the letter comes all the way over with it, and holds it out until it is taken.
  letter: async () => {
    const p = waiting(); if (!p) return; const from = p.letter.from, by = A[from], to = A[1 - from], at = clearing(undefined, undefined, [1.6]); if (entering) Object.assign(by, { x: at.m > 0 ? .95 : .05, y: at.y });
    await Promise.all([walk(to, at), walk(by, beside(at, 1.6), 'walk', 40)]); face(by, to.x); face(to, by.x); giving = p;
    try { for (let i = 0; ; i++) { pose(by, 'note', i % 2 ? 'open it!' : 'for you!'); pose(to, i ? 'love' : 'jump', i ? '' : 'for me?'); if (!i) hearts(to.el, 4); if (idle()) tag(by.el, 'a letter from ' + NAMES[from], 'tap to open', () => live('take'), true); await hold(6); } } finally { giving = null; q('.gtag').hidden = true; }
  },
  take: async () => { const p = waiting(); if (!p) return; const by = A[p.letter.from], to = A[1 - p.letter.from]; pose(by, 'love', ''); pose(to, 'note', ''); hearts(to.el, 6); await hold(1.3); readLetter(p); },
  /* dancing, with Spot at the side instead of in front. The steps keep to the beat of whatever is playing */
  slowdance: withSpot(async () => {
    const [a, b] = maybe(.5) ? A : [A[1], A[0]], four = 4 * (Tunes.beat() || .6), h = clearing(); await Promise.all(A.map((p, i) => walk(p, { x: h.x + (i ? 1 : -1) * 1.5 * HALF(h.y), y: h.y }))); face(a, b.x); face(b, a.x); pose(b, 'stand', ''); pose(a, 'give', 'shall we?'); await hold(2.2); pose(a, 'love', ''); pose(b, 'jump', 'yes!'); hearts(b.el, 4); await hold(1.6);
    await meet(); for (let i = 0; i < 2; i++) { together('slow', ''); if (!i) audience(PAIR.x, PAIR.y).catch(() => {}); await hold(four * 3); hearts(PAIR.el, 2); together('twirl', 'wheee'); await hold(four * 2); } together('slow', pickOne(['', 'my favourite place'])); hearts(PAIR.el, 5); await hold(four * 3); together('kiss', ''); await hold(3); apart('love'); await hold(1.4);
  }),
  goofy: withSpot(async () => {
    const [a, b] = maybe(.5) ? A : [A[1], A[0]], at = clearing(undefined, undefined, [1.7]), show = [['wiggle', 'wiggle!'], ['chicken', 'bawk bawk'], ['disco', 'ow!']].sort(() => Math.random() - .5); await Promise.all([walk(a, at), walk(b, beside(at, 1.7)), audience((at.x + beside(at, 1.7).x) / 2, at.y)]);
    for (const [i, [move, say]] of show.entries()) { const [on, off] = i % 2 ? [b, a] : [a, b]; pose(off, 'stand', i ? '' : 'hm?'); face(off, on.x); pose(on, move, say); await hold(2.4); pose(off, i === 1 ? 'gasp' : 'laugh', i === 1 ? (off.who ? 'what is that' : 'what the freak') : 'hahaha'); pose(on, move, ''); await hold(2.8); }
    for (const p of A) pose(p, show[1][0], p === a ? 'together!' : ''); hearts(a.el, 3); hearts(b.el, 3); await hold(6); pose(a, 'laugh', 'hahaha'); pose(b, 'laugh', ''); await hold(2.2); await meet(); together('hug', 'you goof'); await hold(3); apart();
  }),
  // side by side, the same little steps at the same time
  match: withSpot(async () => {
    const eight = 8 * (Tunes.beat() || .6), at = clearing(undefined, undefined, [1.65]), both = (p, say = '') => { A.forEach(a => { a.now = ''; }); A.forEach(a => pose(a, p, a === A[1] ? '' : say)); }; await Promise.all([walk(A[0], at), walk(A[1], beside(at, 1.65)), audience((at.x + beside(at, 1.65).x) / 2, at.y)]); A[1].y = A[0].y; stand(A[1]);
    pose(A[0], 'wave', 'ready?'); pose(A[1], 'jump', ''); await hold(1.6); both('steps', 'and one, two'); await hold(eight); both('steps'); await hold(eight * 2); both('groove'); await hold(eight / 2); both('steps'); await hold(eight * 2); both('jump', 'we did it!'); hearts(A[0].el, 4); hearts(A[1].el, 4); await hold(2.2); await meet(); together('five', 'high five!'); await hold(3.4); apart();
  }),
  // Spot has rhythm. She would never admit it.
  spotdance: withSpot(async () => {
    let [a, b] = maybe(.5) ? A : [A[1], A[0]]; const at = clearing(undefined, undefined, [1.7]), mid = beside(at, .85), four = 4 * (Tunes.beat() || .6); down(C); await Promise.all([walk(a, at), walk(b, beside(at, 1.7)), walk(C, { x: mid.x, y: within(mid.y + .035, 0, 1, .5) }, 'catwalk', 60)]);
    pose(a, 'groove', ''); pose(b, 'wiggle', ''); pose(C, 'catmeh', ''); await hold(3); pose(C, 'catbop', ''); await hold(1.6); pose(a, 'gasp', 'look!'); face(a, C.x); pose(b, 'laugh', ''); await hold(2.4); pose(a, 'groove', ''); pose(b, 'groove', ''); await hold(4);
    try { for (let i = 0; i < 2; i++) { C.el.hidden = true; pose(a, 'waltz', i ? 'my turn' : 'dance with me'); pose(b, pickOne(['groove', 'laugh']), ''); hearts(a.el, 4); await hold(four * 2.5); pose(a, 'waltz', ''); await hold(four); if (!i) [a, b] = [b, a]; } } finally { C.el.hidden = false; }
    pose(C, 'catjive', ''); pose(a, 'gasp', 'wow!'); pose(b, 'laugh', ''); await hold(3); A.forEach(p => pose(p, 'wiggle', '')); await hold(4.5); pose(C, 'catfreeze', '...'); A.forEach(p => { pose(p, 'stand', ''); face(p, C.x); }); await hold(1.8); pose(C, 'catmeh', 'what?'); A.forEach(p => pose(p, 'laugh', '')); await hold(3);
  }),
  // Headphones on, eyes shut. Now and then the other one wants to know what is so good. `it`: asked for from the menu, then always.
  listen: async it => {
    const [a, b] = maybe(.5) ? A : [A[1], A[0]], m = a.who ? -1 : 1, sofa = inside() && !cooking() && maybe(.5) && find('couch'), d = sofa && (aim(sofa), nodes.get(sofa)), at = sofa ? { x: within(rel(sofa) + (a.who ? .11 : -.12) * d.offsetWidth / W(), .05, .95, .5), y: within(sofa.y + .05, 0, 1, .2) } : clearing(undefined, undefined, [1.3, 2.4], m), next_ = sofa ? { x: rel(sofa) + (b.who ? .11 : -.12) * d.offsetWidth / W(), y: at.y } : { x: at.x + m * 2 * HALF(at.y), y: at.y };
    const sit = (p, o) => { if (sofa) hop(p, rel(sofa) + o * d.offsetWidth / W(), sofa.y, d.offsetHeight * .29, 2); }; const other = walk(b, { x: within(next_.x + m * .16, .08, .92, .5), y: within(at.y + .1, 0, 1, .5) }); other.catch(() => {}); await walk(a, at); sit(a, a.who ? .11 : -.12); pose(a, 'phones', ''); await other; pose(b, pickOne(['stand', 'boba', 'whistle']), ''); await hold(6);
    if (!it && maybe(.4)) { pose(a, 'phones', pickOne(['mmm', 'la la la', ''])); await hold(9); pose(a, 'love', ''); down(a); await hold(1); return; }
    pose(b, 'stand', 'hm?'); face(b, a.x); await hold(1.8); await walk(b, { x: next_.x + (sofa ? 0 : m * .05), y: next_.y }); face(b, a.x); pose(b, 'love', 'what is it?'); await hold(2); pose(a, 'sit', 'oh! come here'); face(a, b.x); pose(b, 'jump', ''); await hold(1.8);
    if (sofa) sit(b, b.who ? .11 : -.12); else { Object.assign(b, next_); A[1].y = A[0].y; stand(b); } pose(b, 'sit', ''); await hold(.5); together('share', ''); hearts(PAIR.el, 5); await hold(8); together('share', pickOne(['our song', 'ooh, this one', 'again!'])); await hold(5); together('share', ''); hearts(PAIR.el, 3); await hold(9); apart(sofa ? 'sit' : 'love'); await hold(1.4);
  },
  silly: () => pairUp('silly', 11, 'blehhh'),
  spin: () => pairUp('spin', 10.4, 'wheeee'),
  play: () => pairUp(pickOne(['five', 'piggy', 'pat', 'dance', 'kiss', 'lean', 'bonk']), 8.5),
  tickle: async () => { await meet(); together('tickle', 'AAAAAH!!'); await hold(2.6); together('tickle', "it's so geli..."); await hold(3); together('tickled', 'your turn!'); await hold(4.5); together('hug'); await hold(2.4); apart(); },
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
    const it = at ?? find('bed'); aim(it); const d = nodes.get(it), w = d.offsetWidth / W(), h = d.offsetHeight, side = o => within(rel(it) + o * w, .06, .94, .5);
    await Promise.all([walk(A[0], { x: side(-.4), y: it.y }), walk(A[1], { x: side(.62), y: it.y })]); A.forEach(a => pose(a, 'yawn', '')); await hold(2.8);
    A.forEach((a, i) => { hop(a, rel(it) + (i ? .19 : -.19) * w, it.y, h * .42, 1); pose(a, 'nap'); }); d.cover.hidden = false;
    try {
      if (maybe(.75)) { await walk(C, { x: side(.62), y: it.y }, 'catwalk', 60); hop(C, rel(it), it.y, h * .13, 8); pose(C, pickOne(['catcurl', 'catloaf', 'catbelly'])); } else { await walk(C, clearing()); pose(C, 'catbelly'); }
      await hold(48); pose(C, 'catmew', 'mrrp!'); A.forEach(a => pose(a, 'nap')); await hold(2);
    } finally { d.cover.hidden = true; }
    A.forEach((a, i) => { hop(a, side(i ? .62 : -.4), it.y, 0); pose(a, 'yawn', i ? '' : 'morning'); }); await hold(3);
  }),
};
// A wiggle, then off she goes, from one end to the other, and then nothing happened.
async function zoom(g, seen = () => {}) {
  down(C); pose(C, 'catwiggle', ''); await hold(1.5, g); let side = C.x > .5;
  for (let i = 0; i < 7; i++) { side = !side; const to = { x: side ? .82 + Math.random() * .1 : .08 + Math.random() * .1, y: .24 + Math.random() * .58 }, sofa = i === 3 && inside() && find('couch'), high = sofa && inView(sofa) && sofa; if (high) { await walk(C, { x: rel(high), y: within(high.y + .06, 0, 1, .5) }, 'catzoom', 290); hop(C, rel(high), high.y, nodes.get(high).offsetHeight * .3, 4); seen(i); await hold(.35, g); } else { const run = walk(C, to, 'catzoom', 290); seen(i); await run; } }
  pose(C, 'catfreeze', '...'); await hold(2.6, g); pose(C, ...pickOne([['catmeh', 'what?'], ['catblep', 'blep'], ['catsit', '']])); await hold(2.4, g);
}
const KITCH = kitchenActs(); Object.assign(ACTS, moments(), nights(), { cook: KITCH.cook, dine: KITCH.dine, trip: withSpot(Date_.trip), gift: Date_.gift });
const ALONE = ['crazy', 'robot', 'guitar', 'hula', 'boba', 'phones', 'phones', 'groove', 'wiggle'], MOVES = ['groove', 'groove', 'wiggle', 'chicken', 'disco'];
// which dances go with which tune
const DANCES = ['goofy', 'match', 'spotdance', 'slowdance'], SUITS = { rain: ['slowdance', 'listen'], box: ['slowdance', 'spotdance'], waltz: ['slowdance'], hop: ['goofy', 'match', 'spotdance'], beach: ['match', 'goofy', 'spotdance'], disco: ['goofy', 'match'] };
const ASK = {
  us: { hug: 'a long hug', sneak: 'sneak up, BOO!', bored: 'so bored', lap: 'rest on a lap', tickle: 'tickle', silly: 'crazy face', spin: 'spin around', starve: 'cry for food', roam: 'just wander' },
  dance: { slowdance: 'slow dance', goofy: 'silly dances', match: 'the same steps', spotdance: 'dance with Spot', listen: 'headphones' },
  spot: { zoom: 'zoomies!', carry: 'carry Spot', rub: "rub Spot's belly", snub: 'pet Spot', ice: 'Spot wants ice' },
  here: { date: 'go on a date', cook: 'cook together', dine: 'eat together', fish: 'go fishing', brolly: 'share an umbrella', puddle: 'jump in puddles', cocoa: 'cocoa and a blanket', look: 'look at our photos', thisday: 'on this day', blackout: 'the lights go out', bath: "Spot's bath day", pillows: 'pillow fight', masks: 'face mask night', sofa: 'sit on the couch', tv: 'watch TV', sleep: 'go to sleep', tag: 'play tag', gaze: 'look at the sky', peek: 'look at the floor' },
};
// What there is to do here: the house needs the couch, the TV and the bed for theirs, and running and lying on the grass are for outside.
const raining = () => garden().weather === 'rain' && garden().scene !== 'snow', can = a => ({ fish: () => !inside() && here().items.some(i => i.n === 'pond'), brolly: () => !inside() && raining(), puddle: () => !inside() && raining(), cocoa: () => place === 'house' && find('couch'), look: () => here().items.some(i => nodes.get(i)?.shots?.length), thisday: () => !!remembered(), cook: () => cooking() && find('cook'), dine: () => cooking() && KITCH.waiting(), lap: () => !cooking() && (!inside() || find('couch')), sofa: () => inside() && find('couch'), tv: () => inside() && find('couch') && find('tv'), sleep: () => inside() && find('bed'), blackout: () => place === 'house', bath: () => place === 'house', pillows: () => place === 'house', masks: () => place === 'house', tag: () => !inside(), gaze: () => !inside(), peek: () => !inside() })[a]?.() ?? !['sofa', 'tv', 'sleep', 'cook', 'lap'].includes(a);
function next() {
  if (waiting()) return 'letter';
  if (sizes().includes(-2)) return 'starve';
  if (before !== 'roam') return 'roam';
  if (inside() && !onTrip() && Date.now() > S.outings.roach) return 'lipas';
  const dry = garden().weather !== 'rain', late = night > .6, list = ['silly', 'spin', 'play', 'play', 'rub', 'snub', 'ice', 'tickle', 'hug', 'sneak', 'sneak', 'bored', 'lap', 'lap', 'carry', 'carry', 'listen', 'listen', ...Array(tuneOn() ? 5 : 1).fill(['slowdance', 'goofy', 'match', 'spotdance']).flat(), ...(cooking() ? KITCH.waiting() ? Array(30).fill('dine') : ['cook', 'cook', 'cook', 'cook', 'cook', 'cook'] : inside() ? ['pillows', 'masks', ...(night > .6 ? ['blackout', 'masks'] : []), 'sofa', 'sofa', 'tv', 'tv', 'tv', ...(late ? ['sleep', 'sleep', 'sleep', 'sleep'] : [])] : ['peek', ...(isCalm() ? [] : ['tag']), ...(dry ? late ? ['gaze', 'gaze', 'gaze'] : ['gaze'] : [])])];
  list.push('look', 'look', ...(raining() ? Array(6).fill(inside() ? 'cocoa' : ['brolly', 'puddle']).flat() : []));
  return pickOne(list.filter(a => a !== lastAct && can(a)));
}
let lastAct = '';
const begin = () => live(onTrip() ? 'trip' : waiting() ? 'letter' : sizes().includes(-2) ? 'starve' : 'roam');
async function live(first, it) {
  stop(); if (PAIR.on) apart(); PAIR.el.hidden = true; q('.gtag').hidden = true;
  try { for (let a = first; playing; a = next(), it = undefined) { settleAt(goal); before = a; if (a !== 'roam') lastAct = a; G.querySelectorAll('.glist [data-act]').forEach(b => b.setAttribute('aria-pressed', b.dataset.act === a)); await ACTS[a](it); } } catch (e) { if (e !== OVER) { console.error(e); } }
}

/* Spot, when nobody needs her: mostly asleep */
const NAPS = ['catloaf', 'catbelly', 'catcurl', 'catslump'], rest = (p, s, say) => { pose(C, p, say); return hold(s, 'cat'); };
const CAT = {
  sit: () => { down(C); return rest('catsit', 3 + Math.random() * 3, ''); },
  nap: async it => {
    it ??= inside() && maybe(.6) ? find('nest') : null; if (!it) { await walk(C, clearing()); return rest(pickOne(NAPS), 16 + Math.random() * 14); }
    await walk(C, { x: rel(it), y: within(it.y + .02, 0, 1, .5) }); const d = nodes.get(it); if (!d) return; const high = it.n === 'tower'; hop(C, rel(it), it.y, d.offsetHeight * (high ? .76 : .28), high ? 3 : 1); await rest(high ? 'catloaf' : pickOne(NAPS), 20 + Math.random() * 14); down(C);
  },
  flop: () => rest('catflop', 8, 'hm.'), roll: () => rest('catroll', 5, ''), stroll: () => walk(C, inside() ? clearing(.12, .88) : spot()), mew: () => { down(C); return rest('catmew', 2.4, 'mrrp?'); }, snob: () => rest('catmeh', 5, ''), zoom: () => isCalm() ? rest('catsit', 5, '') : zoom('cat'), blep: () => rest('catblep', 5, ''), bop: () => { down(C); return rest(maybe(.7) ? 'catbop' : 'catjive', 7, ''); },
};
const mostly = ['nap', 'nap', 'nap', 'nap', 'sit', 'flop', 'roll', 'roll', 'stroll', 'stroll', 'mew', 'snob', 'blep', 'zoom', 'zoom'];
async function cat(first, it) {
  if (C.busy) return; stop('cat');
  try { for (let a = first; playing && !C.busy; a = tuneOn() && maybe(.4) ? 'bop' : pickOne(mostly), it = undefined) await CAT[a](it); } catch (e) { if (e !== OVER) console.error(e); }
}
// A tap on Spot: ice if she is asking for it, otherwise she lets you know she noticed.
function pester() { if (begging) { begging = false; hearts(C.el, 3); waits.filter(w => w.g === 'us' && !w.a).forEach(w => { w.t = 0; }); return; } hearts(C.el, maybe(.5) ? 1 : 4); if (!C.busy) cat(pickOne(['mew', 'snob', 'roll'])); }

function step(dt) {
  for (const a of BUG.on ? [...ALL3, BUG] : ALL3) {
    a.el.classList.toggle('going', !!a.to); if (!a.to) continue; const t = a.to, dx = X(t.x) - X(a.x), dy = Y(t.y) - Y(a.y), l = Math.hypot(dx, dy), by = a.v * dt;
    if (l <= (t.el ? 46 * far(a.y) : by) || isCalm()) { if (!t.el) { a.x = t.x; a.y = t.y; } a.to = null; } else {
      let x = X(a.x) + dx / l * by, y = Y(a.y) + dy / l * by; const d = Math.abs(dx) < 6 ? 0 : dx > 0 ? 1 : -1; a.el.style.setProperty('--d', d); a.el.classList.toggle('left', d < 0);
      for (const p of ponds()) { const w = wet(x, y, p); if (w < 1) { x = p.x + (x - p.x) / (w || 1) - (y - p.y) * .02; y = p.y + (y - p.y) / (w || 1) + (x - p.x) * .02; } } // round the pond, not through it
      a.x = x / W() - base; a.y = (y - top0) / deep();
    }
    stand(a); placeMeal();
  }
  if (onTrip()) Date_.follow(dt); else camera(dt);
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
  const lit = inside() ? here().items.filter(i => i.on && ALL[i.n][3]).length : 0, warm = lit ? Math.min(.85, .55 + .1 * lit) : 0, indoor = mix(mix(light, [255, 255, 255], .24), [255, 230, 212], night * warm);
  q('.tint').style.background = css(inside() ? light.map((v, i) => v / indoor[i] * 255) : light); q('.rtint').style.background = css(indoor); q('.rglow').style.opacity = .3 + .7 * night; G.style.setProperty('--b', (inside() ? night * (1 - warm) * .6 : night).toFixed(2)); G.style.setProperty('--n', night.toFixed(2)); G.classList.toggle('dark', night > .3);
  const p = (h - 5.6) / 13.8, m = ((h + 24 - 18.8) % 24) / 11.6;
  q('.sun').style.cssText = `left:${(.3 + p * .66) * W()}px;top:${top0 * (.95 - arc(p) * .62)}px;opacity:${p > 0 && p < 1 ? 1 - grey : 0}`; q('.moon').style.cssText = `left:${(.45 + m * .45) * W()}px;top:${top0 * (.72 - arc(m) * .4)}px;opacity:${(1 - grey) * Math.max(0, Math.min(1, (arc(m) - .3) * 4))}`;
  G.querySelectorAll('.twink').forEach(s => { s.style.visibility = grey ? 'hidden' : ''; }); G.querySelectorAll('.cl').forEach((c, i) => { c.style.opacity = i < 2 ? .85 : grey ? .9 : 0; });
  const wet_ = scene === 'snow' ? 'soft snow' : 'gentle rain', NAME = { clear: 'clear skies', cloudy: 'cloudy', rain: wet_ };
  if (tvOn) show(); else q('.gname span').textContent = tuneOn() ? '♪ ' + tuneName() : `${PART(h)}, ${NAME[weather]}`; q('.gair b').textContent = PART(h); q('.gair input').value = h; q('.glive').setAttribute('aria-pressed', hour === null);
  q('.gweather').replaceChildren(...Object.keys(NAME).map(k => pill(NAME[k], () => { garden().weather = k; saveSettings(); sky(); }, weather === k)));
}

/* the air: music notes, fireflies, butterflies, petals, rain, snow and hearts. Slow and few. */
let bits = [], last = 0, frame = 0, minute = 0;
const R = (a, b) => a + Math.random() * (b - a);
function hearts(d, n = 5) { if (isCalm()) return; const r = d.getBoundingClientRect(), o = G.getBoundingClientRect(); for (let i = 0; i < n; i++) bits.push({ k: 'heart', x: r.left - o.left + r.width * R(.25, .75), y: r.top - o.top + r.height * .25, vx: R(-10, 10), vy: R(-46, -26), s: R(4, 7), t: -i * .12, life: 1.8, c: ['#ee7d98', '#f4a3b6', '#fbd3dc'][i % 3] }); }
function crumbs(x, y, c = '#c98f5a') { if (!isCalm()) for (let i = 0; i < 4; i++) bits.push({ k: 'crumb', x, y, vx: R(-40, 40), vy: R(-60, -20), s: R(1.4, 2.8), t: 0, life: .6, c }); }
const puffs = d => { const r = d.getBoundingClientRect(), o = G.getBoundingClientRect(); for (let i = 0; i < 4; i++) crumbs(r.left - o.left + r.width * (.3 + i * .13), r.top - o.top + r.height * .55, '#fffaf2'); };
const PETALS = ['#f9c3d0', '#f4a3b6', '#fff0f3', '#fbd3dc'], NEAR = ['heart', 'crumb', 'note'];
const DRAW = {
  fly(g, b, dt) { b.x += Math.sin(b.t * .7 + b.p) * 14 * dt; b.y += Math.cos(b.t * .5 + b.p) * 12 * dt; const a = Math.max(0, Math.sin(b.t * 1.3 + b.p)) * Math.max(0, Math.min(1, b.t, b.life - b.t)), q = g.createRadialGradient(b.x, b.y, 0, b.x, b.y, 11 * b.s); q.addColorStop(0, `rgba(255,246,190,${a})`); q.addColorStop(.25, `rgba(255,228,130,${a * .55})`); q.addColorStop(1, 'rgba(255,228,130,0)'); g.fillStyle = q; g.fillRect(b.x - 16, b.y - 16, 32, 32); },
  wing(g, b, dt) { b.x += Math.sin(b.t * .5 + b.p) * 26 * dt; b.y += Math.cos(b.t * .8 + b.p) * 18 * dt; g.translate(b.x, b.y); g.rotate(Math.sin(b.t + b.p) * .4); g.scale(b.s, b.s); g.fillStyle = b.c; const f = .35 + .65 * Math.abs(Math.sin(b.t * 5)); for (const m of [-1, 1]) { g.save(); g.scale(m * f, 1); g.beginPath(); g.ellipse(5, -3, 5.5, 4.5, -.5, 0, 7); g.ellipse(4, 4, 3.8, 3.2, .5, 0, 7); g.fill(); g.restore(); } g.fillStyle = '#7b5a4c'; g.fillRect(-.7, -5, 1.4, 11); },
  // a round bee: straight for a bit, then somewhere else
  bee(g, b, dt) { const a = Math.sin(b.t * .9 + b.p) * 2.6 + b.p; b.x += Math.cos(a) * 30 * dt; b.y += (Math.sin(a) * 16 + Math.sin(b.t * 9) * 12) * dt; g.translate(b.x, b.y); g.scale(Math.cos(a) < 0 ? -b.s : b.s, b.s); g.fillStyle = '#ffffffcc'; const f = Math.sin(b.t * 60) * 1.4; g.beginPath(); g.ellipse(-2, -6 + f / 2, 3, 4.6, -.4, 0, 7); g.ellipse(2.5, -6 - f / 2, 3, 4.6, .4, 0, 7); g.fill(); g.fillStyle = '#f7cf62'; g.beginPath(); g.ellipse(0, 0, 7, 5, 0, 0, 7); g.fill(); g.fillStyle = '#5a4a4f'; g.fillRect(-3.4, -4.3, 2, 8.6); g.fillRect(.6, -4.8, 2, 9.6); g.beginPath(); g.arc(5, -.8, .9, 0, 7); g.fill(); },
  petal(g, b, dt) { b.y += 24 * b.s * dt; b.x += Math.sin(b.t + b.p) * 20 * dt; g.translate(b.x, b.y); g.rotate(b.t + b.p); g.globalAlpha = .85; g.fillStyle = PETALS[Math.floor(b.p) % 4]; g.beginPath(); g.ellipse(0, 0, 5.5 * b.s, 3.3 * b.s, 0, 0, 7); g.fill(); },
  flake(g, b, dt) { b.y += 22 * b.s * dt; b.x += Math.sin(b.t * .8 + b.p) * 12 * dt; g.globalAlpha = .85; g.fillStyle = '#fff'; g.beginPath(); g.arc(b.x, b.y, 2.4 * b.s, 0, 7); g.fill(); },
  drop(g, b, dt) { if (b.y < b.end) { b.y += 300 * b.s * dt; b.x -= 24 * dt; g.strokeStyle = night > .5 ? '#c9d6ff66' : '#7fa3cc77'; g.lineWidth = view ? 4 : 1.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(b.x, b.y); g.lineTo(b.x + 1.2, b.y - 13 * b.s); g.stroke(); return; } b.w = (b.w ?? 0) + dt; g.strokeStyle = `rgba(255,255,255,${Math.max(0, .6 - b.w)})`; g.lineWidth = 1.2; g.beginPath(); g.ellipse(b.x, b.y, 3 + b.w * 16, 1.2 + b.w * 6, 0, 0, 7); g.stroke(); if (b.w > .55) b.gone = true; },
  note(g, b, dt) { b.y -= 26 * dt; b.x += Math.sin(b.t * 2 + b.p) * 16 * dt; g.translate(b.x, b.y); g.rotate(Math.sin(b.t * 2 + b.p) * .25); g.scale(b.s, b.s); g.globalAlpha = Math.max(0, Math.min(1, b.t * 4, (b.life - b.t) * 1.5)); g.fillStyle = g.strokeStyle = b.c; g.lineWidth = 2.2; g.beginPath(); g.ellipse(-4, 7, 4, 3, -.3, 0, 7); g.fill(); g.beginPath(); g.moveTo(-.6, 7); g.lineTo(-.6, -8); g.lineTo(7, -10); g.lineTo(7, 4); g.stroke(); g.beginPath(); g.ellipse(3.600, 4.500, 4, 3, -.3, 0, 7); g.fill(); },
  shoot(g, b) { const k = b.t / b.life, x = b.x - k * 170, y = b.y + k * 60, q = g.createLinearGradient(x, y, x + 62, y - 22); g.globalAlpha = Math.sin(k * Math.PI); q.addColorStop(0, '#fff'); q.addColorStop(1, '#fff0'); g.strokeStyle = q; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 62, y - 22); g.stroke(); },
  crumb(g, b, dt) { b.vy += 260 * dt; b.x += b.vx * dt; b.y += b.vy * dt; g.fillStyle = b.c; g.beginPath(); g.arc(b.x, b.y, b.s, 0, 7); g.fill(); },
  heart(g, b, dt) { b.x += b.vx * dt; b.y += b.vy * dt; const s = b.s; g.translate(b.x, b.y); g.globalAlpha = Math.max(0, Math.min(1, b.t * 6, (b.life - b.t) * 2)); g.fillStyle = b.c; g.beginPath(); g.moveTo(0, s); g.bezierCurveTo(-s * 1.5, 0, -s * 1.3, -s, -s * .65, -s * 1.1); g.bezierCurveTo(-s * .3, -s * 1.1, -s * .1, -s, 0, -s * .6); g.bezierCurveTo(s * .1, -s, s * .3, -s * 1.1, s * .65, -s * 1.1); g.bezierCurveTo(s * 1.3, -s, s * 1.5, 0, 0, s); g.fill(); },
};
function tick(now) {
  frame = requestAnimationFrame(tick); if (now - last < 30) return; const dt = Math.min(.06, (now - last) / 1000); last = now; step(dt);
  if ((minute += dt) > 60) { minute = 0; if (hour === null) sky(); }
  if (isCalm()) return;
  if (tuneOn() && !onTrip() && Math.random() < dt * 1.3) { const d = pickOne([...G.querySelectorAll('.room .it.music.on')]); if (d) bits.push({ k: 'note', x: d.offsetLeft - eye * W() + R(-.3, .3) * d.offsetWidth, y: d.offsetTop - d.offsetHeight * .95, s: R(.7, 1.1), t: 0, p: R(0, 6), life: 2.6, c: pickOne(['#d9698a', '#a986cf', '#e0a63c', '#6fa7c9']) }); }
  const w = W(), h = G.clientHeight, k = Math.min(2, devicePixelRatio || 1), cw = Math.round(w * k), ch = Math.round(h * k), clean = cv => { const g = cv.getContext('2d'); if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; } g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h); return g; }, near = clean(q('.air')), away = view ? clean(q('.breeze')) : near; // in the house, the weather stays behind the window and the furniture
  const rain = garden().weather === 'rain', snow = garden().scene === 'snow', want = onTrip() ? { fly: 0, wing: 0, bee: 0, petal: 0, drop: 0, flake: 0 } : { fly: night > .6 && !rain && !snow ? 14 : 0, wing: night < .4 && !rain && !snow ? 6 : 0, bee: night < .4 && !rain && !snow ? 4 : 0, petal: snow ? 0 : garden().scene === 'blossom' ? 20 : 11, drop: rain && !snow ? 46 : 0, flake: snow ? rain ? 60 : 14 : 0 };
  for (const n in want) { const have = bits.filter(b => b.k === n); if (have.length < want[n] && Math.random() < .35) bits.push({ k: n, x: R(0, w), y: ['fly', 'wing', 'bee'].includes(n) ? R(top0, h - 80) : -10, end: R(top0, h), s: R(.7, 1.3), t: 0, p: R(0, 6), life: n === 'fly' ? R(7, 14) : 60, c: pickOne(['#f7b8c8', '#d3c3ec', '#fbdf8c']) }); if (have.length > want[n]) have[0].gone = true; }
  for (const b of bits) if ((b.t += dt) >= 0 && b.t < b.life) {
    const g = NEAR.includes(b.k) ? near : away; g.save(); if (g !== near) { g.translate(view.x - eye * W(), view.y); g.scale(view.s, view.s); g.beginPath(); g.rect(view.ox, view.oy, view.rw, view.rh); g.clip(); }
    DRAW[b.k](g, b, dt); g.restore();
  }
  bits = bits.filter(b => !b.gone && b.t < b.life && b.y < h + 20);
}
