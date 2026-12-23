// What the two of them can look like: every choice, and how hair and clothes are drawn. chibi.js puts it on them.
// Everything is drawn as if with a soft pencil: thin lines, little strokes, no filters, so it stays light on a phone.
export const INK = '#3b2a2e';
export const SKINS = { a: '#fde3d2', b: '#f9d5bb', c: '#f0c19c', d: '#d9a075', e: '#a8714c', f: '#7a4e35' };
export const HAIRCOLOURS = { ink: '#1f1a1c', brown: '#4a2f26', chestnut: '#805341', honey: '#dcae66', copper: '#b9653f', pink: '#ec9fb5', lilac: '#a99be0', cream: '#f6e6cf' };
export const TOPCOLOURS = { black: '#3d373c', charcoal: '#66656d', white: '#fffdf8', rose: '#d9809a', blush: '#f8d3da', butter: '#f7dd97', sage: '#b9ccab', lilac: '#cfc5e8', sky: '#bcd7e8', wine: '#a23a55', navy: '#39456e', cocoa: '#8a6552' };
export const CHOICES = {
  hair: { long: 'long', fluffy: 'middle part', short: 'short', bob: 'bob', pony: 'ponytail', buns: 'buns', curls: 'curly', plaits: 'plaits', halfup: 'half up', hijab: 'hijab' },
  len: { s: 'short', m: 'medium', l: 'long', x: 'very long' },
  eyes: { round: 'few lashes', wing: 'long lashes', sleepy: 'sleepy' },
  top: { cardigan: 'cardigan', tee: 't-shirt', hoodie: 'hoodie', polo: 'polo', dress: 'dress', slip: 'ruffle dress', babydoll: 'puff sleeve dress', blouse: 'ribbon blouse', corset: 'lace-up top', cami: 'striped cami', shirt: 'open shirt', vest: 'knitted vest' },
  print: { plain: 'plain', roses: 'little roses', dots: 'dots', stripes: 'stripes', gingham: 'gingham', hearts: 'hearts' },
  bottom: { auto: 'goes with it', jeans: 'jeans', shorts: 'white shorts', ruffle: 'ruffle skirt', plaid: 'bow skirt' },
  shoes: { trainers: 'trainers', mary: 'mary janes', ballet: 'ballet ribbons', boots: 'boots' },
  glasses: { none: 'none', round: 'round', square: 'square' },
  extra: { none: 'nothing', satin: 'satin bow and star', clip: 'hair clip', bows: 'two bows', ribbon: 'long ribbon', pearls: 'pearl headband', bow: 'big bow', flower: 'flower', cat: 'cat ears', bunny: 'bunny ears' },
  neck: { none: 'nothing', pearls: 'pearls', choker: 'ribbon choker', locket: 'heart locket' },
  ears: { none: 'nothing', pearl: 'pearls', star: 'stars', hoop: 'hoops' },
  face: { none: 'nothing', freckles: 'more freckles', beard: 'beard', moustache: 'moustache' },
};
const mix = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
export const dark = (hex, k = .82) => mix(hex, '#000000', 1 - k), light = (hex, k = .2) => mix(hex, '#ffffff', k);
export const P = (d, fill, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`;
export const line = (d, c = INK, w = 2) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
export const dots = (list, r, c) => list.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
const n1 = v => +v.toFixed(1), wob = i => Math.sin(i * 12.9898) * .5 + Math.sin(i * 4.1) * .5; // the same wobble every time, so nobody's hair changes between two drawings

/* hair. The head is 34 to 166 wide and 34 to 141 high. */
// The shine down the back of long hair, one soft line on each side.
const SHEEN = y => y < 132 ? '' : `M26 ${n1(y * .35 + 76)}Q24 ${n1(y - 16)} 32 ${y}M174 ${n1(y * .35 + 76)}Q176 ${n1(y - 16)} 168 ${y}`;
// The shine on hair that is parted at the front.
const COMBED = 'M104 20Q58 28 34 74M106 38Q88 58 58 68M130 22Q160 36 167 70';
// Big round curls around an oval, open at the bottom.
const cloud = (cx, cy, rx, ry, n) => { const at = i => { const a = (-124 + 248 * i / n + wob(i) * 4) * Math.PI / 180; return [cx + Math.sin(a) * rx, cy - Math.cos(a) * ry]; }; let d = `M${at(0).map(n1).join(' ')}`; for (let i = 1; i <= n; i++) { const [x, y] = at(i), [p, q] = at(i - 1), r = n1(Math.hypot(x - p, y - q) * .56); d += `A${r} ${r} 0 0 1 ${n1(x)} ${n1(y)}`; } return d + 'Z'; };
// How far down each length reaches. (The curtains, `fluffy`, have four cuts of their own instead.)
const END = { s: 142, m: 164, l: 190, x: 212 };
const DOME = 'C16 34 54 3 100 3S184 34 180 96';
const sheet = b => `M20 96${DOME}C182 ${b - 44} 190 ${b - 22} 180 ${b - 8}Q172 ${b + 3} 158 ${b + 1}L160 ${b - 4}Q150 ${b + 4} 138 ${b - 1}H62Q50 ${b + 4} 40 ${b - 4}L42 ${b + 1}Q28 ${b + 3} 20 ${b - 8}C10 ${b - 22} 18 ${b - 44} 20 96Z`;
const PART = 'M28 104C18 40 54 5 100 5S182 40 172 104L165 100C167 88 166 80 163 73C144 75 124 60 117 39C104 64 66 76 37 73C34 80 33 90 35 100Z';
const CAP = 'M29 98C20 40 56 5 100 5S180 40 171 98L165 92C166 84 164 78 161 73';
export const HAIR = {
  long: b => ({ back: sheet(b), front: PART, pencil: COMBED, tail: SHEEN(b - 14) }),
  halfup: b => ({ back: sheet(b), front: PART, pencil: COMBED, tail: SHEEN(b - 14), top: 'M84 12C70 -2 78 -20 100 -20S130 -2 116 12Z' }),
  bob: b => ({ back: `M20 94C16 34 54 3 100 3S184 34 180 94C186 118 184 ${b - 14} 170 ${b - 6}C150 ${b} 140 ${b - 8} 136 ${b - 14}H64C60 ${b - 8} 50 ${b} 30 ${b - 6}C16 ${b - 14} 14 118 20 94Z`, front: PART, pencil: COMBED, tail: SHEEN(b - 22) }),
  pony: b => ({ back: `M150 30C178 8 206 34 198 74C194 104 196 ${b - 30} 178 ${b - 4}L170 ${b - 10}L163 ${b - 2}C156 ${b - 40} 174 96 164 70ZM26 96C20 36 56 5 100 5S180 36 174 96L166 116H34Z`, front: PART, pencil: COMBED, tail: `M170 30Q190 60 178 ${b - 20}M178 34Q194 70 186 ${b - 40}M164 36Q184 66 172 ${b - 30}` }),
  plaits: b => { const k = Math.max(2, Math.round((b - 118) / 16)), side = s => Array.from({ length: k }, (_, i) => { const x = 100 + s * (74 - i * 2), y = 124 + i * 16; return `M${x - 11} ${y - 8}Q${x} ${y - 13} ${x + 11} ${y - 8}Q${x + 14} ${y + 4} ${x} ${y + 11}Q${x - 14} ${y + 4} ${x - 11} ${y - 8}Z`; }).join('') + `M${100 + s * (74 - k * 2) - 6} ${116 + k * 16}h12l3 13l-9 -3l-9 3Z`; return { back: `M24 98C18 36 56 5 100 5S182 36 176 98L174 124H26Z`, front: PART, pencil: COMBED, tail: '', over: side(-1) + side(1), ties: [-1, 1].map(s => [100 + s * (74 - k * 2), 116 + k * 16]) }; },
  buns: () => ({ back: 'M26 96C20 36 56 5 100 5S180 36 174 96L166 112H34ZM66 14C62 -14 20 -14 22 18C24 38 46 42 58 34ZM134 14C138 -14 180 -14 178 18C176 38 154 42 142 34Z', front: PART, pencil: COMBED + 'M32 12Q44 0 56 12M34 22Q46 10 58 24M144 12Q156 0 168 12M142 24Q154 10 166 22', tail: '' }),
  // Curtains: a middle part, all the fullness above the ears. Very short, the usual, a bit longer at the neck, or a bob.
  fluffy: b => {
    const top = 'M27 48C33 18 68 -4 103 9C138 -4 174 16 179 48', cut = nape => `${top}C192 64 190 85 177 96Q170 100 160 98L150 120H134${nape}66 120H50L40 98Q30 100 23 96C10 85 10 64 27 48Z`;
    return {
      back: { s: 'M32 50C38 22 70 3 103 13C136 3 168 22 174 50C181 66 179 82 170 92L160 98H40L30 92C21 82 19 66 32 50Z', m: cut('C137 132 138 142 132 147H68C62 142 63 132 '),
        l: cut('C146 134 149 150 141 162Q132 160 124 144H76Q68 160 59 162C51 150 54 134 '), x: `${top}C193 64 191 88 181 101C187 116 185 132 173 139Q162 145 149 143Q154 137 150 128H50Q46 137 51 143Q38 145 27 139C15 132 13 116 19 101C9 88 10 64 27 48Z` }[b],
      front: b === 's' ? 'M29 88C24 48 58 16 103 16S180 48 173 88C169 92 167 96 165 103C161 97 160 90 159 81C146 80 124 70 104 46C86 70 60 80 41 82C40 90 39 97 35 103C33 96 32 92 29 88Z'
        : 'M24 92C18 46 54 13 103 13S182 46 176 92C172 97 169 99 167 111C162 104 160 98 159 88C153 88 147 87 142 84C143 82 143 80 142 78C127 76 110 64 104 44C101 64 91 78 74 84C75 81 76 79 76 76C68 84 54 88 41 90C40 99 38 105 33 111C31 99 28 97 24 92Z',
      pencil: b === 's' ? 'M88 24Q58 34 44 62M118 24Q148 34 160 62' : 'M90 20Q56 30 38 66M94 36Q78 58 56 68M114 20Q148 30 164 66M112 36Q124 56 146 66', tail: '' }; },
  curls: b => { const n = Math.min(b, 196); return { back: cloud(100, 78, 76, 72, 13) + `|M30 92Q8 ${n - 30} 28 ${n - 6}Q40 ${n + 6} 50 ${n - 8}Q58 ${n + 2} 68 ${n - 12}H132Q142 ${n + 2} 150 ${n - 8}Q160 ${n + 6} 172 ${n - 6}Q192 ${n - 30} 170 92Z`, front: `M28 104C18 40 58 6 100 6S182 40 172 104Q160 98 163 84Q154 90 148 80Q142 72 146 66Q132 78 122 68Q116 60 118 54Q106 72 92 66Q84 62 84 54Q78 74 62 74Q56 74 54 68Q52 84 38 84Q40 98 28 104Z`, pencil: WISPS, tail: `M22 118q-6 14 4 24M34 124q-6 14 4 24M178 118q6 14 -4 24M166 124q6 14 -4 24` }; },
  short: () => ({ back: 'M30 104C20 40 56 4 100 4S180 40 170 104L160 114H40Z', front: `${CAP}C150 74 140 62 126 58C108 70 76 74 58 64C48 68 40 72 38 78L35 92Z`, pencil: 'M76 20Q50 30 38 62M92 22Q136 24 162 60', tail: '' }),
  hijab: () => ({ back: 'M22 98C16 34 54 2 100 2S184 34 178 98C182 132 172 158 158 166H42C28 158 18 132 22 98Z', front: 'M22 98C16 34 54 2 100 2S184 34 178 98C178 134 146 158 100 158S22 134 22 98ZM40 94C40 122 66 139 100 139S160 122 160 94C160 58 134 44 100 44S40 58 40 94Z', pencil: 'M30 70Q40 24 88 12M36 128Q60 150 96 152M164 128Q150 144 122 150', tail: '' }),
};
const WISPS = [[50, 40, 1], [70, 24, 1], [94, 18, 1], [120, 20, -1], [142, 32, -1], [160, 52, -1], [36, 62, 1], [62, 50, 1], [86, 42, 1], [110, 42, -1], [132, 50, -1], [150, 68, -1], [76, 62, 1], [102, 58, -1], [122, 64, -1], [48, 72, 1]].filter(w => w[1] < 50).map(([x, y, s], i) => `M${x} ${y}q${s * -11} ${5 + i % 3} ${s * -9} ${15 + i % 4}M${x + s * 5} ${y + 1}q${s * -10} ${5 + i % 2} ${s * -9} 13`).join('');
export const ENDS = END;
// Which lengths a hairstyle comes in. These three have just the one.
export const lengths = hair => ['buns', 'short', 'hijab'].includes(hair) ? null : hair === 'fluffy' ? { s: 'very short', m: 'usual', l: 'a bit longer', x: 'like a bob' } : CHOICES.len;

/* clothes. The body is about 74 to 126 wide and 138 to 190 high. sleeve: full, short, puff or none. */
export const TOPS = {
  tee: { sleeve: 'short' }, polo: { sleeve: 'short' }, hoodie: { sleeve: 'full' }, cardigan: { sleeve: 'full' },
  dress: { sleeve: 'short', dress: true }, slip: { sleeve: 'none', dress: true, straps: true }, babydoll: { sleeve: 'puff', dress: true },
  blouse: { sleeve: 'puff' }, corset: { sleeve: 'none', straps: true }, cami: { sleeve: 'none', straps: true }, shirt: { sleeve: 'full' }, vest: { sleeve: 'full', arms: '#fffaf3' },
};
const tie = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 1Q-5 9-8 15M0 1Q5 9 8 15" fill="none" stroke="${dark(c, .9)}" stroke-width="3.4"/><path d="M0 0C-7-10-18-8-16 1C-17 9-7 8 0 0C7 8 17 9 16 1C18-8 7-10 0 0Z" fill="${c}" stroke="${dark(c, .66)}" stroke-width="1.5"/><circle r="3" fill="${dark(c, .88)}"/></g>`;
export { tie };
const SATIN = '#f6b3c4', LACE = '#fffaf5';
const lace = (x0, x1, y, n, r = 3) => Array.from({ length: n }, (_, i) => `<circle cx="${n1(x0 + (x1 - x0) * (i + .5) / n)}" cy="${n1(y + Math.sin((i + .5) / n * Math.PI) * 4)}" r="${r}" fill="${LACE}" stroke="#d9b9bd" stroke-width=".9"/>`).join('');
export const DETAIL = {
  tee: (c, d) => line('M87 141Q100 149 113 141', d, 2), polo: (c, d) => P('M86 138L100 150L92 157L81 143ZM114 138L100 150L108 157L119 143Z', light(c, .12), `stroke="${INK}" stroke-width="1.4"`) + dots([[100, 158], [100, 166]], 1.4, light(c, .7)),
  hoodie: (c, d) => P('M80 138C84 151 116 151 120 138C116 145 84 145 80 138Z', d) + line('M94 149V160M106 149V160', '#fffaf3', 2) + line('M86 186Q88 175 100 175T114 186', d, 2),
  cardigan: (c, d) => P('M88 140L100 162L112 140Q100 147 88 140Z', '#f8d3da') + line('M87 140L100 163L113 140M100 163V191', d, 2) + tie(100, 164, .5, SATIN) + dots([[104, 178], [104, 186]], 1.7, d),
  dress: (c, d) => line('M87 141Q100 149 113 141M77 170Q100 177 123 170', d, 2) + lace(66, 134, 197, 12),
  slip: (c, d) => line('M80 149Q100 154 120 149M79 154Q100 159 121 154M78 159Q100 164 122 159M78 164Q100 169 122 164', d, 1.3) + P('M79 146Q82 141 86 145Q90 140 94 145Q97 141 100 145Q104 141 107 145Q111 140 114 145Q118 141 121 146L120 150Q100 155 80 150Z', c, `stroke="${d}" stroke-width="1.2"`) + tie(82, 139, .36, c) + tie(118, 139, .36, c) + lace(64, 136, 198, 13, 2.6),
  babydoll: (c, d) => line('M78 160Q100 166 122 160', d, 2) + P('M86 139Q100 150 114 139L116 145Q100 157 84 145Z', LACE, 'stroke="#d9b9bd" stroke-width="1"') + tie(100, 161, .62, SATIN) + lace(64, 136, 198, 13, 2.8),
  blouse: (c, d) => P('M84 138Q88 146 92 142Q96 150 100 144Q104 150 108 142Q112 146 116 138Q112 156 100 152Q88 156 84 138Z', LACE, 'stroke="#d9b9bd" stroke-width="1"') + tie(100, 150, .62, SATIN) + line('M100 162V190', d, 1.4) + dots([[100, 170], [100, 180]], 1.5, '#e9a9b8'),
  corset: (c, d) => lace(79, 121, 145, 9, 2.6) + line('M89 152V188M111 152V188', d, 1.4) + line('M95 156L105 163M105 156L95 163M95 165L105 172M105 165L95 172M95 174L105 181M105 174L95 181', SATIN, 1.6) + tie(100, 184, .5, SATIN),
  cami: (c, d) => line('M84 148V189M90 150V191M96 151V191M102 151V191M108 151V191M114 149V190', light(c, .62), 2.2) + tie(100, 150, .4, SATIN),
  shirt: (c, d) => P('M88 139L93 190H107L112 139Q100 148 88 139Z', '#fffdf8') + line('M88 140L93 190M112 140L107 190', d, 1.6) + line('M80 146L82 189M86 158L87 190M120 146L118 189M114 158L113 190', light(c, .55), 1.8) + P('M86 137L92 152L79 146ZM114 137L108 152L121 146Z', light(c, .2), `stroke="${INK}" stroke-width="1.2"`),
  vest: (c, d) => P('M87 138L100 157L113 138Q100 146 87 138Z', '#fffaf3', `stroke="${d}" stroke-width="2"`) + line('M76 184Q100 191 124 184', d, 3) + line('M84 162l5 6l5-6l6 6l6-6l5 6l5-6', light(c, .5), 1.6) + tie(100, 146, .5, '#7d3345'),
};
// Little things printed on the cloth. The spots stay clear of the edges, so nothing needs cutting out.
const SPOTS = { top: [[83, 168], [93, 172], [107, 170], [117, 167], [86, 180], [100, 182], [114, 180]], dress: [[80, 172], [92, 175], [106, 174], [119, 172], [74, 183], [87, 186], [100, 185], [113, 187], [126, 183], [93, 193], [107, 193]] };
export const PRINT = {
  plain: () => '',
  roses: (s, c) => SPOTS[s].map(([x, y], i) => `<path d="M${x + 2} ${y + 1}l3.5 2" stroke="#8fae8a" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="${i % 3 ? 2 : 2.6}" fill="${i % 2 ? '#e2718d' : '#f09fb2'}"/><circle cx="${x + .4}" cy="${y - .4}" r=".8" fill="#fff0f3"/>`).join(''),
  dots: (s, c) => dots(SPOTS[s], 1.7, c === '#fffdf8' ? '#7a5a60' : '#fffdf8'),
  hearts: (s, c) => SPOTS[s].map(([x, y]) => `<path transform="translate(${x} ${y}) scale(.3)" d="M0 9C-13 0-12-9-6-10C-3-10.5-1-9 0-6C1-9 3-10.5 6-10C12-9 13 0 0 9Z" fill="#e2718d"/>`).join(''),
  stripes: (s, c) => line(s === 'top' ? 'M76 162Q100 168 124 162M75 171Q100 177 125 171M75 180Q100 186 125 180' : 'M75 172Q100 178 125 172M70 181Q100 188 130 181M66 190Q100 197 134 190', c === '#fffdf8' ? '#d97a72' : '#fffdf8', 3),
  gingham: (s, c) => `<g opacity=".5">${line(s === 'top' ? 'M76 165Q100 171 124 165M75 177Q100 183 125 177M84 160V188M95 162V191M106 162V191M117 160V188' : 'M76 171Q100 177 124 171M71 181Q100 188 129 181M67 191Q100 198 133 191M82 168L76 196M94 170L91 199M106 170L109 199M118 168L124 196', c === '#fffdf8' ? '#ee9fb3' : '#fffdf8', 4)}</g>`,
};
export const BOTTOM = {
  shorts: () => P('M74 180H126L128 197H102L100 191L98 197H72Z', '#fffdf8', `stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"`),
  ruffle: () => P('M77 175H123L132 189Q100 196 68 189Z', '#f8d3da', `stroke="${INK}" stroke-width="1.4"`) + P('M70 186Q100 193 130 186L136 199Q100 207 64 199Z', '#fbe4e8', `stroke="${INK}" stroke-width="1.4"`) + lace(65, 135, 200, 13, 2.6) + line('M84 178L80 188M100 178V191M116 178L120 188M82 192L78 200M100 194V204M118 192L122 200', '#e7aab7', 1.3),
  plaid: () => P('M77 175H123L134 199Q100 206 66 199Z', '#c98a9b', `stroke="${INK}" stroke-width="1.4"`) + `<g opacity=".55">${line('M84 177L78 201M95 177L92 203M106 177L109 203M117 177L123 201M74 184Q100 190 126 184M70 193Q100 200 130 193', '#fff3f5', 2.4)}</g>` + tie(82, 181, .5, SATIN),
};
export const SHOE = { // the left one, the right one is its mirror
  trainers: '<path d="M80 204H98V207Q98 213 92 213H84Q77 213 80 204Z" fill="#fffaf3"/>', mary: `<path d="M81 198H98V205H81Z" fill="#fffdf9"/><path d="M80 204H98V207Q98 213 92 213H84Q77 213 80 204Z" fill="#3d3034"/><path d="M81 203H98" stroke="#3d3034" stroke-width="2.4"/><path d="M80 198q2.5 3 4.5 0q2.5 3 4.5 0q2.5 3 4.5 0q2.5 3 4.5 0" stroke="#d9b9bd" stroke-width="1.2" fill="none"/>`,
  ballet: `<path d="M80 205H98V207Q98 213 92 213H84Q77 213 80 205Z" fill="${SATIN}"/><path d="M81 188L98 196M98 188L81 196M81 196L98 204M98 196L81 204" stroke="#ee94ab" stroke-width="1.7" fill="none"/>`, boots: '<path d="M80 194H98V207Q98 213 92 213H84Q77 213 79 204Z" fill="#6d4a3c"/><path d="M80 197H98" stroke="#a8806c" stroke-width="2.5" fill="none"/>',
};
/* on the head */
const SAT = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" stroke="#d98a9d" stroke-width="1.4" stroke-linejoin="round"><path d="M-3 4L-20 30L-9 28L-4 35L4 8ZM3 4L30 18L24 23L27 30L0 10Z" fill="#f9c6d2"/><path d="M0 0C-8-12-32-16-32-4C-31 10-14 13 0 2C12 9 32 4 31-8C28-20 8-12 0 0Z" fill="#fbd3dc"/><path d="M-6 0Q-18-4-26-4M7-1Q18-7 25-9" fill="none"/><rect x="-6" y="-6" width="12" height="12" rx="4" fill="#f6b3c4"/></g>`;
export const EXTRA = {
  none: () => '',
  satin: () => SAT(56, 34, .86, -8) + `<path d="M60 42V54" stroke="#e79bb0" stroke-width="1.4"/><path transform="translate(61 63) scale(1.25)" d="M0-9L2.6-3L9-2.600L4 1.600L5.6 8L0 4.500L-5.6 8L-4 1.600L-9-2.600L-2.6-3Z" fill="none" stroke="#f3a5b9" stroke-width="3.2" stroke-linejoin="round"/>`,
  clip: () => '<g transform="translate(60 44) rotate(-34)"><ellipse rx="15" ry="6" fill="none" stroke="#c9809c" stroke-width="5.5"/><ellipse rx="15" ry="6" fill="none" stroke="#f0afc4" stroke-width="3.4"/></g>',
  bows: () => tie(38, 40, 1, '#f6b3c4') + tie(162, 40, 1, '#f6b3c4'),
  ribbon: () => `<path d="M154 34Q178 60 170 96Q166 122 176 146M150 36Q164 70 156 104Q152 130 160 152" fill="none" stroke="#f6b3c4" stroke-width="5"/>` + tie(150, 32, 1.3, '#f6b3c4'),
  pearls: () => Array.from({ length: 15 }, (_, i) => { const a = Math.PI * (1.1 + i * .8 / 14); return `<circle cx="${n1(100 + Math.cos(a) * 73)}" cy="${n1(72 + Math.sin(a) * 56)}" r="4.6" fill="#fffaf5" stroke="#d8c3c0" stroke-width="1.2"/><circle cx="${n1(98.8 + Math.cos(a) * 73)}" cy="${n1(70.6 + Math.sin(a) * 56)}" r="1.3" fill="#fff"/>`; }).join(''),
  bow: () => SAT(144, 28, .95, 16),
  flower: () => `<g transform="translate(150 42)">${[0, 72, 144, 216, 288].map(a => `<ellipse transform="rotate(${a})" cy="-10" rx="7.5" ry="9.5" fill="#fbd3dc" stroke="#d98a9d" stroke-width="1.3"/>`).join('')}<circle r="5" fill="#f3c767"/></g>`,
  cat: H => P('M34 40L30-14L76 14ZM166 40L170-14L124 14Z', H, `stroke="${H}" stroke-width="4" stroke-linejoin="round"`) + P('M42 28L39 0L63 15ZM158 28L161 0L137 15Z', '#f4a3b6'),
  bunny: () => `<g stroke="${INK}" stroke-width="1.6" fill="#fffaf3"><ellipse cx="66" cy="-8" rx="13" ry="32" transform="rotate(-10 66 -8)"/><ellipse cx="134" cy="-8" rx="13" ry="32" transform="rotate(10 134 -8)"/></g><g fill="#f6c3ce"><ellipse cx="66" cy="-6" rx="6" ry="22" transform="rotate(-10 66 -6)"/><ellipse cx="134" cy="-6" rx="6" ry="22" transform="rotate(10 134 -6)"/></g>`,
};
export const NECK = {
  none: '', pearls: dots([[86, 142], [90, 145], [95, 147], [100, 148], [105, 147], [110, 145], [114, 142]], 2.5, '#fffaf5').replaceAll('/>', ' stroke="#cdb4b4" stroke-width=".9"/>'),
  choker: `<path d="M85 141Q100 148 115 141" fill="none" stroke="#5a3a44" stroke-width="3.4"/>` + tie(100, 146, .42, '#7d3345'), locket: line('M86 140Q100 152 114 140', '#d9ae5c', 1.4) + '<path transform="translate(100 151) scale(.42)" d="M0 9C-13 0-12-9-6-10C-3-10.5-1-9 0-6C1-9 3-10.5 6-10C12-9 13 0 0 9Z" fill="#f0cf7c" stroke="#b98a2e" stroke-width="3"/>',
};
export const EARS = {
  none: '', pearl: '<circle cx="27" cy="117" r="4.5" fill="#fffaf5" stroke="#cdb4b4" stroke-width="1.2"/><circle cx="173" cy="117" r="4.5" fill="#fffaf5" stroke="#cdb4b4" stroke-width="1.2"/>',
  star: [27, 173].map(x => `<path transform="translate(${x} 120) scale(.75)" d="M0-9L2.6-3L9-2.600L4 1.600L5.6 8L0 4.500L-5.6 8L-4 1.600L-9-2.600L-2.6-3Z" fill="#f8d98a" stroke="#c99a3c" stroke-width="1.6"/>`).join(''),
  hoop: '<circle cx="27" cy="119" r="6" fill="none" stroke="#b9b3b8" stroke-width="2.6"/><circle cx="173" cy="119" r="6" fill="none" stroke="#b9b3b8" stroke-width="2.6"/>',
};
