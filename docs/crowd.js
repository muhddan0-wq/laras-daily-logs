// Everybody else at the places we go to: what they look like, where they are off to, and what we overhear. dates.js puts them there; nobody here is a real person.
import { el } from './app.js';
import { chibi, DEFAULT_US } from './chibi.js';
import { isCalm } from './fx.js';
import { X, Y, W, far } from './garden.js';

const LOOKS = {
  makcik: { hair: 'hijab', hairColour: 'lilac', top: 'dress', topColour: 'lilac', skin: 'c' }, kakak: { hair: 'hijab', hairColour: 'cream', top: 'blouse', topColour: 'sage', skin: 'b' }, mama: { hair: 'hijab', hairColour: 'pink', top: 'cardigan', topColour: 'cocoa', skin: 'd' },
  pakcik: { hair: 'short', top: 'polo', topColour: 'sage', skin: 'd', face: 'moustache', fed: 1 }, uncle: { hair: 'short', hairColour: 'cream', top: 'shirt', topColour: 'sky', skin: 'c', glasses: 'square' }, abang: { hair: 'short', hairColour: 'brown', top: 'tee', topColour: 'navy', skin: 'd', face: 'beard' },
  aunty: { hair: 'bob', hairColour: 'chestnut', top: 'cardigan', topColour: 'butter', skin: 'b', glasses: 'round' }, akka: { hair: 'plaits', len: 'x', top: 'dress', topColour: 'wine', skin: 'e', ears: 'hoop' }, anna: { hair: 'curls', len: 's', top: 'shirt', topColour: 'cocoa', skin: 'f' },
  teen: { hair: 'pony', hairColour: 'brown', top: 'hoodie', topColour: 'lilac', skin: 'b', bottom: 'jeans' }, student: { hair: 'fluffy', top: 'vest', topColour: 'sky', skin: 'c', glasses: 'round' }, gamer: { hair: 'fluffy', hairColour: 'copper', top: 'hoodie', topColour: 'charcoal', skin: 'a' },
  dik: { hair: 'short', top: 'tee', topColour: 'butter', print: 'stripes', skin: 'c' }, adik: { hair: 'buns', top: 'dress', topColour: 'rose', skin: 'b', extra: 'bows' },
};
const KIDS = ['dik', 'adik']; let all = [], hush = 0; // hush: only one of them is overheard at a time, with a pause after it
const draw = (p, name, say = '') => { const l = { ...DEFAULT_US[0], len: 'm', lips: 'soft', eyes: 'round', ...LOOKS[p.who] }, key = name + say; if (p.now === key) return; p.now = key; p.el.innerHTML = chibi(name, 0, [l, l], say, [l.fed ?? 0, 0]); };
const act = p => p.v && !isCalm() ? 'walk' : p.how === 'walk' ? 'stand' : p.how;
// how: what they are doing. say: things we overhear now and then. v: how fast they stroll, in screens a second. once: they walk through and are gone. No x: they sit or stand in a box of their own, `box`.
export function folk(who, x, y, { how = 'stand', say = [], v = 0, k = KIDS.includes(who) ? .66 : .94, once = false, box, look = 0 } = {}) {
  const p = { who, x, y, how, say, v, k, once, box, look, said: 0, next: 1.5 + Math.random() * 7, el: box ?? el('div', { className: 'actor folk' }) }; all.push(p);
  if (!box) document.querySelector('#garden .trip .items').append(p.el); p.el.classList.add('folk'); p.el.onclick = e => { e.stopPropagation(); p.said = 2.2; draw(p, 'wave', 'hi!'); }; draw(p, act(p)); place(p); return p;
}
function place(p) { if (p.box) return; const d = Math.sign(p.v || p.look); p.el.style.transform = `translate(${X(p.x)}px,${Y(p.y)}px) scale(${far(p.y) * p.k})`; p.el.style.zIndex = Math.round(Y(p.y)); p.el.style.setProperty('--d', d); p.el.classList.toggle('left', d < 0); }
export const goHome = () => { all.forEach(p => p.box ? 0 : p.el.remove()); all = []; };
const near = (p, cam, by) => p.box || p.x > cam - by && p.x < cam + 1 + by;
// Everyone we can see does something together: they cheer, or they jump.
export const everyone = (cam, name, ...says) => all.filter(p => near(p, cam, 0) && !p.v).forEach((p, i) => { p.said = 2.4 + i * .1; draw(p, name, says[i] ?? ''); });
// One of them says something to us.
export const tells = (p, name, words) => { p.said = 2.4; draw(p, name, words); };
export function mill(dt, cam, wide) {
  hush -= dt;
  for (const p of [...all]) {
    if (p.v && !isCalm()) { p.x += p.v * dt; if (p.x < -.2 && p.v < 0 || p.x > wide + .2 && p.v > 0) { if (p.once) { p.el.remove(); all.splice(all.indexOf(p), 1); continue; } p.v *= -1; } place(p); }
    p.el.hidden = !near(p, cam, .2); if (p.el.hidden) continue; // whoever is out of sight is not drawn, which is kind to the phone
    if (p.said > 0) { if ((p.said -= dt) <= 0) draw(p, act(p)); } else if (p.say.length && (p.next -= dt) <= 0 && hush <= 0) { p.next = 12 + Math.random() * 12; if (near(p, cam, -.12)) { hush = 6; p.said = 2.8; draw(p, act(p), p.say[Math.floor(Math.random() * p.say.length)]); } }
  }
}
