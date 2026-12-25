// Spot, a very fat black cat. The same rig as the two of them in chibi.js: a pose is a body, a face and some CSS (spot.css).
// Her fur is painted in pieces by tools/spot.html. The ground is at y 160. Purple collar, green bell, stripes on the forehead: she is a real cat.
const INK = '#120c0f', PALE = '#cfc5cc';
// Where each painted piece sits: x, y, width, height. tools/spot.html paints to these sizes.
export const PART = {
  head: [-70, -62, 140, 106], collar: [-44, 22, 88, 44], eye: [-15, -15, 30, 30], lid: [-20, -20, 40, 28],
  sit: [0, 44, 222, 126], slump: [2, 58, 216, 116], dome: [2, 56, 222, 114], back: [26, 36, 200, 136], curl: [6, 58, 218, 116], walk: [8, 48, 192, 118],
  paws: [72, 140, 76, 30], slumpfront: [28, 82, 164, 92], leg: [-16, 116, 38, 52], reach: [-4, 130, 108, 44], hindside: [166, 134, 72, 42], hinda: [160, 24, 64, 94], hindb: [134, 12, 62, 104], curled: [50, 46, 92, 76],
  tailsit: [158, 82, 92, 92], tailup: [4, 16, 56, 110], tailback: [176, 94, 88, 78], tailflop: [180, 88, 82, 82], tailwrap: [64, 116, 164, 64],
  // hanging from somebody's arms, with her armpits at 0, 0
  hang: [-78, -14, 156, 134], hangarm: [-6, -14, 62, 34], hangleg: [-16, -10, 36, 54], tailhang: [-14, -4, 40, 78],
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
  wild: x => at(x, pic('eye')) + pupil(x, .5, 9, 9.4), // no thoughts, only speed
  silly: x => at(x, pic('eye')) + pupil(x + (x < 0 ? -4 : 3), x < 0 ? -2.5 : 5, 4.4, 5), // one eye up, one eye down
  shut: x => line(`M${x - 9} 1Q${x} 8.5 ${x + 9} 1`, PALE, 2), happy: x => line(`M${x - 9} 5Q${x} -6 ${x + 9} 5`, PALE, 2),
};
const MOUTH = {
  smile: line('M0 13V17Q-4 22 -10 19M0 17Q4 22 10 19', INK, 1.8), flat: line('M0 13V18M-10 23Q0 16 10 23', INK, 1.8),
  yip: line('M0 13V16', INK, 1.8) + `<g class="s-yip"><ellipse cx="0" cy="22" rx="7.5" ry="8.5" fill="#5a1f2b"/><ellipse cx="0" cy="26" rx="5" ry="4" fill="#d9788a"/></g>`,
  blep: line('M0 13V17Q-5 21 -11 18M0 17Q5 21 11 18', INK, 1.8) + '<path class="s-blep" d="M-1 19Q-2 31 5 31T9 18Q4 21-1 19Z" fill="#ee8fa0"/>',
  lick: line('M0 13V17Q-4 22 -10 19M0 17Q4 22 10 19', INK, 1.8) + `<path class="s-tongue" d="M-5 19Q-6 32 0 32T5 19Z" fill="#df7f92"/>`,
};
// Her head is small for her body, like in the paintings.
const head = (x, y, eyes, mouth, r = 0, collar = true) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(.9)">${collar ? `<g class="s-bell">${pic('collar')}</g>` : ''}<g class="s-head">${pic('head')}<g class="s-eyes">${EYE[eyes](-21) + EYE[eyes](21)}</g>${MOUTH[mouth]}</g></g>`;
const zed = ['z', 'z', 'Z'].map((z, i) => `<text class="s-up d${i}" x="${178 + i * 11}" y="${62 - i * 15}" font-size="${20 + i * 7}" fill="#8f83c4">${z}</text>`).join('');
const heart = (x, y, s, i) => `<g class="s-up d${i}"><path transform="translate(${x} ${y}) scale(${s})" d="M0 9C-13 0-12-9-6-10C-3-10.5-1-9 0-6C1-9 3-10.5 6-10C12-9 13 0 0 9Z" fill="#ee7d98"/></g>`;
const notes = [[30, 60], [214, 40]].map(([x, y], i) => `<g class="s-up d${i}">${line(`M${x} ${y}V${y - 24}l14-5V${y - 7}`, '#b9607a', 4)}<ellipse cx="${x - 5}" cy="${y}" rx="6" ry="5" fill="#b9607a"/><ellipse cx="${x + 9}" cy="${y - 6}" rx="6" ry="5" fill="#b9607a"/></g>`).join('');
const ice = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14-10L0-16L14-10V8L0 15L-14 8Z" fill="#c4e6f5" stroke="#7fb2cf" stroke-width="2.5" stroke-linejoin="round"/><path d="M-14-10L0-4L14-10M0-4V15" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/></g>`;
// A cockroach, looking to the right. The ground is at y 0.
export const roach = `<g stroke="${INK}" stroke-width="2" stroke-linejoin="round"><g fill="none" stroke-width="2.6">${[-15, -9, -3, 3, 9, 15].map((x, i) => `<path class="r-leg" d="M${x} -8l${x < 0 ? -4 : 4} ${i % 2 ? 9 : 7}"/>`).join('')}</g><g fill="none"><path class="r-feel" d="M21 -17Q30 -34 44 -32"/><path class="r-feel" d="M23 -15Q36 -26 47 -20"/></g><path d="M20 -14C20 -23 6 -27 -8 -25C-22 -23 -30 -14 -30 -9C-22 -4 8 -4 20 -14Z" fill="#8a4b2a"/><path d="M-28 -10Q-8 -12 14 -20M-4 -25Q-2 -14 -8 -6" fill="none" stroke="#5f2f1a"/><path d="M-14 -22Q-6 -24 2 -22" fill="none" stroke="#c98250" stroke-width="2.6"/><path class="r-wing" d="M12 -20C0 -40 -30 -44 -40 -34C-34 -24 -10 -18 12 -20Z" fill="#c98250" opacity=".85"/><circle cx="20" cy="-14" r="7.5" fill="#6d3a20"/><circle cx="22" cy="-16" r="2.8" fill="#fff" stroke-width="1.2"/><circle cx="22.8" cy="-16" r="1.2" fill="#120c0f" stroke="none"/></g>`;
// her eyes, when the rest of her cannot be seen
export const eyesOnly = '<svg viewBox="0 0 60 30" aria-hidden="true"><g class="s-peep"><ellipse cx="15" cy="15" rx="11" ry="10" fill="#f4dc4e"/><ellipse cx="45" cy="15" rx="11" ry="10" fill="#f4dc4e"/><ellipse cx="15" cy="15" rx="4" ry="8" fill="#17131c"/><ellipse cx="45" cy="15" rx="4" ry="8" fill="#17131c"/><circle cx="18" cy="10" r="2.200" fill="#fff"/><circle cx="48" cy="10" r="2.200" fill="#fff"/></g></svg>';
const suds = l => `<g class="s-suds">${l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fdfeff" stroke="#c4dcea" stroke-width="1.800"/><circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .22}" fill="#d9ecf6"/>`).join('')}</g>`;
const cucumber = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#dff0bd" stroke="#6fa04e" stroke-width="3"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cy="${-r * .5}" rx="1.800" ry="3.200" fill="#b4d488" transform="rotate(${a})"/>`).join('')}</g>`;
const slumped = eyes => tail('sit') + `<g class="s-belly">${pic('slump')}</g>` + pic('slumpfront') + head(110, 62, eyes, 'smile', eyes === 'shut' ? 9 : 0);
const onBack = (eyes, mouth) => tail('back') + `<g class="s-hind">${pic('hinda')}</g><g class="s-belly">${pic('back')}</g><g class="s-hind b">${pic('hindb')}</g>` + head(50, 122, eyes, mouth, -24) + `<g class="s-paws">${pic('curled')}</g>`;
const seated = (eyes, mouth) => tail('sit') + `<g class="s-body">${pic('sit')}</g>` + pic('paws') + head(110, 60, eyes, mouth);
const going = h => `<g class="s-tail up">${pic('tailup')}</g><g class="s-l2">${leg(64)}</g><g class="s-l1">${leg(146)}</g><g class="s-body">${pic('walk')}</g><g class="s-l1">${leg(48)}</g><g class="s-l2">${leg(126)}</g>` + h;
const speed = (more = '') => `<g class="s-lines">${line('M-34 74H8M-52 104H-4M-30 134H6', '#cdbcb6', 5)}</g><g class="s-dust">${[[14, 154, 10], [-6, 148, 7], [-22, 155, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f3e6d8" stroke="#d8c2ae" stroke-width="2"/>`).join('')}</g><g class="s-gallop">${going(head(166, 80, 'wild', 'yip') + more)}</g>`;
const loaf = (eyes, mouth) => `<g class="s-body">${pic('dome')}</g><g class="s-tail wrap">${pic('tailwrap')}</g><g class="s-body">${head(84, 92, eyes, mouth)}</g>`;
// Being carried: under the arms, long and floppy, or on her back like a baby. Drawn into the arms of one of the two of them (chibi.js), and her face goes over those arms.
export const held = how => how === 'face' ? `<g class="s-held" transform="translate(100 168) scale(.58)"><g class="s-dangle">${head(0, -34, 'silly', 'blep')}</g></g>` : how === 'baby' ? `<g class="s-held" transform="translate(34 112) scale(.54)">${onBack('silly', 'blep')}</g>`
  : `<g class="s-held" transform="translate(100 168) scale(.58)"><g class="s-dangle"><g transform="translate(40 84)"><g class="s-swing b">${pic('tailhang')}</g></g>${[-30, 30].map((x, i) => `<g transform="translate(${x} 100)"><g class="s-swing${i ? ' b' : ''}">${pic('hangleg')}</g></g>`).join('')}${pic('hang')}${[-1, 1].map(s => `<g transform="translate(${s * 30} 6) scale(${s} 1)">${pic('hangarm')}</g>`).join('')}</g></g>`;
// `cat` puts them in Spot's own drawer, `out` keeps them out of it.
export const CATS = {
  catsit: { say: 'Spot', draw: () => seated('open', 'smile') },
  catmeh: { say: 'whatever', draw: () => seated('flat', 'flat') },
  catmew: { say: 'mrrp!', draw: () => seated('open', 'yip') },
  catyip: { say: 'yip! yip!', draw: () => seated('open', 'yip') + `<g class="s-want"><circle cx="172" cy="42" r="4" fill="#fffdf9"/><circle cx="184" cy="28" r="6" fill="#fffdf9"/><ellipse cx="214" cy="2" rx="32" ry="25" fill="#fffdf9" stroke="#cdbcb6" stroke-width="2"/>${ice(214, 2)}</g>` },
  catice: { say: 'crunch crunch', draw: () => tail('sit') + pic('dome') + head(110, 84, 'happy', 'lick') + ice(110, 144, 1.15) + pic('paws') },
  // holding a cockroach down, for as long as it takes
  catpin: { say: '', out: true, draw: () => tail('sit') + pic('dome') + head(110, 84, 'flat', 'flat') + `<g transform="translate(112 164) scale(1.5)">${roach}</g>` + pic('paws') },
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
  catwalk: { say: '', out: true, draw: () => going(head(166, 80, 'open', 'smile')) },
  // all at once she has somewhere to be
  catwiggle: { say: '', draw: () => `<g class="s-tail">${pic('tailflop')}</g><g class="s-wiggle">${pic('dome')}</g>` + pic('reach') + head(84, 96, 'wild', 'flat') },
  catzoom: { say: 'ZOOM', draw: () => speed() },
  catthief: { say: '', out: true, draw: () => speed(`<image href="${new URL('art/house/fish.webp', import.meta.url).href}" x="150" y="84" width="58" height="36"/>`) },
  catfreeze: { say: '...', draw: () => seated('wild', 'flat') },
  // with music on: nodding along, and up on her back legs
  catbop: { say: '', draw: () => `<g class="s-groove">${seated('happy', 'smile')}</g>` + notes },
  catjive: { say: '', draw: () => `<g class="s-jive" transform="translate(-46 -128) scale(1.62)">${held('hang')}${held('face')}</g>` + notes },
  // singing along, bath time, and what she steals
  cathowl: { say: 'AWOOOO', draw: () => tail('sit') + `<g class="s-body">${pic('sit')}</g>` + pic('paws') + `<g class="s-howl">${head(110, 56, 'shut', 'yip', -14)}</g>` + notes },
  catfoam: { say: '...', out: true, draw: () => seated('flat', 'flat') + suds([[92, 14, 15], [112, 6, 18], [132, 14, 14], [104, -8, 12], [122, -10, 9], [76, 128, 16], [98, 136, 14], [140, 130, 17], [160, 138, 12], [110, 92, 13], [96, 96, 9], [124, 98, 10]]) },
  cattub: { say: '', out: true, draw: () => `<g transform="translate(0 24)">${head(110, 60, 'flat', 'flat')}${suds([[92, 12, 13], [112, 4, 16], [132, 12, 13], [112, -10, 10]])}</g>` },
  catpuff: { say: '', out: true, draw: () => `<g transform="translate(110 160) scale(1.240 1.160) translate(-110 -160)">${seated('happy', 'smile')}</g>` + [[20, 40], [216, 30], [226, 104], [4, 104]].map(([x, y], i) => `<g class="s-up d${i % 3}"><path transform="translate(${x} ${y}) scale(1.500)" d="M0-10Q1-1 10 0Q1 1 0 10Q-1 1-10 0Q-1-1 0-10Z" fill="#f3c767"/></g>`).join('') },
  catspa: { say: '', out: true, draw: () => `<g class="s-body">${pic('dome')}</g><g class="s-tail wrap">${pic('tailwrap')}</g><g class="s-body">${head(84, 92, 'shut', 'smile')}${cucumber(65, 93, 14)}${cucumber(103, 93, 14)}</g>` },
  catcuke: { say: '', out: true, draw: () => speed(cucumber(186, 104, 15)) },
  catblep: { say: 'blep', draw: () => seated('silly', 'blep') },
};
for (const c of Object.values(CATS)) c.cat = true;
// `words` has already been made safe by chibi().
export const spot = (pose, words) => `<svg class="chibi spot k-${pose}" viewBox="0 -30 250 230" role="img" aria-label="Spot${words && words !== 'Spot' ? ': ' + words : ''}" stroke-linecap="round">${CATS[pose].draw()}${words ? `<text class="c-say" x="116" y="192">${words}</text>` : ''}</svg>`;
