import { CATS, spot, held } from './spot.js';
import { INK, SKINS, HAIRCOLOURS, TOPCOLOURS, CHOICES, HAIR, ENDS, TOPS, DETAIL, PRINT, BOTTOM, SHOE, EXTRA, NECK, EARS, tie, dark, light, P, line, dots } from './wardrobe.js';
export { SKINS, HAIRCOLOURS, TOPCOLOURS, CHOICES };
// The two little characters. Spot the cat has a file of her own, and hair and clothes are in wardrobe.js.
//
// A look is a handful of choices, a pose is a face, two arms, a few props and some CSS (chibi.css). The CSS turns whole groups
// (c-all, c-head, c-armL...) around fixed points, so the drawing can change as long as the neck, shoulders and feet stay put.
export const DEFAULT_US = [
  { name: 'Lara', skin: 'c', hair: 'long', len: 'l', hairColour: 'ink', eyes: 'wing', lips: 'berry', top: 'cardigan', topColour: 'white', print: 'plain', bottom: 'auto', shoes: 'trainers', glasses: 'none', extra: 'none', neck: 'none', ears: 'none', face: 'none' },
  { name: 'my love', skin: 'b', hair: 'fluffy', len: 'm', hairColour: 'ink', eyes: 'round', lips: 'soft', top: 'tee', topColour: 'black', print: 'plain', bottom: 'auto', shoes: 'trainers', glasses: 'none', extra: 'none', neck: 'none', ears: 'none', face: 'none' },
];
const LIPS = { soft: '#94525a', berry: '#a8385c' };
export const LIPNAMES = { soft: 'natural', berry: 'lipstick' };
// Looks saved before hair had lengths keep the length they always had.
const USUAL = { fluffy: 'm', short: 's', bob: 'm', curls: 'm' };
// Anything saved or restored goes through here, so only choices the app knows can end up in a drawing.
export const cleanUs = us => DEFAULT_US.map((d, i) => {
  const p = us?.[i] ?? {}, ok = (k, set) => Object.hasOwn(set, p[k]) ? p[k] : d[k];
  return { name: String(p.name ?? d.name).trim().slice(0, 14) || d.name, skin: ok('skin', SKINS), hairColour: ok('hairColour', HAIRCOLOURS), topColour: ok('topColour', TOPCOLOURS), lips: ok('lips', LIPS), ...Object.fromEntries(Object.keys(CHOICES).map(k => [k, k === 'len' && !Object.hasOwn(CHOICES.len, p.len) ? USUAL[p.hair] ?? (Object.hasOwn(CHOICES.hair, p.hair) ? 'l' : d.len) : ok(k, CHOICES[k])])) };
});

// eyes: open, happy, shut, sad, cross. mouth: tiny, smile, open, small, wobble, pout, kiss
// Funny ones: flat (not impressed), strain, swirl, wide, crazy. big, grim, lips, grit, crazy. `bubble` puts the words in a speech bubble.
export const POSES = {
  bil: { say: 'bil', eyes: 'flat', mouth: 'grim', bubble: true },
  wave: { say: 'hi!', eyes: 'open', mouth: 'open' },
  love: { say: 'love you', eyes: 'happy', mouth: 'smile' },
  blow: { say: 'mwah!', eyes: 'happy', mouth: 'kiss' },
  jump: { say: 'yay!', eyes: 'happy', mouth: 'open' },
  laugh: { say: 'hahaha', eyes: 'happy', mouth: 'open' },
  boba: { say: 'yum', eyes: 'open', mouth: 'small' },
  plush: { say: 'comfy', eyes: 'happy', mouth: 'smile' },
  sleepy: { say: 'good night', eyes: 'shut', mouth: 'small' },
  cry: { say: 'miss you', eyes: 'sad', mouth: 'wobble' },
  pout: { say: 'hmph', eyes: 'cross', mouth: 'pout' },
  vomit: { say: 'bleeeurgh', eyes: 'strain', mouth: 'big' },
  fart: { say: 'pffffft', eyes: 'happy', mouth: 'smile' },
  burp: { say: 'BUUURP', eyes: 'shut', mouth: 'big' },
  toilet: { say: 'hnnnngh', eyes: 'strain', mouth: 'grit' },
  achoo: { say: 'ACHOO!', eyes: 'strain', mouth: 'big' },
  rage: { say: 'GRRRR', eyes: 'cross', mouth: 'grit' },
  crazy: { say: 'BLEHHH', eyes: 'crazy', mouth: 'crazy' },
  yawn: { say: 'yaaawn', eyes: 'shut', mouth: 'big' },
  robot: { say: 'beep boop', eyes: 'open', mouth: 'grit' },
  guitar: { say: 'rock on', eyes: 'shut', mouth: 'open' },
  hula: { say: 'whoosh', eyes: 'happy', mouth: 'open' },
  gasp: { say: 'AAAH!', eyes: 'wide', mouth: 'big' },
  // `swap` draws Lara behind the other one.
  silly: { say: 'blehhh', two: true, eyes: 'happy', mouth: 'open', first: { eyes: 'crazy', mouth: 'crazy' } },
  spin: { say: 'wheeee', two: true, eyes: 'happy', mouth: 'open' },
  five: { say: 'high five!', two: true, eyes: 'happy', mouth: 'open' },
  piggy: { say: 'giddy up', two: true, swap: true, eyes: 'open', mouth: 'open', first: { eyes: 'happy', mouth: 'open' } },
  pat: { say: 'pat pat', two: true, swap: true, eyes: 'open', mouth: 'smile', first: { eyes: 'happy', mouth: 'smile' } },
  smooch: { say: 'MWAAAH', two: true, eyes: 'strain', mouth: 'lips' },
  stinky: { say: 'ewwwww', two: true, eyes: 'happy', mouth: 'smile', first: { eyes: 'swirl', mouth: 'wobble' } },
  bonk: { say: 'bonk!', two: true, eyes: 'swirl', mouth: 'wobble', first: { eyes: 'cross', mouth: 'open' } },
  hug: { say: 'hug!', two: true, eyes: 'happy', mouth: 'smile' },
  kiss: { say: 'mwah', two: true, eyes: 'open', mouth: 'smile', first: { eyes: 'shut', mouth: 'kiss' } },
  dance: { say: 'la la la', two: true, eyes: 'happy', mouth: 'open' },
  // dancing. groove, wiggle, chicken, disco and steps are for one of them, so they can do them side by side
  slow: { say: '', two: true, eyes: 'shut', mouth: 'smile' },
  twirl: { say: 'wheee', two: true, eyes: 'happy', mouth: 'smile', first: { eyes: 'happy', mouth: 'open' } },
  groove: { say: '', eyes: 'happy', mouth: 'smile' },
  wiggle: { say: 'wiggle!', eyes: 'happy', mouth: 'open' },
  chicken: { say: 'bawk bawk', eyes: 'open', mouth: 'small' },
  disco: { say: 'ow!', eyes: 'happy', mouth: 'open' },
  steps: { say: '', eyes: 'happy', mouth: 'open' },
  waltz: { say: 'dance with me', eyes: 'happy', mouth: 'open' },
  // sitting down with music on: alone, or two heads in one very big pair of headphones
  phones: { say: '', eyes: 'shut', mouth: 'smile' },
  share: { say: '', two: true, eyes: 'happy', mouth: 'smile', first: { eyes: 'shut', mouth: 'smile' } },
  lean: { say: 'us', two: true, eyes: 'happy', mouth: 'smile' },
  // Only used in the garden and the house, so `out` keeps them out of the sticker drawer.
  stand: { say: '', out: true, eyes: 'open', mouth: 'tiny' },
  walk: { say: '', out: true, eyes: 'open', mouth: 'tiny' },
  run: { say: '', out: true, eyes: 'happy', mouth: 'open' },
  chase: { say: '', out: true, eyes: 'happy', mouth: 'open' },
  eat: { say: 'nom nom', out: true, eyes: 'happy', mouth: 'small' },
  starve: { say: 'feed me', eyes: 'sad', mouth: 'big' },
  starving: { say: 'feed us', two: true, eyes: 'sad', mouth: 'big' },
  peek: { say: 'look!', out: true, two: true, eyes: 'open', mouth: 'small', first: { eyes: 'open', mouth: 'smile' } },
  gaze: { say: 'stargazing', out: true, two: true, eyes: 'open', mouth: 'smile' },
  // she does not laugh when she is tickled, she screams. He laughs
  tickle: { say: 'AAAAAH!!', out: true, two: true, eyes: 'open', mouth: 'smile', first: { eyes: 'strain', mouth: 'big' } },
  geli: { say: "it's so geli...", out: true, eyes: 'strain', mouth: 'big' },
  tickled: { say: 'tickle tickle', out: true, two: true, eyes: 'happy', mouth: 'open', first: { eyes: 'open', mouth: 'smile' } },
  flee: { say: 'AAAAAH!!', out: true, eyes: 'wide', mouth: 'big' },
  sit: { say: '', out: true, eyes: 'open', mouth: 'tiny' },
  snack: { say: '', out: true, eyes: 'open', mouth: 'small' },
  nap: { say: '', out: true, eyes: 'shut', mouth: 'small' },
  pet: { say: '', out: true, eyes: 'happy', mouth: 'smile' },
  give: { say: 'ice?', out: true, eyes: 'open', mouth: 'smile' },
  note: { say: 'for you!', out: true, eyes: 'open', mouth: 'smile' },
  // creeping up on each other, being bored, and resting on each other
  sneak: { say: '', out: true, eyes: 'open', mouth: 'smile' },
  shh: { say: 'shhh', eyes: 'happy', mouth: 'tiny' },
  boo: { say: 'BOO!', eyes: 'happy', mouth: 'big' },
  whistle: { say: 'la la la', out: true, eyes: 'happy', mouth: 'kiss' },
  bored: { say: 'so bored', eyes: 'flat', mouth: 'grim' },
  lap: { say: 'comfy', two: true, eyes: 'open', mouth: 'smile', first: { eyes: 'shut', mouth: 'smile' } },
  lapb: { say: 'comfy', out: true, two: true, swap: true, eyes: 'shut', mouth: 'smile', first: { eyes: 'open', mouth: 'smile' } },
  backhug: { say: 'mine', two: true, eyes: 'happy', mouth: 'smile', first: { eyes: 'happy', mouth: 'open' } },
  // holding Spot
  carry: { say: 'look at her', eyes: 'happy', mouth: 'open' },
  cradle: { say: 'our baby', eyes: 'happy', mouth: 'smile' },
  // in the kitchen. What stands on the counter is drawn by kitchen.js
  chop: { say: '', out: true, eyes: 'open', mouth: 'tiny' },
  stir: { say: '', out: true, eyes: 'open', mouth: 'smile' },
  whisk: { say: '', out: true, eyes: 'strain', mouth: 'grit' },
  toss: { say: '', out: true, eyes: 'open', mouth: 'open' },
  salt: { say: '', out: true, eyes: 'happy', mouth: 'smile' },
  knead: { say: '', out: true, eyes: 'open', mouth: 'tiny' },
  taste: { say: 'mmm!', out: true, eyes: 'happy', mouth: 'small' },
  serve: { say: '', out: true, eyes: 'happy', mouth: 'smile' },
  sayah: { say: 'say aaah', two: true, eyes: 'open', mouth: 'smile', first: { eyes: 'happy', mouth: 'open' } },
  feedme: { say: 'say aaah', out: true, two: true, eyes: 'happy', mouth: 'open', first: { eyes: 'open', mouth: 'smile' } },
  // at the table
  dine: { say: 'yum', out: true, eyes: 'happy', mouth: 'small' },
  sticks: { say: 'yum', out: true, eyes: 'happy', mouth: 'small' },
  slurp: { say: 'sluuurp', eyes: 'shut', mouth: 'kiss' },
  cheers: { say: 'cheers!', two: true, eyes: 'happy', mouth: 'open' },
  stuffed: { say: 'so full', eyes: 'shut', mouth: 'smile' },
  // on a date (dates.js) and in the rain
  map: { say: '', out: true, eyes: 'open', mouth: 'small' },
  chat: { say: '', out: true, eyes: 'open', mouth: 'smile' },
  shy: { say: '', out: true, eyes: 'happy', mouth: 'tiny' },
  cross: { say: '', out: true, eyes: 'cross', mouth: 'pout' },
  vape: { say: '', out: true, eyes: 'shut', mouth: 'small' },
  blowing: { say: '', out: true, eyes: 'happy', mouth: 'small' },
  cough: { say: '', out: true, eyes: 'strain', mouth: 'big' },
  doze: { say: '', out: true, eyes: 'shut', mouth: 'smile' },
  satay: { say: 'yum', out: true, eyes: 'happy', mouth: 'small' },
  apam: { say: 'yum', out: true, eyes: 'happy', mouth: 'small' },
  sandwich: { say: 'yum', out: true, eyes: 'happy', mouth: 'small' },
  hot: { say: 'HOT HOT', out: true, eyes: 'strain', mouth: 'big' },
  kite: { say: '', out: true, eyes: 'open', mouth: 'open' },
  bags: { say: '', out: true, eyes: 'open', mouth: 'wobble' },
  brolly: { say: '', out: true, two: true, eyes: 'happy', mouth: 'smile', first: { eyes: 'open', mouth: 'smile' } },
  // singing, the evenings at home, and strawberries
  sing: { say: 'la la laa', out: true, eyes: 'happy', mouth: 'open' },
  high: { say: 'LAAAAA', out: true, eyes: 'strain', mouth: 'big' },
  candle: { say: '', out: true, eyes: 'open', mouth: 'small' },
  puppet: { say: '', out: true, eyes: 'happy', mouth: 'open' },
  mask: { say: '', out: true, eyes: 'shut', mouth: 'smile' },
  masked: { say: '', out: true, eyes: 'open', mouth: 'tiny' },
  maskone: { say: '', out: true, eyes: 'shut', mouth: 'smile' },
  pillow: { say: '', out: true, eyes: 'happy', mouth: 'smile' },
  swing: { say: '', out: true, eyes: 'cross', mouth: 'open' },
  berry: { say: 'yum', out: true, eyes: 'happy', mouth: 'small' },
  basket: { say: '', out: true, eyes: 'open', mouth: 'smile' },
  cocoa: { say: '', out: true, two: true, eyes: 'happy', mouth: 'smile', first: { eyes: 'shut', mouth: 'smile' } },
  ...CATS,
};

const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const heart = (x, y, s, c = '#ee7d98') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 9C-13 0-12-9-6-10C-3-10.5-1-9 0-6C1-9 3-10.5 6-10C12-9 13 0 0 9Z" fill="${c}"/>`;

/* the face: big eyes set wide apart, a tiny nose and mouth, and a blush with freckles */
const EYE = [62, 138];
function eyes(kind, style, skin) {
  const white = '<path d="M-20 7C-18-10-4-17 8-16.500C18-15.5 23-8 22 0C21 11 9 17-4 16C-13 15-19 12-20 7Z" fill="#fffefb"/>', lid = 'M-20 7C-18-10-4-17 8-16.500C18-15.5 23-8 22 0';
  const lash = (list, w) => `<path d="${list.map(([x, y, X, Y]) => `M${x - w} ${y}Q${(x + X) / 2 + 2} ${(y + Y) / 2 + 1.5} ${X} ${Y}Q${(x + X) / 2 + 3} ${(y + Y) / 2 + 3} ${x + w} ${y + w}Z`).join('')}" fill="${INK}"/>`;
  const up = style === 'wing' ? lash([[3, -16.5, 3.5, -24], [9.5, -16, 13, -25.5], [15, -14, 22, -23.5], [19, -10, 29, -17], [21, -5, 32, -9]], 1.7) : lash([[17, -12, 23, -18], [20.5, -7.5, 27, -11]], 1.2);
  const low = style === 'wing' ? line('M18 9.500L23 14.500M12.5 13.500L16 20M5.5 16L7 22.500M-2 16.500L-3 22', INK, 1.4) : line('M17 10L20.5 13.5M10 14.5L12 18.5', INK, 1.1);
  const pupil = (x = -2, y = -1, r = 13.5) => `<g class="c-look"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r + .8}" fill="#120d0f"/>${line(`M${x - r * .6} ${y - r * .3}q4-5 9-6M${x - r * .65} ${y + r * .3}q6-7 13-9M${x - r * .2} ${y + r * .7}q6-3 9-9`, '#ffffff1f', 1)}</g>`;
  const top = (d, w = 2.8) => line(d, INK, w), over = d => `<path d="${d}" fill="${skin}"/>`;
  const one = {
    open: () => white + pupil() + top(lid) + up + low,
    sleepy: () => white + pupil() + over('M-24-20H26V-3Q2-5-22 3Z') + top('M-20.5 4Q0-6 22-3', 3.2) + (style === 'wing' ? line('M22-3L31-7M20-4L27-11', INK, 2) : '') + low,
    happy: () => line('M-18 7Q2-19 20 5', INK, 3.6) + (style === 'wing' ? line('M20 5L29 3M17.5 0L26-5M13-5L19-12', INK, 2) : line('M18.5 1L25-2', INK, 1.7)),
    shut: () => line('M-19-1Q0 15 21-2', INK, 3.2) + (style === 'wing' ? line('M-9 6L-11 12M0 8L0 15M9 6L12 13M16 2L21 8M21-2L28 1', INK, 1.9) : line('M6 7L8 12M14 3.500L18 8', INK, 1.6)),
    sad: () => white + pupil(-2, 0, 14) + '<circle cx="-8" cy="-6" r="4" fill="#fff"/><circle cx="3" cy="6" r="2.4" fill="#fff"/>' + line('M-14 11Q0 19 16 9', '#a9d3ea', 3) + top(lid) + up + low,
    cross: () => white + pupil() + over('M-24 1L24-13V-22H-24Z') + top('M-21 2L22-11', 3.4) + (style === 'wing' ? line('M20-11L30-17M22-8L31-11', INK, 2) : '') + low,
    flat: () => white + pupil(-2, 0, 12.5) + over('M-24-20H26V-4H-22Z') + top('M-21-3.500H22', 3.4) + (style === 'wing' ? line('M22-3.500L31-7M20-5L27-11', INK, 2) : '') + low,
    strain: () => line('M-13-11L13 0L-13 11', INK, 3.6), swirl: () => line('M1 1q4-4 5 2q0 8-8 7q-10-3-7-12q4-11 15-7q12 6 8 18', INK, 2.6),
    crazy: () => `<circle cx="2" cy="-2" r="21" fill="#fffefb" stroke="${INK}" stroke-width="2.6"/><g class="c-roll"><circle cx="12" cy="4" r="7" fill="#120d0f"/></g>`, wide: () => `<circle cx="1" cy="-1" r="19" fill="#fffefb" stroke="${INK}" stroke-width="2.6"/><circle cx="1" cy="-1" r="5.5" fill="#120d0f"/>`,
  }[kind === 'open' && style === 'sleepy' ? 'sleepy' : kind];
  const brow = { sad: 'M50 72L66 65M150 72L134 65', cross: 'M46 66L74 76M154 66L126 76', strain: 'M46 68L72 77M154 68L128 77', flat: 'M46 80L74 81M124 72Q138 64 152 71', wide: 'M52 66Q62 60 72 65M148 66Q138 60 128 65', crazy: 'M46 62Q58 54 70 61M154 66Q142 60 130 64' }[kind];
  return `${line(brow ?? 'M65 72Q73 72 79 76M135 72Q127 72 121 76', INK, brow ? 2.4 : 1.1)}<g class="c-eyes">${EYE.map((x, i) => `<g transform="translate(${x} 98)${i ? '' : ' scale(-1 1)'}">${one()}</g>`).join('')}</g>`;
}
const HIGHER = (x, d) => `<g transform="translate(0 ${d})">${x}</g>`;
const MOUTH = {
  tiny: c => line('M95.5 123Q100 119.5 104.5 123', c, 2), smile: c => line('M92 120Q100 127 108 120', c, 2.4), small: c => `<ellipse cx="100" cy="122" rx="3.6" ry="3.2" fill="${c}"/>`,
  open: c => `<path d="M89 116Q100 119.5 111 116Q110 132 100 132T89 116Z" fill="#8f3047" stroke="${c}" stroke-width="1.8"/><path d="M93.5 127.500Q100 121.5 106.5 127.500Q104 131 100 131T93.5 127.500Z" fill="#f4919f"/>`,
  wobble: c => line('M90 123Q94 117 98 121T106 121T111 122', c, 2.4), pout: c => line('M93 124Q100 117 107 124', c, 2.6),
  grim: c => line('M89 125Q94 119 101 120T113 123', c, 2.6), grit: c => `<path d="M85 116Q100 111 115 116V127Q100 132 85 127Z" fill="#fffdf9" stroke="${c}" stroke-width="2.2"/>` + line('M92 115V129M100 114V130M108 115V129M86 122H114', c, 1.3),
  big: c => `<ellipse cx="100" cy="122" rx="12" ry="11" fill="#6d2133" stroke="${c}" stroke-width="2.2"/>`,
  crazy: c => HIGHER(`<path d="M78 112Q100 107 122 112Q123 136 100 136T78 112Z" fill="#6d2133" stroke="${c}" stroke-width="2.2"/><path d="M84 113.500Q100 109.5 116 113.500L114 118Q100 115 86 118Z" fill="#fffdf9"/><g class="c-tongue"><path d="M90 126Q100 121 110 126V146Q110 157 100 157T90 146Z" fill="#f4919f" stroke="${c}" stroke-width="1.8"/><path d="M100 128V146" stroke="#d9687c" stroke-width="1.8"/></g>`, 3),
  lips: () => HIGHER(`<path d="M100 107C94 101 84 106 86 114C87 123 95 126 100 122C105 126 113 123 114 114C116 106 106 101 100 107Z" fill="#e0476f" stroke="#a32c50" stroke-width="2"/>` + line('M93 114Q100 110 107 114', '#a32c50', 2), 7),
  kiss: c => `<path d="M97 116Q104 117 100.5 120.500Q105 123.5 97 126" fill="none" stroke="${c}" stroke-width="2.4"/>`,
};
const FRECKLES = [[49, 118], [54, 123], [61, 118], [47, 123], [54, 128], [64, 124], [139, 124], [146, 122], [141, 118], [151, 118], [146, 128], [153, 123], [94, 112], [106, 112], [100, 114]];
const blush = (size, thin) => `<g class="c-cheeks" fill="#ee7f9a" opacity="${thin ? .25 : 1}">${[58, 142].map(x => [[14, 9.5, .2], [10.5, 6.8, .24], [6.5, 4, .26]].map(([rx, ry, o]) => `<ellipse cx="${x + Math.sign(x - 100) * Math.max(0, size) * 3}" cy="121.5" rx="${rx + Math.max(0, size) * 2}" ry="${ry + Math.max(0, size)}" opacity="${o}"/>`).join('')).join('')}</g><g fill="#ee7f9a"><ellipse cx="100" cy="111" rx="13" ry="6" opacity=".18"/><ellipse cx="100" cy="111" rx="8" ry="4" opacity=".2"/></g>`;
// How well fed: -2 is skin and bones, 0 is the usual, 2 is a ball. Half the shoulders, half the belly, where the arms start, and how thick they are.
const BUILD = { '-2': [12, 10, 13, 8.5, 5], '-1': [17, 20, 18, 12, 8.5], 0: [21, 26, 22, 15.5, 12], 1: [28, 42, 31, 19, 15], 2: [36, 64, 45, 23, 19] };
// An arm hangs from the shoulder. The sleeve covers all of it, the top of it, or none.
const arm = (side, c, skin, sleeve = 'full', size = 0, tool = '') => {
  const [, , out, thick, thin] = BUILD[size], s = side === 'L' ? -1 : 1, x = 100 + s * out, y = 149, X = x + s * 11, Y = y + 26, to = k => `M${x} ${y}L${x + (X - x) * k} ${y + (Y - y) * k}`, half = sleeve === 'short' ? to(.42) : to(1);
  return `<g class="c-arm${side}">${tool && `<g transform="translate(${X + s} ${Y + 4})"><g class="c-tool">${tool}</g></g>`}<path d="${to(1)}" stroke="${INK}" stroke-width="${thick}"/><circle cx="${X + s}" cy="${Y + 4}" r="${thick * .53}" fill="${INK}"/><path d="${to(1)}" stroke="${skin}" stroke-width="${thin}"/><circle cx="${X + s}" cy="${Y + 4}" r="${thick * .53 - 1.6}" fill="${skin}"/>`
    + (sleeve === 'none' ? '' : sleeve === 'puff' ? `<ellipse cx="${x + s * 2.5}" cy="${y + 3}" rx="${thick * .72}" ry="${thick * .66}" fill="${c}" stroke="${INK}" stroke-width="1.5"/>${line(`M${x - thick * .3} ${y + 9}q${thick * .3} 3 ${thick * .7} 0`, dark(c, .84), 1.4)}` : `<path d="${half}" stroke="${sleeve === 'short' ? INK : c}" stroke-width="${sleeve === 'short' ? thick + .6 : thin}"/>${sleeve === 'short' ? `<path d="${half}" stroke="${c}" stroke-width="${thin + .6}"/>` : ''}`) + '</g>';
};

const HELD = ['love', 'boba', 'plush', 'guitar', 'snack', 'give', 'note', 'map', 'carry', 'cradle', 'waltz', 'pillow', 'basket']; // things in their hands are drawn between the body and the arms
const puff = (x, y, s, c = '#c9d27a') => `<path transform="translate(${x} ${y}) scale(${s})" d="M-15 8C-26 8-25-7-14-7C-13-19 5-20 8-10C20-13 26 4 14 8C10 15-8 15-15 8Z" fill="${c}" stroke="#7f8a3a" stroke-width="${2.6 / s}"/>`;
const drop = (x, y, c = '#9ccbe6') => P(`M${x} ${y}Q${x - 6} ${y + 10} ${x} ${y + 13}Q${x + 6} ${y + 10} ${x} ${y}Z`, c);
const TEAR = '#9ccbe6', ha = (x, y, i, say = 'ha') => `<text class="c-up d${i}" x="${x}" y="${y}" font-size="26" fill="#b9607a">${say}</text>`;
const RIVER = `<g class="c-river"><path d="M50 112C42 128 42 156 40 214H60C62 164 68 132 74 112Z" fill="${TEAR}"/><path d="M150 112C158 128 158 156 160 214H140C138 164 132 132 126 112Z" fill="${TEAR}"/>${line('M60 124Q52 164 51 206M140 124Q148 164 149 206', '#e3f3fb', 3.4)}</g>`;
// What a hand holds, drawn from the hand (0, 0). chibi.css turns it back upright. An arm in `PROPS` with `R` or `L` gets one: for two people, a list.
const edge = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"`, WOOD = '#c98f5a', stroke2 = (d, c, w) => line(d, INK, w + 4.5) + line(d, c, w);
const spoon = f => stroke2('M2 9L0-11', WOOD, 3.5) + `<ellipse cx="0" cy="-15" rx="9" ry="6.5" fill="${WOOD}" ${edge}/><ellipse cx="0" cy="-17" rx="6.500" ry="4.500" fill="${f}"/>`;
const TOOL = {
  knife: `<path d="M-2-7H-40Q-48-1-40 5H-2Z" fill="#e8eef1" ${edge}/>` + stroke2('M0-1H11', WOOD, 6), ladle: stroke2('M5-16L-5 36', WOOD, 4), whisk: stroke2('M4-14L-2 10', '#8fb0dd', 5) + line('M-3 12Q-14 26-6 38M-3 12Q8 26-4 38M-3 12V38', '#8d99a3', 2.4), handle: '',
  shaker: `<path d="M-9-10H9L7 12H-7Z" fill="#fffdf9" ${edge}/><path d="M-8 9H8V18H-8Z" fill="#b9c4cc" ${edge}/>`, spoon: spoon('#e2a058'), fork: line('M2 10L0-8', '#8d99a3', 3) + '<circle cx="0" cy="-14" r="7" fill="#e6b070" stroke="#b9713f" stroke-width="2"/>', sticks: line('M-2 16L-4-12M4 16L4-12', WOOD, 3.4) + '<path d="M-8-19q8-6 15 0q3 8-4 10q-9 2-12-3z" fill="#f7dc96" stroke="#d9a94f" stroke-width="2"/>',
  cup: `<path d="M-12-22H12L9 6H-9Z" fill="#fbd3dc" ${edge}/><path d="M-11-14H11L9 4H-9Z" fill="#f4a3b6"/><path d="M-12-22H12" ${edge}/>` + line('M4-22L10-38', '#fffdf9', 4),
};
// a picture in a hand, drawn upright around the hand
const held_ = (n, w, h, y = 0) => `<image href="${new URL('art/dates/' + n + '.webp', import.meta.url).href}" x="${-w / 2}" y="${y - h}" width="${w}" height="${h}"/>`;
Object.assign(TOOL, { vape: `<rect x="-6" y="-14" width="12" height="32" rx="5" fill="#c9b6e8" ${edge}/><rect x="-3.500" y="-22" width="7" height="9" rx="3" fill="#5f474d"/><circle cx="0" cy="4" r="2.500" fill="#fff6d8"/>`, satay: held_('stick', 26, 52, 20), apam: held_('apam', 46, 33, 8), sandwich: held_('sandwich', 44, 32, 8), berry: held_('berry', 34, 38, 14),
  mic: stroke2('M1 18L0-2', '#4b4550', 7) + `<circle cx="0" cy="-12" r="10.500" fill="#d5dbe0" ${edge}/>` + line('M-7-16Q0-10 7-16M-9-10Q0-4 9-10M0-22V-2', '#8d99a3', 1.600) + `<circle cx="0" cy="3" r="3" fill="#ee7d98"/>`, candle: `<path class="c-flame" d="M0-46Q-10-32 0-24Q10-32 0-46Z" fill="#f7a850"/><path d="M0-38Q-5-31 0-26Q5-31 0-38Z" fill="#fff6d8"/>` + line('M0-24V-20', INK, 2) + `<rect x="-7" y="-20" width="14" height="34" rx="3" fill="#fff6e6" ${edge}/>` });
// a paper face mask with holes for the eyes and the mouth, and slices of cucumber to go on top
const SHEET = '<path fill-rule="evenodd" d="M38 92C40 66 64 58 100 58S160 66 162 92C163 122 144 138 118 139H82C56 138 37 122 38 92ZM38 98A24 21 0 1 0 86 98A24 21 0 1 0 38 98ZM114 98A24 21 0 1 0 162 98A24 21 0 1 0 114 98ZM85 122A15 9 0 1 0 115 122A15 9 0 1 0 85 122Z" fill="#e2f4ea" stroke="#a9cdbb" stroke-width="1.800"/>', SLICE = x => `<g transform="translate(${x} 98)"><circle r="21" fill="#dff0bd" stroke="#6fa04e" stroke-width="4"/>${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="0" cy="-10" rx="2.600" ry="5" fill="#b4d488" transform="rotate(${a})"/>`).join('')}</g>`;
const housed = (n, x, y, w, h) => `<image href="${new URL('art/house/' + n + '.webp', import.meta.url).href}" x="${x}" y="${y}" width="${w}" height="${h}"/>`, dated = (n, x, y, w, h) => housed(n, x, y, w, h).replace('art/house', 'art/dates');
const bag = (x, f) => `<g transform="translate(${x} 176)">${line('M-9 0Q-7-15 0-15T9 0', '#a87c5d', 2.500)}<rect x="-14" y="0" width="28" height="30" rx="3" fill="${f}" ${edge}/>${heart(0, 16, .7, '#fff8ee')}</g>`;
const HEAD = 'M34 90C34 52 62 34 100 34S166 52 166 90C166 123 146 140 119 141H81C54 140 34 123 34 90Z';
const tunes = l => l.map(([x, y, i]) => `<g class="c-up d${i}">${line(`M${x} ${y}V${y - 20}L${x + 12} ${y - 24}V${y - 5}`, '#b9607a', 3)}<ellipse cx="${x - 4}" cy="${y}" rx="5" ry="4" fill="#b9607a"/><ellipse cx="${x + 8}" cy="${y - 4}" rx="5" ry="4" fill="#b9607a"/></g>`).join('');
// Big headphones: the band goes over the hair from one ear to the other, l and r are where the ears are.
const cans = (l, r, y, top) => { const m = (l + r) / 2, band = `M${l} ${y - 8}C${l - 4} ${top + 16} ${l + (r - l) * .22} ${top} ${m} ${top}S${r + 4} ${top + 16} ${r} ${y - 8}`; return line(band, INK, 15) + line(band, '#f4a3b6', 10) + line(band, '#fbd3dc', 3.5) + [[l, 1], [r, -1]].map(([x, s]) => `<g transform="translate(${x} ${y}) scale(${s} 1)"><rect x="2" y="-23" width="15" height="46" rx="7.5" fill="#fff6f2" stroke="${INK}" stroke-width="2.4"/><rect x="-16" y="-27" width="23" height="54" rx="11" fill="#ee7d98" stroke="${INK}" stroke-width="2.6"/>${heart(-5, 0, .85, '#fff6f2')}</g>`).join(''); };
const PROPS = {
  slow: { front: [[150, 6, 1.5], [96, 20, 1], [214, 18, 1.1]].map(([x, y, s], i) => `<g class="c-up d${i}">${heart(x, y, s)}</g>`).join('') },
  twirl: { front: `<g class="c-spark">${[[10, 60], [150, 20], [20, 150], [178, 170]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M0-10Q1-1 10 0Q1 1 0 10Q-1 1-10 0Q-1-1 0-10Z" fill="#f3c767"/>`).join('')}</g>` },
  groove: { front: tunes([[20, 40, 0], [174, 34, 1]]) }, wiggle: { front: tunes([[14, 50, 0], [182, 40, 1]]) }, steps: { front: tunes([[8, 40, 0], [186, 48, 2]]) },
  chicken: { front: `<g class="c-feather">${[[18, 150, 20], [182, 160, -30], [30, 186, 60]].map(([x, y, a]) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M-12 0Q0-9 13 0Q0 8-12 0Z" fill="#fffaf2" stroke="#e3c9a8" stroke-width="2"/>`).join('')}</g>` },
  disco: { back: `<g class="c-beams">${[['#f4a3b6', -34], ['#f7dd97', -12], ['#a9c6ea', 12], ['#cfc0ea', 34]].map(([f, a]) => `<path d="M100 -40L84 220H116Z" transform="rotate(${a} 100 -40)" fill="${f}" opacity=".32"/>`).join('')}</g>`, front: `<g class="c-ball">${line('M100 -84V-62', '#a9b4bc', 3)}<circle cx="100" cy="-44" r="19" fill="#c9d2d8" stroke="${INK}" stroke-width="2.6"/>${line('M82-50H118M81-40H119M90-61V-27M100-63V-25M110-61V-27', '#8f98a3', 1.8)}<rect x="91" y="-49" width="8" height="8" fill="#fffdf9"/><rect x="101" y="-39" width="8" height="8" fill="#f7c4cf"/></g>` },
  waltz: { front: held('hang'), over: held('face') + tunes([[14, 30, 0], [182, 26, 1]]) },
  phones: { over: `<g class="c-head">${cans(22, 178, 104, 2)}</g>${tunes([[8, 34, 0], [190, 28, 1], [172, 2, 2]])}` },
  share: { front: `<g class="c-cans">${cans(16, 304, 106, -22)}</g>${tunes([[34, 0, 0], [262, -6, 1], [160, -14, 2]])}` },
  starve: { head: RIVER, back: `<g class="c-pool"><ellipse cx="100" cy="213" rx="82" ry="15" fill="${TEAR}"/><ellipse cx="88" cy="211" rx="50" ry="6" fill="#c9e6f4"/></g>`, front: `<g class="c-plip">${dots([[40, 200], [160, 202], [30, 190], [172, 192]], 4, TEAR)}</g>` },
  starving: { each: RIVER, back: `<g class="c-pool"><ellipse cx="160" cy="213" rx="150" ry="17" fill="${TEAR}"/><ellipse cx="146" cy="211" rx="104" ry="7" fill="#c9e6f4"/></g>`, front: `<g class="c-plip">${dots([[22, 200], [300, 202], [8, 190], [312, 190], [160, 196]], 4, TEAR)}</g>` },
  peek: { front: `<g class="c-bug" style="scale:1.3"><ellipse cx="160" cy="207" rx="10" ry="7.5" fill="#e2585f" stroke="${INK}" stroke-width="2.5"/><circle cx="151" cy="206" r="4" fill="${INK}"/>${line('M161 200V214M149 202L145 197M152 201L151 196', INK, 2)}${dots([[157, 205], [165, 204], [157, 210], [165, 210]], 1.5, INK)}</g>` },
  gaze: { back: `<g><path d="M-44 158Q-52 150-40 146L20 72Q28 66 38 67L284 67Q294 66 302 74L362 146Q372 154 362 160L330 204Q324 210 312 210L8 210Q-4 210-10 204Z" fill="#fbe3e4" stroke="#d98a9a" stroke-width="3.5"/>${line('M-6 176H328M14 96H306M2 126H320M92 70L66 208M160 69V208M228 70L254 208', '#f0b3bf', 7)}</g>`, front: `<g class="c-twinkle">${[[44, 40, 1], [160, 22, 1.3], [276, 42, .9]].map(([x, y, k]) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0-11Q1-1 11 0Q1 1 0 11Q-1 1-11 0Q-1-1 0-11Z" fill="#f8d98a"/>`).join('')}</g>` },
  tickle: { front: ha(30, 40, 0, 'AAA') + ha(4, 84, 1, 'AAA') + ha(60, 14, 2, 'AAA') },
  tickled: { front: ha(292, 40, 0) + ha(318, 84, 1) + ha(262, 14, 2) },
  sneak: { }, shh: { front: line('M150 96q8 4 8 12M160 88q12 7 11 22', '#d98a9a', 3.5) },
  boo: { front: `<g class="c-toot2">${line('M30 40L16 26M22 66L4 62M170 40L184 26M178 66L196 62M100 8V-12', '#f3a03c', 5.5)}</g>` },
  whistle: { front: `<g class="c-up">${line('M150 78V58L164 53V72', '#b9607a', 3)}<ellipse cx="146" cy="78" rx="5" ry="4" fill="#b9607a"/><ellipse cx="160" cy="72" rx="5" ry="4" fill="#b9607a"/></g>` },
  bored: { front: `<g class="c-sigh">${puff(38, 132, .8, '#fffdf9')}${puff(20, 126, .5, '#fffdf9')}</g><g class="c-dots">${dots([[84, 8], [100, 8], [116, 8]], 4.5, '#b9a3a9')}</g>` },
  lap: { front: [[92, 60, 1.2], [64, 84, .8], [118, 38, .9]].map(([x, y, s], i) => `<g class="c-up d${i}">${heart(x, y, s, '#f4a3b6')}</g>`).join('') },
  lapb: { front: [[228, 60, 1.2], [256, 84, .8], [202, 38, .9]].map(([x, y, s], i) => `<g class="c-up d${i}">${heart(x, y, s, '#f4a3b6')}</g>`).join('') },
  backhug: { front: [[62, 40, 1.2], [258, 56, 1.3], [234, 24, .8]].map(([x, y, s], i) => `<g class="c-up d${i}">${heart(x, y, s)}</g>`).join('') },
  carry: { front: held('hang'), over: held('face') }, cradle: { front: held('baby') },
  chop: { R: TOOL.knife }, stir: { R: TOOL.ladle }, whisk: { R: TOOL.whisk, front: dots([[30, 150], [170, 146], [22, 132], [182, 128]], 3, '#fbe7b4').replaceAll('<circle', '<circle class="c-fleck"') }, toss: { }, knead: { },
  salt: { R: TOOL.shaker, front: `<g class="c-salt">${dots([[84, 184], [92, 192], [98, 182], [88, 200], [96, 203]], 2, '#fff')}</g>` },
  taste: { R: TOOL.spoon, front: `<g class="c-spark">${[[34, 62], [168, 54], [26, 120]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M0-10Q1-1 10 0Q1 1 0 10Q-1 1-10 0Q-1-1 0-10Z" fill="#f3c767"/>`).join('')}</g>` },
  sayah: { L: ['', TOOL.spoon], front: [[60, 34, 1], [92, 14, .8], [34, 60, .7]].map(([x, y, s], i) => `<g class="c-up d${i}">${heart(x, y, s)}</g>`).join('') }, feedme: { R: [TOOL.spoon, ''], front: [[262, 34, 1], [230, 14, .8], [288, 60, .7]].map(([x, y, s], i) => `<g class="c-up d${i}">${heart(x, y, s)}</g>`).join('') },
  dine: { R: TOOL.fork }, sticks: { R: TOOL.sticks },
  slurp: { R: TOOL.sticks.replace(/<path d="M-8-19.*$/, ''), head: `<g class="c-noodle">${line('M96 122Q90 148 97 176M100 122Q104 150 99 178M104 122Q112 148 104 176', '#d9a94f', 6)}${line('M96 122Q90 148 97 176M100 122Q104 150 99 178M104 122Q112 148 104 176', '#f7dc96', 3.4)}</g>` },
  cheers: { R: [TOOL.cup, ''], L: ['', TOOL.cup], front: `<g class="c-clink">${line('M160 92V74M142 98L130 84M178 98L190 84', '#f3c767', 5)}</g>` },
  stuffed: { front: [[150, 50, 1]].map(([x, y, s]) => `<g class="c-up">${heart(x, y, s, '#f4a3b6')}</g>`).join('') },
  vomit: { head: `<ellipse class="c-sick" cx="100" cy="114" rx="62" ry="24" fill="#a8c25a" opacity=".45"/><g class="c-spew"><path d="M90 118C92 150 84 178 74 208H128C118 178 109 150 110 118Q100 112 90 118Z" fill="#b9cf52" stroke="#76862e" stroke-width="3"/>${line('M97 126Q98 165 92 200M106 130Q106 168 112 200', '#dbe78f', 3)}${dots([[95, 150], [104, 172], [92, 188]], 3.6, '#e58a4e')}${dots([[103, 142], [98, 180], [112, 194]], 3, '#8fa53a')}</g>`, front: `<g class="c-puddle"><path d="M44 210C46 198 74 202 84 199C104 194 122 202 138 200C158 200 160 214 146 217C120 224 70 224 54 219C46 217 43 214 44 210Z" fill="#b9cf52" stroke="#76862e" stroke-width="3"/>${dots([[70, 210], [126, 211]], 4, '#e58a4e')}${dots([[96, 214], [142, 208]], 3, '#8fa53a')}</g>` },
  map: { front: `<g class="c-toy"><rect x="80" y="142" width="40" height="58" rx="7" fill="#4b4550" ${edge}/><rect x="84" y="148" width="32" height="46" rx="3" fill="#dff0dc"/>${line('M88 190L98 172L108 176L112 152', '#7fb2cf', 5)}${heart(111, 156, .55)}</g>` },
  shy: { front: `<g class="c-up">${heart(152, 44, 1)}</g>` }, cross: { front: `<g class="c-puff">${line('M156 44Q166 34 162 26M168 52Q180 46 180 36', '#d98a9a', 4)}</g>` },
  sing: { R: TOOL.mic, front: tunes([[6, 40, 0], [186, 34, 1]]) }, high: { R: TOOL.mic, front: tunes([[4, 40, 0], [188, 30, 1], [176, 0, 2]]) + `<g class="c-toot2">${line('M30 34L16 20M172 34L186 20M100 2V-14', '#f3a03c', 5)}</g>` },
  candle: { R: TOOL.candle, back: '<circle class="c-glow" cx="150" cy="96" r="80" fill="#ffd98a" opacity=".3"/>' }, puppet: { }, mask: { head: SHEET + SLICE(62) + SLICE(138) }, masked: { head: SHEET }, maskone: { head: SHEET + SLICE(62) },
  pillow: { front: housed('pillow', 52, 142, 96, 71) }, swing: { front: `<g class="c-swung">${housed('pillow', 44, -34, 112, 83)}</g>` }, berry: { R: TOOL.berry }, basket: { front: dated('basket', 60, 138, 80, 71) },
  vape: { R: TOOL.vape }, satay: { R: TOOL.satay }, apam: { R: TOOL.apam }, sandwich: { R: TOOL.sandwich }, kite: { }, bags: { front: bag(38, '#ee8fa6') + bag(162, '#a9c6ea') + bag(24, '#f7dd97') },
  cough: { front: `<g class="c-spray">${puff(40, 128, 1, '#fffdf9')}${puff(20, 118, .7, '#fffdf9')}${puff(160, 126, .9, '#fffdf9')}</g>` },
  hot: { head: `<g class="c-hot"><ellipse cx="54" cy="118" rx="20" ry="15" fill="#f0503c" opacity=".5"/><ellipse cx="146" cy="118" rx="20" ry="15" fill="#f0503c" opacity=".5"/><ellipse cx="100" cy="106" rx="9" ry="7" fill="#f0503c" opacity=".5"/></g>`, front: `<g class="c-spray">${P('M96 136Q84 150 96 162Q92 150 104 148Q112 158 106 166Q124 154 112 136Z', '#f59a3c')}</g><g class="c-plip">${dots([[30, 60], [170, 60], [22, 84], [178, 84]], 4.500, TEAR)}</g>` },
  brolly: { front: `<g class="c-brolly">${line('M160 168V-6', INK, 8) + line('M160 168V-6', '#c98f5a', 4)}<path d="M4 62Q10-14 160-18T316 62Q290 44 264 62Q238 44 212 62Q186 44 160 62Q134 44 108 62Q82 44 56 62Q30 44 4 62Z" fill="#f4a3b6" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/><path d="M108 62Q112 4 160-18Q208 4 212 62Q186 44 160 62Q134 44 108 62Z" fill="#fde0e7"/><path d="M4 62Q10-14 160-18T316 62" fill="none" stroke="${INK}" stroke-width="3.500"/></g><circle cx="156" cy="152" r="9" fill="#skin" stroke="${INK}" stroke-width="2"/><circle cx="165" cy="162" r="9" fill="#skin1" stroke="${INK}" stroke-width="2"/>` },
  cocoa: { front: `<path d="M6 216Q-2 160 60 152Q160 138 262 152Q324 160 314 216Q160 234 6 216Z" fill="#f7cdd6" stroke="${INK}" stroke-width="3"/>${[[50, 176], [104, 196], [160, 172], [214, 196], [270, 176]].map(([x, y]) => heart(x, y, 1, '#fff6f2')).join('')}${[88, 232].map((x, i) => `<g transform="translate(${x} 150)"><rect x="-15" y="-16" width="30" height="30" rx="7" fill="${i ? '#a9c6ea' : '#fbe3a8'}" ${edge}/><path d="M15-9q12 0 12 8t-12 8" fill="none" stroke="${INK}" stroke-width="3"/><ellipse cx="0" cy="-15" rx="13" ry="4" fill="#8a5a3a"/>${dots([[-5, -16], [3, -15]], 3, '#fffdf9')}<g class="c-up d${i}">${line('M-4-24q-5-7 0-12t0-12M6-24q-5-7 0-12', '#ffffffcc', 3)}</g></g>`).join('')}` },
  fart: { front: `<g class="c-gas">${puff(150, 196, 1.3)}${puff(176, 184, .9, '#dbe29a')}${puff(172, 206, .8)}</g>${line('M138 184L150 178M140 196H152', '#7f8a3a', 3).replace('<path', '<path class="c-toot"')}` },
  burp: { front: `<g class="c-belch">${puff(150, 104, 1.2)}${puff(178, 86, .8, '#dbe29a')}${puff(182, 116, .6)}</g><g class="c-ring">${line('M128 100Q138 116 128 132M140 94Q154 116 140 138', '#b9607a', 4)}</g>` },
  toilet: { front: `<g stroke="${INK}" stroke-width="3"><path d="M50 172H150C152 196 134 204 128 206V218H72V206C66 204 48 196 50 172Z" fill="#fffdf9"/><path d="M44 166H156Q160 172 156 178H44Q40 172 44 166Z" fill="#f3e6e2"/><g><path d="M168 172H190V210Q179 214 168 210Z" fill="#fffdf9"/><ellipse cx="179" cy="172" rx="11" ry="6" fill="#fffdf9"/><ellipse cx="179" cy="172" rx="4" ry="2.2" fill="#d9c3bb"/></g></g><g class="c-stink">${line('M30 160Q22 150 30 140T30 120', '#a9b45a', 4)}${line('M16 166Q8 156 16 146T16 128', '#a9b45a', 4)}</g>`, head: `<g class="c-sweat">${drop(50, 62)}${drop(150, 58)}</g><path d="M36 100Q100 150 164 100Q160 136 100 141T36 100Z" fill="#e2453c" opacity=".16"/>` },
  achoo: { head: `<g class="c-snot"><path d="M97 107C88 126 62 148 52 176C46 192 66 194 70 178C76 156 98 134 105 108Z" fill="#c3d768" stroke="#7f8f35" stroke-width="2.6"/>${line('M95 122Q74 144 62 170', '#e6f0a6', 3)}</g>`, front: `<g class="c-spray">${dots([[34, 128], [22, 150], [40, 158], [14, 172], [30, 186], [48, 142]], 3.6, '#a9d3ea')}</g>` },
  rage: { head: `<path class="c-hot" d="${HEAD}" fill="#e2453c" opacity=".4"/>`, front: `<g class="c-steam">${puff(24, 62, 1, '#fffdf9')}${puff(178, 62, 1, '#fffdf9')}</g><g class="c-fire"><path d="M76 24C68 6 82 0 80-16C94-8 94 0 98 4C100-6 106-12 104-20C122-10 126 8 120 24C110 32 86 32 76 24Z" fill="#f08a3c" stroke="#b8481f" stroke-width="3"/><path d="M88 24C84 14 92 10 92 2C102 8 110 14 108 24Q98 30 88 24Z" fill="#f8d15c"/></g>` },
  smooch: { front: `${[132, -12].map((x, i) => `<g transform="translate(${x} 0)"><g class="c-lips l${i}">${MOUTH.lips()}</g></g>`).join('')}<g class="c-burst">${[[158, 44, 2.6], [118, 20, 1.3], [200, 18, 1.4], [92, 44, .9], [226, 46, .9], [158, 2, 1.1]].map(([x, y, s], i) => heart(x, y, s, i % 2 ? '#f4a3b6' : '#ee7d98')).join('')}</g>${line('M146 108L136 100M178 108L188 100M162 96V84', '#d98a9a', 4).replace('<path', '<path class="c-suck"')}` },
  stinky: { front: `<g class="c-gas2">${puff(168, 188, 1.5)}${puff(134, 160, 1.2, '#dbe29a')}${puff(110, 128, 1)}</g><g class="c-fly2">${dots([[126, 56], [70, 34], [150, 84]], 3, '#4d4347')}</g>` },
  bonk: { front: `<g class="c-swing"><path d="M125 149L158 96" stroke="${INK}" stroke-width="17"/><path d="M125 149L158 96" stroke="#sleeve" stroke-width="13"/><g transform="translate(168 72) rotate(38)"><path d="M-14 26C-20 4-18-26 0-34C18-26 20 4 14 26Q0 34-14 26Z" fill="#f4a3b6" stroke="${INK}" stroke-width="3"/><path d="M-17 0Q0-14 17 0Q18-22 0-34Q-18-22-17 0Z" fill="#d9738f" stroke="${INK}" stroke-width="3"/></g></g><g class="c-star">${[[196, 22], [252, 14], [224, -4]].map(([x, y]) => `<path transform="translate(${x} ${y}) scale(1.4)" d="M0-10Q1-1 10 0Q1 1 0 10Q-1 1-10 0Q-1-1 0-10Z" fill="#f3c767" stroke="#b98a2e"/>`).join('')}<ellipse cx="224" cy="26" rx="17" ry="12" fill="#f2a0a0" stroke="${INK}" stroke-width="3"/></g>` },
  yawn: { head: `<g class="c-tear">${drop(162, 106)}</g>` },
  guitar: { front: `<g class="c-gtr"><g transform="rotate(-20 100 172)"><path d="M118 167H176" stroke="${INK}" stroke-width="13"/><path d="M118 167H176" stroke="#a87c5d" stroke-width="7.5"/><rect x="172" y="158" width="17" height="18" rx="4" fill="#a87c5d" stroke="${INK}" stroke-width="3"/><g stroke="${INK}" stroke-width="6"><ellipse cx="94" cy="168" rx="23" ry="21"/><ellipse cx="119" cy="167" rx="16" ry="15"/></g><ellipse cx="94" cy="168" rx="23" ry="21" fill="#e58ba0"/><ellipse cx="119" cy="167" rx="16" ry="15" fill="#e58ba0"/><circle cx="107" cy="167" r="7" fill="#7d2b3d"/>${line('M82 165H172M82 170H172', '#fff6ec', 1.4)}</g></g>${[[24, 60, 0], [172, 50, 1]].map(([x, y, i]) => `<g class="c-up d${i}">${line(`M${x} ${y}V${y - 20}L${x + 12} ${y - 24}V${y - 5}`, '#b9607a', 3)}<ellipse cx="${x - 4}" cy="${y}" rx="5" ry="4" fill="#b9607a"/><ellipse cx="${x + 8}" cy="${y - 4}" rx="5" ry="4" fill="#b9607a"/></g>`).join('')}` },
  hula: { back: `<g class="c-hoop">${line('M26 178A74 17 0 0 1 174 178', INK, 11) + line('M26 178A74 17 0 0 1 174 178', '#cfa0dd', 6)}</g>`, front: `<g class="c-hoop">${line('M26 178A74 17 0 0 0 174 178', INK, 11) + line('M26 178A74 17 0 0 0 174 178', '#e6b9ee', 6)}</g>` },
  gasp: { front: `<g class="c-toot2">${line('M30 40L18 28M22 62L6 58M170 40L182 28M178 62L194 58M100 8V-10', '#d9485a', 5)}</g>` },
  spin: { front: [[60, 30, 1], [160, 0, 1.5], [262, 30, 1]].map(([x, y, s], i) => `<g class="c-up d${i}">${heart(x, y, s)}</g>`).join('') },
  five: { front: `<g class="c-clap">${line('M160 78V54M138 86L120 70M182 86L200 70M134 106H112M186 106H208', '#f3c767', 5)}<path transform="translate(160 104) scale(1.9)" d="M0-10Q1-1 10 0Q1 1 0 10Q-1 1-10 0Q-1-1 0-10Z" fill="#f8d98a" stroke="#d9a63f"/></g>` },
  piggy: { front: [[40, 90, 0], [280, 80, 1]].map(([x, y, i]) => `<g class="c-up d${i}">${heart(x, y, 1.3)}</g>`).join('') },
  pat: { front: [[40, 60, .9], [74, 30, 1.2], [20, 100, .8]].map(([x, y, s], i) => `<g class="c-up d${i}">${heart(x, y, s, '#f4a3b6')}</g>`).join('') },
  nap: { front: ['z', 'z', 'Z'].map((z, i) => `<text class="c-up d${i}" x="${150 + i * 10}" y="${42 - i * 14}" font-size="${20 + i * 6}" fill="#8f83c4">${z}</text>`).join('') },
  snack: { front: `<g class="c-pop2">${dots([[86, 146], [94, 141], [103, 144], [111, 141], [116, 147], [99, 137]], 5.5, '#fdf0c8')}${dots([[90, 142], [107, 140], [114, 145]], 2, '#f0d08a')}<path d="M78 148H122L116 190Q100 195 84 190Z" fill="#fffdf9" stroke="${INK}" stroke-width="3"/><path d="M87 149L91 191M100 149V193M113 149L109 191" stroke="#e58ba0" stroke-width="6"/></g>` },
  give: { front: `<g class="c-toy"><path d="M82 160L100 151L118 160V183L100 192L82 183Z" fill="#c4e6f5" stroke="#7fb2cf" stroke-width="3" stroke-linejoin="round"/><path d="M82 160L100 168L118 160M100 168V192" fill="none" stroke="#fff" stroke-width="2.6"/></g>` },
  note: { front: `<g class="c-toy"><rect x="74" y="154" width="52" height="36" rx="4" fill="#fffdf9" stroke="#b9607a" stroke-width="3"/><path d="M75 157L100 175L125 157" fill="none" stroke="#b9607a" stroke-width="2.6" stroke-linejoin="round"/><path d="M100 183C92 177 91 173 93.500 170.500C96 168 99 169.500 100 172C101 169.500 104 168 106.500 170.500C109 173 108 177 100 183Z" fill="#ee7d98"/></g>` },
  bil: { head: `<g class="c-vein">${line('M140 44Q146 50 140 56M156 44Q150 50 156 56M142 42Q148 48 154 42M142 58Q148 52 154 58', '#d9485a', 3.4)}</g>` },
  love: { front: `<g class="c-big">${heart(100, 166, 2.9)}</g>${[[50, 60, .9], [156, 54, 1.1], [164, 96, .7]].map(([x, y, s], i) => `<g class="c-up d${i}">${heart(x, y, s, '#f4a3b6')}</g>`).join('')}` },
  blow: { front: `<g class="c-fly">${heart(142, 108, 1.5)}</g><g class="c-fly d1">${heart(142, 108, 1, '#f4a3b6')}</g>` },
  jump: { front: `<g class="c-spark">${[[30, 60], [172, 52], [22, 128], [180, 124]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M0-10Q1-1 10 0Q1 1 0 10Q-1 1-10 0Q-1-1 0-10Z" fill="#f3c767"/>`).join('')}</g>` },
  laugh: { head: `<g class="c-tear">${P('M40 100Q30 108 36 113Q43 114 40 100Z', '#a9d3ea')}${P('M160 100Q170 108 164 113Q157 114 160 100Z', '#a9d3ea')}</g>` },
  boba: { front: `<g class="c-cup"><path d="M104 118L100 150" stroke="${INK}" stroke-width="8"/><path d="M104 118L100 150" stroke="#f4a3b6" stroke-width="4.5"/><g class="c-pearl"><circle cx="101" cy="146" r="2.4" fill="#4d3530"/></g><path d="M80 146H120L115 190Q100 195 85 190Z" fill="#ecd0b0" stroke="${INK}" stroke-width="3"/>${dots([[91, 184], [99, 187], [107, 184], [95, 177], [104, 178]], 3.2, '#4d3530')}<path d="M77 146H123" stroke="${INK}" stroke-width="5"/></g>` },
  plush: { front: `<g class="c-toy"><g stroke="${INK}" stroke-width="3"><ellipse cx="86" cy="197" rx="9" ry="13" fill="#b9652f"/><ellipse cx="114" cy="197" rx="9" ry="13" fill="#b9652f"/><ellipse cx="100" cy="184" rx="21" ry="18" fill="#b9652f"/><circle cx="76" cy="160" r="8" fill="#eab88c"/><circle cx="124" cy="160" r="8" fill="#eab88c"/><ellipse cx="100" cy="160" rx="24" ry="20" fill="#b9652f"/></g><path d="M100 154C93 146 81 150 83 161C85 172 93 175 100 175S115 172 117 161C119 150 107 146 100 154Z" fill="#f3cda4"/>${dots([[93, 161], [107, 161]], 2.3, '#3a2b30')}${line('M96 167Q100 171 104 167', INK, 2)}</g>` },
  sleepy: { front: ['z', 'z', 'Z'].map((z, i) => `<text class="c-up d${i}" x="${150 + i * 10}" y="${62 - i * 14}" font-size="${20 + i * 6}" fill="#8f83c4">${z}</text>`).join('') },
  cry: { head: [[60, 0], [140, 1]].map(([x, i]) => `<g class="c-drop d${i}">${P(`M${x} 113Q${x - 7} 124 ${x} 127Q${x + 7} 124 ${x} 113Z`, '#9ccbe6')}</g>`).join('') },
  pout: { front: `<g class="c-puff">${line('M156 44Q166 34 162 26M168 52Q180 46 180 36', '#d98a9a', 4)}</g>` },
  hug: { front: [[150, 26, 1.7], [112, 34, 1], [190, 36, 1.1]].map(([x, y, s], i) => `<g class="c-up d${i}">${heart(x, y, s)}</g>`).join('') },
  kiss: { front: `<g class="c-pop">${heart(146, 34, 1.9)}${heart(120, 22, .9, '#f4a3b6')}${heart(172, 20, 1, '#f4a3b6')}</g>` },
  dance: { front: [[36, 50, 0], [262, 44, 1], [150, 26, 2]].map(([x, y, i]) => `<g class="c-up d${i}">${line(`M${x} ${y}V${y - 20}L${x + 12} ${y - 24}V${y - 5}`, '#b9607a', 3)}<ellipse cx="${x - 4}" cy="${y}" rx="5" ry="4" fill="#b9607a"/><ellipse cx="${x + 8}" cy="${y - 4}" rx="5" ry="4" fill="#b9607a"/></g>`).join('') },
  lean: { front: [[60, 0], [150, 1], [236, 2]].map(([x, i]) => `<g class="c-fall d${i}">${P(`M${x} 20Q${x + 12} 14 ${x + 14} 26Q${x + 4} 32 ${x} 20Z`, i % 2 ? '#fbd3dc' : '#f4a3b6')}</g>`).join('') },
};

function person(p, pose, i, two, size = 0) {
  const look = POSES[pose], { eyes: e, mouth: m } = two && i === 0 && look.first ? { ...look, ...look.first } : look, T = TOPS[p.top], frock = !!T.dress;
  const skin = SKINS[p.skin], H = HAIRCOLOURS[p.hairColour], c = TOPCOLOURS[p.topColour], d = p.topColour === 'white' ? '#d9c3bb' : dark(c), hijab = p.hair === 'hijab', lip = LIPS[p.lips], hair = HAIR[p.hair](p.hair === 'fluffy' ? p.len : ENDS[p.len]), o = `stroke="${INK}" stroke-width="1.8"`;
  const bottom = frock || p.bottom === 'auto' || size > 0 ? '' : BOTTOM[p.bottom]?.() ?? '', leg = frock || bottom ? skin : p.bottom === 'jeans' || p.topColour === 'black' || p.topColour === 'charcoal' ? '#8b98ad' : '#5b5964';
  const pr = PROPS[pose] ?? {}, [sh, w, out] = BUILD[size], thin = size === -2, shade = dark(skin, .84), k = Math.min(1.5, sh / 21), shine = light(H, p.hairColour === 'ink' ? .13 : .2);
  const L = 100 - sh, R = 100 + sh, neck = `Q100 ${T.straps ? 141 : 147} ${L} 138Z`;
  // A round one is too big for its top, so the tummy peeks out. A dress just gets wider.
  const shape = frock ? `M${L} 138C${98 - w} 152 ${92 - w} 176 ${88 - w} 196Q100 206 ${112 + w} 196C${108 + w} 176 ${102 + w} 152 ${R} 138${neck}`
    : size > 0 ? `M${L} 138C${100 - w * 1.1} 146 ${100 - w * 1.2} 178 ${100 - w * .99} 183Q100 170 ${100 + w * .99} 183C${100 + w * 1.2} 178 ${100 + w * 1.1} 146 ${R} 138${neck}` : `M${L} 138C${99 - w} 150 ${99 - w} 172 ${100 - w} 190Q100 196 ${100 + w} 190C${101 + w} 172 ${101 + w} 150 ${R} 138${neck}`;
  const tummy = size > 0 && !frock ? P(`M${L} 138C${100 - w * 1.1} 146 ${100 - w * 1.2} 200 ${100 - w * .55} 206Q100 211 ${100 + w * .55} 206C${100 + w * 1.2} 200 ${100 + w * 1.1} 146 ${R} 138Z`, skin) : '';
  const leg_ = side => `<g class="c-leg${side}"><g${side === 'R' ? ' transform="translate(200 0) scale(-1 1)"' : ''}><path d="${thin ? 'M86 184H93V207H86Z' : 'M82 182H97.5V206H82Z'}" fill="${leg}"/>${SHOE[p.shoes]}</g></g>`;
  const wide = x => k === 1 ? x : `<g transform="translate(${100 - 100 * k} 0) scale(${k} 1)">${x}</g>`, holds = h => Array.isArray(h) ? h[i] : h, L_ = arm('L', T.arms ?? c, skin, T.sleeve, size, holds(pr.L)), chub = size > 1 ? 84 : 76;
  const gaunt = !thin ? '' : `<path d="M37 108Q56 112 61 138Q44 129 37 108ZM163 108Q144 112 139 138Q156 129 163 108Z" fill="${shade}"/>`;
  const glass = p.glasses === 'none' ? '' : `<g fill="#ffffff14" stroke="${INK}" stroke-width="2.6">${p.glasses === 'round' ? '<circle cx="61" cy="98" r="26"/><circle cx="139" cy="98" r="26"/>' : '<rect x="35" y="76" width="52" height="43" rx="10"/><rect x="113" y="76" width="52" height="43" rx="10"/>'}<path d="M87 97Q100 90 113 97" fill="none"/></g>`;
  const hairy = { none: dots(FRECKLES, .75, dark(skin, .62)), freckles: dots([...FRECKLES, [58, 126], [67, 120], [60, 130], [133, 120], [142, 126], [140, 130], [90, 109], [110, 109]], 1.15, dark(skin, .6)), beard: `<path d="M35 104C38 134 70 143 100 143S162 134 165 104C158 124 134 124 118 116Q100 110 82 116C66 124 42 124 35 104Z" fill="${H}" opacity=".85"/>`, moustache: P('M100 114C94 110 85 111 82 117C89 120 96 118 100 116C104 118 111 120 118 117C115 111 106 110 100 114Z', H) }[p.face];
  return `<g class="c-who w${i} s${size}"${size ? ` style="--aL:${100 - out}px;--aR:${100 + out}px"` : ''}><g class="c-all"><g class="c-head">${hair.top ? P(hair.top, H) : ''}${hair.back.split('|').map(b => P(b, H, `stroke="${H}" stroke-width="2" stroke-linejoin="round"`)).join('')}${hair.tail ? line(hair.tail, shine, 3) : ''}</g>
<g ${o} stroke-linejoin="round">${leg_('L')}${leg_('R')}${tummy}${P('M93 136H107V146H93Z', skin, 'stroke="none"')}<path d="${shape}" fill="${c}"/></g>${T.straps ? P(`M${L + 1} 137Q100 134 ${R - 1} 137L${R - 1} 146Q100 151 ${L + 1} 146Z`, skin) + line(`M${L + 4} 137V147M${R - 4} 137V147`, c, 3) : ''}
${tummy ? line(`M97 ${size > 1 ? 193 : 190}Q100 197 103 ${size > 1 ? 193 : 190}`, shade, 3) : ''}${wide(PRINT[p.print](frock ? 'dress' : 'top', c) + (DETAIL[p.top]?.(c, d) ?? ''))}${bottom}${thin ? line('M91 161Q100 165 109 161M91 169Q100 173 109 169M92 177Q100 181 108 177', d, 2) : ''}${NECK[p.neck]}
${L_}<g class="c-head">${hijab ? '' : `<g fill="${skin}" ${o}><ellipse cx="29" cy="105" rx="9.5" ry="11.5"/><ellipse cx="171" cy="105" rx="9.5" ry="11.5"/></g>${line('M25 107Q28 101 33 103M175 107Q172 101 167 103', INK, 1.2)}${EARS[p.ears]}`}${size > 0 ? `<ellipse cx="100" cy="121" rx="${chub}" ry="${size > 1 ? 27 : 23}" fill="${skin}" ${o}/>` : ''}${P(HEAD, skin, o)}${size > 0 ? `<ellipse cx="100" cy="121" rx="${chub - 1.2}" ry="${size > 1 ? 25.8 : 21.8}" fill="${skin}"/>${line('M84 141Q100 147 116 141', shade, 2.4)}` : ''}
<g class="c-face">${gaunt}${blush(size, thin)}${hairy}${line('M96.5 112.5Q100 107.5 103.5 112.5', dark(skin, .55), 1.4)}${eyes(e, p.eyes, skin)}<g class="c-mouth">${MOUTH[m](lip)}</g>${glass}</g>${pr.each ?? (two ? '' : pr.head ?? '')}${P(hair.front, H, `fill-rule="evenodd" stroke="${H}" stroke-width="1.6" stroke-linejoin="round"`)}${line(hair.pencil, shine, 3)}${hair.over ? P(hair.over, H, `stroke="${light(H, .18)}" stroke-width="1.4"`) + hair.ties.map(([x, y]) => tie(x, y, .6, '#f6b3c4')).join('') : ''}${hijab ? P('M58 144Q100 164 142 144Q146 164 124 169Q100 175 76 169Q54 164 58 144Z', H, o) : ''}${EXTRA[p.extra](H)}</g>
${!two && HELD.includes(pose) ? pr.front : ''}${L_.replace('c-armL', 'c-armL c-over')}${arm('R', T.arms ?? c, skin, T.sleeve, size, holds(pr.R))}${two ? '' : pr.over ?? ''}</g></g>`;
}
// who: 0, 1, or 2 for both of them together. Spot's poses are always her. sizes: how well fed each of them is.
export function chibi(pose, who, us, caption, sizes = [0, 0]) {
  if (!Object.hasOwn(POSES, pose)) pose = 'wave';
  if (POSES[pose].cat) return spot(pose, esc(caption ?? POSES[pose].say));
  const two = !!POSES[pose].two, said = !!POSES[pose].bubble, W = two ? 322 : said ? 300 : 200, words = caption ?? POSES[pose].say, held = HELD.includes(pose);
  const one = i => `<g transform="translate(${i ? 132 : -12} 0)">${person(us[i], pose, i, true, sizes[i])}</g>`;
  const body = two ? `<g class="c-both">${POSES[pose].swap ? one(0) + one(1) : one(1) + one(0)}${pose === 'spin' ? `<g class="c-near">${one(1)}</g>` : ['five', 'lap', 'backhug', 'sayah', 'cheers'].includes(pose) ? `<g class="c-hand">${one(1)}</g>` : pose === 'lapb' ? `<g class="c-hand">${one(0)}</g>` : ''}</g>` : // spinning, he goes behind her and then in front, so he is drawn twice. For a high five it is only his hand, and for a cuddle only the arms that go over the other one
    person(us[who === 1 ? 1 : 0], pose, who === 1 ? 1 : 0, false, sizes[who === 1 ? 1 : 0]);
  const T = TOPS[us[0].top], sleeve = T.sleeve === 'full' ? T.arms ?? TOPCOLOURS[us[0].topColour] : SKINS[us[0].skin]; // Lara's arm, when a prop has to draw it
  // Two of them are drawn a touch smaller, so their hair stays inside the picture when they move.
  const type = Math.min(34, (W - 16) / Math.max(1, words.length) * 1.9);
  return `<svg class="chibi p-${pose}" viewBox="0 -22 ${W} 276" role="img" aria-label="${esc(words || pose)}" stroke-linecap="round">${two ? '<g transform="translate(9.6 12.7) scale(.94)">' : ''}${PROPS[pose]?.back ?? ''}${body}${held ? '' : (PROPS[pose]?.front ?? '').replaceAll('#sleeve', sleeve).replaceAll('#skin1', SKINS[us[1].skin]).replaceAll('#skin', SKINS[us[0].skin])}${two ? '</g>' : ''}${said && words ? `<g class="c-bubble"><path d="M180 92L166 116L200 104Q226 116 254 104Q292 92 288 56T236 10T176 44Q168 74 180 92Z" fill="#fffdf9" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><text x="231" y="${(61 + Math.min(58, 170 / words.length) * .28).toFixed(1)}" style="font-size:${Math.min(58, 170 / words.length).toFixed(1)}px;fill:#5f474d">${esc(words)}</text></g>` : ''}${words && !said ? `<text class="c-say" x="${W / 2}" y="246" font-size="${type.toFixed(1)}">${esc(words)}</text>` : ''}</svg>`;
}
