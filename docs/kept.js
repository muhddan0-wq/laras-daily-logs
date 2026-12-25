// What the garden and the house keep: the things in them, the food, and how well fed they are. No drawing here, so /test/ can check it.
// what it is called, how wide, how it behaves, and where it lights up at night (part across, part down, size)
import { TUNE, ARTWORK } from './lib.js';
export const THINGS = {
  flowers: { 'hydrangea-blue': ['blue hydrangea', 84, 'sway'], 'hydrangea-pink': ['pink hydrangea', 84, 'sway'], 'hydrangea-lilac': ['lilac hydrangea', 84, 'sway'], tulips: ['tulips', 74, 'sway'], daisies: ['daisies', 72, 'sway'], roses: ['rose bush', 84, 'sway'], lavender: ['lavender', 66, 'sway'], sunflowers: ['sunflowers', 66, 'sway'] },
  trees: { cherry: ['cherry tree', 176, 'sway'], oak: ['big green tree', 176, 'sway'], pine: ['pine tree', 104, 'sway'] },
  homes: { cottage: ['cottage', 186, '', [[.29, .72, 34], [.71, .72, 34], [.5, .37, 26]]], toadstool: ['toadstool house', 150, '', [[.34, .73, 26], [.66, .73, 26]]], treehouse: ['tree house', 190, '', [[.503, .63, 34], [.2, .5, 12], [.35, .53, 12], [.65, .53, 12], [.82, .47, 12]]] },
  'cosy things': { pond: ['pond', 196, 'flat'], arch: ['rose arch', 122, '', [[.18, .4, 14], [.35, .22, 14], [.5, .17, 14], [.65, .22, 14], [.82, .4, 14]]], bench: ['bench', 104, ''], swing: ['swing', 104, ''], lantern: ['lantern', 38, '', [[.5, .24, 74]]], picnic: ['picnic', 118, 'flat'], fence: ['fence', 122, ''], stones: ['stepping stones', 112, 'flat'], bezza: ['our car', 205, 'car'] },
  friends: { bunny: ['bunny', 50, 'pal'], frog: ['frog', 46, 'pal'], snail: ['snail', 46, 'pal'], mochi: ['mochi cat', 56, 'pal'], mushroom: ['shy mushroom', 42, 'pal'], duck: ['duck', 38, 'pal'], bee: ['round bee', 38, 'pal'] },
};
// What we bring home from a date (dates.js). They are in the drawer once we have been there.
export const SOUVENIRS = { bear: ['the bear I won', 66, ''], tub: ['popcorn tub', 52, ''], shells: ['jar of shells', 46, ''], mortar: ['a tiny mortar', 62, ''], kite: ['our kite', 74, 'wall'], strip: ['photo booth strip', 44, 'wall'], goldmic: ['the golden microphone', 46, ''], globe: ['Cameron in a globe', 70, '', [[.5, .42, 70]]] };
// What lives in the pond, and what it says about itself.
export const FISH = { koi: ['a koi', 'pretty, and knows it'], gold: ['a goldfish', 'already forgot you'], moon: ['a moon fish', 'only awake at night'], keli: ['ikan keli', 'handsome moustache'], puffer: ['a puffer fish', 'not angry, just round'], squid: ['a sotong', 'very lost'], turtle: ['a turtle', 'in no hurry'], duck: ['a rubber duck', 'whose is this?'], boot: ['an old boot', 'size 42, one careful owner'], sock: ['the missing sock', 'so THIS is where it went'], bottle: ['a letter in a bottle', 'it says: hi'], heart: ['a pink stone heart', 'keep this one'] };
// The house. `wall` hangs on the wall. Anything with lights can be switched on and off.
export const ROOM = {
  couches: { 'couch-cream': ['cream couch', 350, 'couch'], 'couch-pink': ['pink couch', 350, 'couch'], 'couch-sage': ['green couch', 350, 'couch'] },
  beds: { 'bed-pink': ['pink bed', 190, 'bed'], 'bed-lilac': ['lilac bed', 190, 'bed'], 'bed-sage': ['green bed', 190, 'bed'] },
  'tables and shelves': { table: ['coffee table', 118, ''], sidetable: ['round pink table', 104, ''], bedside: ['bedside table', 92, ''], dresser: ['chest of drawers', 176, ''], desk: ['writing desk', 190, ''], shelf: ['book shelf', 150, ''], wallshelf: ['empty wall shelf', 150, 'wall'] },
  'flowers and plants': { vase: ['daisies in a vase', 58, ''], tulipjug: ['tulips in a jug', 56, ''], rosevase: ['roses in a vase', 62, ''], sunvase: ['sunflowers in a jar', 60, ''], lavpot: ['pot of lavender', 52, ''], orchid: ['orchid', 50, ''], cactus: ['smiling cactus', 46, ''], succulents: ['three little succulents', 84, ''], plant: ['happy plant', 92, ''], monstera: ['big leafy plant', 140, ''], ivy: ['hanging ivy', 84, 'wall'] },
  lights: { lamp: ['tall lamp', 92, '', [[.5, .2, 150]]], tablelamp: ['table lamp', 64, '', [[.5, .32, 125]]], mushlamp: ['mushroom lamp', 58, '', [[.5, .34, 105]]], bunnylight: ['bunny night light', 50, '', [[.5, .64, 95]]], candles: ['candles', 66, '', [[.25, .4, 46], [.5, .2, 58], [.75, .46, 46]]], moonlamp: ['moon lamp', 78, '', [[.5, .37, 120]]], starlights: ['hanging stars', 250, 'wall', [58, 82, 40, 94, 62, 88, 44, 78, 54].map((y, i) => [(18 + i * 33) / 300, (y + 4) / 110, 24])], fairy: ['fairy lights', 380, 'wall', Array.from({ length: 9 }, (_, i) => [(18 + i * 44) / 380, (14 + Math.abs(Math.sin((14 + i * 44) / 124 * Math.PI)) * 21) / 56, 26])] },
  rugs: { 'rug-red': ['red patterned rug', 330, 'flat'], 'rug-round': ['round heart rug', 270, 'flat'], 'rug-daisy': ['daisy rug', 270, 'flat'] },
  'little things': { books: ['books and a coffee', 62, ''], teaset: ['tea for two', 80, ''], alarm: ['alarm clock', 38, ''], fishbowl: ['goldfish bowl', 58, ''], teddy: ['teddy bear', 58, ''], sweetjar: ['jar of sweets', 42, ''], musicbox: ['music box', 48, ''], yarn: ['basket of yarn', 70, ''] },
  'cosy things': { tv: ['TV', 172, 'tv'], fireplace: ['fireplace', 210, '', [[.5, .72, 170]]], mirror: ['standing mirror', 100, ''], easel: ['painting easel', 116, ''], suitcase: ['holiday suitcase', 100, ''], player: ['record player', 104, 'music'], jukebox: ['jukebox', 100, 'music'] },
  "Spot's things": { cushion: ['pink floor cushion', 140, 'nest'], catbed: ["Spot's bed", 126, 'nest'], tower: ["Spot's tower", 104, 'nest'], bowl: ["Spot's ice bowl", 50, 'bowl'] },
  'on the wall': { frames: ['picture frames', 96, 'wall'], bigframe: ['photo frame', 74, 'wall'], garland: ['heart garland', 190, 'wall'], ledge: ['little shelf', 130, 'wall'], seaview: ['painting of the sea', 118, 'wall'], heartclock: ['heart clock', 70, 'wall'], roundmirror: ['sun mirror', 84, 'wall'], dreamcatcher: ['dreamcatcher', 62, 'wall'] },
  souvenirs: SOUVENIRS,
};
// The kitchen, which borrows some things from the living room. `cook` is a counter to cook at, `dine` a table to eat at.
export const KITCHEN = {
  'cooking counters': { 'island-pink': ['pink counter', 360, 'cook'], 'island-cream': ['cream counter', 360, 'cook'], 'island-sage': ['green counter', 360, 'cook'] },
  'dining tables': { 'dining-pink': ['pink dining table', 330, 'dine'], 'dining-sage': ['green dining table', 330, 'dine'], 'dining-blue': ['blue dining table', 330, 'dine'] },
  cupboards: { 'fridge-pink': ['pink fridge', 140, ''], 'fridge-mint': ['mint fridge', 140, ''], 'fridge-cream': ['cream fridge', 140, ''], sink: ['sink', 330, ''], oven: ['oven', 140, ''] },
  'tables and shelves': ROOM['tables and shelves'],
  'for the counter': { toaster: ['toaster', 66, ''], kettle: ['yellow kettle', 60, ''], mixer: ['cake mixer', 76, ''], cakestand: ['strawberry cake', 66, ''], fruitbowl: ['bowl of fruit', 70, ''], cookiejar: ['cookie jar', 48, ''], utensils: ['spoons in a pot', 46, ''], teaset: ROOM['little things'].teaset, crate: ['fruit crate', 96, ''], herbs: ['pots of herbs', 96, ''] },
  'flowers and plants': ROOM['flowers and plants'],
  'cosy things': { tvcart: ['TV on a trolley', 172, 'tv'], player: ROOM['cosy things'].player, jukebox: ROOM['cosy things'].jukebox },
  rugs: { 'rug-check': ['checked rug', 330, 'flat'], 'rug-straw': ['strawberry rug', 270, 'flat'], 'rug-round': ROOM.rugs['rug-round'], 'rug-daisy': ROOM.rugs['rug-daisy'] },
  lights: ROOM.lights, "Spot's things": ROOM["Spot's things"],
  'on the wall': { bunting: ['strawberry bunting', 250, 'wall'], plates: ['shelf of plates', 104, 'wall'], pans: ['hanging pans', 116, 'wall'], spices: ['rack of spices', 124, 'wall'], menuboard: ['menu board', 88, 'wall'], catclock: ['cat clock', 56, 'wall'], ...ROOM['on the wall'] },
};
// Where something small can stand: how much of the picture the top takes, from left to right and from top to bottom.
const COUNTER = [.05, .95, .12, .34], CLOTH = [.07, .93, .12, .38], FRIDGE = [.12, .88, .03, .045];
export const TOPS = { table: [.18, .82, .29, .53], sidetable: [.14, .86, .16, .31], bedside: [.12, .88, .08, .15], dresser: [.08, .92, .07, .16], desk: [.08, .92, .08, .23], fireplace: [.07, .93, .09, .16], shelf: [.08, .92, .03, .04], wallshelf: [.06, .94, .19, .24], sink: [.04, .96, .28, .31], oven: [.08, .92, .32, .35], 'island-pink': COUNTER, 'island-cream': COUNTER, 'island-sage': COUNTER, 'dining-pink': CLOTH, 'dining-sage': CLOTH, 'dining-blue': CLOTH, 'fridge-pink': FRIDGE, 'fridge-mint': FRIDGE, 'fridge-cream': FRIDGE };
// What is small enough to stand there: lamps, flowers, little things, what goes on the counter, and souvenirs.
const { monstera, ...POTS } = ROOM['flowers and plants'];
export const SMALL = new Set([...Object.entries({ ...ROOM.lights, ...POTS, ...ROOM['little things'], ...KITCHEN['for the counter'], ...SOUVENIRS })].filter(([, t]) => t[2] !== 'wall').map(([n]) => n));
export const WALLS = { rose: 'rose', sage: 'leaves', butter: 'daisies', lilac: 'lilac hearts', sky: 'clouds', tiles: 'pink tiles', mint: 'mint tiles', straw: 'strawberries' }, FLOORS = { parquet: 'parquet', pale: 'pale wood', check: 'pink squares', carpet: 'soft carpet', mint: 'mint squares', tile: 'warm tiles' };
export const OUTDOORS = Object.assign({}, ...Object.values(THINGS)), INDOORS = Object.assign({}, ...Object.values(ROOM), ...Object.values(KITCHEN)), ALL = { ...OUTDOORS, ...INDOORS }, SCENES = { meadow: 'meadow', blossom: 'cherry blossom', lavender: 'lavender', snow: 'snow' };
const START = [['cherry', .85, .06], ['treehouse', .24, .1], ['pine', .5, 0], ['fence', .62, .1], ['pond', .7, .36], ['duck', .64, .3], ['hydrangea-blue', .09, .36], ['hydrangea-pink', .27, .33], ['lantern', .43, .28], ['daisies', .89, .54], ['tulips', .1, .66], ['frog', .88, .36], ['lavender', .9, .76], ['hydrangea-lilac', .73, .8], ['bunny', .28, .8], ['snail', .5, .86], ['bezza', .29, .56]].map(([n, x, y]) => ({ n, x, y, k: 1, f: false }));
const HOME = [['shelf', .87, .03], ['couch-cream', .38, .17], ['tv', .84, .24], ['lamp', .05, .2], ['rug-red', .5, .46], ['table', .42, .4], ['plant', .07, .42], ['catbed', .83, .53], ['bowl', .63, .56], ['bed-pink', .27, .9], ['player', .85, .9], ['fairy', .5, .38], ['frames', .85, .56]].map(([n, x, y]) => ({ n, x, y, k: 1, f: false, on: true }));
const COOK = [['fridge-pink', .12, .06], ['sink', .5, .03], ['oven', .87, .07], ['island-pink', .5, .37], ['rug-check', .42, .96], ['dining-pink', .43, .88, .92], ['tvcart', .86, .62, .75], ['bowl', .1, .5], ['jukebox', .87, .93, .85], ['plates', .86, .62], ['catclock', .08, .56]].map(([n, x, y, k = 1]) => ({ n, x, y, k, f: false, on: true }));
export const TREATS = ['ice', 'fish', 'biscuits'], FOOD = ['strawberry', 'dumpling', 'toast', 'macaron', 'peach', 'ozempic'].map(n => 's:' + n), MOST = 150;

/* what is kept. Anything saved or restored goes through these. */
export const within = (v, a, b, d) => Number.isFinite(+v) && v !== null ? Math.max(a, Math.min(b, +v)) : d;
// How far a room goes, in screens. Each was one screen once (0 to 1): the living room grew to the right and the kitchen to the left, so everything stays where it was.
export const SPAN = { house: [0, 2], kitchen: [-1, 1] };
// `id`: something stands on this one. `top`: what it stands on (that id), and where on the picture of it, across and down.
const ontop = i => ({ ...(Object.hasOwn(TOPS, i.n) && Number.isInteger(i.id) && { id: i.id }), ...(SMALL.has(i.n) && Array.isArray(i.top) && Number.isInteger(i.top[0]) && { top: [i.top[0], within(i.top[1], 0, 1, .5), within(i.top[2], 0, 1, .2)] }) });
const things = (l, known, start, [lo, hi] = [0, 1]) => (Array.isArray(l) ? l.filter(i => i && Object.hasOwn(known, i.n)) : start).slice(0, MOST).map(i => ({ n: i.n, x: within(i.x, lo, hi, .5), y: within(i.y, 0, 1, .5), k: within(i.k, .5, 1.8, 1), f: !!i.f, ...(known === INDOORS && { on: i.on !== false, ...ontop(i) }) })).map((i, _, all) => { if (i.top && !all.some(t => t.id === i.top[0])) delete i.top; return i; });
// Something new in a garden or a house from before it: put once where there is the most room. Put away is put away: `tuned` and `car` remember it.
function withOne(l, n, spots, known) { if (l.length >= MOST || l.some(i => i.n === n)) return l; const room = ([x, y]) => Math.min(...l.filter(i => !['wall', 'flat'].includes(known[i.n][2])).map(i => Math.hypot(i.x - x, (i.y - y) * 1.4)), 9), [x, y] = spots.reduce((a, b) => room(b) > room(a) + .05 ? b : a); return [...l, { n, x, y, k: 1, f: false, ...(known === INDOORS && { on: true }) }]; }
export const cleanGarden = g => ({
  scene: Object.hasOwn(SCENES, g?.scene) ? g.scene : 'meadow', weather: ['clear', 'cloudy', 'rain'].includes(g?.weather) ? g.weather : 'clear',
  car: true, items: g?.car || !Array.isArray(g?.items) ? things(g?.items, OUTDOORS, START) : withOne(things(g.items, OUTDOORS, START), 'bezza', [[.29, .56], [.7, .6], [.3, .74], [.7, .8], [.3, .2], [.68, .2]], OUTDOORS),
});
export const SONGS = 30, songName = n => String(n ?? '').replace(/[_\s]+/g, ' ').trim().slice(0, 40) || 'our song';
// The songs in the jukebox: Spotify ones by their address. Files from the phone (`id`) could be added in version 17, and stay until she takes them off.
export const cleanSongs = l => (Array.isArray(l) ? l : []).filter((s, i, a) => (TUNE.test(s?.uri) || /^[\w-]{36}$/.test(s?.id)) && a.findIndex(x => (x?.uri ?? x?.id) === (s.uri ?? s.id)) === i).slice(0, SONGS)
  .map(s => TUNE.test(s.uri) ? { uri: s.uri, title: String(s.title ?? '').slice(0, 200), artist: String(s.artist ?? '').slice(0, 200), art: ARTWORK.test(s.art) ? s.art : '' } : { id: s.id, name: songName(s.name) });
const withPlayer = l => l.some(i => INDOORS[i.n][2] === 'music') ? l : withOne(l, 'player', [[.85, .9], [.62, .92], [.88, .7], [.1, .66], [.62, .1], [.1, .08]], INDOORS);
export const cleanHome = h => ({
  tuned: true, wall: Object.hasOwn(WALLS, h?.wall) ? h.wall : 'rose', floor: Object.hasOwn(FLOORS, h?.floor) ? h.floor : 'parquet', been: !!h?.been, // been: she has found the door
  items: h?.tuned ? things(h.items, INDOORS, HOME, SPAN.house) : withPlayer(things(h?.items, INDOORS, HOME, SPAN.house)),
});
export const cleanKitchen = h => ({ wall: Object.hasOwn(WALLS, h?.wall) ? h.wall : 'tiles', floor: Object.hasOwn(FLOORS, h?.floor) ? h.floor : 'mint', items: things(h?.items, INDOORS, COOK, SPAN.kitchen) });
// Dates and fishing: what we brought home, what we met in the pond, whether Spot comes along, and the last day a memory was told.
export const cleanOutings = o => ({ gifts: Object.keys(SOUVENIRS).filter(n => o?.gifts?.includes?.(n)), fish: Object.keys(FISH).filter(n => o?.fish?.includes?.(n)), spot: o?.spot !== false, day: String(o?.day ?? '').slice(0, 20), roach: within(o?.roach, 0, 8e15, 0) }); // roach: when the next cockroach comes
// The question of the day. log: what we answered on which day, Lara first. own: questions we wrote. out: what still has to go to the other phone.
export const LONG = 400, ASKED = 160, dayOf = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const isDay = d => /^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(d), words = (t, n) => typeof t === 'string' ? t.trim().slice(0, n) : '';
export function cleanDaily(d) {
  const log = Object.fromEntries(Object.entries(d?.log ?? {}).filter(([day, e]) => isDay(day) && words(e?.q, 1)).sort(([a], [b]) => a < b ? 1 : -1).slice(0, 2000).map(([day, e]) => [day, { q: words(e.q, 200), a: [0, 1].map(i => words(e.a?.[i], LONG) || null) }]));
  const own = (Array.isArray(d?.own) ? d.own : []).filter((o, i, l) => /^[\w-]{36}$/.test(o?.id) && isDay(o.day) && words(o.q, 1) && l.findIndex(x => x?.id === o.id) === i).slice(-500).map(o => ({ id: o.id, q: words(o.q, ASKED), by: o.by === 0 ? 0 : 1, day: o.day }));
  return { log, own, out: (Array.isArray(d?.out) ? d.out : []).filter(p => /^[\w-]{36}$/.test(p?.id) && p.daily).slice(-200) };
}
// Which of our own questions is asked on which day. Both phones work it out the same way, also when we picked the same day.
export function scheduled(own) {
  const days = {}; for (const o of [...own].sort((a, b) => a.day < b.day ? -1 : a.day > b.day ? 1 : a.by - b.by || (a.id < b.id ? -1 : 1))) { let d = o.day; while (days[d]) d = dayOf(new Date(+d.slice(0, 4), d.slice(5, 7) - 1, +d.slice(8) + 1)); days[d] = o; } return days;
}
// A backup and what is on the phone now, together.
export const bothDaily = (a, b) => cleanDaily({ log: Object.fromEntries([...new Set([...Object.keys(a.log), ...Object.keys(b.log)])].map(d => { const x = a.log[d] ?? b.log[d], y = b.log[d] ?? x; return [d, { q: x.q, a: [0, 1].map(i => x.a[i] ?? y.a[i]) }]; })), own: [...a.own, ...b.own], out: a.out });
export const cleanMenu = m => [...new Set(Array.isArray(m) ? m : [])].filter(s => /^(s:[a-z-]+|f:[a-z]+|m:[\w-]{36})$/.test(s)).slice(0, 60);
export const cleanFed = f => [0, 1].map(i => ({ at: within(f?.[i]?.at, 0, 8e15, 0), n: within(f?.[i]?.n, -4, 10, 0) })); // one for each of them

/* on this day: a page made on the same day of the month, months or years ago. Whole years first, then the ones with a photo */
export function thisDay(pages, now = new Date()) {
  const l = pages.map(p => { const d = new Date(p.created); return { page: p, src: p.items.find(i => i.k === 'photo' && i.src?.startsWith('m:'))?.src, months: d.getDate() === now.getDate() ? (now.getFullYear() - d.getFullYear()) * 12 + now.getMonth() - d.getMonth() : 0 }; }).filter(o => o.months > 0);
  const worth = o => (o.months % 12 ? 0 : 4) + (o.src ? 2 : 0); return l.sort((a, b) => worth(b) - worth(a) || a.months - b.months)[0];
}
export const ago = m => m % 12 ? m === 1 ? 'a month ago today' : `${m} months ago today` : m === 12 ? 'a year ago today' : `${m / 12} years ago today`;

/* how well fed they are. Each bite adds one. 36 hours after the last meal they are skin and bones; anyone overfed slims down first, three a day */
export function tummy(fed, now = Date.now()) {
  if (!fed.at) return 0;
  const days = Math.max(0, now - fed.at) / 864e5, slim = Math.max(0, fed.n - 3) / 3, n = Math.min(3, fed.n), left = days - slim;
  if (left < 0) return fed.n - days * 3;
  return n > -3 && left < 1.5 ? n - (n + 3) * left / 1.5 : Math.max(-4, Math.min(n, -3) - Math.max(0, n > -3 ? left - 1.5 : left) * 2);
}
// Ozempic: one size thinner each time, and never all the way to starving.
export const slimmer = n => n >= 8 ? 5 : n >= 4 ? 1 : Math.min(n, -2);
export const sizeOf = n => n <= -3 ? -2 : n <= -1.5 ? -1 : n < 4 ? 0 : n < 8 ? 1 : 2;
