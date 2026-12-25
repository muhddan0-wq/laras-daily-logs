// Dates. One of them taps a place, we get in the car, talk nonsense all the way there, have a few little moments, and bring something home.
// There are two kinds of scene: a seat (the car, the cinema, the restaurant), seen from the front, and a walk, where the three of them move about as they do in the garden.
import { S, el, pill, saveSettings } from './app.js';
import { chibi, SKINS } from './chibi.js';
import { isCalm } from './fx.js';
import { A, C, PAIR, hold as pause, nudge, walk, hop, pose, face, together, apart, hearts, crumbs, puffs, down, tag, fill, sizes, node, X, Y, W, far, HALF, pickOne, maybe, horizon, door, startMusic, clearing } from './garden.js';
import { everyone, folk, goHome, mill, tells } from './crowd.js';
import { INDOORS, MOST, SOUVENIRS } from './kept.js';
import { SHOWS } from './shows.js';
import { START, WAY, CHATS, REST, VAPE, HOME, ROAD, RIDE, SAMBAL, oneOf, guessing, lines } from './talk.js';

const art = n => `art/dates/${n}.webp`, img = (n, cls = '') => `<img class="${cls}" src="${art(n)}" alt="">`, SKIP = Symbol('skip'), $ = s => document.querySelector('#garden .trip ' + s);
let to = 'pasar', scene = null, skipping = false, chatting = false, veil = [], bring = true, props = [];
const wait = async s => { if (skipping) throw SKIP; await pause(s); if (skipping) throw SKIP; };

/* sitting down: he is on the left, because the wheel is on the right of the car and we look in from the front */
function seat(kind, top, back, front, more = '', row) {
  clear(); scene = 'seat'; $('.tset').innerHTML = `<div class="seat ${kind}"><div class="spanel">${top}</div><div class="scab"><div class="sin">${img(back, 'sback')}${row ? img(row, 'sback srow') : ''}<div class="rider rc"></div><div class="rider r1"></div><div class="rider r0"></div><div class="sfront">${img(front)}${more}</div><div class="bub b1"></div><div class="bub b0"></div></div></div></div>`;
  for (const a of [...A, PAIR, C]) { a.el.hidden = true; a.to = null; } ride(0); ride(1); if (bring) puss('catsit'); fit();
}
function ride(who, name = 'chat') { const r = $('.r' + who); if (r && r.dataset.now !== name) { r.dataset.now = name; r.innerHTML = chibi(name, who, S.us, '', sizes()); } }
function puss(name, say = '') { const r = $('.rc'); if (bring && r) r.innerHTML = chibi(name, 3, S.us, say); }
const cosy = on => $('.seat')?.classList.toggle('cosy', on), hush = () => ['.b0', '.b1'].forEach(b => $(b)?.classList.remove('on', 'old'));
// One line after another. A tap goes on to the next one.
async function talk(list, keep) {
  chatting = true;
  try {
    for (const { who, say, pose: p } of list) {
      const close = p === 'cosy', b = $('.b' + who), other = $('.b' + (1 - who)); cosy(close); ride(who, close ? who ? 'chat' : 'doze' : p ?? 'chat'); ride(1 - who, close ? who ? 'doze' : 'chat' : p === 'laugh' || p === 'love' ? 'shy' : 'chat');
      b.textContent = say; b.classList.remove('on', 'old'); void b.offsetWidth; b.classList.add('on'); other.classList.replace('on', 'old'); $('.r' + who).classList.add('talking'); $('.r' + (1 - who)).classList.remove('talking'); if (p === 'love') hearts($('.r' + who), 4);
      await wait(1.4 + say.length * .062);
    }
  } finally { chatting = false; document.querySelectorAll('#garden .talking').forEach(r => r.classList.remove('talking')); if (!keep) hush(); }
}
const said = (t, keep) => talk(lines(t), keep);
// One big scream, or both of them at once.
async function shout(secs, ...all) { hush(); for (const [w, words, p] of all) { ride(w, p); const b = $('.b' + w); b.textContent = words; b.classList.add('on', 'loud'); } await wait(secs); ['.b0', '.b1'].forEach(b => $(b).classList.remove('loud')); hush(); }

/* the car */
const strip = n => `<div class="${n}" style="background-image:url(${art(n)})"></div>`, tiny = (who, name = 'chat') => `<div class="tiny m${who}">${chibi(name, who, S.us, '', sizes())}</div>`;
function car() {
  const hand = (x, f) => `<circle cx="${x}" cy="34" r="12" fill="${f}" stroke="#4a3b43" stroke-width="2.500"/>`, skin = SKINS[S.us[1].skin];
  seat('car', `<div class="rsky"></div><div class="rnight"></div>${strip('road-far')}${strip('road-near')}<img class="wayside" src="art/stickers/monkey.webp" alt=""><div class="tar"></div><div class="rshade"></div><div class="bezza"><div class="beam"></div>${bring ? tiny(3, 'catwatch') : ''}${tiny(0)}${tiny(1)}${img('car', 'body')}${img('wheel', 'wh a')}${img('wheel', 'wh b')}</div>`, 'cabin', 'dash',
    `<div class="stereo"><i></i><span></span></div><svg class="steer" viewBox="0 0 130 130"><circle cx="65" cy="65" r="52" fill="none" stroke="#1f1c22" stroke-width="17"/><circle cx="65" cy="65" r="52" fill="none" stroke="#4b4550" stroke-width="10"/><path d="M16 62H114M65 66V114" stroke="#37323b" stroke-width="13" stroke-linecap="round"/><rect x="42" y="46" width="46" height="34" rx="14" fill="#4b4550" stroke="#1f1c22" stroke-width="3"/><circle cx="65" cy="63" r="6" fill="#d5dbe0"/>${hand(24, skin)}<g class="hand2">${hand(106, skin)}</g></svg><div class="phone"><b></b></div>`);
  $('.sin').insertAdjacentHTML('afterbegin', `<div class="rear"><div class="rsky"></div><div class="rnight"></div>${strip('road-near')}<div class="rshade"></div></div>`); song(); hide($('.wayside'), 'bye bye!');
  const s = el('button', { className: 'pill skip', textContent: 'skip the drive', onclick: e => { e.stopPropagation(); skipping = true; nudge(); } }); $('.seat').append(s);
}
// What is on, on the screen in the middle of the dashboard.
let now = null;
export function song(s = now) { now = s; const b = $('.stereo'); if (!b) return; b.classList.toggle('on', !!s); b.querySelector('span').textContent = s ? s.name : 'radio'; b.querySelector('i').style.backgroundImage = s?.art ? `url("${s.art}")` : ''; }

// one vape for the two of them. Smoke comes out of whoever has it
function smoke(who, kind, n = 1, gap = .5) { for (let i = 0; i < n; i++) { const s = el('i', { className: `sm ${kind} from${who}` }); s.style.animationDelay = i * gap + 's'; if (kind === 'jet') s.style.setProperty('--m', i % 2 ? 1 : -1); s.onanimationend = () => s.remove(); $('.sin').append(s); if (isCalm()) setTimeout(() => s.remove(), 2500); } }
async function puffing(who, kind, n, gap) { ride(who, 'vape'); if (who) $('.steer').classList.add('one'); await wait(1.7); ride(who, 'blowing'); smoke(who, kind, n, gap); await wait(kind === 'jet' ? 1.8 : 2.4); if (who) $('.steer')?.classList.remove('one'); }
const pass = async from => { const v = el('i', { className: 'pass p' + from }); $('.sin').append(v); await wait(.8); v.remove(); };
async function vape() {
  const V = VAPE; await talk(V.ring.slice(0, 1)); await puffing(1, 'ring', 4, .42); await talk(V.ring.slice(1)); await pass(1);
  await talk(V.heart.slice(0, 1)); await puffing(0, 'heart', 1); await talk(V.heart.slice(1));
  if (maybe(.5)) { await pass(0); await puffing(1, 'jet', 6, .16); puss('catfreeze'); await talk(V.dragon); } else { await talk(V.cough.slice(0, 1)); await wait(1); smoke(0, 'blob', 7, .1); await talk(V.cough.slice(1)); }
  puss('catsit');
}
// Something goes by outside, and they talk about it.
async function sight({ see, w, how, say }) {
  const d = see && el('img', { className: 'sight ' + how, src: see === 'cloud' ? 'art/garden/cloud.webp' : art('see-' + see), alt: '' });
  try { if (d) { d.style.setProperty('--w', w); $('.bezza')[how === 'fast' || how === 'zoom' ? 'after' : 'before'](d); await wait(how === 'zoom' ? .1 : 1.4); } await talk(say); } finally { d?.remove(); }
}
// Little things that happen on the way: one of them on every drive, each of them once before any comes back.
const seatIs = (n, on) => $('.seat').classList.toggle(n, on);
async function bumps() { seatIs('lubang', true); puss('catfreeze'); await shout(1.5, [1, 'LUBANG!!', 'gasp'], [0, 'AAAAH!!', 'gasp']); seatIs('lubang', false); }
const RIDES = [
  vape,
  async () => {
    seatIs('halt', true); await talk(RIDE.poke); seatIs('poke', true); ride(1, 'laugh'); await wait(.6); puss('catfreeze'); await shout(2.4, [0, 'AAAAAAAH!!', 'geli']); seatIs('poke', false); await talk(RIDE.geli);
    seatIs('poke', true); ride(1, 'laugh'); await wait(.5); await shout(2.2, [0, 'GELI!! GELIIII!!', 'geli']); seatIs('poke', false); await talk(RIDE.again);
    seatIs('back', true); await shout(2.4, [1, 'HAHA NOOO', 'laugh'], [0, 'kitchy!!', 'laugh']); seatIs('back', false); seatIs('halt', false); await talk(RIDE.truce); puss('catsit');
  },
  async () => { smoke(1, 'blob stink', 4, .3); await wait(1); await talk(RIDE.smell); if (bring) { puss('catmeh'); await talk(RIDE.blame); } else await talk(RIDE.seat); smoke(1, 'blob stink', 3, .3); await talk(RIDE.window); },
  async () => { await talk(RIDE.song); await shout(2, [0, 'LA LA LAA!', 'jump']); puss('catfreeze'); await shout(2, [1, 'OOOH YEAAAH', 'jump']); await talk(RIDE.words); await shout(2.6, [0, 'LA LA LAA!', 'jump'], [1, 'LA LA LAA!', 'jump']); puss('catmeh'); await talk(RIDE.tour); },
  async () => { seatIs('halt', true); await talk(RIDE.stare); ride(0, 'stand'); ride(1, 'stand'); await wait(3.4); await talk(RIDE.blink); const b = el('b', { className: 'horn', textContent: 'PON PON!!' }); $('.spanel').append(b); ride(0, 'gasp'); ride(1, 'gasp'); puss('catfreeze'); await wait(1.4); b.remove(); seatIs('halt', false); await talk(RIDE.green); puss('catsit'); },
  async () => { await talk(RIDE.smooth); await bumps(); await talk(RIDE.hole); await bumps(); puss('catmeh'); await talk(RIDE.purpose); },
  async () => { await talk(RIDE.crunch); ride(0, 'snack'); ride(1, 'snack'); puss('catyip'); await wait(3); await talk(RIDE.mess); puss('catsit'); },
];
let trips = 0;
async function drive(home) {
  car(); skipping = false;
  try {
    if (home) { await talk(oneOf(HOME)); if (trips++ % 2) await pickOne([() => talk(oneOf(CHATS)), () => sight(oneOf(ROAD)), oneOf(RIDES)])(); else await talk(guessing()); hearts($('.r0'), 6); hearts($('.r1'), 6); await wait(1.6); puss('catloaf'); await talk(oneOf(REST), true); await wait(3); }
    else { await talk(oneOf(START)); await talk(oneOf(WAY)); $('.phone').classList.add('on'); await wait(1.2); puss(pickOne(['catmew', 'catblep', 'catmeh'])); await talk(oneOf(CHATS)); hearts($('.r0'), 5); await wait(1); await sight(oneOf(ROAD)); await wait(1.2); await oneOf(RIDES)(); await said(`D: ${pickOne(["we're here!", 'and... parked. perfectly', "wake up, we're here"])}\nL: yay!! | jump`); }
  } catch (e) { if (e !== SKIP) throw e; } finally { skipping = false; }
}

/* A place to walk about in. It is wider than the screen, and the view goes along with the two of them. What is far away goes by more slowly. */
export let wide = 1; // in screens
let cam = 0, far_ = 1, at = 0, prints = 0; // cam: how far along we are looking. far_: how wide the background is. at: where on the way this moment happens; every x below is counted from there
function stroll(n, w, b, floor = n) {
  clear(); scene = 'walk'; wide = w; far_ = b; cam = at = prints = 0; $('.tset').innerHTML = `<div class="tback">${img('back-' + n)}</div><div class="tground">${Array.from({ length: Math.ceil(w) }, (_, i) => img('floor-' + floor, i % 2 ? 'tfloor flip' : 'tfloor')).join('')}</div>`; fit();
}
function pan() { const w = W(), go = (n, x) => { $(n).style.transform = x ? `translate3d(${-x * w}px,0,0)` : ''; }; go('.items', cam); if (scene !== 'walk') return; go('.tground', cam); go('.tback', wide > 1 ? cam * (far_ - 1) / (wide - 1) : 0); }
export function follow(dt) {
  mill(dt, cam, wide); if (scene !== 'walk') return;
  const goal = Math.max(0, Math.min(wide - 1, (PAIR.on ? PAIR.x : (A[0].x + A[1].x) / 2) - .5)); cam = isCalm() ? goal : cam + (goal - cam) * Math.min(1, dt * 1.7); pan();
  if (sandy && !isCalm() && (prints += dt) > .34) { prints = 0; for (const a of A) if (a.to && !a.el.hidden) { const d = el('i', { className: 'step' }); d.style.cssText = `left:${X(a.x)}px;top:${Y(a.y)}px;scale:${far(a.y)}`; d.onanimationend = () => d.remove(); $('.items').append(d); } }
}
let sandy = false;
function prop(n, x, y, w, src = art(n), inner) { const d = inner ? el('div', { className: 'tp', innerHTML: inner }) : el('img', { className: 'tp', src, alt: '' }), it = { d, x: x + at, y, w }; if (inner) d.classList.add(n); props.push(it); $('.items').append(d); put(it); return it; }
const put = ({ d, x, y, w, flat }) => { d.style.cssText = `left:${X(x)}px;top:${Y(y)}px;width:${w * far(y)}px;z-index:${flat ? 1 : Math.round(Y(y))}`; };
// a stall, with somebody behind it
function stall(n, x, y, w, who, ...say) { const it = prop(n, x, y, w, '', `<i class="inside"></i><div class="keeper"></div>${img(n)}`); it.d.classList.add('stall'); folk(who, 0, 0, { how: 'chat', say, box: it.d.querySelector('.keeper') }); return it; }
const extra = html => { const d = el('div', { className: 'textra', innerHTML: html }); props.push({ d }); $('.items').append(d); return d; }; // innerHTML only ever gets our own drawings
const gone = it => { it.d.remove(); props = props.filter(p => p !== it && p.d !== it.d); };
function clear() { goHome(); for (const p of props) p.d.remove(); props = []; scene = null; wide = 1; cam = at = 0; sandy = false; const t = $('.tset'); if (t) { t.replaceChildren(); $('.items').replaceChildren(...[...A, PAIR, C].map(a => a.el).filter(d => d.parentNode === $('.items'))); pan(); } for (const a of [...A, PAIR, C]) { a.up = a.z = 0; a.now = ''; } }
export function fit() {
  const w = W(), t = horizon(); if (scene === 'walk') { const h = w * 400 / 390; $('.tback').style.cssText = `top:${Math.min(0, t + 18 - h)}px;height:${Math.max(h, t + 18)}px;width:${far_ * 100}%`; $('.tground').style.cssText = `top:${t}px`; pan(); props.forEach(p => p.w && put(p)); return; }
  const s = $('.seat'); if (!s) return; const hc = document.querySelector('#garden').clientHeight - t, u = Math.min(w / 390, hc / 400); s.style.setProperty('--t', t + 'px'); s.style.setProperty('--u', u + 'px'); s.style.setProperty('--k', Math.max(1, hc / u / 470));
}

/* little surprises. A tap finds them */
function hide(d, words) { d.classList.add('egg'); d.onclick = e => { e.stopPropagation(); psst(d, words); }; return d; }
function psst(d, words) { if (d.classList.contains('found')) return; d.classList.add('found'); hearts(d, 6); const r = d.getBoundingClientRect(), g = document.querySelector('#garden').getBoundingClientRect(), b = el('b', { className: 'psst', textContent: words }); b.style.cssText = `left:${Math.max(104, Math.min(g.width - 104, r.left - g.left + r.width / 2))}px;top:${Math.max(120, r.top - g.top - 6)}px`; $('').append(b); setTimeout(() => { b.remove(); d.classList.remove('found'); }, 2800); }
// something in the background, counted on the painting itself
function yonder(x, y, w, src, words) { const d = el('img', { src, alt: '' }); d.style.cssText = `left:${x / far_ / 3.9}%;top:${y / 4}%;width:${w / far_ / 3.9}%`; $('.tback').append(d); return hide(d, words); }

const hold = s => pause(s * 1.16); // what they say outside stays up a little longer than it takes to read
const both = (x0, x1, y, pace = 70, how = 'walk') => Promise.all([walk(A[0], { x: x0 + at, y }, how, pace), walk(A[1], { x: x1 + at, y }, how, pace)]);
const say = (a, p, t = '') => pose(a, p, t), cat = async (x, y, how = 'catwalk', pace = 90) => bring && walk(C, { x: x + at, y }, how, pace);
const upTo = (a, x, up, y = a.y) => hop(a, x + at, y, up);
async function near(x, y, name, secs, t = '') { const h = HALF(y); await both(x - h, x + h, y); Object.assign(A[0], { x: at + x - h, y }); Object.assign(A[1], { x: at + x + h, y }); together(name, t); await hold(secs); }
async function arrive(a, b) { Object.assign(A[0], { x: .46, y: .8 }); Object.assign(A[1], { x: .14, y: .82 }); say(A[0], 'stand'); say(A[1], 'stand'); if (bring) { Object.assign(C, { x: .08, y: .9 }); pose(C, 'catsit', ''); cat(.24, .8, 'catwalk', 50).catch(() => {}); } await both(.66, .34, .5); face(A[0], .3); face(A[1], .7); say(A[0], 'jump', a); say(A[1], 'love', b); await hold(2.4); }
// On to the next thing, side by side, talking on the way.
async function amble(to_, x0, x1, y, ...says) {
  if (PAIR.on) apart(); at = to_; const go = both(x0, x1, y, 58); go.catch(() => {}); if (bring) cat(Math.max(.1, Math.min(x0, x1) - .22), y - .07, 'catwalk', 62).then(() => scene === 'walk' && pose(C, 'catsit', ''), () => {});
  for (const [w, t] of says) { await hold(.7); pose(A[w], A[w].to ? 'walk' : 'stand', t); await hold(2.1); pose(A[w], A[w].to ? 'walk' : 'stand', ''); } await go; A.forEach(a => say(a, 'stand'));
}
const last = async (x, y, t, k = 'lean') => { await near(x, y, k, 4.4, t); hearts(PAIR.el, 6); together('kiss', ''); await hold(3); hearts(PAIR.el, 5); await hold(1.2); };
const her = () => S.us[0].name, him = () => S.us[1].name;
// trying something on
const wear = (a, on, name, t = '') => { a.now = ''; a.el.innerHTML = chibi(name, a.who, S.us.map(p => ({ ...p, ...on })), t, sizes()); };

// throws something from one of them to a thing on the scene
async function throws(a, t, good) { const k = far(a.y), x = X(a.x), y = Y(a.y) - 90 * k, tx = X(t.x) + (good ? -12 : 46) * k, ty = Y(t.y) - 74 * far(t.y), d = extra('<b class="hoop"></b>'); d.animate([{ transform: `translate(${x}px,${y}px) scale(1.2)` }, { transform: `translate(${(x + tx) / 2}px,${Math.min(y, ty) - 80}px) scale(1)`, offset: .5 }, { transform: `translate(${tx}px,${ty}px) scale(.7)` }], { duration: isCalm() ? 1 : 800, easing: 'ease-in-out', fill: 'forwards' }); await hold(good ? 1.4 : 1); gone({ d }); }
const slide = (it, x, y, secs) => { it.d.classList.toggle('flip', !!it.turns && x + at < it.x); it.x = x + at; it.y = y; void it.d.offsetWidth; put(it); it.d.style.transition = isCalm() ? '' : `left ${secs}s linear,top ${secs}s linear`; };
// somebody sitting further back, in the cinema and the restaurant. x and y are counted on the painting
function sitting(who, x, y, w, how, ...say) { const d = el('div', { className: 'aud' }); d.style.cssText = `--x:${x};--y:${y};--w:${w}`; $('.srow').before(d); return folk(who, 0, 0, { how, say, box: d }); }
const unseen = (n, x, y, w, words) => { const d = el('img', { className: 'aud ' + n, src: art(n), alt: '' }); d.style.cssText = `--x:${x};--y:${y};--w:${w}`; $('.srow').before(d); return hide(d, words); };

export const PLACES = {
  pasar: {
    name: 'pasar malam', gift: 'bear', pic: 'back-pasar', use: ['floor-pasar', 'stall-satay', 'stall-air', 'stall-apam', 'stall-game', 'moon'],
    async visit() {
      stroll('pasar', 2.6, 2); yonder(300, 96, 46, art('moon'), 'goodnight, you two'); const monkey = prop('monkey', 1.62, -.17, 62, 'art/stickers/monkey.webp'); hide(monkey.d, 'mine!'); monkey.d.classList.add('ducked');
      stall('stall-satay', .2, .12, 158, 'pakcik', 'satay! satay!', 'panas, panas!'); stall('stall-air', .9, .1, 158, 'makcik', 'air tebu, dik?', 'sejuk, sejuk!'); stall('stall-apam', 1.55, .08, 158, 'abang', 'apam! apam!', 'extra corn?'); const game = stall('stall-game', 2.42, .13, 162, 'akka', 'three hoops!', 'try, try!');
      folk('aunty', .5, .1, { how: 'satay', say: ['sedap!', 'one more'] }); folk('dik', .6, .15, { how: 'plush', say: ['mama, look!'] }); folk('kakak', 1.17, .1, { how: 'boba', say: ['so cold!'] }); folk('teen', 1.35, .13, { how: 'map', look: -1 }); folk('uncle', 1.83, .1, { how: 'apam', say: ['crispy!'] }); folk('adik', 1.93, .15, { how: 'stand', look: 1, say: ['I want bear'] }); folk('student', 2.12, .1, { how: 'laugh', say: ['hahaha'] });
      folk('mama', .4, .02, { v: .07 }); folk('anna', 1.5, .02, { v: -.08 }); folk('gamer', 2.3, .2, { v: -.085 }); folk('aunty', 1.05, .2, { v: .06 });
      await arrive('so many lights!', 'so much food');
      await both(.13, .45, .32); say(A[1], 'wave', '20 satay, please'); say(A[0], 'gasp', 'bil. TWENTY?'); await hold(2.4); feed(); say(A[0], 'satay', 'mmm!'); say(A[1], 'satay', '10 each'); await hold(4.2);
      if (bring) { await cat(.2, .42); pose(C, 'catmew', 'mrrp?'); await hold(1.8); pose(C, 'catwiggle', ''); await hold(1.1); say(A[0], 'gasp', 'the fish!'); say(A[1], 'gasp', 'SPOT!'); await cat(.9, .55, 'catthief', 280); await cat(.1, .8, 'catthief', 280); await cat(.56, .62, 'catthief', 280); pose(C, 'cateat', 'nom nom'); say(A[0], 'laugh', 'hahaha'); say(A[1], 'laugh', 'every time'); await hold(3); pose(C, 'catloaf', ''); }
      await amble(.5, .62, .34, .34, [0, "it's so busy"], [1, 'stay close']); say(A[1], 'wave', 'two, please'); await hold(2); say(A[0], 'boba', 'so sweet'); say(A[1], 'boba', 'like you'); await hold(3.4);
      // lost in the crowd, for about ten seconds
      say(A[0], 'jump', 'ooh, lights!'); await hold(1.2); await walk(A[0], { x: at + .86, y: .34 }, 'walk', 80); say(A[0], 'stand'); ['abang', 'teen', 'makcik', 'dik', 'student', 'uncle'].forEach((n, i) => folk(n, cam + 1.08 + i * .14, .38 + (i % 3) * .07, { v: -.24, once: true })); await hold(2); say(A[0], 'gasp', him() + '??'); await hold(.5); say(A[1], 'gasp', her() + '??'); await hold(2); say(A[1], 'wave', 'over HERE!'); upTo(A[1], .34, 34); await hold(1.1); upTo(A[1], .34, 0); await hold(.5);
      await both(.66, .5, .42, 110, 'run'); await near(.56, .42, 'hug', 3, 'found you!'); hearts(PAIR.el, 6); apart(); say(A[0], 'shy', "don't let go"); say(A[1], 'love', 'never'); await hold(2.8);
      await amble(1.05, .35, .66, .3, [1, 'smell that?'], [0, 'APAM!']); say(A[0], 'apam', 'so crispy'); say(A[1], 'stand', 'one bite?'); face(A[1], A[0].x); await hold(2.4); await near(.5, .32, 'sayah', 4, 'say aaah'); apart(); say(A[0], 'laugh', 'you ate it ALL'); await hold(1.8); say(A[0], 'laugh'); say(A[1], 'burp', 'oops'); await hold(1.8);
      monkey.d.classList.remove('ducked'); await hold(1.2); say(A[0], 'gasp', 'a MONKEY!'); say(A[1], 'stand'); await hold(1.9); monkey.d.classList.add('ducked'); face(A[1], 9); say(A[1], 'stand', 'what monkey?'); await hold(2.2); say(A[0], 'cross', 'bil. it was THERE'); say(A[1], 'laugh', ''); monkey.d.classList.remove('ducked'); await hold(2.6);
      await amble(1.6, .52, .84, .38, [0, 'games!!']); say(A[1], 'cross', 'watch this'); await hold(1.4); await throws(A[1], game); say(A[0], 'laugh', 'so close'); say(A[1], 'pout', ''); await hold(1.6); say(A[1], 'cross', 'again!'); await throws(A[1], game); say(A[1], 'bored', "it's broken"); await hold(1.8); say(A[0], 'cross', 'my turn'); await hold(1.2); await throws(A[0], game, true); say(A[0], 'jump', 'I WON!!'); say(A[1], 'gasp', 'HOW'); hearts(A[0].el, 6); everyone(cam, 'jump', 'yay!', 'woo!'); await hold(2.6); say(A[0], 'plush', 'for you'); say(A[1], 'love', 'my hero'); await hold(3);
      await last(.46, .56, 'best night');
    },
  },
  cinema: {
    name: 'scary film', gift: 'tub', pic: 'hall', use: ['row', 'hall', 'hallrow', 'back-lobby', 'floor-lobby', 'snackbar', 'ghost'],
    async visit() {
      stroll('lobby', 1.6, 1.6); stall('snackbar', 1.1, .12, 178, 'student', 'large or large?', 'enjoy the film!');
      folk('uncle', .92, .2, { look: 1, say: ['extra butter'] }); folk('teen', .71, .2, { how: 'map' }); folk('adik', 1.33, .2, { look: -1, say: ['popcorn!'] }); const g = prop('ghost', .51, .2, 74); hide(g.d, 'shhh. one ticket'); g.d.classList.add('floats'); folk('makcik', .1, .1, { v: .06 }); folk('gamer', 1.3, .06, { v: -.07 });
      await arrive('popcorn smell!', 'which film?'); await both(.5, .2, .4); say(A[0], 'jump', 'this one!'); say(A[1], 'stand', 'the... cat one?'); await hold(2.6); say(A[0], 'laugh', 'the GHOST one'); say(A[1], 'gasp', 'great. love it'); await hold(2.8);
      await amble(.4, .32, .64, .44, [1, 'popcorn first'], [0, 'big one!']); say(A[1], 'wave', 'one large, please'); await hold(2.2); say(A[1], 'snack', 'is this large?'); say(A[0], 'laugh', "it's a bucket"); await hold(3);
      face(A[0], 0); say(A[0], 'gasp', 'bil. who is THAT'); await hold(1.7); g.d.classList.add('fades'); await hold(.9); face(A[1], 0); say(A[1], 'stand', 'who?'); await hold(2); say(A[0], 'stand', '...never mind'); await hold(2);
      await amble(.6, .84, .6, .3, [0, 'hall 3, hurry!'], [1, 'coming, coming']); await through(film);
    },
  },
  beach: {
    name: 'the beach', gift: 'shells', pic: 'back-beach', use: ['floor-beach', 'castle', 'crab', 'dolphin', 'f-bottle'],
    async visit() {
      stroll('beach', 2.3, 2); sandy = true; extra(`<div class="waves" style="width:${wide * 100}%"><i></i><i></i></div>`); const jumps = yonder(470, 326, 58, art('dolphin'), 'eee-eee!'); jumps.classList.add('under'); hide(prop('f-bottle', 1.36, .93, 74).d, 'it says: I love you');
      await arrive('the sea!!', 'smell that air');
      await both(.24, .76, .54); say(A[0], 'pet', 'a castle!'); say(A[1], 'pet', ''); face(A[0], .5); face(A[1], .5); const c = prop('castle', .5, .52, 130); c.d.classList.add('rise'); await hold(5); say(A[0], 'jump', 'ta-daa!'); say(A[1], 'jump', ''); await hold(2);
      if (bring) { await cat(.5, .56, 'catwalk', 110); hop(C, .5, .53, 72, 3); pose(C, 'catloaf', 'my castle'); say(A[0], 'laugh', 'queen Spot'); say(A[1], 'laugh', ''); c.d.classList.add('sag'); await hold(3.4); down(C); }
      await amble(.55, .3, .62, .18, [0, 'toes in!'], [1, 'just the toes']); $('.waves').classList.add('surge'); say(A[1], 'gasp', "it's coming!"); say(A[0], 'stand', ''); await hold(1.3); for (const a of A) { say(a, 'gasp', a.who ? 'COLD!' : 'AAA!'); hop(a, a.x, a.y, 40); crumbs(X(a.x - cam), Y(a.y), '#bfe0f0'); } await hold(.5); A.forEach(a => hop(a, a.x, a.y, 0)); await hold(1.3); A.forEach(a => say(a, 'laugh', a.who ? '' : 'again!')); $('.waves').classList.remove('surge'); await hold(2.4);
      const k = prop('crab', .96, .74, 70); k.d.classList.add('scuttle'); if (bring) { cat(.42, .78, 'catwalk', 120).catch(() => {}); slide(k, .66, .76, 2.4); await hold(2.6); pose(C, 'catwiggle', ''); say(A[0], 'stand', 'Spot, no'); await hold(1.6); slide(k, .55, .77, .3); await hold(.5); pose(C, 'catyip', 'YIP!'); await hold(.8); cat(.14, .4, 'catzoom', 290).catch(() => {}); say(A[1], 'laugh', 'crab 1, Spot 0'); say(A[0], 'laugh', ''); slide(k, -.3, .84, 3); await hold(3); pose(C, 'catmeh', 'I let it win'); await hold(1.4); }
      else { await walk(A[1], { x: at + .5, y: .74 }, 'walk', 90); slide(k, .62, .75, 2); say(A[1], 'stand', 'hello, crab'); await hold(2.3); say(A[1], 'gasp', 'MY TOE!'); hop(A[1], A[1].x, A[1].y, 40); await hold(.5); hop(A[1], A[1].x, A[1].y, 0); say(A[0], 'laugh', 'hahaha'); slide(k, -.3, .84, 3); await hold(2.6); }
      say(A[0], 'jump', 'race you!'); say(A[1], 'gasp', 'wait-'); await hold(1.4); at = 1.25; cat(.9, .9, 'catzoom', 170).then(() => pose(C, 'catloaf', ''), () => {}); await both(.72, .3, .66, 130, 'run'); say(A[0], 'jump', 'I WIN!'); say(A[1], 'stuffed', 'I let you...'); await hold(2.8);
      await both(.2, .82, .66); const s = extra('<div class="sand"></div>').firstChild; s.textContent = `${her()} ♥ ${him()}`; s.style.cssText = `top:${Y(.7)}px;left:${at * 100}%`; say(A[1], 'pet', "don't look"); face(A[1], 0); say(A[0], 'stand', 'what is it?'); face(A[0], 9); await hold(4); say(A[0], 'love', 'awww'); say(A[1], 'love', 'forever'); hearts(A[0].el, 6); await hold(3.4);
      await both(.32, .68, .42); jumps.classList.replace('under', 'leaps'); await hold(1); say(A[0], 'gasp', 'a DOLPHIN!!'); say(A[1], 'stand'); await hold(2.2); say(A[1], 'gasp', 'WHERE'); await hold(1.8); say(A[0], 'laugh', 'you missed it'); say(A[1], 'pout', ''); await hold(2.2);
      await last(.5, .4, 'stay like this');
    },
  },
  park: {
    name: 'picnic', gift: 'kite', pic: 'back-park', use: ['sandwich', 'squirrel'],
    async visit() {
      stroll('park', 2.2, 2); document.querySelectorAll('#garden .tfloor').forEach(f => { f.src = 'art/garden/ground-meadow.webp'; }); const mat = prop('picnic', .42, .68, 215, 'art/garden/picnic.webp'); mat.flat = true; put(mat);
      const pond = prop('pond', 1.42, .5, 250, 'art/garden/pond.webp'); pond.flat = true; put(pond); const ducks = [[1.36, .42], [1.5, .46]].map(([x, y]) => Object.assign(prop('duck', x, y, 52, 'art/garden/duck.webp'), { turns: true })); hide(ducks[1].d, 'quack!'); prop('oak', 2.02, .22, 250, 'art/garden/oak.webp'); hide(prop('carved', 2.045, .19, 60, '', '<b>♥ us</b>').d, 'we were here');
      await arrive('perfect spot', 'I carried everything');
      const y = .56; await both(.24, .58, y); A.forEach((a, i) => upTo(a, .24 + i * .34, 0, y)); feed(); say(A[0], 'sandwich', 'yum'); say(A[1], 'sandwich', 'I made them'); if (bring) { await cat(.86, .6); pose(C, 'catmew', 'mrrp?'); } await hold(4); say(A[0], 'laugh', 'bil. you BOUGHT them'); say(A[1], 'shy', 'with love'); await hold(2.8); if (bring) { say(A[0], 'love', 'okay, a bite'); pose(C, 'cateat', 'nom nom'); hearts(C.el, 3); await hold(2.4); }
      const thief = prop('squirrel', -.14, .72, 62); thief.turns = true; hide(thief.d, 'delicious'); slide(thief, .3, .72, 2.2); await hold(2.3); say(A[1], 'gasp', 'hey! my sandwich'); say(A[0], 'laugh', 'too late'); await hold(1.6); slide(thief, -.3, .78, 1.6); await hold(1.8);
      await amble(.55, .72, .3, .84, [1, 'I brought a kite'], [0, 'YES']); say(A[1], 'kite', 'hold on tight'); const f = far(.84), hx = X(at + .3) + 40 * f, hy = Y(.84) - 118 * f, kx = X(at + .7), ky = horizon() * .52; extra(`<svg class="string"><path d="M${hx} ${hy}Q${(hx + kx) / 2 + 30} ${(hy + ky) / 2 + 60} ${kx} ${ky}"/></svg>`); extra(`<img class="flying" src="art/house/kite.webp" alt="" style="left:${kx}px;top:${ky}px">`);
      say(A[0], 'jump', "it's flying!"); await hold(3.4); if (bring) { cat(.51, .76, 'catwalk', 120).catch(() => {}); await hold(1.6); pose(C, 'catwiggle', ''); await hold(1.4); for (const [x, y_] of [[.86, .5], [.12, .62], [.51, .72]]) await cat(x, y_, 'catzoom', 290); pose(C, 'catfreeze', '...'); say(A[0], 'laugh', 'too high, baby'); await hold(2.6); } say(A[1], 'gasp', "I'm flying!!"); upTo(A[1], .3, 34, .84); await hold(1.1); upTo(A[1], .3, 0, .84); say(A[1], 'laugh', 'almost'); say(A[0], 'laugh', 'hahaha'); await hold(2.4); props.filter(p => p.d.className === 'textra').forEach(gone);
      await amble(1.15, .5, .78, .66, [0, 'look, ducks!'], [1, 'I saved bread']); say(A[0], 'pet', 'here, ducky'); say(A[1], 'pet', ''); face(A[0], 0); face(A[1], 0); crumbs(X(A[0].x - cam) - 24, Y(A[0].y) - 10, '#e9c79c'); slide(ducks[0], .3, .5, 2.4); slide(ducks[1], .4, .56, 2.4); await hold(2.8); psst(ducks[1].d, 'quack!'); say(A[1], 'laugh', 'she likes you'); await hold(2.8);
      slide(ducks[1], .86, .64, 3.4); await near(.5, .68, 'lap', 5, 'nap time'); hearts(PAIR.el, 3); together('lap', ''); await hold(3); if (bring) { cat(.15, .6).then(() => pose(C, 'catcurl', ''), () => {}); } together('lapb', 'my turn'); await hold(4); apart(); say(A[0], 'laugh', 'we have a duck now'); say(A[1], 'gasp', 'since WHEN'); if (bring) pose(C, 'catmeh', 'no.'); await hold(3); await near(.5, .68, 'hug', 3.4, 'I love today'); hearts(PAIR.el, 6); together('kiss', ''); await hold(2.6);
    },
  },
  mall: {
    name: 'the mall', gift: 'strip', pic: 'back-mall', use: ['floor-mall', 'claw', 'photobooth', 'robot', 'massage', 'dance'],
    async visit() {
      const turn = malls++; stroll('mall', 2.4, 2.4); yonder(594, 315, 30, 'art/house/bear.webp', 'take me home?'); const booth = prop('photobooth', 1.2, .2, 140), claw = turn % 2 ? prop('claw', 1.83, .22, 118) : prop('dance', 2.02, .24, 150);
      folk('mama', .1, .06, { how: 'bags', say: ['where is papa?'] }); folk('adik', .22, .1, { how: 'jump', say: ['kucing!'] }); folk('teen', .58, .05, { how: 'phones' }); folk('pakcik', .96, .07, { how: 'bored', say: ['still shopping?', 'my feet...'] }); folk('student', 1.5, .06, { how: 'map' }); folk('dik', 1.6, .11, { how: 'jump', look: 1, say: ['robot!!'] }); folk('kakak', 2.06, .06, { how: 'boba', say: ['less sugar'] }); folk('gamer', 2.3, .06, { how: 'stand', look: -1 });
      folk('aunty', .4, .01, { v: .07 }); folk('uncle', 1.4, .01, { v: -.06 }); folk('akka', 2.2, .14, { v: -.08 }); folk('anna', .8, .14, { v: .065 });
      await arrive('air-cond!!', 'just looking, right?');
      await both(.32, .66, .56); say(A[0], 'jump', 'ooh, SALE'); say(A[1], 'stand', 'oh no'); await hold(2); await both(.28, .64, .62); say(A[1], 'bags', 'last one?'); say(A[0], 'love', 'last one!'); await hold(2.4); say(A[0], 'jump', 'OOH, hats'); say(A[1], 'bags', '...'); await hold(2.4);
      if (turn % 2) await perfume(); else { await amble(.34, .34, .66, .42, [0, 'one minute'], [1, "she said that at 2"]); wear(A[0], { extra: 'bunny' }, 'jump', 'cute?'); say(A[1], 'love', 'very cute'); await hold(2.8); say(A[0], 'stand', 'your turn'); wear(A[1], { extra: 'bow' }, 'bored', '...'); await hold(2.2); say(A[0], 'laugh', 'PERFECT'); await hold(2.2); for (const a of A) wear(a, { extra: 'cat' }, 'laugh', a.who ? '' : bring ? 'three cats!' : 'meow!'); if (bring) pose(C, 'catmeh', 'fakes'); hearts(A[0].el, 5); await hold(3); say(A[1], 'love', "we'll take it"); say(A[0], 'jump', 'eee!'); await hold(2.2); }
      await (turn % 2 ? samples : massage)();
      await amble(1, .15, .47, .36, [0, 'PHOTO BOOTH']); say(A[0], 'wave', 'photo!'); await hold(1.4); A.forEach(a => { a.el.hidden = true; }); booth.d.classList.add('busy'); const s = extra('<div class="snaps"></div>').firstChild; s.style.left = (cam + .5) * 100 + '%';
      for (const [i, n] of ['silly', 'kiss', 'bonk', 'hug'].entries()) { await hold(i ? 1.3 : .9); booth.d.classList.remove('flash'); void booth.d.offsetWidth; booth.d.classList.add('flash'); s.insertAdjacentHTML('beforeend', `<div>${chibi(n, 2, S.us, '', sizes())}</div>`); } await hold(3.4); booth.d.classList.remove('busy', 'flash'); say(A[0], 'laugh', 'your FACE'); say(A[1], 'laugh', 'give me that'); await hold(2.8); gone({ d: s.parentNode });
      if (turn % 2) { await both(.46, .78, .42); if (bring) { C.el.hidden = true; } say(A[1], 'cross', 'one try'); claw.d.classList.add('grab'); await hold(2.6); say(A[1], 'gasp', 'NO'); say(A[0], 'laugh', 'one more'); await hold(1.8);
      if (bring) { hop(C, at + .82, .235, 62 * far(.22), 4); pose(C, 'catblep', 'blep'); say(A[0], 'gasp', 'wait. is that...'); await hold(2.4); say(A[1], 'gasp', 'SPOT?!'); everyone(cam, 'laugh', 'haha!'); await hold(2); say(A[0], 'laugh', 'best prize'); say(A[1], 'laugh', 'got her!'); hop(C, at + .68, .5, 0); pose(C, 'catmeh', 'what?'); hearts(C.el, 5); await hold(2.8); } else { claw.d.classList.remove('grab'); void claw.d.offsetWidth; claw.d.classList.add('grab'); await hold(2.4); say(A[1], 'plush', 'YES!'); say(A[0], 'jump', 'you did it!'); everyone(cam, 'jump', 'yay!'); hearts(A[1].el, 5); await hold(3); say(A[1], 'love', 'for you'); say(A[0], 'plush', 'eee!'); await hold(2.6); }
      claw.d.classList.remove('grab'); } else await danceOff(claw);
      if (turn % 2) await anything(); else { await amble(1.4, .7, .4, .4, [0, 'boba?'], [1, 'always boba']); say(A[0], 'boba', 'yum'); say(A[1], 'boba', ''); const duck = prop('robot', 1.12, .82, 96); hide(duck.d, 'beep beep. quack'); slide(duck, -.4, .84, 11); await hold(3.4); say(A[0], 'gasp', 'is that a DUCK?'); await hold(2.2); say(A[1], 'stand', 'on a hoover'); await hold(2.4); say(A[0], 'laugh', 'I love the mall'); await hold(2.4); }
      say(A[1], 'stand', 'so. where did we park?'); say(A[0], 'stand'); await hold(2.4); say(A[1], 'stand'); say(A[0], 'gasp', 'bil. I thought YOU knew'); await hold(2.4); say(A[1], 'cry', 'P2? B2? D2??'); await hold(2.4); say(A[1], 'cry'); say(A[0], 'laugh', 'I took a photo'); await hold(2.4); say(A[0], 'love'); say(A[1], 'love', 'marry me'); hearts(A[1].el, 6); await hold(2.6);
      await last(.42, .6, 'my feet hurt', 'piggy');
    },
  },
  gepuk: {
    name: 'ayam gepuk', gift: 'mortar', pic: 'diner', use: ['counter', 'gepuk', 'gepuk-half', 'gepuk-done', 'pestle', 'dinerrow', 'back-street', 'floor-pasar', 'hen', 'cicak'],
    async visit() {
      stroll('street', 1.6, 1.6, 'pasar'); folk('abang', 1.27, .1, { look: 1, say: ['table for four'] }); folk('kakak', 1.15, .1, { how: 'map' }); folk('dik', 1.05, .14, { how: 'bored', say: ['lapar...'] }); folk('uncle', .3, .06, { how: 'stuffed', say: ['so full'] }); folk('teen', .7, .02, { v: .07 }); folk('pakcik', 1.2, .2, { v: -.06 });
      const hen = prop('hen', -.15, .24, 66); hen.turns = true; hide(hen.d, 'not me!'); await arrive('I can smell it!', 'me too');
      await amble(.4, .38, .1, .46, [0, "I'm STARVING"], [1, 'you ate at 5']); slide(hen, .66, .26, 3.4); await hold(3.4); face(A[0], 9); face(A[1], 9); say(A[0], 'stand', 'a chicken?'); await hold(1.8); psst(hen.d, 'ayam... GEPUK?!'); await hold(2.4); slide(hen, -.7, .3, 1.7); say(A[0], 'laugh', 'run, chicken!'); say(A[1], 'laugh', 'not that one!'); await hold(3);
      await amble(.6, .78, .54, .3, [1, bring ? 'table for three?' : 'table for two?'], [0, 'nothing spicy, okay?']); await through(supper);
    },
  },
};
/* more for the mall */
let malls = Math.floor(Math.random() * 2);
async function perfume() {
  const lady = folk('makcik', .92, .24, { look: -1 }); await amble(.34, .3, .62, .58, [0, 'ooh, testers'], [1, 'just one']); tells(lady, 'wave', 'try, dik, try!'); await hold(2.2); say(A[0], 'love', 'smells so nice'); hearts(A[0].el, 3); await hold(2.4); say(A[0], 'stand'); say(A[1], 'stand', 'me too?'); await hold(1.8);
  tells(lady, 'laugh', 'psst psst psst'); puffs(A[1].el); await hold(.7); puffs(A[1].el); say(A[1], 'gasp', 'that is a LOT'); await hold(2.2); say(A[1], 'achoo', 'ACHOO!'); say(A[0], 'laugh', 'bless you'); await hold(2.6); say(A[0], 'achoo', 'ah... ACHOO!'); say(A[1], 'laugh', 'bless YOU'); await hold(2.6);
  if (bring) { pose(C, 'catfreeze', 'no.'); await hold(1.2); cat(.02, .8, 'catzoom', 290).then(() => pose(C, 'catmeh', ''), () => {}); say(A[0], 'laugh', 'Spot said bye'); say(A[1], 'stand'); await hold(2.6); }
  say(A[0], 'stand'); say(A[1], 'stand', 'what do I smell like?'); await hold(2.4); say(A[1], 'stand'); say(A[0], 'laugh', 'a whole garden'); await hold(2.4); say(A[1], 'love', 'YOUR garden?'); await hold(1.8); say(A[0], 'shy', '...yes. mine'); hearts(A[0].el, 5); await hold(2.4); Object.assign(lady, { v: -.16, look: 0, once: true }); // off to the next customer
}
// One each. Unless there is another man with a moustache.
async function samples() {
  const boss = folk('abang', .91, .26, { look: -1 }), HIM = { face: 'moustache', glasses: 'square' }; await amble(.42, .3, .68, .6, [1, 'free samples!'], [0, 'my favourite price']); tells(boss, 'wave', 'one each, boss'); await hold(2.2); say(A[0], 'eat', 'mmm!'); say(A[1], 'eat'); await hold(2.8); say(A[1], 'stand', 'one more?'); await hold(1.8); tells(boss, 'cross', 'ONE each'); await hold(2.2); say(A[1], 'stand', 'okay. bye then'); await hold(1.4);
  await walk(A[1], { x: at - .3, y: .6 }, 'walk', 120); say(A[0], 'stand', 'where is he going?'); face(A[0], 0); await hold(2.2); say(A[0], 'stand'); const back_ = walk(A[1], { x: at + .68, y: .6 }, 'walk', 90); wear(A[1], HIM, 'walk'); await back_; wear(A[1], HIM, 'stand', 'good evening, sir'); say(A[0], 'gasp'); await hold(2.4); tells(boss, 'wave', 'welcome, sir!'); await hold(2); wear(A[1], HIM, 'eat', 'exquisite'); say(A[0], 'laugh', 'hahaha'); await hold(3);
  say(A[0], 'laugh'); tells(boss, 'cross', 'your moustache fell'); say(A[1], 'gasp', 'uh oh'); await hold(2.4); say(A[1], 'laugh', 'worth it'); say(A[0], 'laugh'); await hold(2.4);
}
async function massage() {
  const [a, b] = [.36, .66].map(x => prop('massage', x + .44, .4, 128)); await amble(.44, .36, .66, .5, [1, 'massage chairs...'], [0, 'five minutes']); A.forEach((p, i) => { hop(p, [a, b][i].x, .4, 30 * far(.4), 4); pose(p, 'sit', i ? 'ahhh' : 'so soft'); }); await hold(2.4);
  [a, b].forEach(c => c.d.classList.add('busy')); A.forEach(p => p.el.classList.add('brr')); try { say(A[0], 'gasp', 'wo-o-o-o-oah'); say(A[1], 'sit'); await hold(2.6); say(A[0], 'sit', 'my v-v-voice'); await hold(2.4); say(A[0], 'laugh', 'ha-a-a-a-a'); say(A[1], 'nap', 'zzz'); await hold(3); say(A[0], 'stand', 'bil. he is asleep'); face(A[0], 9); await hold(2.6); say(A[0], 'laugh', 'in the MALL'); await hold(2.4); } finally { A.forEach(p => p.el.classList.remove('brr')); [a, b].forEach(c => c.d.classList.remove('busy')); }
  say(A[0], 'sit'); say(A[1], 'gasp', 'I WAS AWAKE'); await hold(2.2); say(A[0], 'laugh', 'you snored'); say(A[1], 'shy', 'the chair snored'); await hold(2.6); A.forEach(p => hop(p, p.x, .5, 0)); await hold(.5);
}
async function danceOff(box) {
  await amble(1.5, .14, .64, .52, [0, 'wait. WAIT'], [1, 'oh no']); say(A[0], 'jump', 'DANCE MACHINE'); say(A[1], 'stand'); await hold(2); say(A[0], 'jump'); say(A[1], 'stand', 'I have old knees'); await hold(2.4); say(A[0], 'love', 'please?'); await hold(1.6); say(A[1], 'love', '...one song'); await hold(1.8); box.d.classList.add('disco_');
  const step = (n, a = '', b = '') => { A.forEach(p => { p.now = ''; }); pose(A[0], n, a); pose(A[1], n, b); }; step('steps', 'left! right!'); await hold(4.4); step('groove', '', 'I am FLYING'); await hold(3); say(A[0], 'disco', 'COMBO!'); say(A[1], 'chicken', 'what is this one'); everyone(cam, 'laugh', 'haha!', 'go go go!'); await hold(3.4); step('jump', 'ta-daa!'); everyone(cam, 'jump', 'woo!', 'yay!'); await hold(2.2); box.d.classList.remove('disco_');
  say(A[0], 'jump', 'I got 9,800!'); say(A[1], 'stand'); await hold(2.4); say(A[0], 'stand', 'and you?'); say(A[1], 'shy', '...12'); await hold(2.4); say(A[0], 'laugh', 'bil. TWELVE'); await hold(2);
  if (bring) { await cat(box.x - at, .34, 'catwalk', 130); pose(C, 'catjive', ''); box.d.classList.add('disco_'); say(A[0], 'gasp', 'SPOT?'); say(A[1], 'gasp'); await hold(3.4); box.d.classList.remove('disco_'); psst(box.d, 'NEW HIGH SCORE!'); pose(C, 'catmeh', 'easy.'); await hold(2.6); say(A[0], 'laugh', 'our champion'); say(A[1], 'cry', 'I lost to a cat'); await hold(2.8); }
  else { say(A[1], 'love', 'I was watching you'); say(A[0], 'shy'); hearts(A[0].el, 5); await hold(2.8); }
}
// The hardest question there is.
async function anything() {
  await amble(1.4, .32, .62, .42, [1, 'hungry?'], [0, 'a bit']); for (const [q, no] of [['what do you want?', 'anything'], ['chicken rice?', 'not rice'], ['noodles?', 'had it yesterday'], ['burger?', 'too heavy']]) { say(A[0], 'stand'); say(A[1], 'stand', q); face(A[1], A[0].x); await hold(1.7); say(A[1], 'stand'); say(A[0], no === 'anything' ? 'love' : 'bored', no); await hold(1.9); }
  say(A[0], 'stand'); say(A[1], 'cry', 'then WHAT, sayang'); await hold(2.4); say(A[1], 'cry'); say(A[0], 'love', 'anything!'); await hold(2); say(A[0], 'stand'); say(A[1], 'bored', '...'); await hold(2); say(A[1], 'eat', 'fine. fries for me'); await hold(2.6); say(A[0], 'jump', 'ooh, FRIES'); say(A[1], 'gasp', 'NO'); await hold(2); await near(.47, .42, 'sayah', 3.6, 'just one'); apart(); say(A[0], 'stuffed', 'so full'); say(A[1], 'gasp', 'they were MINE'); await hold(2.8); say(A[0], 'laugh', 'bil. you said anything'); say(A[1], 'laugh', 'YOU said anything'); await hold(2.8);
}
async function film() {
  seat('film', `<div class="movie"><svg viewBox="0 0 100 74" preserveAspectRatio="xMidYMid slice">${SHOWS.find(s => s.scary).art}</svg></div>`, 'hall', 'row', `<img class="tubs" src="art/house/tub.webp" alt="">`, 'hallrow'); const chew = () => { ride(0, 'snack'); ride(1, 'snack'); }, screen = $('.movie');
  sitting('uncle', 32, 92, 90, 'snack', 'munch munch'); sitting('mama', 116, 92, 90, 'snack', 'shhh!'); sitting('anna', 284, 92, 90, 'boba', 'oh no no no'); sitting('teen', 368, 92, 90, 'snack', "don't open it"); const g = unseen('ghost', 200, 96, 66, 'good film, right?');
  const scare = async () => { screen.classList.add('scare'); puss('catfreeze'); ride(0, 'gasp'); ride(1, 'gasp'); everyone(cam, 'gasp', 'AAA!'); hush(); for (const [w, t] of [[1, 'AAAAAH!!'], [0, 'AAAAH!']]) { const b = $('.b' + w); b.textContent = t; b.classList.add('on', 'loud'); } for (let i = 0; i < 18; i++) { const p = el('i', { className: 'corn' }); p.style.cssText = `--x:${Math.random() * 260 - 130}px;--y:${-60 - Math.random() * 190}px;animation-delay:${Math.random() * .15}s`; p.onanimationend = () => p.remove(); $('.sin').append(p); if (isCalm()) p.remove(); } await hold(2.2); screen.classList.remove('scare'); ['.b0', '.b1'].forEach(b => $(b).classList.remove('loud')); hush(); };
  await said(`L: Indonesian horror. the scariest one
D: I'm not scared
L: you're holding my hand
D: for YOU | laugh`); chew(); await hold(3.4);
  await said(`L: don't go in there...
D: she's going in there
L: DON'T GO IN | gasp`, true); await scare();
  await said(`L: you screamed! | laugh
D: that was the one behind us
L: that seat is empty | gasp`); g.classList.add('seen'); await hold(1.2); await said('D: ...'); await hold(2.2); g.classList.remove('seen'); puss('catslump'); chew(); await hold(2.6); await said(`D: is it gone?
L: I can't look | gasp
D: come here | cosy
L: tell me when it's over | cosy`, true); hearts($('.r1'), 4); await hold(2); await said(`D: okay, it's o-`, true); await scare();
  await said(`D: hahaha! never again | laugh
L: ...part two is out next week
D: ...I'll book the tickets | love
L: ${bring ? 'Spot slept the whole film' : 'I love you, scaredy cat'} | laugh`); g.classList.add('seen'); await hold(1.6);
}
const CHILLI = '<svg viewBox="0 0 24 30" aria-hidden="true"><path d="M14 7Q21 10 17 20Q13 29 4 29Q11 24 9 14Q9 7 14 7Z" fill="#e0483c"/><path d="M13 8Q12 3 16 1" fill="none" stroke="#6f9a5f" stroke-width="3" stroke-linecap="round"/></svg>';
async function supper() {
  seat('diner', `<div class="plates"><div class="heat"><b role="status"></b>${[1, 2, 3, 4, 5].map(n => `<button disabled aria-label="Sambal level ${n}">${CHILLI}<i>${n}</i></button>`).join('')}</div>${img('gepuk', 'gp pl a')}${img('gepuk', 'gp pl b')}${img('pestle', 'pound a')}${img('pestle', 'pound b')}<i class="bang">GEPUK!</i></div>`, 'diner', 'counter', `<img class="tubs pot" src="art/house/mortar.webp" alt="">${img('gepuk', 'gp dish a')}${img('gepuk', 'gp dish b')}`, 'dinerrow');
  const P = $('.plates'), H = $('.heat'), line = H.firstChild, chillies = [...H.querySelectorAll('button')], hot = n => chillies.forEach((c, i) => c.classList.toggle('hot', i < n)), left = n => document.querySelectorAll('#garden .gp').forEach(i => { i.src = art(n); });
  sitting('makcik', 40, 82, 76, 'taste', 'sedap!'); sitting('pakcik', 100, 82, 76, 'hot', 'pedas!!'); sitting('student', 195, 80, 78, 'boba', 'level 1 is enough'); sitting('akka', 290, 82, 76, 'laugh', 'you are red!'); sitting('anna', 350, 82, 76, 'taste', 'so good'); unseen('cicak', 150, 78, 34, 'tik tik tik!');
  await said(`D: okay. how spicy tonight?
L: we can't eat spicy AT ALL | laugh
D: so... which level?`, true);
  // she picks, and they wait for it
  let level = 1; H.classList.add('asks'); line.textContent = 'you pick the sambal level'; chillies.forEach((c, i) => { c.disabled = false; c.onclick = e => { e.stopPropagation(); level = i + 1; nudge(); }; }); await hold(3600);
  const me = SAMBAL[level - 1], ouch = level > 2; H.classList.remove('asks'); line.textContent = 'level ' + level; chillies.forEach(c => { c.disabled = true; }); hot(level); await talk(me.order);
  P.classList.add('here'); seatIs('served', true); await hold(1); for (let i = 0; i < 3; i++) { P.classList.remove('hit'); void P.offsetWidth; P.classList.add('hit'); puss(i ? 'catfreeze' : 'catsit'); ride(0, 'jump'); ride(1, 'jump'); await hold(1); } P.classList.remove('hit'); feed();
  ride(0, 'taste'); ride(1, 'taste'); puss('catyip'); await hold(3); left('gepuk-half'); await talk(me.eat); if (ouch) { ride(0, 'hot'); ride(1, 'hot'); everyone(cam, 'laugh', '', '', 'hahaha'); await hold(2.4); } ride(0, 'boba'); ride(1, 'boba'); await hold(2.8);
  await said(`D: ${ouch ? 'open your mouth. plain rice' : 'last piece is yours'} | love
L: this is why I love you | love`); left('gepuk-done'); if (bring) { puss('cateat', 'nom nom'); await said(`L: Spot finished the chicken skin | laugh
D: no sambal for her. smart cat`); }
  ride(0, 'stuffed'); ride(1, 'stuffed'); await hold(2.6); await said(ouch ? `L: next week, level 1
D: level 1. with milk | laugh` : `L: same place next week?
D: same table, same level | love`);
}
const feed = () => [0, 1].forEach(w => fill(w)); // the date was started by a tap, so dinner counts

const HOLD = .42; // how long the soft white takes
async function through(next) { const v = document.querySelector('#garden .door'), go = (a, b) => veil.push(v.animate([{ opacity: a }, { opacity: b }], { duration: HOLD * 1000, fill: 'both' })); go(0, 1); await pause(HOLD); const all = next(); all.catch(() => {}); go(1, 0); await all; }
export async function trip() {
  const p = PLACES[to]; bring = S.outings.spot;
  try {
    for (const n of [p.pic, ...p.use]) new Image().src = art(n); // ready by the time we get there
    await drive(false); await through(() => p.visit()); await through(() => drive(true));
    fresh = bringHome(p.gift); setTimeout(() => door('house', null, 'gift')); await pause(3600);
  } finally { veil.forEach(a => a.cancel()); veil = []; clear(); }
}

/* what we bring home. The first time it finds a place in the house by itself; after that it is in the drawer, under souvenirs */
let fresh = null;
function bringHome(n) {
  const O = S.outings, had = O.gifts.includes(n); if (!had) O.gifts.push(n); let it = null;
  if (!had && S.home.items.length < MOST) { const wall = INDOORS[n][2] === 'wall', spots = wall ? [[.1, .56], [.93, .9], [.7, .84], [.62, .5]] : [[.09, .64], [.93, .74], [.55, .95], [.1, .3], [.66, .2]], room = ([x, y]) => Math.min(9, ...S.home.items.filter(i => (INDOORS[i.n][2] === 'wall') === wall && INDOORS[i.n][2] !== 'flat').map(i => Math.hypot(i.x - x, i.y - y))), [x, y] = spots.reduce((a, b) => room(b) > room(a) + .03 ? b : a); it = { n, x, y, k: 1, f: false, on: true }; S.home.items.push(it); }
  saveSettings(); return it;
}
export async function gift() {
  const it = fresh, d = it && node(it); fresh = null; if (!d) { const s = clearing(); await near(s.x, s.y, 'hug', 4, 'home sweet home'); apart('love'); return hold(1.2); }
  const s = clearing(.3, .7); await both(s.x - .13, s.x + .13, s.y); say(A[0], 'jump', 'look what we got'); say(A[1], 'love', ''); d.classList.add('hop'); hearts(d, 6); tag(d, SOUVENIRS[it.n][0], 'from ' + Object.values(PLACES).find(p => p.gift === it.n).name + ', a souvenir'); A.forEach(a => face(a, it.x)); await hold(4); await near(s.x, s.y, 'hug', 4, 'best date'); hearts(PAIR.el, 5); await hold(1.5); apart('love'); await hold(1.2);
}

/* where shall we go? */
export function dateCard(card, go) {
  const O = S.outings, tile = ([k, p]) => { const b = el('button', { className: 'gplace', onclick: () => { to = k; startMusic(); go(); } }, el('img', { src: art(p.pic), alt: '' }), el('span', { textContent: p.name })); b.setAttribute('aria-label', 'Go to ' + p.name); if (O.gifts.includes(p.gift)) b.classList.add('been'); return b; };
  card.querySelector('.gsay').textContent = 'where shall we go?'; card.querySelector('.gthings').replaceChildren(...Object.entries(PLACES).map(tile));
  card.querySelector('.gparts').replaceChildren(...[[true, 'Spot comes too'], [false, 'just us two']].map(([v, t]) => pill(t, () => { O.spot = v; saveSettings(); dateCard(card, go); }, O.spot === v)));
}
// A tap in the car or at the table goes on to the next thing they say.
export const tapped = () => { if (chatting) nudge(); };
