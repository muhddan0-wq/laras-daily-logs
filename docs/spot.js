// Spot, a round black cat. Drawn the same way as the two of them in chibi.js: a pose is a body, a face and some CSS (spot.css).
// The ground is at y 160. Purple collar, green bell, stripes on the forehead: she is a real cat.
const F = '#463a3d', D = '#30272a', L = '#74666c', INK = '#2a2126', PALE = '#d9cbd0', COLLAR = '#9a6cc0', BELL = '#6fbf59';
const o = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`, P = (d, f = F, m = o) => `<path d="${d}" fill="${f}" ${m}/>`, line = (d, c = INK, w = 3) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const E = (x, y, a, b, f = F, m = o, r = 0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${m}${r ? ` transform="rotate(${r} ${x} ${y})"` : ''}/>`;
const rope = (d, w = 17) => line(d, INK, w + 6) + line(d, F, w); // tails and legs: a thick line with an outline
const tail = (d, w) => `<g class="s-tail">${rope(d, w)}</g>`;
const paw = (x, y, r = 0) => E(x, y, 13, 9, F, o, r) + line(`M${x - 4} ${y + 1}v5M${x + 4} ${y + 1}v5`, D, 2);
const shine = (x, y, a, b, r = 0) => `<g opacity=".55">${E(x, y, a, b, L, '', r)}</g>` + line(`M${x - a * .4} ${y - b * .3}q3 7 0 12M${x} ${y - b * .45}q3 7 0 13M${x + a * .4} ${y - b * .3}q3 7 0 12`, '#a2949b', 2);
const EYE = {
  open: x => E(x, 0, 11, 11.5, '#ecd860') + `<g class="s-look">${E(x, .5, 7.5, 9.5, '#1b1518', '')}<circle cx="${x - 2.5}" cy="-4" r="3" fill="#fff"/><circle cx="${x + 3}" cy="4" r="1.6" fill="#fff"/></g>`,
  flat: x => `<path d="M${x - 11.5} -2H${x + 11.5}Q${x + 10} 10 ${x} 10T${x - 11.5} -2Z" fill="#ecd860" ${o}/><g class="s-look">${E(x, 3, 4, 6, '#1b1518', '')}</g>` + line(`M${x - 14} ${x < 0 ? -5 : -1}L${x + 14} ${x < 0 ? -1 : -5}`, INK, 5),
  shut: x => line(`M${x - 10} 0Q${x} 9 ${x + 10} 0`, PALE, 3.5), happy: x => line(`M${x - 10} 4Q${x} -8 ${x + 10} 4`, PALE, 3.5),
};
const MOUTH = {
  smile: line('M0 13V16Q-4 21 -9 18M0 16Q4 21 9 18', INK, 2.6), flat: line('M0 13V16M-8 20Q0 14 8 20', INK, 2.6),
  yip: line('M0 13V15', INK, 2.6) + `<g class="s-yip">${E(0, 21, 8, 9, '#c4566b', `stroke="${INK}" stroke-width="2.5"`)}</g>`,
  lick: line('M0 13V16Q-4 21 -9 18M0 16Q4 21 9 18', INK, 2.6) + `<path class="s-tongue" d="M-5 18Q-6 31 0 31T5 18Z" fill="#ee8ba0" stroke="${INK}" stroke-width="2"/>`,
};
const head = (x, y, eyes, mouth, r = 0, collar = true) => `<g transform="translate(${x} ${y}) rotate(${r})">${collar ? line('M-29 32Q0 46 29 32', INK, 12) + line('M-29 32Q0 46 29 32', COLLAR, 7) + `<g class="s-bell"><circle cx="0" cy="47" r="7" fill="${BELL}" stroke="${INK}" stroke-width="2.5"/>${line('M-4 48H4', INK, 2)}<circle cx="-2" cy="44.5" r="1.7" fill="#fff" opacity=".8"/></g>` : ''}<g class="s-head">
${P('M-42 -8L-40 -47Q-37 -54 -30 -49L-8 -33Z') + P('M42 -8L40 -47Q37 -54 30 -49L8 -33Z') + P('M-36 -20L-35 -40L-19 -30Z', '#a27a80', '') + P('M36 -20L35 -40L19 -30Z', '#a27a80', '')}
${P('M-50 6C-51 -23 -27 -38 0 -38S51 -23 50 6C49 30 26 37 0 37S-49 30 -50 6Z')}${line('M-11 -34Q-9 -28 -10 -23M0 -36V-22M11 -34Q9 -28 10 -23M-46 -4H-39M46 -4H39', D, 4.5)}
${E(-9, 16, 12, 8.5, L, '') + E(9, 16, 12, 8.5, L, '')}<g fill="#e58ba0" opacity=".45"><ellipse cx="-34" cy="15" rx="8" ry="5"/><ellipse cx="34" cy="15" rx="8" ry="5"/></g>
<g class="s-eyes">${EYE[eyes](-21) + EYE[eyes](21)}</g>${P('M-6 7H6Q5 13 0 14Q-5 13 -6 7Z', '#1b1518', '')}${MOUTH[mouth]}${line('M-24 14L-58 8M-24 18L-59 19M-23 22L-55 30M24 14L58 8M24 18L59 19M23 22L55 30', '#f4eef0', 1.8)}</g></g>`;
const zed = ['z', 'z', 'Z'].map((z, i) => `<text class="s-up d${i}" x="${178 + i * 11}" y="${62 - i * 15}" font-size="${20 + i * 7}" fill="#8f83c4">${z}</text>`).join('');
const heart = (x, y, s, i) => `<g class="s-up d${i}"><path transform="translate(${x} ${y}) scale(${s})" d="M0 9C-13 0-12-9-6-10C-3-10.5-1-9 0-6C1-9 3-10.5 6-10C12-9 13 0 0 9Z" fill="#ee7d98"/></g>`;
const ice = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14-10L0-16L14-10V8L0 15L-14 8Z" fill="#c4e6f5" stroke="#7fb2cf" stroke-width="2.5" stroke-linejoin="round"/><path d="M-14-10L0-4L14-10M0-4V15" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/></g>`;
const round = P('M76 84C34 96 6 142 36 158Q110 170 184 158C214 142 186 96 144 84Z'); // the sitting body
const slumped = eyes => tail('M178 150Q216 158 226 136', 15) + `<g class="s-belly">${P('M70 84C26 104 14 142 34 158Q110 170 186 158C206 142 194 104 150 84Z')}${shine(110, 126, 52, 32)}</g>` + rope('M64 104Q44 116 48 132', 17) + rope('M156 104Q176 116 172 132', 17) + E(66, 156, 17, 13) + E(154, 156, 17, 13) + E(66, 157, 7, 5.5, '#a27a80', '') + E(154, 157, 7, 5.5, '#a27a80', '') + head(110, 62, eyes, 'smile', eyes === 'shut' ? 9 : 0);
const dome = P('M22 158C12 112 52 78 112 78S212 112 200 158Q112 168 22 158Z');       // the loaf
const back_ = P('M48 158C34 100 82 54 134 58C190 62 220 118 204 156Q124 168 48 158Z'); // on her back, belly up
const onBack = (eyes, mouth) => tail('M196 148Q232 158 242 138Q248 122 236 116', 15) + `<g class="s-hind">${rope('M180 98Q206 80 200 54', 19) + E(199, 50, 12, 11)}</g>` + `<g class="s-belly">${back_}${shine(136, 100, 46, 32)}</g>` + `<g class="s-hind b">${rope('M160 86Q180 64 170 42', 19) + E(169, 38, 12, 11) + E(169, 39, 5, 4, '#a27a80', '')}</g>` + head(50, 122, eyes, mouth, -24) + `<g class="s-paws">${rope('M92 98Q86 74 72 82', 16) + E(70, 84, 11, 9)}${rope('M114 84Q110 60 94 65', 16) + E(92, 67, 11, 9)}</g>`;
const seated = (eyes, mouth) => tail('M178 148Q222 156 224 122Q224 104 210 100') + `<g class="s-body">${round}${shine(110, 128, 46, 27)}</g>` + paw(94, 157) + paw(126, 157) + head(110, 62, eyes, mouth);
const loaf = (eyes, mouth) => `<g class="s-body">${dome}${line('M150 100Q160 96 168 104M158 114Q168 110 176 118', D, 4)}</g>` + `<g class="s-tail wrap">${rope('M196 140Q190 162 140 160H84', 15)}</g>` + `<g class="s-body">${head(84, 90, eyes, mouth)}</g>`;
// `cat` puts them in Spot's own drawer, `out` keeps them out of it.
export const CATS = {
  catsit: { say: 'Spot', draw: () => seated('open', 'smile') },
  catmeh: { say: 'whatever', draw: () => seated('flat', 'flat') },
  catmew: { say: 'mrrp!', draw: () => seated('open', 'yip') },
  catyip: { say: 'yip! yip!', draw: () => seated('open', 'yip') + `<g class="s-want"><circle cx="172" cy="42" r="4" fill="#fffdf9"/><circle cx="184" cy="28" r="6" fill="#fffdf9"/><ellipse cx="214" cy="2" rx="32" ry="25" fill="#fffdf9" stroke="#cdbcb6" stroke-width="2"/>${ice(214, 2)}</g>` },
  catice: { say: 'crunch crunch', draw: () => tail('M190 146Q226 150 226 120', 16) + dome + head(110, 82, 'happy', 'lick') + ice(110, 142, 1.15) + paw(84, 154, 14) + paw(136, 154, -14) },
  catflop: { say: 'hm.', draw: () => tail('M200 146Q236 140 238 112', 15) + dome + shine(150, 132, 30, 15) + rope('M48 150L14 154', 18) + rope('M80 154L46 161', 18) + rope('M186 154L216 158', 18) + head(80, 88, 'flat', 'flat', -4) },
  catroll: { say: 'wheee', draw: () => `<g class="s-rock">${onBack('happy', 'smile')}</g>` },
  catrub: { say: 'prrrrr', draw: () => onBack('happy', 'smile') + heart(120, 40, 1.3, 0) + heart(156, 30, 1, 1) + heart(92, 34, .9, 2) },
  catloaf: { say: '', draw: () => loaf('shut', 'smile') + zed },
  catbelly: { say: '', draw: () => onBack('shut', 'smile') + zed },
  catcurl: { say: '', draw: () => `<g class="s-body">${P('M24 134C20 96 60 76 114 76S208 98 204 134C200 158 160 164 112 164S28 160 24 134Z')}${line('M128 88Q160 88 176 110M140 100Q160 102 168 118', D, 4)}</g>` + head(78, 118, 'shut', 'smile', -10, false) + `<g class="s-tail wrap">${rope('M200 130Q196 160 136 158Q100 158 78 158', 16)}</g>` + zed },
  catslump: { say: '', draw: () => slumped('shut') + zed },
  catwatch: { say: '', out: true, draw: () => slumped('open') },
  catperch: { say: '', out: true, draw: () => loaf('flat', 'flat') },
  cateat: { say: 'nom nom', out: true, draw: () => seated('happy', 'lick') },
  catwalk: { say: '', out: true, draw: () => `<g class="s-tail up">${rope('M40 108Q18 84 26 48Q28 36 38 38')}</g>` + `<g class="s-l2">${rope('M68 134V152', 17)}</g><g class="s-l1">${rope('M142 134V152', 17)}</g><g class="s-body">${P('M30 116C28 84 64 72 104 74S176 88 174 118C172 148 140 154 104 154S32 148 30 116Z')}${shine(100, 134, 40, 13)}</g><g class="s-l1">${rope('M54 138V154', 18)}</g><g class="s-l2">${rope('M126 138V154', 18)}</g>` + head(166, 80, 'open', 'smile') },
};
for (const c of Object.values(CATS)) c.cat = true;
// `words` has already been made safe by chibi().
export const spot = (pose, words) => `<svg class="chibi spot k-${pose}" viewBox="0 -30 250 230" role="img" aria-label="Spot${words && words !== 'Spot' ? ': ' + words : ''}" stroke-linecap="round">${CATS[pose].draw()}${words ? `<text class="c-say" x="116" y="192">${words}</text>` : ''}</svg>`;
