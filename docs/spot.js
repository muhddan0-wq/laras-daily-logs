// Spot, a very fat black cat. The same rig as the two of them in chibi.js: a pose is a body, a face and some CSS (spot.css).
// Her fur is painted in pieces by tools/spot.html. The ground is at y 160. Purple collar, green bell, stripes on the forehead: she is a real cat.
const INK = '#120c0f', PALE = '#cfc5cc';
// Where each painted piece sits: x, y, width, height. tools/spot.html paints to these sizes.
export const PART = {
  head: [-70, -62, 140, 106], collar: [-44, 22, 88, 44], eye: [-15, -15, 30, 30], lid: [-20, -20, 40, 28],
  sit: [0, 44, 222, 126], slump: [2, 58, 216, 116], dome: [2, 56, 222, 114], back: [26, 36, 200, 136], curl: [6, 58, 218, 116], walk: [8, 48, 192, 118],
  paws: [72, 140, 76, 30], slumpfront: [28, 82, 164, 92], leg: [-16, 116, 38, 52], reach: [-4, 130, 108, 44], hindside: [166, 134, 72, 42], hinda: [160, 24, 64, 94], hindb: [134, 12, 62, 104], curled: [50, 46, 92, 76],
  tailsit: [158, 82, 92, 92], tailup: [4, 16, 56, 110], tailback: [176, 94, 88, 78], tailflop: [180, 88, 82, 82], tailwrap: [64, 116, 164, 64],
};
const url = n => new URL(`art/spot/${n}.webp`, import.meta.url).href;
// Kept ready in memory, so she never blinks out for a moment when she changes pose.
export const ready = Object.keys(PART).map(n => Object.assign(new Image(), { src: url(n) }));
const pic = n => { const [x, y, w, h] = PART[n]; return `<image href="${url(n)}" x="${x}" y="${y}" width="${w}" height="${h}"/>`; };
const line = (d, c = INK, w = 3) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const tail = n => `<g class="s-tail">${pic('tail' + n)}</g>`, leg = x => `<g transform="translate(${x} 0)">${pic('leg')}</g>`;
const pupil = (x, y, a, b) => `<g class="s-look"><ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#0d0809"/><circle cx="${x - 2.6}" cy="${y - 3.6}" r="2.5" fill="#fff"/><circle cx="${x + 2.6}" cy="${y + 3.4}" r="1.1" fill="#fff" opacity=".7"/></g>`;
const at = (x, s) => `<g transform="translate(${x} 0)">${s}</g>`;
const EYE = {
  open: x => at(x, pic('eye')) + pupil(x, 1, 6.6, 7.8),
  flat: x => at(x, pic('eye')) + pupil(x, 2.5, 4, 7) + `<g transform="translate(${x} 0) scale(${x < 0 ? 1 : -1} 1)">${pic('lid')}</g>`,
  shut: x => line(`M${x - 9} 1Q${x} 8.5 ${x + 9} 1`, PALE, 2), happy: x => line(`M${x - 9} 5Q${x} -6 ${x + 9} 5`, PALE, 2),
};
const MOUTH = {
  smile: line('M0 13V17Q-4 22 -10 19M0 17Q4 22 10 19', INK, 1.8), flat: line('M0 13V18M-10 23Q0 16 10 23', INK, 1.8),
  yip: line('M0 13V16', INK, 1.8) + `<g class="s-yip"><ellipse cx="0" cy="22" rx="7.5" ry="8.5" fill="#5a1f2b"/><ellipse cx="0" cy="26" rx="5" ry="4" fill="#d9788a"/></g>`,
  lick: line('M0 13V17Q-4 22 -10 19M0 17Q4 22 10 19', INK, 1.8) + `<path class="s-tongue" d="M-5 19Q-6 32 0 32T5 19Z" fill="#df7f92"/>`,
};
// Her head is small for her body, like in the paintings.
const head = (x, y, eyes, mouth, r = 0, collar = true) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(.9)">${collar ? `<g class="s-bell">${pic('collar')}</g>` : ''}<g class="s-head">${pic('head')}<g class="s-eyes">${EYE[eyes](-21) + EYE[eyes](21)}</g>${MOUTH[mouth]}</g></g>`;
const zed = ['z', 'z', 'Z'].map((z, i) => `<text class="s-up d${i}" x="${178 + i * 11}" y="${62 - i * 15}" font-size="${20 + i * 7}" fill="#8f83c4">${z}</text>`).join('');
const heart = (x, y, s, i) => `<g class="s-up d${i}"><path transform="translate(${x} ${y}) scale(${s})" d="M0 9C-13 0-12-9-6-10C-3-10.5-1-9 0-6C1-9 3-10.5 6-10C12-9 13 0 0 9Z" fill="#ee7d98"/></g>`;
const ice = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14-10L0-16L14-10V8L0 15L-14 8Z" fill="#c4e6f5" stroke="#7fb2cf" stroke-width="2.5" stroke-linejoin="round"/><path d="M-14-10L0-4L14-10M0-4V15" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/></g>`;
const slumped = eyes => tail('sit') + `<g class="s-belly">${pic('slump')}</g>` + pic('slumpfront') + head(110, 62, eyes, 'smile', eyes === 'shut' ? 9 : 0);
const onBack = (eyes, mouth) => tail('back') + `<g class="s-hind">${pic('hinda')}</g><g class="s-belly">${pic('back')}</g><g class="s-hind b">${pic('hindb')}</g>` + head(50, 122, eyes, mouth, -24) + `<g class="s-paws">${pic('curled')}</g>`;
const seated = (eyes, mouth) => tail('sit') + `<g class="s-body">${pic('sit')}</g>` + pic('paws') + head(110, 60, eyes, mouth);
const loaf = (eyes, mouth) => `<g class="s-body">${pic('dome')}</g><g class="s-tail wrap">${pic('tailwrap')}</g><g class="s-body">${head(84, 92, eyes, mouth)}</g>`;
// `cat` puts them in Spot's own drawer, `out` keeps them out of it.
export const CATS = {
  catsit: { say: 'Spot', draw: () => seated('open', 'smile') },
  catmeh: { say: 'whatever', draw: () => seated('flat', 'flat') },
  catmew: { say: 'mrrp!', draw: () => seated('open', 'yip') },
  catyip: { say: 'yip! yip!', draw: () => seated('open', 'yip') + `<g class="s-want"><circle cx="172" cy="42" r="4" fill="#fffdf9"/><circle cx="184" cy="28" r="6" fill="#fffdf9"/><ellipse cx="214" cy="2" rx="32" ry="25" fill="#fffdf9" stroke="#cdbcb6" stroke-width="2"/>${ice(214, 2)}</g>` },
  catice: { say: 'crunch crunch', draw: () => tail('sit') + pic('dome') + head(110, 84, 'happy', 'lick') + ice(110, 144, 1.15) + pic('paws') },
  catflop: { say: 'hm.', draw: () => tail('flop') + pic('hindside') + pic('dome') + pic('reach') + head(80, 90, 'flat', 'flat', -4) },
  catroll: { say: 'wheee', draw: () => `<g class="s-rock">${onBack('happy', 'smile')}</g>` },
  catrub: { say: 'prrrrr', draw: () => onBack('happy', 'smile') + heart(120, 40, 1.3, 0) + heart(156, 30, 1, 1) + heart(92, 34, .9, 2) },
  catloaf: { say: '', draw: () => loaf('shut', 'smile') + zed },
  catbelly: { say: '', draw: () => onBack('shut', 'smile') + zed },
  catcurl: { say: '', draw: () => `<g class="s-body">${pic('curl')}</g>` + head(78, 118, 'shut', 'smile', -10, false) + `<g class="s-tail wrap">${pic('tailwrap')}</g>` + zed },
  catslump: { say: '', draw: () => slumped('shut') + zed },
  catwatch: { say: '', out: true, draw: () => slumped('open') },
  catperch: { say: '', out: true, draw: () => loaf('flat', 'flat') },
  cateat: { say: 'nom nom', out: true, draw: () => seated('happy', 'lick') },
  catwalk: { say: '', out: true, draw: () => `<g class="s-tail up">${pic('tailup')}</g><g class="s-l2">${leg(64)}</g><g class="s-l1">${leg(146)}</g><g class="s-body">${pic('walk')}</g><g class="s-l1">${leg(48)}</g><g class="s-l2">${leg(126)}</g>` + head(166, 80, 'open', 'smile') },
};
for (const c of Object.values(CATS)) c.cat = true;
// `words` has already been made safe by chibi().
export const spot = (pose, words) => `<svg class="chibi spot k-${pose}" viewBox="0 -30 250 230" role="img" aria-label="Spot${words && words !== 'Spot' ? ': ' + words : ''}" stroke-linecap="round">${CATS[pose].draw()}${words ? `<text class="c-say" x="116" y="192">${words}</text>` : ''}</svg>`;
