// The music in the house: tunes written for this app, played by a little orchestra made here in code (so they need no internet and
// no space), and songs she adds from her phone. All of it goes through one <audio>, which also works with an iPhone on silent.
import { mediaURL } from './lib.js';

// A tune is a speed, a few bars of chords, and a melody. Melody: note/beats, a dot is a rest, | is only for reading.
// Every tune is original. Do not put existing songs in here.
export const TUNES = {
  rain: { name: 'rainy window', c: '#a9c6ea', bpm: 74, beats: 4, band: 'lofi', chords: 'F3 A3 C4 E4|E3 G3 B3 D4|D3 F3 A3 C4|C3 E3 G3 B3|F3 A3 C4 E4|E3 G3 B3 D4|D3 F3 A3 C4|G3 B3 D4 F4',
    a: './1 C5/.5 E5/1 G5/.5 E5/1 | D5/1.5 B4/.5 ./2 | ./1 A4/.5 C5/1 F5/.5 E5/1 | D5/1 E5/1 ./2 | ./1 C5/.5 E5/1 A5/.5 G5/1 | E5/1.5 D5/.5 ./1 B4/1 | C5/1 A4/.5 F5/1 E5/.5 D5/1 | B4/3 ./1', b: 'A5/1.5 G5/.5 E5/1 C5/1 | D5/2 ./1 E5/1 | F5/1.5 E5/.5 C5/1 A4/1 | G4/2 ./2 | A5/1.5 G5/.5 E5/1 G5/1 | B5/1.5 A5/.5 G5/2 | F5/1 E5/1 D5/1 C5/1 | D5/3 ./1' },
  box: { name: 'little music box', c: '#cfc0ea', bpm: 104, beats: 3, band: 'box', chords: 'C4 E4 G4|A3 C4 E4|F3 A3 C4|G3 B3 D4|E3 G3 B3|A3 C4 E4|D4 F4 A4|G3 B3 D4',
    a: 'G5/1 E6/1 D6/1 | C6/2 E5/1 | A5/1 C6/1 F6/1 | D6/2 ./1 | B5/1 G6/1 E6/1 | C6/2 A5/1 | F5/1 A5/1 D6/1 | B5/2 ./1', b: 'E6/1.5 F6/.5 G6/1 | E6/1 C6/1 A5/1 | A5/1.5 B5/.5 C6/1 | B5/1 D6/1 G5/1 | G6/1.5 F6/.5 E6/1 | C6/1 E6/1 A5/1 | D6/1 C6/1 B5/1 | C6/3' },
  hop: { name: 'jukebox hop', c: '#f0a4b6', bpm: 126, beats: 4, band: 'hop', chords: 'C3 E3 G3 A3|A2 C3 E3 G3|F3 A3 C4 D4|G3 B3 D4 F4|C3 E3 G3 A3|A2 C3 E3 G3|F3 A3 C4 D4|G3 B3 D4 F4',
    a: 'E5/1 G5/.5 A5/.5 ./.5 G5/.5 E5/1 | C5/1 E5/1 ./2 | F5/1 A5/.5 C6/.5 ./.5 A5/.5 F5/1 | D5/1 G5/1 ./2 | G5/.5 G5/.5 A5/.5 G5/.5 E5/1 C5/1 | E5/.5 E5/.5 G5/.5 E5/.5 C5/2 | A5/1 F5/.5 D5/.5 F5/1 A5/1 | G5/1 B5/1 G5/2', b: 'C6/1 C6/.5 A5/.5 G5/2 | A5/1 A5/.5 G5/.5 E5/2 | F5/.5 G5/.5 A5/1 C6/1 A5/1 | B5/1 D6/1 ./2 | C6/1 G5/.5 E5/.5 G5/1 C6/1 | A5/1 E5/1 C5/2 | D5/.5 F5/.5 A5/1 F5/1 D5/1 | G5/.5 B5/.5 D6/1 ./2' },
  waltz: { name: 'slow dance', c: '#f7c4cf', bpm: 84, beats: 3, band: 'waltz', chords: 'G3 B3 D4|E3 G3 B3|C3 E3 G3|D3 F#3 A3|G3 B3 D4|B2 D3 F#3|C3 E3 G3|D3 F#3 C4',
    a: 'D5/2 B4/1 | G5/2 F#5/1 | E5/1 G5/1 C6/1 | A5/3 | B5/2 G5/1 | F#5/1 D5/1 B4/1 | E5/2 G5/1 | F#5/3', b: 'D6/2 B5/1 | G5/1 B5/1 E6/1 | C6/2 E5/1 | A5/1 G5/1 F#5/1 | G5/2 D5/1 | B4/1 D5/1 F#5/1 | E5/1 C5/1 A4/1 | G4/3' },
  beach: { name: 'beach day', c: '#f7dd97', bpm: 112, beats: 4, band: 'beach', chords: 'D3 F3 A3 C4|G3 B3 D4 F4|C3 E3 G3 B3|A2 C#3 E3 G3|D3 F3 A3 C4|G3 B3 D4 F4|C3 E3 G3 B3|C3 E3 G3 A3',
    a: 'A5/1.5 F5/.5 ./.5 A5/1 G5/.5 | F5/1 D5/1 ./.5 B4/1.5 | E5/1.5 G5/.5 ./.5 B5/1 G5/.5 | E5/2 ./2 | F5/1.5 A5/.5 ./.5 C6/1 A5/.5 | B5/1 G5/1 ./.5 F5/1.5 | E5/1 D5/.5 C5/1 D5/.5 E5/1 | G5/3 ./1', b: 'C6/1 A5/.5 F5/1.5 D5/1 | B5/1 G5/.5 F5/1.5 D5/1 | G5/1 E5/.5 C5/1.5 E5/1 | C#5/2 E5/1 G5/1 | A5/.5 A5/1 F5/.5 A5/.5 C6/1.5 | D6/1 B5/.5 G5/1.5 ./1 | E5/.5 G5/1 B5/.5 G5/2 | C5/3 ./1' },
  disco: { name: 'kitchen disco', c: '#b9ccab', bpm: 118, beats: 4, band: 'disco', chords: 'A3 C4 E4 G4|F3 A3 C4 E4|D3 F3 A3 C4|E3 G3 B3 D4|A3 C4 E4 G4|F3 A3 C4 E4|G3 B3 D4 F4|E3 G#3 B3 D4',
    a: 'A5/.5 ./.5 A5/.5 C6/.5 ./.5 E5/.5 G5/1 | A5/1 F5/.5 C5/.5 ./2 | D5/.5 ./.5 F5/.5 A5/.5 ./.5 F5/.5 C6/1 | B5/1 G5/.5 E5/.5 ./2 | E6/.5 ./.5 C6/.5 A5/.5 ./.5 C6/.5 A5/1 | F5/.5 A5/.5 C6/1 ./2 | D6/.5 ./.5 B5/.5 G5/.5 ./.5 B5/.5 D6/1 | G#5/1 B5/1 E5/2', b: 'C6/1.5 B5/.5 A5/1 E5/1 | A5/1.5 G5/.5 F5/2 | F5/1.5 A5/.5 D6/1 C6/1 | B5/2 G5/2 | C6/1.5 D6/.5 E6/1 C6/1 | A5/1.5 C6/.5 F5/2 | G5/1 B5/1 D6/1 B5/1 | E5/1 G#5/1 B5/2' },
};
const RATE = 32000, TAIL = 6, STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, hz = n => { const [, a, s, o] = /^([A-G])(#?)(\d)$/.exec(n); return 440 * 2 ** ((STEP[a] + (s ? 1 : 0) + (o - 4) * 12 - 9) / 12); };
// [when in beats, frequency, how long in beats] for every note. Bars must add up: /test/ checks that.
export const score = (line, beats) => line.split('|').flatMap((bar, b) => { let t = b * beats; return bar.trim().split(/\s+/).map(x => { const [n, d] = x.split('/'), at = t; t += +d; return n === '.' ? null : [at, hz(n), +d]; }).filter(Boolean); });

/* the orchestra. Everything ends in `out` */
async function render(id) {
  const T = TUNES[id], beat = 60 / T.bpm, bars = T.chords.split('|').map(c => c.split(' ').map(hz)), once = bars.length * T.beats, parts = ['a', 'b', 'a'], secs = once * parts.length * beat + 2.5, size = Math.ceil(secs * RATE), todo = [];
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, noise = (s, f = () => 1) => { const b = new AudioBuffer({ length: Math.ceil(s * RATE), sampleRate: RATE }), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (rnd() * 2 - 1) * f(i / d.length); return b; };
  // Every sound waits in `todo` until the end, because a phone gets very slow with a thousand of them in one go.
  // one note: layers of [shape, times the frequency, loudness], that swells for `up` seconds and fades over `down`
  const note = (at, f, len, vol, layers, up = .006, down = .5, cut) => todo.push([at, (ac, out, t) => { const g = ac.createGain(); let to = out; if (cut) { const q = ac.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = cut; q.connect(out); to = q; } g.connect(to); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + up); g.gain.setTargetAtTime(vol * .35, t + up, down * .45); g.gain.setTargetAtTime(0, t + Math.max(len, up), down * .3); for (const [type, x, v] of layers) { const o = ac.createOscillator(), k = ac.createGain(); o.type = type; o.frequency.value = f * x; k.gain.value = v; o.connect(k).connect(g); o.start(t); o.stop(t + Math.min(TAIL - .1, len + down * 2)); } }]);
  const VOICE = { keys: [['sine', 1, 1], ['triangle', 1, .35], ['sine', 2, .22], ['sine', 4, .05]], bell: [['sine', 1, 1], ['sine', 3, .28], ['sine', 5.4, .12]], pluck: [['triangle', 1, 1], ['sine', 2, .3], ['square', 1, .06]], string: [['sawtooth', 1, .5], ['sawtooth', 1.006, .5], ['sawtooth', .995, .4]], low: [['sine', 1, 1], ['triangle', 1, .4]] };
  const hiss = noise(.4), hit = (at, vol, type, freq, down) => todo.push([at, (ac, out, t) => { const s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = hiss; q.type = type; q.frequency.value = freq; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + down); s.connect(q).connect(g).connect(out); s.start(t); s.stop(t + down); }]);
  const kick = (at, vol) => todo.push([at, (ac, out, t) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(46, t + .11); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + .24); o.connect(g).connect(out); o.start(t); o.stop(t + .25); }]);
  const swing = { lofi: .16, hop: .17 }[T.band] ?? 0, at = b => { const half = Math.round((b % 1) * 2) === 1; return (b + (half ? swing : 0)) * beat + .05; };
  parts.forEach((part, n) => {
    const from = n * once, tune = score(T[part], T.beats), loud = n === 0 ? .85 : 1;
    for (const [b, f, len] of tune) { const t = at(from + b), l = len * beat, v = loud * (.92 + rnd() * .16);
      if (T.band === 'lofi') note(t, f, l, .15 * v, VOICE.keys, .01, .9); else if (T.band === 'box') note(t, f, .05, .17 * v, VOICE.bell, .003, 1.5); else if (T.band === 'waltz') note(t, f, l, .13 * v, VOICE.keys, .015, 1.1);
      else if (T.band === 'beach') note(t, f, l, .17 * v, VOICE.pluck, .004, .55); else if (T.band === 'hop') note(t, f, l * .8, .13 * v, VOICE.pluck, .004, .5); else note(t, f, l * .7, .12 * v, VOICE.bell, .004, .5); }
    bars.forEach((c, i) => { const b = from + i * T.beats, all = T.beats * beat, chord = (x, len, vol, voice, down, up) => c.forEach((f, j) => note(at(b + x) + j * .008, f, len, vol, VOICE[voice], up, down, voice === 'string' ? 1500 : 0)), bass = (x, k, len, vol = .24) => note(at(b + x), c[0] * k / (c[0] > 150 ? 2 : 1), len, vol, VOICE.low, .01, .35);
      if (T.band === 'lofi') { chord(0, all * .8, .052, 'keys', 1.6, .02); chord(2.5, beat, .034, 'keys', .9, .02); bass(0, 1, beat * 1.3); bass(2.5, 1, beat * .8, .18); kick(at(b), .42); kick(at(b + 2.5), .34); [1, 3].forEach(x => hit(at(b + x), .1, 'bandpass', 1900, .16)); for (let x = 0; x < 4; x += .5) hit(at(b + x), .022, 'highpass', 7000, .05); }
      if (T.band === 'box') { [0, 1, 2].forEach(x => note(at(b + x), c[x] * 2, .05, .075, VOICE.bell, .003, 1.2)); note(at(b), c[0], .1, .1, VOICE.bell, .004, 1.8); }
      if (T.band === 'waltz') { bass(0, 1, beat * 1.6, .22); [1, 2].forEach(x => chord(x, beat * .5, .042, 'keys', .6, .01)); chord(0, all * .9, .018, 'string', .8, .5); }
      if (T.band === 'beach') { bass(0, 1, beat); bass(1.5, 1.5, beat * .4, .17); bass(2, 1, beat); bass(3.5, 1.5, beat * .4, .17); [0, 1.5, 3].forEach(x => chord(x, beat * .3, .05, 'pluck', .32, .004)); for (let x = 0; x < 4; x += .5) hit(at(b + x), x % 1 ? .034 : .018, 'highpass', 6000, .06); [0, 1.5, 3].forEach(x => hit(at(b + x), .05, 'bandpass', 2600, .035)); }
      if (T.band === 'hop') { [1, 1.25, 1.5, 1.6667].forEach((k, x) => bass(x, k, beat * .7, .25)); for (let x = 0; x < 4; x++) [0, 1, 2].forEach(j => c.slice(1).forEach(f => note((b + x + j / 3) * beat + .05, f * 2, .06, .023, VOICE.pluck, .003, .2))); [0, 2].forEach(x => kick(at(b + x), .36)); [1, 3].forEach(x => hit(at(b + x), .11, 'bandpass', 2200, .13)); }
      if (T.band === 'disco') { for (let x = 0; x < 4; x++) { kick(at(b + x), .5); bass(x, 1, beat * .35, .2); bass(x + .5, 2, beat * .3, .17); hit(at(b + x + .5), .06, 'highpass', 6500, .1); } [1, 3].forEach(x => hit(at(b + x), .12, 'bandpass', 1700, .14)); [.5, 1.5, 2.75].forEach(x => chord(x, .07, .035, 'pluck', .16, .003)); chord(0, all * .9, .016, 'string', .5, .2); } });
  });
  if (T.band === 'lofi') for (let t = 0; t < secs - 3; t += .05 + rnd() * .5) hit(t, .012 + rnd() * .02, 'highpass', 3000, .008); // the crackle of an old record
  // a few seconds at a time, laid over each other, and then once through the room
  const dry = new AudioBuffer({ length: size, sampleRate: RATE }), sum = dry.getChannelData(0), PART = 3;
  await Promise.all(Array.from({ length: Math.ceil(secs / PART) }, async (_, i) => { const mine = todo.filter(([t]) => Math.floor(t / PART) === i); if (!mine.length) return; const ac = new OfflineAudioContext(1, (PART + TAIL) * RATE, RATE); for (const [t, make] of mine) make(ac, ac.destination, t - i * PART); const d = (await ac.startRendering()).getChannelData(0), from = i * PART * RATE; for (let j = 0; j < d.length && from + j < size; j++) sum[from + j] += d[j]; }));
  const ac = new OfflineAudioContext(1, size, RATE), out = ac.createGain(), warm = ac.createBiquadFilter(), press = ac.createDynamicsCompressor(), room = ac.createConvolver(), send = ac.createGain(), all = ac.createBufferSource();
  warm.type = 'lowpass'; warm.frequency.value = { lofi: 2600, waltz: 5200 }[T.band] ?? 9000; room.buffer = noise(1.5, t => (1 - t) ** 3); send.gain.value = { box: .3, waltz: .26, lofi: .16 }[T.band] ?? .1; press.threshold.value = -16; press.ratio.value = 3;
  all.buffer = dry; all.connect(out); all.start(); out.connect(warm).connect(press).connect(ac.destination); out.connect(send).connect(room).connect(warm); out.gain.setValueAtTime(.62, 0); out.gain.setValueAtTime(.62, secs - 4); out.gain.linearRampToValueAtTime(0, secs - .1);
  const d = (await ac.startRendering()).getChannelData(0); let top = 0; for (const v of d) top = Math.max(top, Math.abs(v)); return wav(d, .8 / top * 32767);
}
function wav(d, k) {
  const w = new DataView(new ArrayBuffer(44 + d.length * 2)), text = (o, s) => [...s].forEach((c, i) => w.setUint8(o + i, c.charCodeAt(0)));
  text(0, 'RIFF'); w.setUint32(4, 36 + d.length * 2, true); text(8, 'WAVEfmt '); w.setUint32(16, 16, true); w.setUint16(20, 1, true); w.setUint16(22, 1, true); w.setUint32(24, RATE, true); w.setUint32(28, RATE * 2, true); w.setUint16(32, 2, true); w.setUint16(34, 16, true); text(36, 'data'); w.setUint32(40, d.length * 2, true); for (let i = 0; i < d.length; i++) w.setInt16(44 + i * 2, d[i] * k, true);
  return new Blob([w.buffer], { type: 'audio/wav' });
}
export const record = render; // for the self-check

/* playing. `now` is what she chose, also while it is paused because they are outside */
export let now = null;
let audio, quiet, url = '', list = () => [], tell = () => {}, away = false;
export const beat = () => now && TUNES[now] ? 60 / TUNES[now].bpm : now ? .6 : 0;
// songs(): everything on the shelf, in order. changed(): the music started, stopped or went on to the next one.
export function setUp(songs, changed) { list = songs; tell = changed; }
export async function play(id) {
  if (!audio) { audio = new Audio(); quiet = URL.createObjectURL(wav(new Float32Array(RATE / 4), 0)); audio.onended = () => { if (audio.src === quiet) return; const l = list(), i = l.indexOf(now); if (now && l.length) play(l[(i + 1) % l.length]).catch(stop); }; document.addEventListener('visibilitychange', () => hold(away)); }
  now = id; away = false; tell();
  if (audio.paused) { audio.src = quiet; audio.play().catch(() => {}); } // an iPhone only lets sound start in the tap itself, and making a tune takes a moment
  const next = TUNES[id] ? URL.createObjectURL(await render(id)) : await mediaURL(id); if (now !== id) { if (TUNES[id]) URL.revokeObjectURL(next); return; }
  if (!next) { stop(); throw new Error('this song is gone'); } if (url) URL.revokeObjectURL(url); url = TUNES[id] ? next : ''; audio.src = next; if (!away && !document.hidden) await audio.play().catch(e => { if (e.name !== 'AbortError') { stop(); throw e; } });
}
export function stop() { now = null; audio?.pause(); tell(); }
// Quiet while they are in the garden or the diary is out of sight, and on again after.
export function hold(out) { away = out; if (!audio || !now) return; if (out || document.hidden) audio.pause(); else audio.play().catch(() => {}); }
// Can this phone play the file? Asked before it is kept.
export const plays = file => new Promise(ok => { const a = new Audio(), u = URL.createObjectURL(file), end = v => { URL.revokeObjectURL(u); a.removeAttribute('src'); ok(v); }; a.preload = 'metadata'; a.onloadedmetadata = () => end(true); a.onerror = () => end(false); setTimeout(() => end(false), 8000); a.src = u; });
