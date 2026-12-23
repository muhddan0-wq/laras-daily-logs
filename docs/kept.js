// What the garden keeps: the things in it, the food, and how well fed they are. No drawing here, so /test/ can check it.
// what it is called, how wide, how it behaves, and where it lights up at night (part across, part down, size)
export const THINGS = {
  flowers: { 'hydrangea-blue': ['blue hydrangea', 84, 'sway'], 'hydrangea-pink': ['pink hydrangea', 84, 'sway'], 'hydrangea-lilac': ['lilac hydrangea', 84, 'sway'], tulips: ['tulips', 74, 'sway'], daisies: ['daisies', 72, 'sway'], roses: ['rose bush', 84, 'sway'], lavender: ['lavender', 66, 'sway'], sunflowers: ['sunflowers', 66, 'sway'] },
  trees: { cherry: ['cherry tree', 176, 'sway'], oak: ['big green tree', 176, 'sway'], pine: ['pine tree', 104, 'sway'] },
  homes: { cottage: ['cottage', 186, '', [[.29, .72, 34], [.71, .72, 34], [.5, .37, 26]]], toadstool: ['toadstool house', 150, '', [[.34, .73, 26], [.66, .73, 26]]], treehouse: ['tree house', 190, '', [[.503, .63, 34], [.2, .5, 12], [.35, .53, 12], [.65, .53, 12], [.82, .47, 12]]] },
  'cosy things': { pond: ['pond', 196, 'flat'], arch: ['rose arch', 122, '', [[.18, .4, 14], [.35, .22, 14], [.5, .17, 14], [.65, .22, 14], [.82, .4, 14]]], bench: ['bench', 104, ''], swing: ['swing', 104, ''], lantern: ['lantern', 38, '', [[.5, .24, 74]]], picnic: ['picnic', 118, 'flat'], fence: ['fence', 122, ''], stones: ['stepping stones', 112, 'flat'] },
  friends: { bunny: ['bunny', 50, 'pal'], frog: ['frog', 46, 'pal'], snail: ['snail', 46, 'pal'], mochi: ['mochi cat', 56, 'pal'], mushroom: ['shy mushroom', 42, 'pal'], duck: ['duck', 38, 'pal'], bee: ['round bee', 38, 'pal'] },
};
export const ALL = Object.assign({}, ...Object.values(THINGS)), SCENES = { meadow: 'meadow', blossom: 'cherry blossom', lavender: 'lavender', snow: 'snow' };
const START = [['cherry', .85, .06], ['treehouse', .24, .1], ['pine', .5, 0], ['fence', .62, .1], ['pond', .7, .36], ['duck', .64, .3], ['hydrangea-blue', .09, .36], ['hydrangea-pink', .27, .33], ['lantern', .43, .28], ['daisies', .89, .54], ['tulips', .1, .66], ['frog', .88, .36], ['lavender', .9, .76], ['hydrangea-lilac', .73, .8], ['bunny', .28, .8], ['snail', .5, .86]].map(([n, x, y]) => ({ n, x, y, k: 1, f: false }));
export const FOOD = ['strawberry', 'dumpling', 'toast', 'macaron', 'peach'].map(n => 's:' + n), MOST = 150;

/* what is kept. Anything saved or restored goes through these. */
export const within = (v, a, b, d) => Number.isFinite(+v) && v !== null ? Math.max(a, Math.min(b, +v)) : d;
export const cleanGarden = g => ({
  scene: Object.hasOwn(SCENES, g?.scene) ? g.scene : 'meadow', weather: ['clear', 'cloudy', 'rain'].includes(g?.weather) ? g.weather : 'clear',
  items: (Array.isArray(g?.items) ? g.items.filter(i => i && Object.hasOwn(ALL, i.n)) : START).slice(0, MOST).map(i => ({ n: i.n, x: within(i.x, 0, 1, .5), y: within(i.y, 0, 1, .5), k: within(i.k, .5, 1.8, 1), f: !!i.f })),
});
export const cleanMenu = m => [...new Set(Array.isArray(m) ? m : [])].filter(s => /^(s:[a-z-]+|f:[a-z]+|m:[\w-]{36})$/.test(s)).slice(0, 60);
export const cleanFed = f => [0, 1].map(i => ({ at: within(f?.[i]?.at, 0, 8e15, 0), n: within(f?.[i]?.n, -4, 10, 0) })); // one for each of them

/* how well fed they are. Each bite adds one. 36 hours after the last meal they are skin and bones; anyone overfed slims down first, three a day */
export function tummy(fed, now = Date.now()) {
  if (!fed.at) return 0;
  const days = Math.max(0, now - fed.at) / 864e5, slim = Math.max(0, fed.n - 3) / 3, n = Math.min(3, fed.n), left = days - slim;
  if (left < 0) return fed.n - days * 3;
  return n > -3 && left < 1.5 ? n - (n + 3) * left / 1.5 : Math.max(-4, Math.min(n, -3) - Math.max(0, n > -3 ? left - 1.5 : left) * 2);
}
export const sizeOf = n => n <= -3 ? -2 : n <= -1.5 ? -1 : n < 4 ? 0 : n < 8 ? 1 : 2;
