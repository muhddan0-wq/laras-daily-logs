// Three dates that need more room than the others: the mall, karaoke and Cameron Highlands. dates.js has everything they are made of.
import { S, el, saveSettings } from './app.js';
import { chibi } from './chibi.js';
import { isCalm } from './fx.js';
import { A, C, PAIR, X, Y, W, far, apart, together, walk, hop, pose, face, hearts, crumbs, puffs, sizes, looks, dress, nudge, pickOne, sing } from './garden.js';
import { everyone, folk, tells } from './crowd.js';
import { TUNES } from './tunes.js';
import { START, CHATS, ROAD, oneOf } from './talk.js';
import { art, img, $, stroll, vista, stage, seat, seatIs, ride, puss, talk, said, shout, cosy, leg, wait, sight, prop, put, stall, extra, gone, hide, psst, yonder, hold, both, say, cat, near, arrive, amble, last, wear, slide, sitting, unseen, through, choose, from, pause, cam, at, bring } from './dates.js';

/* ---------- the mall: clothes, robots, something that goes wrong, and the photo booth ---------- */
// What is on the rack. Each has something she thinks of it, and what it does to him.
const OUTFITS = [
  { name: 'pink dress', on: { top: 'babydoll', topColour: 'rose', print: 'plain', extra: 'bow' }, her: 'too much?', him: ['love', 'I forgot my own name'] },
  { name: 'red ruffles', on: { top: 'slip', topColour: 'wine', print: 'plain', neck: 'pearls' }, her: 'fancy, right?', him: ['starve', 'marry me. today'] },
  { name: 'strawberry top', on: { top: 'blouse', topColour: 'white', print: 'hearts', bottom: 'jeans' }, her: 'twirl!', him: ['love', 'cutest in the mall'] },
  { name: 'big hoodie', on: { top: 'hoodie', topColour: 'lilac', print: 'plain', bottom: 'auto', extra: 'cat' }, her: 'so COMFY', him: ['gasp', 'that is MY style'] },
  { name: 'office boss', on: { top: 'shirt', topColour: 'sky', print: 'plain', bottom: 'jeans', glasses: 'square' }, her: "you're fired", him: ['shy', 'yes, boss'] },
  { name: 'princess', on: { top: 'dress', topColour: 'butter', print: 'plain', extra: 'bows', neck: 'pearls' }, her: 'bow down', him: ['pet', 'your majesty'] },
];
const wearing = o => ({ ...S.us[0], ...o.on });
async function clothes(room, curtain, rack) {
  await amble(0, .68, .27, .56, [0, 'ooh, SALE'], [1, 'oh no']); rack.d.classList.add('busy'); say(A[0], 'jump', 'this. and this. AND THIS'); say(A[1], 'bags', ''); await hold(2.4); rack.d.classList.remove('busy'); say(A[1], 'bags', 'one shop, you said'); say(A[0], 'love'); await hold(2.2);
  const left = [...OUTFITS].sort(() => Math.random() - .5).slice(0, 4); let mine = null;
  for (let i = 0; i < 3; i++) {
    const pick = left.splice(await choose(i ? 'what does she try next?' : 'what does Lara try on?', left.map(o => ({ name: o.name, html: chibi('stand', 0, [wearing(o), S.us[1]], '', sizes()) })), 'outfits'), 1)[0]; mine = pick;
    say(A[0], 'stand', i ? 'okay, okay. next!' : "don't peek"); say(A[1], 'stand'); await hold(.8); await walk(A[0], { x: at + .62, y: .24 }, 'walk', 110); curtain.d.classList.add('shut'); await hold(.4); A[0].el.hidden = true; curtain.d.classList.add('busy');
    say(A[1], i ? 'bored' : 'whistle', ['', 'any day now', 'zzz'][i]); await hold(1.1); psst(curtain.d, ['ow. zip.', 'which hole is the arm', "I'M STUCK"][i]); await hold(1.9); curtain.d.classList.remove('busy', 'shut'); dress(A[0], pick.on); A[0].el.hidden = false;
    say(A[0], 'jump', 'ta-daa!'); await hold(1.3); await walk(A[0], { x: at + .68, y: .54 }, 'walk', 90); say(A[0], 'twirl', pick.her); puffs(A[0].el); await hold(1.2); face(A[1], 9); say(A[1], pick.him[0], pick.him[1]); hearts(A[1].el, 8); everyone(cam, i === 1 ? 'love' : 'jump', i === 1 ? 'so pretty!' : ''); await hold(2.8);
    if (i === 1) { say(A[0], 'stand', "now you"); say(A[1], 'gasp', 'me?!'); await hold(1.8); wear(A[1], { extra: 'bunny', top: 'dress', topColour: 'rose' }, 'bored', 'never speak of this'); say(A[0], 'laugh', 'PERFECT'); everyone(cam, 'laugh', 'hahaha'); await hold(3.2); say(A[1], 'stand'); }
  }
  say(A[0], 'shy', 'so... do I take it?'); say(A[1], 'love', 'you look unreal'); await hold(2);
  if (await choose('does she wear it home?', [{ name: 'yes, wear it home' }, { name: 'no, put it back' }]) === 0) { Object.assign(S.us[0], mine.on); dress(A[0]); saveSettings(); say(A[0], 'jump', "I'm wearing it OUT"); say(A[1], 'love', 'yes please'); hearts(A[0].el, 6); await hold(2.4); say(A[1], 'bags', 'and the other six?'); say(A[0], 'laugh', 'those too'); await hold(2.4); }
  else { say(A[0], 'pout', 'maybe next time'); await hold(1.4); await walk(A[0], { x: at + .62, y: .24 }, 'walk', 110); curtain.d.classList.add('shut'); A[0].el.hidden = true; say(A[1], 'cry', 'nooo, the dress'); await hold(2); curtain.d.classList.remove('shut'); dress(A[0]); A[0].el.hidden = false; say(A[0], 'laugh', 'I have one at home'); say(A[1], 'stand', 'you have NINE'); await hold(2.6); }
  if (bring) { say(A[0], 'stand', 'where is Spot?'); pose(C, 'catsit'); C.el.hidden = true; await hold(1.4); curtain.d.classList.add('shut', 'busy'); await hold(1.4); curtain.d.classList.remove('shut', 'busy'); C.el.hidden = false; hop(C, at + .6, .27, 0); pose(C, 'catmeh', 'I look the same'); say(A[1], 'laugh', 'gorgeous'); say(A[0], 'laugh'); await hold(2.6); }
}
async function robots(shelf, car) {
  await amble(1.1, .72, .4, .46, [0, 'food court?'], [1, 'wait. WAIT']); face(A[1], 9); say(A[1], 'gasp', 'ROBOTS'); await hold(1.8); say(A[1], 'jump', 'it turns into a CAR'); say(A[0], 'stand', 'mm hm'); hearts(A[1].el, 4); await hold(2.4);
  const swap = async n => { car.d.classList.add('morph'); await hold(.5); car.d.src = art(n); await hold(.4); car.d.classList.remove('morph'); }; shelf.d.classList.add('busy'); await hold(.6); shelf.d.classList.remove('busy');
  slide(car, .55, .5, 1.6); await hold(1.7); say(A[1], 'pet', 'vroom'); await swap('robo'); say(A[1], 'jump', 'CHK CHK CHK!'); say(A[0], 'gasp', 'oh that is cool'); await hold(2.4); await swap('robocar'); say(A[1], 'love', 'and BACK'); await hold(1.6);
  const n = await choose('what does Danial do?', [{ name: 'be a robot' }, { name: 'make the noises' }, { name: 'ask nicely' }]);
  if (n === 0) { await swap('robo'); say(A[1], 'robot', 'beep. need. robot.'); say(A[0], 'laugh', 'oh my god'); await hold(3); say(A[0], 'robot', 'how. much. is. it.'); say(A[1], 'robot', 'do. not. look.'); everyone(cam, 'laugh', 'mama, look!'); await hold(3.4); }
  else if (n === 1) { slide(car, .2, .56, .8); say(A[1], 'run', 'NEEEOOOWWW'); await hold(1.2); slide(car, .8, .6, .8); await walk(A[1], { x: at + .7, y: .62 }, 'run', 170); await walk(A[1], { x: at + .4, y: .5 }, 'run', 170); say(A[1], 'high', 'PEW PEW PEW'); say(A[0], 'stand', 'he is a grown man'); everyone(cam, 'jump', 'pew pew!'); await hold(3); }
  else { say(A[1], 'love', 'sayang...'); say(A[0], 'bored', 'no'); await hold(1.8); say(A[1], 'love', 'my love. my life'); await hold(1.8); say(A[1], 'starve', 'my queen'); say(A[0], 'laugh', 'how much is it'); await hold(2.4); }
  say(A[1], 'stand', 'RM 289'); say(A[0], 'gasp', 'bil. for a CAR?'); await hold(2.4); say(A[1], 'cry', "it's okay. put it back"); await hold(2.2); await walk(A[1], { x: at + .2, y: .54 }, 'walk', 50); say(A[1], 'pout', 'bye, robot'); face(A[1], 0); await hold(1.6);
  gone(car); say(A[0], 'bags', 'psst'); await hold(1.4); face(A[1], 9); say(A[0], 'love', 'happy random day'); await hold(1.6); say(A[1], 'gasp', 'you DIDN\'T'); await hold(1.8); await near(.5, .5, 'hug', 3, 'you are the BEST'); hearts(PAIR.el, 8); apart(); say(A[1], 'jump', 'CHK CHK CHK!'); say(A[0], 'laugh', 'what have I done'); await hold(2.4);
}
// Something that happens, a different one each time. \`set\` puts things there before we arrive.
const EVENTS = [
  { set: () => ({ lady: folk('makcik', at + .92, .24, { look: -1 }) }), async go({ lady }) {
    await amble(at, .34, .62, .54, [0, 'ooh, testers'], [1, 'just one']); tells(lady, 'wave', 'try, dik, try!'); await hold(2.2); say(A[0], 'love', 'smells so nice'); hearts(A[0].el, 3); await hold(2.2); say(A[0], 'stand'); say(A[1], 'stand', 'me too?'); await hold(1.6);
    tells(lady, 'laugh', 'psst psst psst'); puffs(A[1].el); await hold(.7); puffs(A[1].el); say(A[1], 'gasp', 'that is a LOT'); await hold(2.2); say(A[1], 'achoo', 'ACHOO!'); say(A[0], 'laugh', 'bless you'); await hold(2.4); say(A[0], 'achoo', 'ah... ACHOO!'); say(A[1], 'laugh', 'bless YOU'); await hold(2.4);
    if (bring) { pose(C, 'catfreeze', 'no.'); await hold(1.2); cat(.02, .8, 'catzoom', 290).then(() => pose(C, 'catmeh', ''), () => {}); say(A[0], 'laugh', 'Spot said bye'); say(A[1], 'stand'); await hold(2.4); }
    say(A[0], 'stand'); say(A[1], 'stand', 'what do I smell like?'); await hold(2.2); say(A[1], 'stand'); say(A[0], 'laugh', 'a whole garden'); await hold(2.2); say(A[1], 'love', 'YOUR garden?'); await hold(1.8); say(A[0], 'shy', '...yes. mine'); hearts(A[0].el, 5); await hold(2.2); Object.assign(lady, { v: -.16, look: 0, once: true });
  } },
  // One each. Unless there is another man with a moustache.
  { set: () => ({ boss: folk('abang', at + .91, .26, { look: -1 }) }), async go({ boss }) {
    const HIM = { face: 'moustache', glasses: 'square' }; await amble(at, .3, .68, .56, [1, 'free samples!'], [0, 'my favourite price']); tells(boss, 'wave', 'one each, boss'); await hold(2.2); say(A[0], 'eat', 'mmm!'); say(A[1], 'eat'); await hold(2.6); say(A[1], 'stand', 'one more?'); await hold(1.8); tells(boss, 'cross', 'ONE each'); await hold(2.2); say(A[1], 'stand', 'okay. bye then'); await hold(1.4);
    await walk(A[1], { x: at - .3, y: .6 }, 'walk', 120); say(A[0], 'stand', 'where is he going?'); face(A[0], 0); await hold(2.2); say(A[0], 'stand'); dress(A[1], HIM); await walk(A[1], { x: at + .68, y: .6 }, 'walk', 90); say(A[1], 'stand', 'good evening, sir'); say(A[0], 'gasp'); await hold(2.4); tells(boss, 'wave', 'welcome, sir!'); await hold(2); say(A[1], 'eat', 'exquisite'); say(A[0], 'laugh', 'hahaha'); await hold(3);
    say(A[0], 'laugh'); dress(A[1]); tells(boss, 'cross', 'your moustache fell'); say(A[1], 'gasp', 'uh oh'); await hold(2.4); say(A[1], 'laugh', 'worth it'); say(A[0], 'laugh'); await hold(2.4);
  } },
  { set: () => ({ seats: [.36, .66].map(x => prop('massage', x, .4, 128)) }), async go({ seats: [a, b] }) {
    await amble(at, .36, .66, .5, [1, 'massage chairs...'], [0, 'five minutes']); A.forEach((p, i) => { hop(p, [a, b][i].x, .4, 30 * far(.4), 4); pose(p, 'sit', i ? 'ahhh' : 'so soft'); }); await hold(2.4);
    [a, b].forEach(c => c.d.classList.add('busy')); A.forEach(p => p.el.classList.add('brr')); try { say(A[0], 'gasp', 'wo-o-o-o-oah'); say(A[1], 'sit'); await hold(2.6); say(A[0], 'sit', 'my v-v-voice'); await hold(2.4); say(A[0], 'laugh', 'ha-a-a-a-a'); say(A[1], 'nap', 'zzz'); await hold(3); say(A[0], 'stand', 'bil. he is asleep'); face(A[0], 9); await hold(2.4); say(A[0], 'laugh', 'in the MALL'); await hold(2.4); } finally { A.forEach(p => p.el.classList.remove('brr')); [a, b].forEach(c => c.d.classList.remove('busy')); }
    say(A[0], 'sit'); say(A[1], 'gasp', 'I WAS AWAKE'); await hold(2.2); say(A[0], 'laugh', 'you snored'); say(A[1], 'shy', 'the chair snored'); await hold(2.6); A.forEach(p => hop(p, p.x, .5, 0)); await hold(.5);
  } },
  { set: () => ({ box: prop('dance', .52, .24, 150) }), async go({ box }) {
    await amble(at, .14, .64, .52, [0, 'wait. WAIT'], [1, 'oh no']); say(A[0], 'jump', 'DANCE MACHINE'); say(A[1], 'stand'); await hold(2); say(A[0], 'jump'); say(A[1], 'stand', 'I have old knees'); await hold(2.4); say(A[0], 'love', 'please?'); await hold(1.6); say(A[1], 'love', '...one song'); await hold(1.8); box.d.classList.add('disco_');
    const step = (n, a = '', b = '') => { A.forEach(p => { p.now = ''; }); pose(A[0], n, a); pose(A[1], n, b); }; step('steps', 'left! right!'); await hold(4.4); step('groove', '', 'I am FLYING'); await hold(3); say(A[0], 'disco', 'COMBO!'); say(A[1], 'chicken', 'what is this one'); everyone(cam, 'laugh', 'haha!', 'go go go!'); await hold(3.4); step('jump', 'ta-daa!'); everyone(cam, 'jump', 'woo!', 'yay!'); await hold(2.2); box.d.classList.remove('disco_');
    say(A[0], 'jump', 'I got 9,800!'); say(A[1], 'stand'); await hold(2.4); say(A[0], 'stand', 'and you?'); say(A[1], 'shy', '...12'); await hold(2.4); say(A[0], 'laugh', 'bil. TWELVE'); await hold(2);
    if (bring) { await cat(.52, .34, 'catwalk', 130); pose(C, 'catjive', ''); box.d.classList.add('disco_'); say(A[0], 'gasp', 'SPOT?'); say(A[1], 'gasp'); await hold(3.4); box.d.classList.remove('disco_'); psst(box.d, 'NEW HIGH SCORE!'); pose(C, 'catmeh', 'easy.'); await hold(2.6); say(A[0], 'laugh', 'our champion'); say(A[1], 'cry', 'I lost to a cat'); await hold(2.8); }
    else { say(A[1], 'love', 'I was watching you'); say(A[0], 'shy'); hearts(A[0].el, 5); await hold(2.8); }
  } },
  { set: () => ({ claw: prop('claw', .83, .22, 118) }), async go({ claw }) {
    const grab = () => { claw.d.classList.remove('grab'); void claw.d.offsetWidth; claw.d.classList.add('grab'); }; await amble(at, .46, .74, .44, [0, 'claw machine!'], [1, 'I am good at these']); if (bring) C.el.hidden = true; say(A[1], 'cross', 'one try'); grab(); await hold(2.6); say(A[1], 'gasp', 'NO'); say(A[0], 'laugh', 'one more'); await hold(1.8);
    if (bring) { hop(C, at + .82, .235, 62 * far(.22), 4); pose(C, 'catblep', 'blep'); say(A[0], 'gasp', 'wait. is that...'); await hold(2.4); say(A[1], 'gasp', 'SPOT?!'); everyone(cam, 'laugh', 'haha!'); await hold(2); say(A[0], 'laugh', 'best prize'); say(A[1], 'laugh', 'got her!'); hop(C, at + .6, .54, 0); pose(C, 'catmeh', 'what?'); hearts(C.el, 5); await hold(2.8); }
    else { grab(); await hold(2.4); say(A[1], 'plush', 'YES!'); say(A[0], 'jump', 'you did it!'); everyone(cam, 'jump', 'yay!'); hearts(A[1].el, 5); await hold(3); say(A[1], 'love', 'for you'); say(A[0], 'plush', 'eee!'); await hold(2.6); }
  } },
  { set: () => ({}), async go() {
    await amble(at, .66, .36, .4, [0, 'boba?'], [1, 'always boba']); say(A[0], 'boba', 'yum'); say(A[1], 'boba', ''); const duck = prop('robot', 1.12, .82, 96); hide(duck.d, 'beep beep. quack'); slide(duck, -.4, .84, 11); await hold(3.4); say(A[0], 'gasp', 'is that a DUCK?'); await hold(2.2); say(A[1], 'stand', 'on a hoover'); await hold(2.4); say(A[0], 'laugh', 'I love the mall'); await hold(2.4);
  } },
  // The hardest question there is.
  { set: () => ({}), async go() {
    await amble(at, .32, .62, .44, [1, 'hungry?'], [0, 'a bit']); for (const [q, no] of [['what do you want?', 'anything'], ['chicken rice?', 'not rice'], ['noodles?', 'had it yesterday'], ['burger?', 'too heavy']]) { say(A[0], 'stand'); say(A[1], 'stand', q); face(A[1], A[0].x); await hold(1.7); say(A[1], 'stand'); say(A[0], no === 'anything' ? 'love' : 'bored', no); await hold(1.9); }
    say(A[0], 'stand'); say(A[1], 'cry', 'then WHAT, sayang'); await hold(2.4); say(A[1], 'cry'); say(A[0], 'love', 'anything!'); await hold(2); say(A[0], 'stand'); say(A[1], 'bored', '...'); await hold(2); say(A[1], 'eat', 'fine. fries for me'); await hold(2.6); say(A[0], 'jump', 'ooh, FRIES'); say(A[1], 'gasp', 'NO'); await hold(2); await near(.47, .44, 'sayah', 3.6, 'just one'); apart(); say(A[0], 'stuffed', 'so full'); say(A[1], 'gasp', 'they were MINE'); await hold(2.8); say(A[0], 'laugh', 'bil. you said anything'); say(A[1], 'laugh', 'YOU said anything'); await hold(2.8);
  } },
];
// Inside the booth, seen from where the camera is. She taps the poses.
const POSED = { silly: 'silly faces', kiss: 'a kiss', bonk: 'bonk', hug: 'big hug', piggy: 'piggyback', smooch: 'cheek kiss', lean: 'lovely', tickle: 'tickle!' };
async function booth() {
  stage(`<div class="booth">${img('boothin', 'binside')}<div class="bglass"><div class="bpair"></div>${bring ? '<div class="bcat"></div>' : ''}</div><b class="psst bsay"></b><b class="bcount" role="status"></b><i class="bflash"></i><div class="snaps strip"></div></div>`);
  const pair = $('.bpair'), n = $('.bcount'), show = (name, t = '') => { pair.innerHTML = chibi(name, 2, looks(), '', sizes()); const b = $('.bsay'); b.textContent = t; b.hidden = !t; }, spot = (name, t = '') => { const c = $('.bcat'); if (c) { c.className = 'bcat'; c.innerHTML = chibi(name, 3, S.us, t); } }; $('.booth').classList.toggle('calm', isCalm());
  show('lean', 'move over'); await hold(2.2); show('bonk', 'ow. your elbow'); await hold(2.2); show('hug', 'okay. FOUR photos'); await hold(2);
  const left = Object.entries(POSED).sort(() => Math.random() - .5);
  for (let i = 0; i < 4; i++) {
    const [name] = left.splice(await choose(`photo ${i + 1} of 4`, left.slice(0, 4).map(([k, t]) => ({ name: t, html: chibi(k, 2, looks(), '', sizes()) })), 'poses', 14), 1)[0]; show(name);
    for (const t of [3, 2, 1]) { n.textContent = t; n.classList.remove('on'); void n.offsetWidth; n.classList.add('on'); if (t === 1 && bring && i === 1) { spot('catsit'); $('.bcat').classList.add('up'); } if (t === 1 && bring && i === 3) { spot('catblep', ''); $('.bcat').classList.add('up', 'huge'); } await hold(.72); } n.classList.remove('on'); n.textContent = '';
    const f = $('.bflash'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); const snap = i === 3 && bring ? chibi('catblep', 3, S.us, '') : chibi(name, 2, looks(), '', sizes()); $('.snaps').insertAdjacentHTML('beforeend', `<div${i === 3 && bring ? ' class="justcat"' : ''}>${snap}</div>`); await hold(1);
    if (i === 0) { show('bonk', 'my eyes were CLOSED'); await hold(2); } if (i === 1) { show('tickle', bring ? 'who let her in' : 'you blinked'); await hold(2); $('.bcat')?.classList.remove('up'); } if (i === 2) { show('lean', 'that one is nice'); await hold(1.8); }
  }
  $('.booth').classList.add('done'); await hold(1.6); show('hug', bring ? 'the last one is just SPOT' : 'we look so happy'); await hold(3); show('smooch', 'this one goes on the wall'); hearts(pair, 8); await hold(3.4); show('kiss', ''); hearts(pair, 6); await hold(2.4);
}
export async function mall() {
  stroll('mall', 3.7, 2.4); yonder(594, 315, 30, 'art/house/bear.webp', 'take me home?'); const rack = prop('rack', .16, .16, 150), room = prop('fitting', .62, .17, 150), curtain = prop('curtain', .62, .165, 120); curtain.d.classList.add('drape'); from(1.1); const shelf = prop('toyshelf', .74, .2, 190), car = prop('robocar', .55, .24, 74); from(0); hide(prop('fountain', 1.62, .17, 180).d, 'splish! make a wish');
  from(2); const event = oneOf(EVENTS), things = event.set(); from(0); const box = prop('photobooth', 3.36, .2, 150);
  folk('mama', .4, .05, { how: 'bags', say: ['where is papa?'] }); folk('teen', .96, .06, { how: 'phones' }); folk('kakak', .86, .09, { how: 'love', say: ['buy it, buy it', 'so cute on you'] }); folk('dik', 1.5, .18, { how: 'jump', look: 1, say: ['robot!!', 'papa PLEASE'] }); folk('pakcik', 1.36, .07, { how: 'bored', say: ['still shopping?', 'my feet...'] }); folk('student', 2.06, .06, { how: 'map' }); folk('gamer', 2.95, .08, { how: 'boba', say: ['less sugar'] }); folk('adik', 3.1, .12, { how: 'jump', say: ['kucing!'] });
  folk('aunty', .4, .01, { v: .07 }); folk('uncle', 1.4, .01, { v: -.06 }); folk('akka', 2.2, .01, { v: -.08 }); folk('anna', 3.1, .01, { v: -.065 });
  await arrive('air-cond!!', 'just looking, right?'); await clothes(room, curtain, rack); await robots(shelf, car);
  from(2); await event.go(things); if (PAIR.on) apart();
  await amble(2.72, .3, .66, .5, [1, 'so. where did we park?'], [0, 'bil. I thought YOU knew']); say(A[1], 'cry', 'P2? B2? D2??'); await hold(2.4); say(A[1], 'cry'); say(A[0], 'laugh', 'I took a photo'); await hold(2.2); say(A[1], 'love', 'marry me'); hearts(A[1].el, 6); await hold(1.8);
  say(A[1], 'stand'); face(A[0], 9); say(A[0], 'jump', 'PHOTO BOOTH!!'); await hold(1.8); say(A[1], 'laugh', 'one last thing'); await both(.58, .7, .3, 90); A.forEach(a => { a.el.hidden = true; }); if (bring) C.el.hidden = true; box.d.classList.add('busy'); await hold(1); await through(booth);
}

/* ---------- karaoke ---------- */
const NOTES = Array.from({ length: 14 }, (_, i) => `<i style="--i:${i};--h:${[2, 5, 3, 6, 4, 1, 5, 3, 6, 2, 4, 5, 1, 3][i]}"></i>`).join('');
const songs = () => [...S.songs.filter(s => s.uri).map(s => ({ name: s.title, uri: s.uri, html: s.art ? `<img src="${encodeURI(s.art)}" alt="">` : '<em>♪</em>' })), ...Object.entries(TUNES).map(([id, t]) => ({ name: t.name, id, html: `<em style="background:${t.c}">♪</em>` }))];
export async function sings() {
  stroll('neon', 1.6, 1.6, 'lobby'); folk('uncle', .3, .06, { how: 'high', say: ['LAAAAA', 'OOOOH'] }); folk('teen', .86, .06, { how: 'laugh', say: ['my ears', 'who is THAT'] }); folk('kakak', 1.02, .08, { how: 'boba', say: ['room 4 is so bad'] }); folk('anna', .5, .02, { v: .07 }); folk('student', 1.42, .12, { how: 'bored', look: -1, say: ['two hours, room 7'] });
  await arrive('KARAOKE!!', 'I will only watch'); await amble(.3, .34, .64, .46, [0, 'you always say that'], [1, 'my voice is resting']); say(A[1], 'gasp', 'who is SCREAMING'); await hold(2); say(A[0], 'laugh', 'that is uncle. he is happy'); await hold(2.2); await amble(.58, .84, .6, .34, [0, 'room 7!'], [1, 'just one song']); await through(roomSeven);
}
async function roomSeven() {
  seat('sings', `<div class="ktv"><b class="ktitle">pick a song</b><div class="knotes">${NOTES}</div><b class="kscore" role="status"></b></div>`, 'singroom', 'singtable', '<i class="kball"></i>'); const T = $('.ktv'), title = $('.ktitle'), score = $('.kscore');
  const result = async (n, words) => { T.classList.remove('on'); T.classList.add('sum'); for (let i = 0; i < 9; i++) { score.textContent = Math.floor(Math.random() * 100); await hold(.12); } score.textContent = n; T.classList.add('hit'); await hold(1.4); score.textContent = `${n}  ${words}`; await hold(2.2); };
  const pick = async t => { const list = songs(), s = list[await choose(t, list.map(s => ({ ...s, tap: () => sing(s) })), 'songs')]; title.textContent = s.name; score.textContent = ''; T.classList.remove('sum', 'hit'); T.classList.add('on'); };
  await said(`L: I'm going first | jump
D: of course you are`, true); await pick('pick a song for them');
  ride(1, 'jump'); ride(0, 'sing'); puss('catfreeze'); await shout(2.6, [0, 'la la laa...', 'sing']); await shout(2.6, [0, 'LA LA LAAAA', 'high'], [1, 'wooo!', 'jump']); ride(0, 'high'); $('.sings').classList.add('screech'); await shout(1.6, [0, 'EEEEEEEEE', 'high'], [1, 'THE MIC', 'gasp']); $('.sings').classList.remove('screech');
  await said(`D: the microphone cried
L: it was MOVED | cross`); ride(0, 'sing'); await hold(2.6); await result(38, 'brave!'); await said(`L: THIRTY-EIGHT? | gasp
D: it says "brave" | laugh
L: bil. this machine is broken | cross
D: give me that`); ride(1, 'sing'); T.classList.remove('sum', 'hit'); T.classList.add('on'); score.textContent = '';
  await shout(2.6, [1, 'laaa la laaa', 'sing']); await said('L: wait. are you GOOD? | gasp'); await shout(2.8, [1, 'LAAAAA-AAAK!', 'high']); await said(`D: *cough* | cough
L: never mind | laugh`); await hold(.6); await result(12, 'please rest'); await said(`D: please REST? | gasp
L: hahahaha | laugh
D: it knows my name now | cry`);
  await said('L: together. come on | love', true); await pick('and one for the two of them'); ride(0, 'sing'); ride(1, 'sing'); $('.sings').classList.add('party'); await shout(3, [0, 'LA LA LAA!', 'sing'], [1, 'LA LA LAA!', 'sing']);
  if (bring) { puss('cathowl', 'AWOOOO'); await shout(2.4, [0, 'SPOT?!', 'gasp'], [1, 'she KNOWS it', 'gasp']); ride(0, 'jump'); ride(1, 'jump'); puss('cathowl', 'AWOOOOOO'); await hold(3); await shout(3, [0, 'LAAAAAA!', 'high'], [1, 'LAAAAAA!', 'high']); }
  else { await shout(3, [0, 'LAAAAAA!', 'high'], [1, 'LAAAAAA!', 'high']); }
  const who = sitting('uncle', 330, 60, 96, 'stand', 'KNOCK KNOCK'); tells(who, 'cross', 'KNOCK KNOCK KNOCK'); await said(`L: uh oh | gasp
D: act normal | stand`); await hold(1); tells(who, 'jump', 'can I join??'); await hold(2); $('.sings').classList.add('party'); tells(who, 'high', 'LAAAAAAAA!'); await shout(3, [0, 'LA LA LAA!', 'high'], [1, 'YES UNCLE!!', 'jump']); $('.sings').classList.remove('party');
  await result(100, bring ? 'the CAT' : 'the uncle'); puss('catmeh', 'obviously.'); await said(`L: a HUNDRED | jump
D: ${bring ? 'the machine only heard Spot' : 'the machine only heard uncle'} | laugh
L: ${bring ? "she's getting the golden microphone" : 'he can have the snacks'} | love
D: you're still my favourite singer | love
L: I got 38 | shy
D: best 38 of my life | love`); cosy(true); hearts($('.r0'), 6); hearts($('.r1'), 6); await hold(2.6);
}

/* ---------- Cameron Highlands ---------- */
const mist = (n, top, o, s) => `<div class="mist" style="top:${top}%;opacity:${o};--s:${s}s"><img src="${art(n)}" alt=""><img src="${art(n)}" alt=""></div>`;
const layer = (n, cls = '') => img(n, 'vl ' + cls);
export async function upTheHill() {
  await leg(async () => {
    await talk(oneOf(START)); await said(`L: how long is it?
D: three hours
L: THREE? | gasp
D: I packed snacks
L: ...okay three is fine | snack`); $('.phone').classList.add('on'); await wait(1); await talk(oneOf(CHATS)); await sight(oneOf(ROAD)); await said(`L: are we there yet
D: we're still in our street
L: are we there NOW | laugh
D: sayang | cross
L: I need to pee | shy
D: I ASKED you before we left | gasp`);
  });
  await through(resting);
  await through(() => leg(async () => {
    puss('catwatch'); await said(`L: the road is going round and round | gasp
D: that's how you know it's close`); seatIs('sway', true); await said(`L: left... | gasp
D: right...
L: left... | gasp
D: don't throw up in the Bezza | gasp`); seatIs('sway', false); await said(`L: my ears went pop! | gasp
D: swallow
L: *gulp*
D: yawn like this | yawn
L: ...now I'm sleepy | yawn`); await said(`L: open the window
D: it's cold
L: it's COLD! it's so cold! | jump
D: that's the best part`); seatIs('foggy', true); await wait(2); await said(`D: okay. I can't see anything | gasp
L: is that a cow or a car
D: PON PON | cross
L: it said moo | gasp`); puss('catfreeze'); await wait(1.4); await said(`L: hold my hand
D: I'm holding the WHEEL | gasp`); await wait(.8); seatIs('foggy', false); await wait(1.6); await shout(2.8, [0, 'wowwwwww', 'gasp'], [1, 'look at THAT', 'gasp']); hearts($('.r0'), 5); await said(`L: it's all green | love
D: tea. as far as you can see
L: stop the car. STOP THE CAR | jump`);
  }, true));
}
async function resting() {
  stroll('rest', 1.6, 1.6); const monkey = prop('monkey', 1.3, .1, 62, 'art/stickers/monkey.webp'); monkey.turns = true; hide(monkey.d, 'toll, please'); folk('pakcik', .32, .08, { how: 'sleepy', say: ['zzz'] }); folk('mama', .7, .08, { how: 'cross', say: ['WHO needs toilet?', 'last chance!'] }); folk('dik', .8, .13, { how: 'jump', say: ['me! me!'] }); folk('aunty', 1.1, .07, { how: 'eat', say: ['keropok, dik?'] }); folk('abang', .5, .01, { v: .07 });
  await arrive('toilet!!', 'five minutes'); say(A[0], 'run', 'GO GO GO'); await hold(1); walk(A[0], { x: 1.25, y: .3 }, 'run', 190).then(() => { A[0].el.hidden = true; }, () => {}); await hold(1.6); await walk(A[1], { x: .5, y: .5 }, 'walk', 90); say(A[1], 'eat', 'keropok time'); await hold(2.4); slide(monkey, .66, .5, 1.4); await hold(1.5); say(A[1], 'gasp', 'hey!'); slide(monkey, -.2, .6, 1.1); await hold(1.2); say(A[1], 'cry', 'my keropok...'); await hold(2);
  A[0].el.hidden = false; Object.assign(A[0], { x: 1.1, y: .34 }); await walk(A[0], { x: .76, y: .5 }, 'walk', 110); say(A[0], 'love', 'I feel like a new person'); await hold(2.2); say(A[0], 'stand', 'where is the keropok?'); face(A[1], 9); say(A[1], 'cry', 'a monkey robbed me'); await hold(2.4); say(A[0], 'bored', 'sure. a "monkey"'); say(A[1], 'cry', ''); await hold(2.2); psst(monkey.d, 'delicious'); Object.assign(monkey, { y: .3 }); await near(.6, .5, 'share', 3.4, 'I bought two'); hearts(PAIR.el, 5); apart(); say(A[1], 'love', 'this is why'); say(A[0], 'jump', 'back to the car!'); await hold(2.4);
}
// a star that falls where she taps
function wish(v, x, y) { const s = el('i', { className: 'falls' }); s.style.cssText = `left:${x}px;top:${y}px`; s.onanimationend = () => s.remove(); v.append(s); if (isCalm()) setTimeout(() => s.remove(), 1600); }
export async function cameron() {
  await morning(); await through(farm); await through(evening);
}
async function morning() {
  vista('dawn', `<div class="vsky"></div><div class="vsun"></div>${layer('hill-far')}${mist('mist', 43, .95, 90)}${mist('mist', 51, .6, 64)}${layer('hill-near')}${mist('mist', 78, .28, 50)}<div class="vlight"></div>`, .44);
  Object.assign(A[0], { x: .3, y: 1 }); Object.assign(A[1], { x: .7, y: 1 }); if (bring) { Object.assign(C, { x: .5, y: 1 }); pose(C, 'catsit', ''); cat(.5, .98, 'catwalk', 90).then(() => pose(C, 'catloaf', ''), () => {}); }
  await both(.36, .66, .72, 70); say(A[0], 'gasp', '...'); say(A[1], 'stand'); await hold(3); say(A[0], 'love', 'it goes on forever'); await hold(3); say(A[0], 'stand'); say(A[1], 'love', 'clouds. BELOW us'); await hold(3); say(A[1], 'stand'); say(A[0], 'sleepy', 'smell that air'); await hold(2.6);
  say(A[0], 'jump', 'HELLOOOO!'); await hold(2); const v = $('.vista'); psst(v.querySelector('.vsun'), 'hellooo... hellooo...'); say(A[0], 'laugh', 'it said it back!'); await hold(2.6); say(A[0], 'stand'); say(A[1], 'high', 'I LOVE ' + S.us[0].name.toUpperCase() + '!!'); await hold(2.4); psst(v.querySelector('.vsun'), 'we know... we know...'); say(A[0], 'shy', 'oh my god'); hearts(A[0].el, 6); await hold(3);
  await near(.5, .74, 'backhug', 6, 'are you cold?'); hearts(PAIR.el, 5); together('backhug', 'not anymore'); await hold(4); apart(); say(A[0], 'jump', 'strawberries!!'); say(A[1], 'laugh', 'there she is'); await hold(2.2);
}
async function farm() {
  stroll('tea', 2.2, 2.2); extra(`<div class="low">${mist('mist', 26, .5, 80)}</div>`); folk('akka', .3, .05, { how: 'basket', say: ['two leaves, one bud'] }); folk('makcik', .62, .04, { how: 'basket', say: ['sejuk, kan?'] }); folk('kakak', .92, .06, { how: 'map', say: ['so green!'] }); stall('stall-corn', 1.12, .12, 156, 'pakcik', 'jagung! panas!', 'corn, dik?'); folk('student', 2.05, .1, { how: 'berry', say: ['so sweet'] });
  await arrive("it's like a green sea", 'race you. no, wait. uphill'); say(A[0], 'pet', 'hello, tea'); face(A[0], 9); await hold(2.2); say(A[0], 'eat', 'can I just eat it?'); await hold(2); say(A[0], 'vomit', 'BLEH'); say(A[1], 'laugh', 'it needs hot water'); await hold(2.8);
  if (bring) { await cat(.5, .1, 'catzoom', 280); C.el.hidden = true; say(A[1], 'stand', 'where is Spot?'); await hold(1.8); C.el.hidden = false; hop(C, at + .5, .1, 30, -1); pose(C, 'catblep', 'I am tea'); say(A[0], 'laugh', 'one black tea, please'); say(A[1], 'laugh'); await hold(3); hop(C, C.x, .5, 0); }
  await amble(.75, .3, .62, .44, [0, 'I can see my breath'], [1, 'haaaah']); say(A[1], 'wave', 'two hot corn, please'); await hold(2.2); say(A[0], 'eat', 'HOT hot hot'); say(A[1], 'eat', 'hoo hoo'); await hold(3.2); await near(.46, .44, 'share', 3, 'this is the life'); apart();
  await amble(1.2, .22, .8, .7, [0, 'STRAWBERRIES'], [1, 'pick only the red ones']); await berries();
  say(A[0], 'basket', 'full!'); say(A[1], 'stand', "it's only half full"); await hold(2.4); say(A[1], 'cross', 'open your mouth'); say(A[0], 'stand', 'mm-mm'); await hold(2); say(A[0], 'berry', 'they were bad ones'); say(A[1], 'laugh', 'you ate ELEVEN'); await hold(2.8); say(A[0], 'love', 'last one is for you'); await hold(1.4); await near(.5, .62, 'sayah', 3.4, 'aaah'); hearts(PAIR.el, 6); apart(); say(A[1], 'berry', 'sweet'); say(A[0], 'shy'); await hold(2); say(A[0], 'stand', "it's getting dark"); say(A[1], 'love', 'good. come with me'); await hold(2.6);
}
// She picks the berries. He helps if she would rather watch.
async function berries() {
  const rows = [[.18, .38], [.52, .34], [.86, .38]].map(([x, y]) => prop('planter', x, y, 150)), all = rows.flatMap((r, i) => [-.09, .015, .11].map((dx, j) => { const b = prop('berry', r.x - at + dx, r.y - .035 - (j % 2) * .035, 34); b.d.classList.add('ripe'); b.d.style.zIndex = Math.round(Y(r.y)) + 2; return b; })), basket = prop('basket', .52, .56, 92); hide(basket.d, 'yum yum yum'); let n = 0;
  const tally = el('b', { className: 'tally' }), count = () => { tally.textContent = `tap the strawberries  ${n} / ${all.length}`; }; tally.setAttribute('role', 'status'); count(); $('').append(tally); let done = null; const full = () => { if (n === all.length) nudge(); };
  const pick = (b, by = 0) => { if (b.got) return; b.got = true; n++; count(); b.d.classList.add('picked'); b.x = basket.x + (Math.random() - .5) * .06; b.y = .5; b.d.style.left = X(b.x) + 'px'; b.d.style.top = Y(b.y) + 'px'; hearts(b.d, 1); setTimeout(() => { gone(b); }, 620); if (n % 4 === 0) say(A[0], 'berry', pickOne(['one for me', 'quality check', 'nobody saw that'])); else if (n % 4 === 2) say(A[1], 'stand', pickOne(['I saw that', 'in the BASKET', 'sayang'])); full(); };
  all.forEach(b => { b.d.onclick = e => { e.stopPropagation(); pick(b); }; }); say(A[0], 'jump', 'that one! that one!'); say(A[1], 'stand');
  try { const until = Date.now() + 24e3; while (n < all.length && Date.now() < until && !isCalm()) await pause(1.2); while (n < all.length) { pick(all.find(b => !b.got), 1); await pause(.6); } } finally { tally.remove(); } await hold(1); if (bring) { await cat(.52, .6, 'catwalk', 150); pose(C, 'catmeh', 'no fish?'); await hold(1.6); }
}
async function evening() {
  const flies = Array.from({ length: isCalm() ? 6 : 16 }, (_, i) => `<i style="left:${4 + (i * 61) % 92}%;top:${46 + (i * 37) % 46}%;--d:${(i * .7) % 5}s"></i>`).join(''), stars = Array.from({ length: 46 }, (_, i) => `<i style="left:${(i * 47.3) % 100}%;top:${(i * 29.7) % 54}%;--k:${.5 + (i * 7 % 10) / 9};--d:${(i * 1.3) % 6}s"></i>`).join('');
  const v = vista('dusk', `<div class="vsky"></div><div class="streaks"></div><div class="vnight"></div><div class="stars">${stars}</div>${layer('milky', 'milky')}<div class="vmoon"></div>
    ${layer('vale-far-d', 'by-day')}${layer('vale-far-n', 'by-night')}${mist('mist-d', 46, 1, 110)}${mist('mist-d', 54, .85, 80)}${layer('vale-mid-d', 'by-day')}${layer('vale-mid-n', 'by-night')}${mist('mist', 68, .5, 64)}${layer('vale-near-d', 'by-day')}${layer('vale-near-n', 'by-night')}<div class="vlight"></div>`, .46), lamp = prop('lantern', .9, .74, 62), rug = prop('picnic', .5, .98, 250, 'art/garden/picnic.webp'); rug.flat = true; put(rug); const air = extra(`<div class="flies">${flies}</div>`); hide(lamp.d, 'flicker, flicker');
  Object.assign(A[0], { x: .3, y: 1 }); Object.assign(A[1], { x: .1, y: 1 }); if (bring) { Object.assign(C, { x: .2, y: 1 }); cat(.5, 1, 'catwalk', 70).then(() => pose(C, 'catloaf', ''), () => {}); } await both(.62, .36, .78, 66); say(A[0], 'gasp', 'oh.'); say(A[1], 'stand'); await hold(3); say(A[0], 'love', 'the clouds are on FIRE'); await hold(3.2); say(A[0], 'stand'); say(A[1], 'love', 'wait for it'); await hold(2.6);
  await near(.5, .8, 'lean', 3); v.classList.add('night'); $('').classList.add('starry'); air.classList.add('on'); try {
    await hold(5); together('lean', 'the lights are coming on'); await hold(3.4); together('lean', 'they look like stars'); await hold(3.4); apart(); say(A[0], 'gasp', 'no. THOSE are the stars'); say(A[1], 'stand'); await hold(3.2); v.onclick = e => { e.stopPropagation(); const r = v.getBoundingClientRect(); wish(v, e.clientX - r.left, e.clientY - r.top); }; wish(v, W() * .7, 120); say(A[1], 'jump', 'a shooting star!'); await hold(1.6); say(A[0], 'jump', 'WISH! quick!'); await hold(2); say(A[0], 'sleepy', ''); say(A[1], 'sleepy', ''); await hold(2.6); say(A[1], 'stand', 'what did you wish?'); await hold(2.2); say(A[1], 'stand'); say(A[0], 'laugh', "can't tell. rules"); await hold(2.4); say(A[1], 'shy', 'I wished for this'); await hold(1.4); say(A[1], 'shy', 'again. every year'); say(A[0], 'cry', 'bil. stop it'); hearts(A[0].el, 8); await hold(3.2);
    await near(.5, .8, 'slow', 5, "there's no music"); together('slow', "I'm humming"); hearts(PAIR.el, 6); await hold(4.4); const tip = el('b', { className: 'tally' }); tip.textContent = 'tap the sky to make a wish'; $('').append(tip); try { together('lean', ''); for (let i = 0; i < 4; i++) { wish(v, W() * (.25 + Math.random() * .6), 60 + Math.random() * 130); await hold(3); } } finally { tip.remove(); }
    await last(.5, .8, 'stay a bit longer', 'backhug');
  } finally { $('')?.classList.remove('starry'); }
}
