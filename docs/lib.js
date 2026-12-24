// Storage, photo and video shrinking, backups, and the wrapping of letters.
let dbp;
const open = () => dbp ??= new Promise((ok, no) => {
  const r = indexedDB.open('laras-daily-logs', 1);
  r.onupgradeneeded = () => {
    r.result.createObjectStore('pages', { keyPath: 'id' });
    r.result.createObjectStore('media', { keyPath: 'id' });
    r.result.createObjectStore('kv');
  };
  r.onsuccess = () => ok(r.result);
  r.onerror = () => { dbp = null; no(r.error); };
});
async function run(store, mode, fn) {
  const tx = (await open()).transaction(store, mode), r = fn(tx.objectStore(store));
  return new Promise((ok, no) => {
    tx.oncomplete = () => ok(r.result);
    tx.onerror = tx.onabort = () => no(tx.error);
  });
}
export const get = (s, k) => run(s, 'readonly', o => o.get(k));
export const all = s => run(s, 'readonly', o => o.getAll());
export const put = (s, v, k) => run(s, 'readwrite', o => k === undefined ? o.put(v) : o.put(v, k));
export const del = (s, k) => run(s, 'readwrite', o => o.delete(k));

const urls = new Map();
export async function mediaURL(id, poster) {
  const key = id + (poster ? ':p' : '');
  if (!urls.has(key)) {
    const m = await get('media', id), b = m && (poster ? m.poster : m.blob);
    if (!b) return null;
    urls.set(key, URL.createObjectURL(b));
  }
  return urls.get(key);
}
export async function addMedia(kind, blob, extra) {
  const m = { id: crypto.randomUUID(), kind, blob, added: Date.now(), ...extra };
  await put('media', m);
  return m.id;
}
export async function dropMedia(id) {
  await del('media', id);
  for (const k of [id, id + ':p']) if (urls.has(k)) { URL.revokeObjectURL(urls.get(k)); urls.delete(k); }
}

const toBlob = (c, type, q) => new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error('no picture')), type, q));

export async function shrinkPhoto(file) {
  // Redrawing a GIF or WebP would freeze its animation, so those stay exactly as they are.
  if (/gif|webp/.test(file.type)) return new Blob([await file.arrayBuffer()], { type: file.type });
  const img = new Image(), u = URL.createObjectURL(file);
  try {
    img.src = u; await img.decode();
    const clear = file.type === 'image/png', k = Math.min(1, (clear ? 1000 : 1600) / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return await toBlob(c, clear ? 'image/png' : 'image/jpeg', .85);
  } finally { URL.revokeObjectURL(u); }
}

// 720p at 5 Mbps. Returns the original if the phone can't convert it, would lose the sound, or wouldn't save space.
export async function shrinkVideo(file, onProgress) {
  const keep = { blob: file, shrunk: false, poster: null };
  let M, input;
  try {
    M = await import('./vendor/mediabunny.min.mjs');
    input = new M.Input({ source: new M.BlobSource(file), formats: M.ALL_FORMATS });
    const v = await input.getPrimaryVideoTrack(), a = await input.getPrimaryAudioTrack();
    if (!v) return keep;
    try {
      const f = await new M.CanvasSink(v, { width: 640 }).getCanvas(await v.getFirstTimestamp());
      if (f) {
        const c = document.createElement('canvas'); c.width = f.canvas.width; c.height = f.canvas.height;
        c.getContext('2d').drawImage(f.canvas, 0, 0);
        keep.poster = await toBlob(c, 'image/jpeg', .8);
      }
    } catch (e) { console.warn('no poster', e); }
    const w = await v.getDisplayWidth(), h = await v.getDisplayHeight(), k = Math.min(1, 720 / Math.min(w, h));
    const even = n => Math.round(n * k / 2) * 2;
    const output = new M.Output({ format: new M.Mp4OutputFormat({ fastStart: 'in-memory' }), target: new M.BufferTarget() });
    const conv = await M.Conversion.init({
      input, output, tracks: 'primary',
      video: { codec: 'avc', width: even(w), height: even(h), fit: 'fill', quality: new M.Quality({ bitrate: 5e6 }) },
      audio: { codec: 'aac', quality: new M.Quality({ bitrate: 128e3 }) },
    });
    const has = t => !t || conv.utilizedTracks.some(x => x.id === t.id);
    if (!conv.isValid || !has(v) || !has(a)) return keep;
    conv.onProgress = onProgress;
    await conv.execute();
    const blob = new Blob([output.target.buffer], { type: 'video/mp4' });
    return blob.size < file.size ? { blob, shrunk: true, poster: keep.poster } : keep;
  } catch (e) {
    console.warn('video kept at full size', e);
    return keep;
  } finally { input?.dispose?.(); }
}

// A backup or a letter = 4-byte length + a JSON list + every picture and video one after another.
export function pack(info, media) {
  const parts = [], list = [];
  for (const { blob, poster, ...m } of media) {
    list.push({ ...m, size: blob.size, type: blob.type, psize: poster?.size || 0 });
    parts.push(blob); if (poster) parts.push(poster);
  }
  const head = new TextEncoder().encode(JSON.stringify({ ...info, media: list }));
  return new Blob([new Uint32Array([head.length]), head, ...parts], { type: 'application/octet-stream' });
}
export const makeBackup = async () => pack({ app: 'laras-daily-logs', v: 1, pages: await all('pages'), settings: await get('kv', 'settings') }, await all('media'));

const num = (v, d) => Number.isFinite(+v) ? +v : d;
const src = s => /^(f:[a-z]+|s:[a-z-]+|m:[\w-]{36})$/.test(s) ? s : null;
const mid = s => /^[\w-]{36}$/.test(s) ? s : null;
export const TUNE = /^spotify:(track|playlist|album):[A-Za-z0-9]{22}$/; export const ARTWORK = /^https:\/\/([a-z0-9-]+\.)+(scdn\.co|spotifycdn\.com)\//;
const feel = v => ['wax', 'gel', 'foam'].includes(v) && { feel: v };
export const cleanItems = l => (Array.isArray(l) ? l : []).filter(i => i && (i.k === 'text' || (i.k === 'music' && TUNE.test(i.uri)) || (i.k === 'chibi' && /^[a-z]+$/.test(i.pose)) || (['pic', 'photo', 'video'].includes(i.k) && src(i.src))))
  .map(i => ({ k: i.k, src: src(i.src), x: num(i.x, 40), y: num(i.y, 260), w: num(i.w, 160), r: num(i.r, 0), fs: num(i.fs, 21), tape: num(i.tape, 1), text: String(i.text ?? ''), ...feel(i.feel), ...(['photo', 'video'].includes(i.k) && i.cap && { cap: Math.max(.6, Math.min(3, num(i.cap, 1))) }), ...(i.k === 'music' && { uri: i.uri, form: /^[a-z]+$/.test(i.form) ? i.form : 'vinyl', title: String(i.title ?? ''), artist: String(i.artist ?? ''), art: ARTWORK.test(i.art) ? i.art : '' }), ...(i.k === 'chibi' && { pose: i.pose, who: [0, 1, 2].includes(i.who) ? i.who : 0 }) }));

// Letters are pages with a `letter` mark: who wrote it, when it was sent, and where it is. draft, out (waiting for internet), sent, new (not handed over yet) or kept.
const cleanLetter = l => ({ from: l.from === 0 ? 0 : 1, at: num(l.at, 0), state: l.state === 'out' ? 'draft' : ['draft', 'sent', 'new'].includes(l.state) ? l.state : 'kept' });
export const cleanPage = p => ({ id: p.id, created: num(p.created, Date.now()), edited: num(p.edited, 0), title: String(p.title ?? ''), stars: num(p.stars, 0), paper: String(p.paper), pic: mid(p.pic), items: cleanItems(p.items), ...(p.letter && { letter: cleanLetter(p.letter) }) });
const copy = async b => b && new Blob([await b.arrayBuffer()], { type: b.type });
export const cleanMedia = async ({ m, blob, poster }) => ({ id: m.id, kind: ['pic', 'video', 'doodle', 'song'].includes(m.kind) ? m.kind : 'pic', added: num(m.added, 0), ...feel(m.feel), blob: await copy(blob), poster: await copy(poster) });
// A letter and its pictures arrive together or not at all.
export async function keepLetter(page, media) {
  const tx = (await open()).transaction(['pages', 'media'], 'readwrite'), had = tx.objectStore('media');
  for (const m of media) had.getKey(m.id).onsuccess = e => { if (!e.target.result) had.put(m); };
  tx.objectStore('pages').put(page);
  return new Promise((ok, no) => { tx.oncomplete = () => ok(); tx.onerror = tx.onabort = () => no(tx.error); });
}

export async function unpack(file, app) {
  const n = new DataView(await file.slice(0, 4).arrayBuffer()).getUint32(0, true);
  if (4 + n > file.size) throw new Error('not a backup');
  const d = JSON.parse(await file.slice(4, 4 + n).text());
  if (d.app !== app) throw new Error('not a backup');
  let at = 4 + n;
  const end = d.media.reduce((s, m) => s + m.size + m.psize, at);
  if (end !== file.size) throw new Error('backup is cut short');
  return { d, media: d.media.map(m => ({ m, blob: file.slice(at, at += m.size, m.type), poster: m.psize ? file.slice(at, at += m.psize, 'image/jpeg') : null })).filter(x => mid(x.m.id)) };
}
export async function readBackup(file) {
  const { d, media } = await unpack(file, 'laras-daily-logs');
  // Only adds: a page that is newer on the phone wins, and nothing on the phone is removed.
  for (const x of media) if (!await get('media', x.m.id)) await put('media', await cleanMedia(x));
  let added = 0;
  for (const p of d.pages) {
    const mine = mid(p.id) && await get('pages', p.id);
    if (!mid(p.id) || (mine && mine.edited >= p.edited)) continue;
    await put('pages', cleanPage(p));
    added++;
  }
  return { added, settings: d.settings };
}
