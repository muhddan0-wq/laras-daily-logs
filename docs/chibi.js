// The two little characters. A look is a handful of choices, a pose is a face, two arms, a few props and some CSS (chibi.css).
const INK = '#5f474d';
export const SKINS = { a: '#fde3d2', b: '#f9d5bb', c: '#f0c19c', d: '#d9a075', e: '#a8714c', f: '#7a4e35' };
export const HAIRCOLOURS = { ink: '#2e2629', brown: '#4d3530', chestnut: '#805341', honey: '#dcae66', copper: '#b9653f', pink: '#ec9fb5', lilac: '#a99be0', cream: '#f6e6cf' };
export const TOPCOLOURS = { black: '#3d373c', charcoal: '#66656d', white: '#fffdf8', rose: '#d9809a', blush: '#f6cdd4', butter: '#f7dd97', sage: '#b9ccab', lilac: '#cfc5e8', sky: '#bcd7e8', wine: '#a23a55' };
export const CHOICES = {
  hair: { long: 'long', fluffy: 'fluffy', short: 'short', bob: 'bob', pony: 'ponytail', buns: 'buns', curls: 'curly', hijab: 'hijab' },
  eyes: { round: 'round', wing: 'eyeliner', sleepy: 'sleepy' },
  top: { cardigan: 'cardigan', tee: 't-shirt', hoodie: 'hoodie', polo: 'polo', dress: 'dress' },
  glasses: { none: 'none', round: 'round', square: 'square' },
  extra: { none: 'nothing', bow: 'bow', flower: 'flower', cat: 'cat ears', bunny: 'bunny ears' },
  face: { none: 'nothing', freckles: 'freckles', beard: 'beard', moustache: 'moustache' },
};
export const DEFAULT_US = [
  { name: 'Lara', skin: 'c', hair: 'long', hairColour: 'ink', eyes: 'wing', lips: 'berry', top: 'cardigan', topColour: 'white', glasses: 'none', extra: 'none', face: 'none' },
  { name: 'my love', skin: 'b', hair: 'fluffy', hairColour: 'ink', eyes: 'round', lips: 'soft', top: 'tee', topColour: 'black', glasses: 'none', extra: 'none', face: 'none' },
];
const LIPS = { soft: '#a55a62', berry: '#b03a62' };
export const LIPNAMES = { soft: 'natural', berry: 'lipstick' };
// Anything saved or restored goes through here, so only choices the app knows can end up in a drawing.
export const cleanUs = us => DEFAULT_US.map((d, i) => {
  const p = us?.[i] ?? {}, ok = (k, set) => Object.hasOwn(set, p[k]) ? p[k] : d[k];
  return { name: String(p.name ?? d.name).trim().slice(0, 14) || d.name, skin: ok('skin', SKINS), hairColour: ok('hairColour', HAIRCOLOURS), topColour: ok('topColour', TOPCOLOURS), lips: ok('lips', LIPS), ...Object.fromEntries(Object.keys(CHOICES).map(k => [k, ok(k, CHOICES[k])])) };
});

// eyes: open, happy, shut, sad, cross. mouth: smile, open, small, wobble, pout, kiss
// Funny ones: flat (not impressed), strain, swirl, wide. big, grim, lips, grit. `bubble` puts the words in a speech bubble.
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
  smooch: { say: 'MWAAAH', two: true, eyes: 'strain', mouth: 'lips' },
  stinky: { say: 'ewwwww', two: true, eyes: 'happy', mouth: 'smile', first: { eyes: 'swirl', mouth: 'wobble' } },
  bonk: { say: 'bonk!', two: true, eyes: 'swirl', mouth: 'wobble', first: { eyes: 'cross', mouth: 'open' } },
  hug: { say: 'hug!', two: true, eyes: 'happy', mouth: 'smile' },
  kiss: { say: 'mwah', two: true, eyes: 'open', mouth: 'smile', first: { eyes: 'shut', mouth: 'kiss' } },
  dance: { say: 'la la la', two: true, eyes: 'happy', mouth: 'open' },
  lean: { say: 'us', two: true, eyes: 'happy', mouth: 'smile' },
};

const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const dark = (hex, k = .82) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const P = (d, fill, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`;
const line = (d, c = INK, w = 3) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const heart = (x, y, s, c = '#ee7d98') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 9C-13 0-12-9-6-10C-3-10.500-1-9 0-6C1-9 3-10.500 6-10C12-9 13 0 0 9Z" fill="${c}"/>`;
const dots = (list, r, c) => list.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');

const HAIR = { // [behind the body, over the face]
  long: ['M36 92C30 40 62 18 100 18S170 40 164 92C164 126 174 158 162 186C152 194 136 190 128 178H72C64 190 48 194 38 186C26 158 36 126 36 92Z', 'M42 104C36 58 60 28 102 28C142 28 164 58 158 106C156 90 148 76 134 66C116 56 100 54 88 42C84 64 58 76 42 104Z'],
  fluffy: ['M37 108C24 100 24 76 32 62C30 38 54 18 78 20C94 8 128 10 142 24C164 30 176 56 169 78C175 92 170 106 160 110C156 122 148 124 142 118H58C52 126 40 120 37 108Z', 'M41 100C31 66 52 30 98 27C146 24 170 62 159 100C153 98 150 90 149 82C146 92 140 92 137 86C133 76 126 68 115 58C113 68 108 74 101 76C104 68 104 60 99 52C94 66 85 72 79 84C74 92 68 92 64 85C60 93 50 102 41 100Z'],
  short: ['M41 92C36 46 62 23 100 23S164 46 159 92Z', 'M43 90C40 54 62 30 100 30S160 54 157 90C151 74 141 66 126 62C108 68 84 68 72 61C58 66 49 75 43 90Z'],
  bob: ['M37 92C31 42 62 18 100 18S169 42 163 92C166 112 166 128 156 136H44C34 128 34 112 37 92Z', 'M43 92C40 54 62 29 100 29S160 54 157 92C153 86 151 80 149 74C132 83 68 83 51 74C49 80 47 86 43 92Z'],
  pony: ['M41 92C36 46 62 21 100 21C122 21 138 28 148 40C186 34 196 84 176 126C170 136 160 130 162 118C168 98 164 84 156 74L159 92Z', 'M42 100C36 58 60 28 102 28C142 28 164 58 158 98C154 86 148 76 134 66C116 56 100 54 88 42C84 62 58 74 42 100Z'],
  buns: ['M41 92C36 50 60 26 76 24C74 4 34 2 32 28C31 42 42 48 48 46L41 92H159L152 46C158 48 169 42 168 28C166 2 126 4 124 24C140 26 164 50 159 92Z', 'M43 92C40 54 62 29 100 29S160 54 157 92C153 86 151 80 149 74C132 83 68 83 51 74C49 80 47 86 43 92Z'],
  curls: ['M40 132C24 130 22 112 30 104C18 94 22 74 34 70C28 50 46 34 60 36C66 18 94 12 104 20C122 10 144 20 146 36C164 36 174 54 166 70C180 76 182 94 170 104C178 114 174 130 160 132Z', 'M42 100C32 90 36 76 46 74C42 60 56 48 66 52C70 38 88 34 98 42C108 32 128 36 132 50C146 46 158 60 154 74C164 78 166 92 158 100C152 96 150 88 150 82C142 86 134 80 134 72C124 76 114 70 114 62C106 70 92 70 88 62C86 72 76 78 68 72C66 82 58 86 50 82C50 90 48 96 42 100Z'],
  hijab: ['M34 98C28 40 62 14 100 14S172 40 166 98C168 126 160 146 150 152H50C40 146 32 126 34 98Z', 'M37 96C32 48 62 21 100 21S168 48 163 96C163 124 138 146 100 146S37 124 37 96ZM55 94C55 118 76 132 100 132S145 118 145 94C145 66 126 50 100 50S55 66 55 94Z'],
};
function eyes(kind, style, i) {
  const at = (x, m) => {
    if (kind === 'happy') return line(`M${x - 9} 99Q${x} 86 ${x + 9} 99`, INK, 4.2);
    if (kind === 'shut') return line(`M${x - 9} 96Q${x} 104 ${x + 9} 96`, INK, 4.2) + (style === 'wing' ? line(`M${x + m * 9} 96L${x + m * 14} 93`, INK, 3.5) : '');
    if (kind === 'strain') return line(m < 0 ? `M${x - 8} 90L${x + 7} 97L${x - 8} 104` : `M${x + 8} 90L${x - 7} 97L${x + 8} 104`, INK, 4.2);
    if (kind === 'swirl') return line(`M${x} 97q3-3 4 1q0 6-6 5q-7-2-5-9q3-8 11-5q9 4 6 13`, INK, 3);
    if (kind === 'flat') return `<path d="M${x - 11} 94H${x + 11}Q${x + 10} 107 ${x} 107T${x - 11} 94Z" fill="#fffdf9" stroke="${INK}" stroke-width="2.500"/><g class="c-look"><ellipse cx="${x + 4.5}" cy="98.500" rx="5" ry="5.500" fill="#3a2b30"/></g>${line(`M${x - 13} 94H${x + 13}`, INK, 4.6)}` + (style === 'wing' ? line(m < 0 ? `M${x - 12} 94L${x - 18} 90` : `M${x + 12} 94L${x + 18} 90`, INK, 4) : '');
    const lid = style === 'sleepy' || kind === 'cross';
    return `<ellipse cx="${x}" cy="97" rx="7.500" ry="${lid ? 7 : 9.500}" fill="#3a2b30"/><circle cx="${x - 2.300}" cy="93" r="${kind === 'sad' ? 3.800 : 2.900}" fill="#fff"/><circle cx="${x + 2.600}" cy="101" r="${kind === 'sad' ? 2.300 : 1.500}" fill="#fff"/>`
      + (lid ? line(`M${x - 10} 90L${x + 10} 90`, INK, 3.5) : '') + (style === 'wing' ? line(`M${x - m * 9} 91Q${x} 84 ${x + m * 9} 90L${x + m * 14} 86`, INK, 3.8) : '');
  };
  const brow = kind === 'sad' ? line('M68 80L82 75M132 80L118 75', INK, 3) : kind === 'flat' ? line('M65 84L85 85M115 78Q125 71 136 76', INK, 3.6) : kind === 'cross' || kind === 'strain' ? line('M66 77L84 83M134 77L116 83', INK, 3.5) : line('M68 78Q75 73 83 77M132 78Q125 73 117 77', INK, 2.6);
  return `${brow}<g class="c-eyes">${at(76, -1)}${at(124, 1)}</g>`;
}
const MOUTH = {
  smile: c => line('M90 111Q100 121 110 111', c, 3.8), small: c => `<ellipse cx="100" cy="114" rx="4.500" ry="4" fill="${c}"/>`,
  open: c => `<path d="M88 109Q100 113 112 109Q111 127 100 127T88 109Z" fill="#9c3b50" stroke="${c}" stroke-width="2.500"/><path d="M93 122Q100 116 107 122Q104 126 100 126T93 122Z" fill="#f4919f"/>`,
  wobble: c => line('M89 117Q93 111 97 115T105 115T111 116', c, 3.5), pout: c => line('M92 117Q100 109 108 117', c, 3.8),
  grim: c => line('M88 121Q93 115 100 116T113 119', c, 4), grit: c => `<path d="M85 111Q100 106 115 111V122Q100 127 85 122Z" fill="#fffdf9" stroke="${c}" stroke-width="3"/>` + line('M92 110V124M100 109V125M108 110V124M86 117H114', c, 1.8),
  big: c => `<ellipse cx="100" cy="117" rx="12" ry="11" fill="#7d2b3d" stroke="${c}" stroke-width="3"/>`,
  lips: () => `<path d="M100 107C94 101 84 106 86 114C87 123 95 126 100 122C105 126 113 123 114 114C116 106 106 101 100 107Z" fill="#e0476f" stroke="#a32c50" stroke-width="2.500"/>` + line('M93 114Q100 110 107 114', '#a32c50', 2.4),
  kiss: c => `<path d="M96 108Q104 109 100 113Q105 116 96 119" fill="none" stroke="${c}" stroke-width="3.500"/>`,
};
const TOPS = {
  tee: (c, d) => line('M84 141Q100 153 116 141', d), polo: (c, d) => P('M82 138L100 152L90 160L76 144ZM118 138L100 152L110 160L124 144Z', c, `stroke="${INK}" stroke-width="2.500"`) + dots([[100, 162], [100, 171]], 1.8, d),
  hoodie: (c, d) => P('M72 138C78 154 122 154 128 138C122 146 78 146 72 138Z', d) + line('M92 150V164M108 150V164', '#fffaf3', 2.6) + line('M80 186Q82 174 100 174T120 186', d),
  cardigan: (c, d) => P('M84 140L100 164L116 140Q100 148 84 140Z', '#f6cdd4') + line('M82 140L100 165L118 140M100 165V190', d) + dots([[105, 173], [105, 183]], 2.3, d),
  dress: (c, d) => line('M84 141Q100 153 116 141M66 172Q100 182 134 172', d) + dots([[78, 190], [100, 194], [122, 190]], 2.6, '#fffaf3'),
};
const arm = (side, c, skin, prop = '') => { const s = side === 'L' ? -1 : 1, x = 100 + s * 29, y = 149, X = x + s * 13, Y = y + 25; return `<g class="c-arm${side}"><path d="M${x} ${y}L${X} ${Y}" stroke="${INK}" stroke-width="23"/><circle cx="${X + s * 2}" cy="${Y + 5}" r="10.500" fill="${INK}"/><circle cx="${X + s * 2}" cy="${Y + 5}" r="7.800" fill="${skin}"/><path d="M${x} ${y}L${X} ${Y}" stroke="${c}" stroke-width="17.500"/>${prop}</g>`; };

const HELD = ['love', 'boba', 'plush']; // things in their hands are drawn between the body and the arms
const puff = (x, y, s, c = '#c9d27a') => `<path transform="translate(${x} ${y}) scale(${s})" d="M-15 8C-26 8-25-7-14-7C-13-19 5-20 8-10C20-13 26 4 14 8C10 15-8 15-15 8Z" fill="${c}" stroke="#7f8a3a" stroke-width="${2.6 / s}"/>`;
const drop = (x, y, c = '#9ccbe6') => P(`M${x} ${y}Q${x - 6} ${y + 10} ${x} ${y + 13}Q${x + 6} ${y + 10} ${x} ${y}Z`, c);
const PROPS = {
  vomit: { head: `<ellipse class="c-sick" cx="100" cy="112" rx="50" ry="25" fill="#a8c25a" opacity=".45"/><g class="c-spew"><path d="M90 118C92 150 84 178 74 208H128C118 178 109 150 110 118Q100 112 90 118Z" fill="#b9cf52" stroke="#76862e" stroke-width="3"/>${line('M97 126Q98 165 92 200M106 130Q106 168 112 200', '#dbe78f', 3)}${dots([[95, 150], [104, 172], [92, 188]], 3.6, '#e58a4e')}${dots([[103, 142], [98, 180], [112, 194]], 3, '#8fa53a')}</g>`, front: `<g class="c-puddle"><path d="M44 210C46 198 74 202 84 199C104 194 122 202 138 200C158 200 160 214 146 217C120 224 70 224 54 219C46 217 43 214 44 210Z" fill="#b9cf52" stroke="#76862e" stroke-width="3"/>${dots([[70, 210], [126, 211]], 4, '#e58a4e')}${dots([[96, 214], [142, 208]], 3, '#8fa53a')}</g>` },
  fart: { front: `<g class="c-gas">${puff(150, 196, 1.3)}${puff(176, 184, .9, '#dbe29a')}${puff(172, 206, .8)}</g>${line('M138 184L150 178M140 196H152', '#7f8a3a', 3).replace('<path', '<path class="c-toot"')}` },
  burp: { front: `<g class="c-belch">${puff(150, 104, 1.2)}${puff(178, 86, .8, '#dbe29a')}${puff(182, 116, .6)}</g><g class="c-ring">${line('M128 100Q138 116 128 132M140 94Q154 116 140 138', '#b9607a', 4)}</g>` },
  toilet: { front: `<g stroke="${INK}" stroke-width="3"><path d="M50 172H150C152 196 134 204 128 206V218H72V206C66 204 48 196 50 172Z" fill="#fffdf9"/><path d="M44 166H156Q160 172 156 178H44Q40 172 44 166Z" fill="#f3e6e2"/><g><path d="M168 172H190V210Q179 214 168 210Z" fill="#fffdf9"/><ellipse cx="179" cy="172" rx="11" ry="6" fill="#fffdf9"/><ellipse cx="179" cy="172" rx="4" ry="2.200" fill="#d9c3bb"/></g></g><g class="c-stink">${line('M30 160Q22 150 30 140T30 120', '#a9b45a', 4)}${line('M16 166Q8 156 16 146T16 128', '#a9b45a', 4)}</g>`, head: `<g class="c-sweat">${drop(50, 62)}${drop(150, 58)}</g><path d="M50 100Q100 146 150 100Q148 134 100 138T50 100Z" fill="#e2453c" opacity=".16"/>` },
  achoo: { head: `<g class="c-snot"><path d="M97 107C88 126 62 148 52 176C46 192 66 194 70 178C76 156 98 134 105 108Z" fill="#c3d768" stroke="#7f8f35" stroke-width="2.600"/>${line('M95 122Q74 144 62 170', '#e6f0a6', 3)}</g>`, front: `<g class="c-spray">${dots([[34, 128], [22, 150], [40, 158], [14, 172], [30, 186], [48, 142]], 3.6, '#a9d3ea')}</g>` },
  rage: { head: `<path class="c-hot" d="M44 88C44 54 68 35 100 35S156 54 156 88C156 120 130 139 100 139S44 120 44 88Z" fill="#e2453c" opacity=".4"/>`, front: `<g class="c-steam">${puff(24, 62, 1, '#fffdf9')}${puff(178, 62, 1, '#fffdf9')}</g><g class="c-fire"><path d="M76 24C68 6 82 0 80-16C94-8 94 0 98 4C100-6 106-12 104-20C122-10 126 8 120 24C110 32 86 32 76 24Z" fill="#f08a3c" stroke="#b8481f" stroke-width="3"/><path d="M88 24C84 14 92 10 92 2C102 8 110 14 108 24Q98 30 88 24Z" fill="#f8d15c"/></g>` },
  smooch: { front: `<g class="c-burst">${[[158, 44, 2.6], [118, 20, 1.3], [200, 18, 1.4], [92, 44, .9], [226, 46, .9], [158, 2, 1.1]].map(([x, y, s], i) => heart(x, y, s, i % 2 ? '#f4a3b6' : '#ee7d98')).join('')}</g>${line('M146 108L136 100M178 108L188 100M162 96V84', '#d98a9a', 4).replace('<path', '<path class="c-suck"')}` },
  stinky: { front: `<g class="c-gas2">${puff(168, 188, 1.500)}${puff(134, 160, 1.2, '#dbe29a')}${puff(110, 128, 1)}</g><g class="c-fly2">${dots([[126, 56], [70, 34], [150, 84]], 3, '#4d4347')}</g>` },
  bonk: { front: `<g class="c-swing"><path d="M125 149L158 96" stroke="${INK}" stroke-width="22"/><path d="M125 149L158 96" stroke="#fffdf9" stroke-width="16"/><g transform="translate(168 72) rotate(38)"><path d="M-14 26C-20 4-18-26 0-34C18-26 20 4 14 26Q0 34-14 26Z" fill="#f4a3b6" stroke="${INK}" stroke-width="3"/><path d="M-17 0Q0-14 17 0Q18-22 0-34Q-18-22-17 0Z" fill="#d9738f" stroke="${INK}" stroke-width="3"/></g></g><g class="c-star">${[[196, 22], [252, 14], [224, -4]].map(([x, y]) => `<path transform="translate(${x} ${y}) scale(1.4)" d="M0-10Q1-1 10 0Q1 1 0 10Q-1 1-10 0Q-1-1 0-10Z" fill="#f3c767" stroke="#b98a2e"/>`).join('')}<ellipse cx="224" cy="26" rx="17" ry="12" fill="#f2a0a0" stroke="${INK}" stroke-width="3"/></g>` },
  bil: { head: `<g class="c-vein">${line('M140 44Q146 50 140 56M156 44Q150 50 156 56M142 42Q148 48 154 42M142 58Q148 52 154 58', '#d9485a', 3.4)}</g>` },
  love: { front: `<g class="c-big">${heart(100, 166, 2.900)}</g>${[[50, 60, .9], [156, 54, 1.100], [164, 96, .7]].map(([x, y, s], i) => `<g class="c-up d${i}">${heart(x, y, s, '#f4a3b6')}</g>`).join('')}` },
  blow: { front: `<g class="c-fly">${heart(142, 108, 1.500)}</g><g class="c-fly d1">${heart(142, 108, 1, '#f4a3b6')}</g>` },
  jump: { front: `<g class="c-spark">${[[30, 60], [172, 52], [22, 128], [180, 124]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M0-10Q1-1 10 0Q1 1 0 10Q-1 1-10 0Q-1-1 0-10Z" fill="#f3c767"/>`).join('')}</g>` },
  laugh: { head: `<g class="c-tear">${P('M60 98Q50 106 56 111Q63 112 60 98Z', '#a9d3ea')}${P('M140 98Q150 106 144 111Q137 112 140 98Z', '#a9d3ea')}</g>` },
  boba: { front: `<g class="c-cup"><path d="M104 118L100 150" stroke="${INK}" stroke-width="8"/><path d="M104 118L100 150" stroke="#f4a3b6" stroke-width="4.500"/><g class="c-pearl"><circle cx="101" cy="146" r="2.400" fill="#4d3530"/></g><path d="M80 146H120L115 190Q100 195 85 190Z" fill="#ecd0b0" stroke="${INK}" stroke-width="3"/>${dots([[91, 184], [99, 187], [107, 184], [95, 177], [104, 178]], 3.2, '#4d3530')}<path d="M77 146H123" stroke="${INK}" stroke-width="5"/></g>` },
  plush: { front: `<g class="c-toy"><g stroke="${INK}" stroke-width="3"><ellipse cx="86" cy="197" rx="9" ry="13" fill="#b9652f"/><ellipse cx="114" cy="197" rx="9" ry="13" fill="#b9652f"/><ellipse cx="100" cy="184" rx="21" ry="18" fill="#b9652f"/><circle cx="76" cy="160" r="8" fill="#eab88c"/><circle cx="124" cy="160" r="8" fill="#eab88c"/><ellipse cx="100" cy="160" rx="24" ry="20" fill="#b9652f"/></g><path d="M100 154C93 146 81 150 83 161C85 172 93 175 100 175S115 172 117 161C119 150 107 146 100 154Z" fill="#f3cda4"/>${dots([[93, 161], [107, 161]], 2.3, '#3a2b30')}${line('M96 167Q100 171 104 167', INK, 2)}</g>` },
  sleepy: { front: ['z', 'z', 'Z'].map((z, i) => `<text class="c-up d${i}" x="${150 + i * 10}" y="${62 - i * 14}" font-size="${20 + i * 6}" fill="#8f83c4">${z}</text>`).join('') },
  cry: { head: [[72, 0], [128, 1]].map(([x, i]) => `<g class="c-drop d${i}">${P(`M${x} 108Q${x - 7} 119 ${x} 122Q${x + 7} 119 ${x} 108Z`, '#9ccbe6')}</g>`).join('') },
  pout: { front: `<g class="c-puff">${line('M156 44Q166 34 162 26M168 52Q180 46 180 36', '#d98a9a', 4)}</g>` },
  hug: { front: [[150, 26, 1.700], [112, 34, 1], [190, 36, 1.100]].map(([x, y, s], i) => `<g class="c-up d${i}">${heart(x, y, s)}</g>`).join('') },
  kiss: { front: `<g class="c-pop">${heart(146, 34, 1.900)}${heart(120, 22, .9, '#f4a3b6')}${heart(172, 20, 1, '#f4a3b6')}</g>` },
  dance: { front: [[36, 50, 0], [262, 44, 1], [150, 26, 2]].map(([x, y, i]) => `<g class="c-up d${i}">${line(`M${x} ${y}V${y - 20}L${x + 12} ${y - 24}V${y - 5}`, '#b9607a', 3)}<ellipse cx="${x - 4}" cy="${y}" rx="5" ry="4" fill="#b9607a"/><ellipse cx="${x + 8}" cy="${y - 4}" rx="5" ry="4" fill="#b9607a"/></g>`).join('') },
  lean: { front: [[60, 0], [150, 1], [236, 2]].map(([x, i]) => `<g class="c-fall d${i}">${P(`M${x} 20Q${x + 12} 14 ${x + 14} 26Q${x + 4} 32 ${x} 20Z`, i % 2 ? '#fbd3dc' : '#f4a3b6')}</g>`).join('') },
};

function person(p, pose, i, two) {
  const look = POSES[pose], { eyes: e, mouth: m } = two && i === 0 && look.first ? { ...look, ...look.first } : look;
  const skin = SKINS[p.skin], H = HAIRCOLOURS[p.hairColour], c = TOPCOLOURS[p.topColour], d = p.topColour === 'white' ? '#d9c3bb' : dark(c), hijab = p.hair === 'hijab', lip = LIPS[p.lips], [back, front] = HAIR[p.hair], o = `stroke="${INK}" stroke-width="3"`, bare = p.top === 'dress', leg = bare ? skin : p.topColour === 'black' || p.topColour === 'charcoal' ? '#8b98ad' : '#5b5964';
  const extra = {
    none: '', bow: `<g transform="translate(140 38) rotate(24)">${P('M0 0C-8-16-28-14-26 2C-26 14-8 12 0 2C8 12 26 14 26 2C28-14 8-16 0 0Z', '#ee8fa8', o)}<circle r="6" fill="#d9738f" ${o}/></g>`,
    flower: `<g transform="translate(142 44)">${[0, 72, 144, 216, 288].map(a => `<ellipse transform="rotate(${a})" cy="-9" rx="6.500" ry="8.500" fill="#fbd3dc" stroke="${INK}" stroke-width="2"/>`).join('')}<circle r="5" fill="#f3c767"/></g>`,
    cat: P('M48 48L46 10L82 28ZM152 48L154 10L118 28Z', H, o + ' stroke-linejoin="round"') + P('M55 36L54 20L70 28ZM145 36L146 20L130 28Z', '#f4a3b6'),
    bunny: `<g ${o} fill="#fffaf3"><ellipse cx="70" cy="8" rx="12" ry="32" transform="rotate(-10 70 8)"/><ellipse cx="130" cy="8" rx="12" ry="32" transform="rotate(10 130 8)"/></g><g fill="#f6c3ce"><ellipse cx="70" cy="10" rx="5.500" ry="22" transform="rotate(-10 70 10)"/><ellipse cx="130" cy="10" rx="5.500" ry="22" transform="rotate(10 130 10)"/></g>`,
  }[p.extra];
  const glass = p.glasses === 'none' ? '' : `<g fill="#ffffff40" stroke="${INK}" stroke-width="3">${p.glasses === 'round' ? '<circle cx="76" cy="97" r="16"/><circle cx="124" cy="97" r="16"/>' : '<rect x="59" y="83" width="34" height="27" rx="7"/><rect x="107" y="83" width="34" height="27" rx="7"/>'}<path d="M93 96Q100 92 107 96" fill="none"/></g>`;
  const hairy = { none: '', freckles: dots([[62, 106], [68, 109], [74, 106], [126, 106], [132, 109], [138, 106]], 1.5, '#b9785a'), beard: `<path d="M50 104C54 134 78 141 100 141S146 134 150 104C144 122 128 120 120 118Q100 106 80 118C72 120 56 122 50 104Z" fill="${H}" opacity=".85"/>`, moustache: P('M100 107C94 102 84 104 80 110C88 113 96 112 100 109C104 112 112 113 120 110C116 104 106 102 100 107Z', H) }[p.face];
  const pr = PROPS[pose] ?? {};
  return `<g class="c-who w${i}"><g class="c-all"><g class="c-head">${P(back, H, o)}</g>
<g ${o} stroke-linejoin="round"><path d="M76 184H97V206Q97 212 91 212H78Q72 212 73 206ZM124 184H103V206Q103 212 109 212H122Q128 212 127 206Z" fill="${leg}"/><path d="M73 204H97V207Q97 213 91 213H77Q70 213 73 204ZM127 204H103V207Q103 213 109 213H123Q130 213 127 204Z" fill="#fffaf3"/>
<path d="${bare ? 'M72 138C64 156 54 180 52 198Q100 212 148 198C146 180 136 156 128 138Q100 150 72 138Z' : 'M70 138C62 150 61 172 62 190Q100 197 138 190C139 172 138 150 130 138Q100 150 70 138Z'}" fill="${c}"/></g>${TOPS[p.top](c, d)}
${arm('L', c, skin)}<g class="c-head">${hijab ? '' : `<g fill="${skin}" ${o}><ellipse cx="45" cy="98" rx="8" ry="10"/><ellipse cx="155" cy="98" rx="8" ry="10"/></g>`}${P('M44 88C44 54 68 35 100 35S156 54 156 88C156 120 130 139 100 139S44 120 44 88Z', skin, o)}
<g class="c-cheeks" fill="#f0808f" opacity=".5"><ellipse cx="61" cy="112" rx="10.500" ry="6.500"/><ellipse cx="139" cy="112" rx="10.500" ry="6.500"/></g>${hairy}${eyes(e, p.eyes, i)}<g class="c-mouth">${MOUTH[m](lip)}</g>${glass}${two ? '' : pr.head ?? ''}${P(front, H, `stroke="${dark(H, .72)}" stroke-width="2.5" fill-rule="evenodd" stroke-linejoin="round"`)}${p.hair === 'fluffy' || p.hair === 'short' || hijab ? '' : line('M70 44Q92 32 118 38', '#ffffff30', 5)}${hijab ? P('M58 137Q100 160 142 137Q146 160 124 166Q100 172 76 166Q54 160 58 137Z', H, o) : ''}${extra}</g>
${!two && HELD.includes(pose) ? pr.front : ''}${arm('L', c, skin).replace('c-armL', 'c-armL c-over')}${arm('R', c, skin)}</g></g>`;
}
// who: 0, 1, or 2 for both of them together
export function chibi(pose, who, us, caption) {
  if (!Object.hasOwn(POSES, pose)) pose = 'wave';
  const two = !!POSES[pose].two, said = !!POSES[pose].bubble, W = two ? 322 : said ? 300 : 200, words = caption ?? POSES[pose].say, held = HELD.includes(pose);
  const body = two ? `<g transform="translate(124 0)">${person(us[1], pose, 1, true)}</g><g transform="translate(-4 0)">${person(us[0], pose, 0, true)}</g>` : person(us[who === 1 ? 1 : 0], pose, who === 1 ? 1 : 0, false);
  const size = Math.min(34, (W - 16) / Math.max(1, words.length) * 1.9);
  return `<svg class="chibi p-${pose}" viewBox="0 -22 ${W} 276" role="img" aria-label="${esc(words || pose)}" stroke-linecap="round">${body}${held ? '' : PROPS[pose]?.front ?? ''}${said && words ? `<g class="c-bubble"><path d="M180 92L166 116L200 104Q226 116 254 104Q292 92 288 56T236 10T176 44Q168 74 180 92Z" fill="#fffdf9" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/><text x="231" y="${(61 + Math.min(58, 170 / words.length) * .28).toFixed(1)}" style="font-size:${Math.min(58, 170 / words.length).toFixed(1)}px;fill:#5f474d">${esc(words)}</text></g>` : ''}${words && !said ? `<text class="c-say" x="${W / 2}" y="246" font-size="${size.toFixed(1)}">${esc(words)}</text>` : ''}</svg>`;
}
