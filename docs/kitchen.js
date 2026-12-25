// The kitchen: what they can cook, what stands on the counter while they do, and the stories of cooking, eating and Spot getting in the way.
// The walking, waiting and posing come from garden.js. That file asks for these stories once it is ready (kitchenActs).
import { S, el, picSrc } from './app.js';
import { POSES } from './chibi.js';
import { SHOWS } from './shows.js';
import { INDOORS, within } from './kept.js';
import { rel, aim, A, C, PAIR, hold, walk, hop, pose, face, together, apart, hearts, puffs, withSpot, find, node, far, X, Y, W, pickOne, maybe, clearing, down, tag, onTV, fill, live, idle, HALF } from './garden.js';

// `way`: how it is cooked (pot, pan or dough). `cut` goes on the board, `into` goes in the pot or the pan. `eat`: with chopsticks or a fork.
export const DISHES = {
  ramen: { name: 'ramen', way: 'pot', cut: 'onion', into: 'eggs', base: 'bowl', eat: 'sticks', long: true }, friedrice: { name: 'fried rice', way: 'pan', cut: 'carrot', into: 'eggs' }, pancakes: { name: 'pancakes', way: 'pan', cut: 'eggs', into: 'pancake' }, pizza: { name: 'pizza', way: 'dough', cut: 'tomato', into: 'cheese' },
  sushi: { name: 'sushi', way: 'dough', cut: 'salmon', into: 'salmon', eat: 'sticks' }, dumplings: { name: 'dumplings', way: 'dough', cut: 'onion', into: 'meat', eat: 'sticks' }, curry: { name: 'curry', way: 'pot', cut: 'carrot', into: 'meat' }, satay: { name: 'satay', way: 'pan', cut: 'meat', into: 'meat' },
  spaghetti: { name: 'spaghetti', way: 'pot', cut: 'tomato', into: 'mushy', long: true }, burger: { name: 'burgers', way: 'pan', cut: 'cheese', into: 'meat' }, steak: { name: 'steak', way: 'pan', cut: 'mushy', into: 'meat' }, maccheese: { name: 'mac and cheese', way: 'pot', cut: 'cheese', into: 'cheese', base: 'bowl' },
};
const art = n => `art/food/${n}.webp`, img = (n, x, y, w, h, more = '') => `<image href="${art(n)}" x="${x}" y="${y}" width="${w}" height="${h}" ${more}/>`;
// Her own picture is a surprise: it is cooked like something ordinary, and only shows when the lid comes off.
const recipe = id => DISHES[id] ?? { name: 'something special', own: true, way: pickOne(['pot', 'pan']), cut: pickOne(['carrot', 'tomato', 'onion', 'mushy']), into: pickOne(['eggs', 'meat', 'cheese']) };

/* the counter. Two places to work, at -1 and 1, and one in the middle at 0. Everything stands with its foot at (0, 0) */
const PIECE = { carrot: '#f0a050', tomato: '#e0604f', onion: '#a8c88e', eggs: '#f8c048', salmon: '#f79a78', cheese: '#f7cf62', mushy: '#c99a78', meat: '#d9727a' }, SIZE = { carrot: [74, 34], tomato: [46, 40], onion: [74, 28], meat: [74, 38], salmon: [74, 34], cheese: [60, 40], eggs: [60, 40], mushy: [60, 40] };
const steam = (y, c = '#fffdf9') => `<g class="k-steam" fill="${c}">${[-18, 4, 22].map((x, i) => `<circle cx="${x}" cy="${y - i * 5}" r="${8 - i}"/>`).join('')}</g>`;
const thing = (n, x, y, k = 1) => n === 'pancake' ? `<ellipse cx="${x}" cy="${y - 5}" rx="26" ry="7" fill="#d99a55"/><ellipse cx="${x}" cy="${y - 7.5}" rx="26" ry="6.5" fill="#f3cd8e"/>` : img(n, x - SIZE[n][0] * k / 2, y - SIZE[n][1] * k, SIZE[n][0] * k, SIZE[n][1] * k);
const ON = {
  board: n => img('board', -48, -30, 96, 35) + thing(n, -6, -8, .8) + `<g class="k-bits" fill="${PIECE[n]}"><circle cx="30" cy="-12" r="4.5"/><circle cx="37" cy="-7" r="4"/><circle cx="25" cy="-5" r="3.6"/></g>`,
  bowl: () => img('mixing', -46, -54, 92, 55), dough: () => img('board', -52, -32, 104, 38) + `<g class="k-squash">${img('dough', -36, -36, 72, 34)}</g><g class="k-pin">${img('pin', -46, -34, 92, 22)}</g>`,
  pot: n => img('pot', -48, -62, 96, 66) + `<g class="k-boil" fill="#f3d9a4"><circle cx="-14" cy="-46" r="3.4"/><circle cx="4" cy="-43" r="4"/><circle cx="18" cy="-47" r="3"/></g>${n ? `<g class="k-drop">${thing(n, 0, -50, .7)}</g>` : ''}` + steam(-70), lidded: () => img('pot', -48, -62, 96, 66) + `<g class="k-rattle">${img('lid', -46, -82, 92, 33)}</g>` + steam(-86),
  pan: n => img('pan', -46, -30, 114, 30) + `<g class="k-flip">${thing(n, -4, -18, .62)}</g>` + steam(-34), burnt: n => img('pan', -46, -30, 114, 30) + thing(n, -4, -18, .62) + steam(-34, '#8d8488') + steam(-52, '#a59da0'),
  tray: () => img('tray', -54, -34, 108, 37), secret: () => `<g class="k-hush">${img('dome', -66, -76, 132, 74)}</g>`, reveal: () => `<g class="k-lift">${img('dome', -66, -76, 132, 74)}</g><g class="k-shine">${[[-70, -60], [66, -66], [0, -104], [-46, -92], [48, -96]].map(([x, y], i) => `<path transform="translate(${x} ${y}) scale(${1.3 - i * .12})" d="M0-10Q1-1 10 0Q1 1 0 10Q-1 1-10 0Q-1-1 0-10Z" fill="#f8d98a"/>`).join('')}</g>`,
};
const SIDE = { '-1': 100, 0: 180, 1: 260 };
// counter({ '-1': ['board', 'carrot'], 1: ['pot'] })
function counter(it, on) { const d = node(it); if (!d) return; let w = d.querySelector('.work'); if (!w) d.append(w = el('div', { className: 'work' })); w.innerHTML = on ? `<svg viewBox="0 0 360 200" aria-hidden="true">${Object.entries(on).map(([s, [k, n]]) => `<g transform="translate(${SIDE[s]} 118)">${ON[k](n)}</g>`).join('')}</svg>` : ''; }

/* the meal: a plate or a bowl with the food on it. Somebody carries it (by), or it stands on a table or the counter (on) */
export const meal = { id: null, left: 1 }, waiting = () => !!meal.id && !meal.by && !!meal.on && INDOORS[meal.on.n][2] === 'dine' && !!node(meal.on);
const unit = it => node(it).offsetWidth / INDOORS[it.n][1];
function plate() { if (meal.el) return meal.el; meal.base = el('img', { alt: '' }); meal.food = el('img', { className: 'food', alt: '' }); return meal.el = el('div', { className: 'dish', hidden: true }, meal.base, meal.food); }
async function dishUp(id) { const d = plate(), r = DISHES[id]; Object.assign(meal, { id, left: 1, by: null, on: null, counted: false }); node(find('cook')).parentNode.append(d); meal.base.src = art(r?.base ?? 'plate'); d.classList.toggle('deep', r?.base === 'bowl'); d.classList.toggle('own', !r); meal.food.src = r ? art(id) : await picSrc(id) ?? art('pancakes'); d.style.setProperty('--left', 1); }
export function clearMeal() { Object.assign(meal, { id: null, by: null, on: null }); if (meal.el) meal.el.hidden = true; }
// Called for every step somebody takes and whenever furniture moves, so the plate goes along.
export function placeMeal() {
  if (!meal.id) return; if (!meal.by && !node(meal.on)) { meal.el.hidden = true; return; } /* the table was taken away */ let x, y, k, z;
  if (meal.by) { const a = meal.by; k = far(a.y); x = X(a.x); y = Y(a.y) - a.up - 13 * k; z = Math.round(Y(a.y)) + a.z + 2; } else { const it = meal.on, d = INDOORS[it.n][2] === 'dine'; k = unit(it); x = X(rel(it)) + (d ? -46 * (it.f ? -1 : 1) : 0) * k; y = Y(it.y) - (d ? 74 : 80) * k; z = Math.round(Y(it.y)) + 7; }
  meal.el.hidden = false; meal.el.style.cssText += `;left:${x}px;top:${y}px;width:${(meal.by ? 74 : 92) * k}px;z-index:${z}`;
}
const eaten = left => { meal.left = left; meal.el.style.setProperty('--left', left); };

const say = (a, l) => pose(a, ...pickOne(l)), LOOK = () => A.forEach(a => face(a, A[1 - a.who].x));
export const kitchenActs = () => {
  // Behind the counter, one at each place. Behind means drawn before it, a step up so it does not hide them.
  const post = (it, a) => { const u = unit(it); hop(a, rel(it) + (a.who ? 80 : -80) * u / W(), it.y, 98 * u, -9); };
  const posts = it => A.forEach(a => post(it, a));
  // Both of them in the middle for a moment, then back to work.
  const pair = async (it, name, secs, words) => { A.forEach((a, i) => { a.x = rel(it) + (i ? 1 : -1) * HALF(it.y); }); together(name, words); await hold(secs); apart(); posts(it); };

  /* little things that happen while they cook. a works at the board, b at the stove */
  const MOMENTS = {
    dance: it => pair(it, 'dance', 5, 'la la la'), cuddle: it => pair(it, 'backhug', 5, pickOne(['smells good', 'mine', 'hi chef'])), kiss: it => pair(it, 'kiss', 3.4, 'mwah'),
    flour: async (it, a, b) => { pose(b, 'whisk', ''); await hold(1.6); pose(b, 'achoo', 'ACHOO!'); face(a, b.x); pose(a, 'gasp', 'flour!'); puffs(b.el); await hold(2.2); pose(a, 'laugh', 'hahaha'); pose(b, 'laugh', 'oops'); await hold(2.2); },
    burn: async (it, a, b, r, on) => { counter(it, { ...on, [b.who ? 1 : -1]: ['burnt', r.into === 'pancake' ? 'eggs' : r.into] }); pose(b, 'gasp', "it's burning!"); pose(a, 'gasp', 'AAAH!'); await hold(2.4); pose(b, 'blow', 'fffff'); pose(a, 'laugh', 'haha'); await hold(2.2); counter(it, on); pose(b, 'love', 'saved it'); await hold(1.6); },
    hat: async (it, a, b, r) => { pose(b, 'toss', 'watch this'); await hold(1.6); const h = el('img', { className: 'onhead', src: art(r.into === 'pancake' ? 'eggs' : r.into), alt: '' }); b.el.append(h); pose(b, 'stand', '...'); b.el.append(h); pose(a, 'laugh', 'hahaha'); await hold(2.8); pose(b, 'laugh', 'nice hat'); await hold(2); },
    sing: async (it, a, b) => { pose(a, 'whistle', 'la la la'); pose(b, 'whistle', 'la la la'); await hold(3.4); }, peek: async (it, a, b) => { face(a, b.x); pose(a, 'love', 'is it ready?'); pose(b, 'stir', 'not yet'); await hold(3); },
  };
  /* Spot, helping */
  const spotUp = async it => { await walk(C, { x: within(rel(it) - .2, .1, .9, .5), y: within(it.y + .04, 0, 1, .5) }, 'catwalk', 80); hop(C, rel(it), it.y, 80 * unit(it), 9); };
  const HELP = [
    // sits in the middle of everything until she is carried away
    async it => { await spotUp(it); pose(C, 'catmew', 'mrrp?'); A.forEach(a => pose(a, 'gasp', a.who ? 'Spot!' : 'no no no')); await hold(2.4); pose(C, 'catloaf', 'my place now'); LOOK(); A.forEach(a => pose(a, 'laugh', '')); await hold(2.6);
      const a = pickOne(A), b = A[1 - a.who]; pose(b, 'love', ''); C.el.hidden = true; pose(a, 'carry', pickOne(['off you go', 'silly cat', 'excuse me'])); hearts(a.el, 3); await hold(3.4); Object.assign(C, { up: 0, z: 0, x: within(rel(it) - .24, .1, .9, .5), y: within(it.y + .1, 0, 1, .5) }); pose(C, 'catmeh', 'rude'); await hold(1.4); },
    // takes a fish and is gone
    async it => { await spotUp(it); pose(C, 'catwiggle', ''); await hold(1.6); const f = clearing(.1, .9); hop(C, C.x, within(it.y + .08, 0, 1, .5), 0); A.forEach(a => pose(a, 'gasp', a.who ? 'hey!' : 'bil! the fish!')); for (const x of [.9, .1]) await walk(C, { x, y: within(it.y + .1 + Math.random() * .2, 0, 1, .5) }, 'catthief', 280); await walk(C, f, 'catthief', 280); pose(C, 'cateat', 'nom nom'); A.forEach(a => pose(a, 'laugh', a.who ? 'that cat' : 'hahaha')); await hold(3); },
    // begs, gets a taste, and tells them what she thinks of it
    async it => { await walk(C, { x: rel(it), y: within(it.y + .09, 0, 1, .5) }, 'catwalk', 80); pose(C, 'catmew', 'mrrp?'); await hold(2); const a = pickOne(A); pose(a, 'love', 'a bit for you'); pose(C, 'cateat', 'nom nom'); hearts(C.el, 3); await hold(2.8); say(C, [['catmeh', 'needs fish'], ['catblep', 'blep'], ['catmew', 'more!']]); pose(a, 'laugh', 'haha'); await hold(2.2); },
  ];

  const seat = t => { const u = unit(t) / W(); A.forEach(a => hop(a, rel(t) + (a.who ? -10 : -84) * u, t.y, 96 * unit(t), -9)); hop(C, rel(t) + 90 * u, t.y, 92 * unit(t), -9); };
  let order = null;
  const cook = withSpot(async it => {
    it = it ?? find('cook'); if (!it) return hold(1); aim(it); if (!order && waiting()) return dine(); if (order === null) { const own = S.menu.filter(s => s.startsWith('m:')); order = { id: own.length && maybe(.25) ? pickOne(own) : pickOne(Object.keys(DISHES)) }; }
    const { id, us } = order, r = recipe(id), [a, b] = maybe(.5) ? A : [A[1], A[0]], sa = a.who ? 1 : -1, sb = -sa, stove = r.way === 'dough' ? 'dough' : r.way, busy = r.way === 'dough' ? 'knead' : r.way === 'pot' ? 'stir' : 'toss'; let note; clearMeal();
    try {
      await Promise.all([...A.map(x => walk(x, { x: within(rel(it) + (x.who ? .34 : -.34), .08, .92, .5), y: within(it.y - .03, 0, 1, .4) }, 'walk', 70)), walk(C, { x: within(rel(it) - .24, .1, .9, .3), y: within(it.y + .1, 0, 1, .5) }, 'catwalk', 60)]); pose(C, 'catsit', ''); posts(it);
      pose(a, 'jump', r.own ? "it's a secret!" : `${r.name}?`); pose(b, 'love', 'yes chef'); await hold(2.4);
      // getting everything ready
      let on = { [sa]: ['board', r.cut], [sb]: [r.way === 'dough' ? 'dough' : r.way === 'pan' ? 'bowl' : 'pot'] }; counter(it, on); pose(a, 'chop', 'chop chop'); pose(b, r.way === 'dough' ? 'knead' : r.way === 'pan' ? 'whisk' : 'stir', ''); await hold(5);
      const some = Object.keys(MOMENTS).filter(m => m !== 'burn' && m !== 'hat').sort(() => Math.random() - .5); await MOMENTS[some[0]](it, a, b, r, on);
      // on the stove
      on = { [sa]: ['board', r.cut], [sb]: [stove, r.into] }; counter(it, on); pose(a, 'salt', 'a little salt'); pose(b, busy, ''); await hold(4.4); pose(a, 'chop', ''); await hold(2);
      if (maybe(.7)) { await pickOne(HELP)(it); posts(it); } else await MOMENTS[some[1]](it, a, b, r, on);
      if (r.way === 'pan') { pose(a, 'salt', ''); pose(b, busy, ''); await hold(2.4); await MOMENTS[pickOne(['burn', 'hat'])](it, a, b, r, on); }
      // is it good?
      counter(it, { ...on, [sb]: [r.way === 'pot' ? 'pot' : 'bowl'] }); pose(b, 'taste', 'hmm'); pose(a, 'love', 'and?'); face(a, b.x); await hold(2.8); await pair(it, b.who ? 'sayah' : 'feedme', 4.4, 'try this'); pose(b, 'stand', 'good?'); face(b, a.x);
      if (maybe(.5)) { pose(a, 'bored', 'more salt'); await hold(1.8); pose(b, 'salt', 'like this?'); await hold(2.2); await pair(it, a.who ? 'sayah' : 'feedme', 3.4, 'your turn'); }
      A.forEach(x => pose(x, 'taste', x === a ? 'so good!' : 'perfect!')); hearts(a.el, 3); await hold(2.4);
      // the lid comes off
      await dishUp(id); counter(it, { 0: ['secret'] }); LOOK(); pose(a, 'stand', 'ready?'); pose(b, 'shh', '3... 2... 1...'); await hold(2.6); meal.on = it; placeMeal(); counter(it, { 0: ['reveal'] }); pose(a, 'jump', 'TA-DA!'); pose(b, 'jump', r.own ? 'WOW!' : `${r.name}!`); A.forEach(x => hearts(x.el, 5)); await hold(3.6); counter(it, null);
      // to the table, or straight from the counter when there is none
      const t = find('dine'); if (!t) { for (const n of [.7, .4, 0]) { A.forEach(x => pose(x, r.eat ?? 'dine', 'yum')); eaten(n); await hold(2.4); } clearMeal(); order = null; return; }
      const by = pickOne(A), pal = A[1 - by.who]; A.forEach(a => hop(a, a.x, within(it.y + .06, 0, 1, .5), 0)); pose(by, 'serve'); await hold(.45); meal.on = null; meal.by = by; aim(t); const to = o => ({ x: within(rel(t) + o * node(t).offsetWidth / W(), .08, .92, .5), y: within(t.y - .04, 0, 1, .5) });
      await Promise.all([walk(by, to(-.28), 'serve', 42), walk(pal, to(.12), 'walk', 48), walk(C, to(.42), 'catwalk', 60)]); meal.by = null; meal.on = t; placeMeal(); by.to = null; seat(t); pose(by, 'love', 'dinner!'); pose(pal, 'jump', ''); pose(C, 'catmew', 'mrrp!'); order = null; await hold(1.6);
      if (!us) return dine(); if (idle()) { const r = node(t).getBoundingClientRect(); note = true; tag({ getBoundingClientRect: () => ({ left: r.left, width: r.width, top: r.bottom - 6 }) }, 'dinner is ready', 'tap the table to eat', () => live('dine', t), true); } /* on the cloth, so it hides nobody */ for (let i = 0; i < 8; i++) { const one = A[i % 2]; say(one, [['love', 'come and eat'], ['wave', 'over here'], ['stand', 'so hungry'], ['love', 'smells good']]); pose(A[1 - one.who], 'stand', ''); say(C, [['catmew', 'mrrp?'], ['catyip'], ['catsit', '']]); await hold(5); }
    } finally { if (note) document.querySelector('.gtag').hidden = true; counter(it, null); if (meal.on !== null && INDOORS[meal.on.n][2] === 'cook' || meal.by) clearMeal(); C.el.hidden = false; }
  });

  /* dinner: all three at the table. `it` is the table when she tapped it, and only then does it fill their tummies */
  const CHAT = [['how was today?', 'better now'], ['guess what', 'what?'], ['you have sauce', 'where?'], ['our first date...', 'my favourite day'], ['I made this bit', 'I can tell'], ['more rice?', 'always'], ['you are so pretty', 'stop it'], ['what about dessert?', 'YES'], ['Spot is staring', "don't look"], ['best chef ever', 'no, you']];
  const dine = withSpot(async it => {
    const counts = !!it, t = it ?? meal.on ?? find('dine'); if (!meal.id || !t || !node(t)) return hold(1); aim(t); const r = DISHES[meal.id] ?? { name: 'this' }, u = unit(t), at = o => within(rel(t) + o * u / W(), .04, .96, .5), y = within(t.y - .03, 0, 1, .5), fork = r.eat ?? 'dine'; meal.on = t; placeMeal(); if (counts && !meal.counted) { meal.counted = true; [0, 1].forEach(w => fill(w)); }
    if (A.some(a => !a.up || Math.abs(a.y - t.y) > .01)) await Promise.all([...A.map(a => walk(a, { x: at(a.who ? -4 : -96), y }, 'walk', 80)), walk(C, { x: at(100), y }, 'catwalk', 80)]);
    seat(t);
    const two = async (n, secs, words) => { together(n, words); await hold(secs); apart(); seat(t); }, tv = () => onTV();
    pose(A[0], 'love', 'looks so good'); pose(A[1], 'love', ''); pose(C, 'catmew', 'mrrp?'); await hold(2.6); if (maybe(.6)) await two('cheers', 3.8, 'cheers!');
    const BIT = {
      eat: async () => { A.forEach(a => say(a, r.long && maybe(.5) ? [['slurp']] : [[fork, ''], [fork, 'yum'], [fork, 'so good']])); say(C, [['cateat', 'nom nom'], ['catsit', ''], ['cateat', '']]); await hold(4.6); },
      chat: async () => { const [x, z] = maybe(.5) ? A : [A[1], A[0]], [l, m] = pickOne(CHAT); face(x, z.x); face(z, x.x); pose(x, 'sit', l); pose(z, fork, ''); await hold(2.8); pose(z, 'sit', m); pose(x, 'love', ''); await hold(2.6); if (maybe(.6)) { A.forEach(a => pose(a, 'laugh', a === x ? 'hahaha' : 'hehe')); await hold(2.4); } },
      share: () => two(pickOne(['sayah', 'feedme']), 5, 'say aaah'), sweet: () => two(pickOne(['lean', 'kiss', 'hug']), 4.4, ''),
      cat: async () => { pose(C, 'catyip', 'yip!'); A.forEach(a => pose(a, 'sit', '')); await hold(2); const a = pickOne(A); pose(a, 'love', 'okay, one bite'); pose(C, 'cateat', 'nom nom'); hearts(C.el, 4); await hold(3); say(C, [['catblep', 'blep'], ['catmeh', 'acceptable'], ['catroll', '']]); await hold(1.6); },
      burp: async () => { const [x, z] = maybe(.5) ? A : [A[1], A[0]]; pose(x, 'burp', 'BUUURP'); pose(z, 'gasp', z.who ? 'hey!' : 'freaking bil'); pose(C, 'catfreeze', '...'); await hold(2.4); A.forEach(a => pose(a, 'laugh', 'hahaha')); await hold(2.2); },
      telly: async () => { const s = SHOWS[tv().channel], i = Math.floor(Math.random() * 3), who = Math.floor(Math.random() * 2); pose(A[who], ...s.us[i]); pose(A[1 - who], fork, ''); pose(C, ...s.cat); [...A, C].forEach(a => face(a, tv().x)); await hold(4.2); },
    };
    const plan = ['eat', 'chat', 'eat', 'share', 'chat', 'cat', 'eat', pickOne(['burp', 'sweet']), 'chat', 'eat', pickOne(['share', 'sweet']), 'eat'];
    for (let i = 0; i < plan.length; i++) { await BIT[plan[i]](); if (tv()) await BIT.telly(); if (plan[i] === 'eat') { const n = meal.left - .22; eaten(Math.max(.12, n)); } }
    eaten(0); A.forEach(a => pose(a, 'stuffed', a.who ? 'so full' : 'that was yummy')); pose(C, 'catbelly', ''); await hold(4); if (maybe(.5)) await two('kiss', 3.4, 'thank you'); hearts(A[0].el, 4); hearts(A[1].el, 4); clearMeal(); down(C);
  });
  return { cook, dine, order: id => { order = { id, us: true }; live('cook'); }, forget: () => { order = null; clearMeal(); }, waiting };
};
