// Slow fishing at the pond. No clock and no score: tap the water, wait for a tug, tap again. A fish never gets away, it only waits.
import { S, el, saveSettings, sewn } from './app.js';
import { chibi } from './chibi.js';
import { FISH } from './kept.js';
import { isCalm } from './fx.js';

const pic = n => `art/dates/f-${n}.webp`, pickOne = l => l[Math.floor(Math.random() * l.length)];
let P, float = null, bite = false, timers = [], shut = () => {}, sizes = [0, 0];
const later = (s, f) => timers.push(setTimeout(f, s * 1000)), q = s => P.querySelector(s), tell = t => { q('.psay').textContent = t; };
const cat = (n, say = '') => { q('.pcat').innerHTML = chibi(n, 3, S.us, say); }, who = (i, n, say = '') => { q('.p' + i).innerHTML = chibi(n, i, S.us, say, sizes); };
export function build(section, close) {
  P = section; shut = close; P.innerHTML = `<img class="pbg" src="art/dates/pondbig.webp" alt=""><div class="fins"><i></i><i></i><i></i></div><svg class="pline"><path/></svg><div class="pbank"><div class="p0"></div><div class="p1"></div><div class="pcat"></div></div><div class="float" hidden><i></i><b>!</b></div><button class="water" aria-label="The water"></button><button class="ico pback" aria-label="Back to the garden"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><p class="psay" role="status"></p><div class="caught" hidden><img alt=""><b></b><span></span></div><div class="shelf"></div>`;
  q('.pback').onclick = () => shut(); q('.water').onclick = e => { const r = P.getBoundingClientRect(); e.detail ? tap(e.clientX - r.left, e.clientY - r.top) : tap(r.width * .55, r.height * .55); };
}
export function start(s) { sizes = s; stop(); if (!q('.pback.sewn')) sewn(q('.pback')); who(0, 'sit'); who(1, 'sit'); cat('catsit'); shelf(); tell('tap the water to throw the line in'); }
export function stop() { timers.forEach(clearTimeout); timers = []; float = null; bite = false; if (!P) return; q('.float').hidden = q('.caught').hidden = true; q('path').setAttribute('d', ''); q('.float').className = 'float'; }
const shelf = () => q('.shelf').replaceChildren(...Object.entries(FISH).map(([n, [name]]) => { const had = S.outings.fish.includes(n), i = el('img', { src: pic(n), alt: had ? name : 'something we have not met yet' }); i.classList.toggle('not', !had); return i; }));
function tap(x, y) {
  if (!q('.caught').hidden) { q('.caught').hidden = true; return tell('again?'); } if (bite) return pull();
  const top = P.clientHeight * .33; y = Math.max(top, Math.min(P.clientHeight - 150, y)); stop(); float = { x, y }; const f = q('.float'); f.hidden = false; f.style.left = x + 'px'; f.style.top = y + 'px'; f.classList.add('plop');
  const b = P.getBoundingClientRect(), r = q('.p0').getBoundingClientRect(), hx = r.left - b.left + r.width * .66, hy = r.top - b.top + r.height * .7, tx = hx + r.width * .34, ty = hy - r.width * .62; q('path').setAttribute('d', `M${hx} ${hy}L${tx} ${ty}Q${(tx + x) / 2} ${(ty + y) / 2 + 40} ${x} ${y - 12}`);
  tell(pickOne(['shhh...', 'now we wait', 'so peaceful', 'listen to the water'])); const n = 3 + Math.random() * 5; later(n * .5, () => { f.classList.add('nibble'); cat('catwatch'); who(0, 'stand', pickOne(['', 'something moved', 'shhh'])); }); later(n, () => { bite = true; f.className = 'float tug'; tell('a little tug! tap when you are ready'); who(1, 'gasp', ''); cat('catwiggle'); });
}
function pull() {
  const all = Object.keys(FISH), left = all.filter(n => !S.outings.fish.includes(n)), n = pickOne(left.length && Math.random() < .6 ? left : all), first = !S.outings.fish.includes(n), [name, line] = FISH[n]; stop();
  if (first) { S.outings.fish.push(n); saveSettings(); } const c = q('.caught'); c.querySelector('img').src = pic(n); c.querySelector('b').textContent = name; c.querySelector('span').textContent = line; c.hidden = false; c.classList.remove('stolen'); shelf(); who(0, 'jump', first ? 'a new one!' : ''); who(1, 'laugh'); tell(first ? 'it is on our shelf now' : 'hello again');
  later(1.6, () => cat('catmew', 'mrrp?')); if (Math.random() < .4 && !['boot', 'sock', 'bottle', 'heart', 'turtle'].includes(n)) { later(2.8, () => cat('catwiggle')); later(4, () => { if (c.hidden) return; cat('catzoom'); if (!isCalm()) c.classList.add('stolen'); tell('Spot! put it back in the water'); who(0, 'gasp', 'SPOT!'); who(1, 'laugh'); }); later(6, () => { c.hidden = true; cat('catmeh', 'what fish?'); }); } else later(3.4, () => cat(pickOne(['catmeh', 'catblep', 'catsit'])));
  later(7, () => { who(0, 'sit'); who(1, 'sit'); });
}
