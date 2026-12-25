// What is on at the cinema. Each film has its own pictures on the screen and its own story in the seats. All of them are made up.
import { SHOWS } from './shows.js';
import { hearts, looks, sizes } from './garden.js';
import { everyone } from './crowd.js';
import { chibi } from './chibi.js';
import { el } from './app.js';
import { isCalm } from './fx.js';
import { $, seat, seatIs, ride, puss, said, shout, sitting, unseen, poster, hold, bring, cam } from './dates.js';

const chew = () => { ride(0, 'snack'); ride(1, 'snack'); };
const turn = art => { const m = $('.movie'); m.innerHTML = poster(art); m.classList.remove('next'); void m.offsetWidth; m.classList.add('next'); };
const start = (art, ...rows) => {
  seat('film', `<div class="movie">${poster(art)}</div>`, 'hall', 'row', '<img class="tubs" src="art/house/tub.webp" alt="">', 'hallrow');
  rows.forEach((row, i) => { if (row) { const [who, how, ...words] = row; sitting(who, [32, 116, 284, 368][i], 92, 90, how, ...words); } }); // null: an empty seat
};
const popcorn = (n = 18) => { for (let i = 0; i < n && !isCalm(); i++) { const p = el('i', { className: 'corn' }); p.style.cssText = `--x:${Math.random() * 260 - 130}px;--y:${-60 - Math.random() * 190}px;animation-delay:${Math.random() * .15}s`; p.onanimationend = () => p.remove(); $('.sin').append(p); } };
// Everybody at once, him first
async function scare(a = 'AAAAH!', b = 'AAAAAH!!') { const m = $('.movie'); m.classList.add('scare'); puss('catfreeze'); everyone(cam, 'gasp', 'AAA!'); popcorn(); await shout(2.4, [1, b, 'gasp'], [0, a, 'gasp']); m.classList.remove('scare'); }
// glasses for the whole film
const goggles = w => { const r = $('.r' + w); r.dataset.now = ''; r.innerHTML = chibi('snack', w, looks().map(p => ({ ...p, glasses: 'square' })), '', sizes()); };

const BG = f => `<path d="M0 0H100V74H0Z" fill="${f}"/>`, CAT = (x, y, k, f, more = '') => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-12 26Q-16 4 0 4T12 26Z" fill="${f}"/><circle cy="-6" r="12" fill="${f}"/><path d="M-11-10L-12-22L-2-16ZM11-10L12-22L2-16Z" fill="${f}"/><circle cx="-5" cy="-7" r="2" fill="#2c2528"/><circle cx="5" cy="-7" r="2" fill="#2c2528"/><path d="M-3-1Q0 2 3-1" fill="none" stroke="#2c2528" stroke-width="1.500"/>${more}</g>`;
const HEART = 'M0 9C-13 0-12-9-6-10C-3-10.500-1-9 0-6C1-9 3-10.500 6-10C12-9 13 0 0 9Z';
const HALLWAY = who => BG('#2b2a3f') + `<path d="M0 0L34 20V52L0 74ZM100 0L66 20V52L100 74Z" fill="#3d3b58"/><path d="M34 20H66V52H34Z" fill="#1c1b2b"/><path d="M8 20L18 26V56L8 62ZM92 20L82 26V56L92 62Z" fill="#54516f"/><g class="t-flick"><circle cx="50" cy="8" r="4" fill="#ffe9a0"/></g>${who}`;
const LONGHAIR = (y, k) => `<g transform="translate(50 ${y}) scale(${k})"><path d="M-9 24V-2A9 11 0 0 1 9-2V24Z" fill="#efe9e4"/><path d="M-10 14V-4A10 11 0 0 1 10-4V14Q6 6 3 14Q0 4-3 14Q-6 6-10 14Z" fill="#15131a"/></g>`;
const BOT = (x, k) => `<g transform="translate(${x} 60) scale(${k})"><path d="M-14-30H14V-10H-14ZM-9-44H9V-31H-9ZM-22-30H-15V-12H-22ZM15-30H22V-12H15ZM-11-9H-3V6H-11ZM3-9H11V6H3Z" fill="#e2606f"/><path d="M-6-40H6V-36H-6Z" fill="#9ff0ff"/><circle cy="-20" r="4" fill="#f7dd97"/></g>`;
const DRAGON = (x, k) => `<g transform="translate(${x} 40) scale(${k})"><path d="M-6-24Q18-26 20-6Q22 14 4 26L-18 30Q0 16-4 4Q-10-2-22 0L-20-8Q-14-16-6-24Z" fill="#6fae7a"/><path d="M6-22L10-34L16-18ZM18-8L30-12L20 4Z" fill="#f0c15f"/><circle cx="0" cy="-13" r="2.500" fill="#2c2528"/><path d="M-22-4L-18 2L-14-4" fill="#fff"/></g>`;
const DUCK = (x, y, k, more = '') => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-14 6C-16-6-4-10 4-5C8-16 22-14 20-2C22 12 8 16-2 16S-14 12-14 6Z" fill="#fbe08f"/><circle cx="12" cy="-6" r="2.200" fill="#5a4a4f"/><path d="M20-5l9 3-9 4z" fill="#f0a050"/>${more}</g>`;

export const FILMS = [
  { name: 'HANTU DAPUR', want: ['the GHOST one!', 'great. love it', 'gasp'], art: [SHOWS.find(s => s.scary).art], show: async function () {
    start(FILMS[0].art[0], ['uncle', 'snack', 'munch munch'], ['mama', 'snack', 'shhh!'], ['anna', 'boba', 'oh no no no'], ['teen', 'snack', "don't open it"]); const g = unseen('ghost', 200, 96, 66, 'good film, right?');
    await said(`L: Indonesian horror. the scariest one
D: I'm not scared
L: you're holding my hand
D: for YOU | laugh`); chew(); await hold(3.4);
    await said(`L: don't go in there...
D: she's going in there
L: DON'T GO IN | gasp`, true); await scare();
    await said(`L: you screamed! | laugh
D: that was the one behind us
L: that seat is empty | gasp`); g.classList.add('seen'); await hold(1.2); await said('D: ...'); await hold(2.2); g.classList.remove('seen'); puss('catslump'); chew(); await hold(2.6);
    await said(`D: is it gone?
L: I can't look | gasp
D: come here | cosy
L: tell me when it's over | cosy`, true); hearts($('.r1'), 4); await hold(2); await said(`D: okay, it's o-`, true); await scare();
    await said(`D: hahaha! never again | laugh
L: ...part two is out next week
D: ...I'll book the tickets | love
L: ${bring ? 'Spot slept the whole film' : 'I love you, scaredy cat'} | laugh`); g.classList.add('seen'); await hold(1.6);
  } },
  { name: "DON'T LOOK BACK", want: ['ooh, the rule one', 'what rule', 'stand'], art: [HALLWAY(''), HALLWAY(LONGHAIR(32, .4)), HALLWAY(LONGHAIR(36, .8)), HALLWAY(`<g class="t-boo">${LONGHAIR(40, 1.900)}</g>`)], show: async function () {
    const [a, b, c, d] = FILMS[1].art; start(a, ['student', 'snack', 'no no no'], null, ['anna', 'gasp', 'she looked'], ['uncle', 'doze', 'zzz']);
    await said(`L: the rule is, you never look behind you
D: easy
L: the lights went out in the hallway | gasp
D: that's just the electricity bill`); chew(); await hold(2.6); turn(b);
    await said(`L: who is that at the end?
D: a neighbour
L: bil. neighbours don't stand like that | gasp`); await hold(1.2); turn(c); puss('catfreeze'); await said(`D: she's closer
L: she's CLOSER | gasp`, true); await hold(1); turn(a); await said(`L: ...where did she go
D: maybe she went home | laugh`); await hold(1.4); turn(d); await scare('BILLIANA!!', 'NOPE!!');
    chew(); await hold(2.4); await said(`D: why did you tap my shoulder?
L: I didn't
D: my shoulder. just now
L: both my hands are in the popcorn | gasp
D: ...
L: don't. look. back. | gasp`, true); await hold(1.6); const u = sitting('pakcik', 116, 86, 94, 'stand', 'dik...'); ride(0, 'gasp'); ride(1, 'gasp'); await hold(1.4); everyone(cam, 'stand', 'dik, you dropped your phone'); await shout(2.4, [1, 'AAAAAAH!!', 'gasp'], [0, 'AAAAAAH!!', 'gasp']); popcorn(26);
    await said(`D: ...thank you, uncle | shy
L: hahahaha | laugh
D: I looked back
L: you broke the rule. now you're cursed
D: with what?
L: carrying all my bags | love
D: that's just my normal life | laugh`); await hold(1); u.said = 0; await hold(1);
  } },
  { name: 'THE LAST FISH', want: ['the CAT love story!', "it's a comedy, right?", 'stand'], art: [
    BG('#f9c9b4') + `<circle cx="50" cy="44" r="18" fill="#fbe0a0"/><path d="M0 54H100V74H0Z" fill="#8fb6cf"/><path d="M0 60H100" stroke="#a87c5d" stroke-width="7"/>` + CAT(36, 34, .8, '#f0b070') + CAT(64, 34, .8, '#e9e2ee') + `<g class="t-beat"><path transform="translate(50 14)" d="${HEART}" fill="#ee7d98"/></g>`,
    BG('#8f9cc0') + `<path d="M0 56H100V74H0Z" fill="#6d7898"/><g class="t-rain"><path d="M10 6l-3 10M30 2l-3 10M50 8l-3 10M70 2l-3 10M90 6l-3 10M20 30l-3 10M44 26l-3 10M80 32l-3 10" stroke="#dbe8f7" stroke-width="2"/></g>` + CAT(22, 36, .8, '#f0b070', '<path d="M-7-3v8M7-3v8" stroke="#a9d8f5" stroke-width="3"/>') + '<g class="t-slide"><path d="M58 40H96V60H58Z" fill="#a8615c"/><path d="M64 44H74V52H64ZM80 44H90V52H80Z" fill="#ffe2a0"/></g>',
    BG('#f7b9c4') + `<g class="t-bob">${CAT(40, 36, 1, '#f0b070')}${CAT(60, 36, 1, '#e9e2ee')}</g><g class="t-beat"><path transform="translate(50 12) scale(1.300)" d="${HEART}" fill="#e2485a"/></g><path d="M38 66Q50 58 62 66Q50 74 38 66ZM62 66l8-5v10Z" fill="#8fb0dd"/>`], show: async function () {
    const [a, b, c] = FILMS[2].art; start(a, ['aunty', 'snack', 'so sweet'], ['makcik', 'cry', 'adoi...'], ['kakak', 'love', 'awww'], ['pakcik', 'doze', 'zzz']);
    await said(`L: look at his little face | love
D: he looks like Spot
${bring ? "L: Spot. that's you" : 'L: if Spot was orange. and thin'} | laugh`); if (bring) { puss('catmew', 'mrrp?!'); await hold(2); hearts($('.rc'), 6); await said(`L: bil. is she in LOVE? | gasp
D: he's not good enough for her | cross`); } chew(); await hold(2.4);
    turn(b); await said(`L: no. NO. don't get on the train | cry
D: it's just a cat film
L: he saved his last FISH for her | cry
D: ... | cry`); ride(1, 'cry'); ride(0, 'cry'); everyone(cam, 'cry', '', 'sniff'); await hold(3); await said(`L: are you crying?
D: it's the onions | cry
L: what onions
D: in the popcorn | cry`); ride(1, 'starve'); await hold(2.4); await said('L: come here, you big baby | cosy', true); await hold(2.6);
    turn(c); await shout(2.2, [1, 'SHE CAME BACK!!', 'jump'], [0, 'SHE CAME BACK!!', 'jump']); everyone(cam, 'jump', 'yay!', 'yes!!'); hearts($('.r0'), 6); hearts($('.r1'), 6); await said(`D: he gave her the fish | cry
L: would you give me your last fish?
D: I gave you my last fries
L: that's true love | love
D: we never speak of the crying | shy
L: I already told your mum | laugh`); await hold(1);
  } },
  { name: 'ROBOT VS DRAGON', want: ["I'll allow it", 'YES. YES!!', 'jump'], art: [
    BG('#f3b98a') + '<path d="M0 52h10V34h12v18h10V26h14v26h22V36h12v16h20v22H0Z" fill="#b9797c"/>' + `<g class="t-bob">${BOT(30, .9)}</g><g class="t-bob b">${DRAGON(74, .9)}</g>`,
    BG('#fbe39a') + `<g class="t-shake">${BOT(34, 1.200)}${DRAGON(70, 1.100)}</g><g class="t-beat"><path d="M52 14L57 28L72 24L62 35L72 46L57 43L52 58L47 43L32 46L42 35L32 24L47 28Z" fill="#f0603c"/><path d="M52 24L55 32L63 30L58 36L63 42L55 41L52 49L49 41L41 42L46 36L41 30L49 32Z" fill="#fff6d8"/></g>`,
    BG('#a9d3ea') + '<path d="M0 58Q50 48 100 58V74H0Z" fill="#8cc47a"/>' + BOT(36, .9) + DRAGON(64, .8) + `<g class="t-beat"><path transform="translate(50 14)" d="${HEART}" fill="#ee7d98"/></g>`], show: async function () {
    const [a, b, c] = FILMS[3].art; start(a, ['dik', 'snack', 'pew pew!'], ['uncle', 'snack', 'munch'], ['gamer', 'jump', 'let him cook'], ['adik', 'stand', 'go dragon!']); goggles(0); goggles(1); await hold(2.2);
    await said(`L: who is the red one?
D: that's Commander Kipas
L: and why is he angry?
D: the dragon ate his car park
L: fair enough`); turn(b); seatIs('rumble', true); everyone(cam, 'jump', 'WOOO!', 'pew pew!'); popcorn(24); puss('catfreeze'); await shout(2.6, [1, 'KABOOOM!!', 'jump']); seatIs('rumble', false);
    await said(`D: did you SEE that | jump
L: is he the same one from before?
D: that's his cousin
L: does the dragon have a cousin?
D: sayang. shhh | cross
L: I have QUESTIONS | cross`); ride(1, 'robot'); await hold(2.6); await said(`L: are you being the robot
D: beep | robot
L: bil. people are looking
D: beep beep | robot`); ride(0, 'chicken'); await hold(2.4); await said(`D: what are you?
L: the dragon | chicken
D: I love you | love`); turn(b); seatIs('rumble', true); await shout(2.4, [1, 'PEW PEW PEW!', 'robot'], [0, 'RAAAWR!', 'high']); seatIs('rumble', false);
    turn(c); await said(`L: wait. they're FRIENDS now? | gasp
D: they opened a car park together | cry
L: this is the best film I've ever seen | love
D: there are eleven more | jump
L: ...what the freak | gasp`); await hold(1);
  } },
  { name: 'DUCK TO THE MOON', want: ['the little duck!', "it's for babies", 'stand'], art: [
    BG('#cde8f5') + '<path d="M0 54Q50 44 100 54V74H0Z" fill="#a8d08a"/><path d="M62 54V24Q68 8 74 24V54Z" fill="#fffdf9"/><path d="M62 24Q68 6 74 24Z" fill="#e2606f"/><circle cx="68" cy="32" r="4" fill="#8fc1cf"/><path d="M62 44l-7 12h7ZM74 44l7 12h-7Z" fill="#e2606f"/>' + `<g class="t-bob">${DUCK(28, 46, .9)}</g>`,
    BG('#26295a') + '<path d="M12 12h2M30 8h2M52 14h2M90 22h2M8 40h2M20 60h2M60 56h2" stroke="#fff6d8" stroke-width="2.500"/><circle cx="82" cy="20" r="13" fill="#fff3c4"/>' + `<g class="t-rise">${DUCK(40, 44, 1, '<circle cx="8" cy="0" r="20" fill="#dcecf5" opacity=".4"/>')}</g>`,
    BG('#26295a') + '<path d="M12 12h2M30 8h2M52 14h2M90 22h2" stroke="#fff6d8" stroke-width="2.500"/><path d="M0 56Q50 40 100 56V74H0Z" fill="#fff3c4"/><circle cx="24" cy="62" r="5" fill="#f0dfa4"/><circle cx="74" cy="64" r="7" fill="#f0dfa4"/>' + `<g class="t-bob">${DUCK(36, 38, .9)}</g><g class="t-bob b">${DUCK(66, 42, .6)}</g>`], show: async function () {
    const [a, b, c] = FILMS[4].art; start(a, ['dik', 'jump', 'itik!!'], ['adik', 'jump', 'quack!'], ['mama', 'bored', 'sit DOWN'], ['dik', 'snack', 'I need toilet']);
    await said(`D: we are the oldest people here
L: by twenty years | laugh
D: a kid is staring at me
L: wave | laugh`); ride(1, 'wave'); await hold(1.8); chew(); await hold(1.8); turn(b); everyone(cam, 'jump', 'quack quack!', 'QUACK!'); await said(`L: there's a SONG | jump
D: I'm not singing
L: quack quack... | sing
D: ...to the moon | sing`, true); await shout(3, [0, 'QUACK QUACK!', 'sing'], [1, 'TO THE MOOON!', 'high']); if (bring) { puss('cathowl', 'AWOOO'); await hold(2.6); } everyone(cam, 'laugh', 'papa, that man sings');
    chew(); await hold(1.8); turn(c); await said(`D: he found his mum | cry
L: on the MOON | cry
D: she was there the whole time | cry
L: "for babies" | laugh
D: I have something in both eyes | cry
L: call your mum after this
D: I'm calling her in the car | love`); hearts($('.r1'), 6); await hold(1.4);
  } },
];
