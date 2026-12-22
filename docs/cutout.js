// Cuts a person, pet or thing out of a picture, GIF or short video, on the phone itself (MediaPipe, loaded only when asked for).
let seg;
async function brain() {
  return seg ??= (async () => {
    const V = await import('./vendor/vision/vision_bundle.mjs'), at = new URL('./vendor/vision/', import.meta.url).href;
    // Version 0.10.21 on purpose: 1.5 needs a model five times bigger that took 5 seconds a picture, and it sends usage logs to Google.
    const s = await V.InteractiveSegmenter.createFromOptions({ wasmLoaderPath: at + 'vision_wasm_internal.js', wasmBinaryPath: at + 'vision_wasm_internal.wasm' }, { baseOptions: { modelAssetPath: at + 'magic_touch.tflite', delegate: 'CPU' }, outputConfidenceMasks: true, outputCategoryMask: false });
    return s;
  })().catch(e => { seg = undefined; throw e; });
}
const MAX = 24, FPS = 8; // shortcut: moving cut-outs are 3 seconds at 8 pictures a second, raise once phones prove quick enough
const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: Math.max(1, Math.round(w)), height: Math.max(1, Math.round(h)) });
function shrunk(src, w, h, max) { const k = Math.min(1, max / Math.max(w, h)), c = canvas(w * k, h * k); c.getContext('2d', { willReadFrequently: true }).drawImage(src, 0, 0, c.width, c.height); return c; }

// Any file becomes a list of pictures: { frames: [canvas], delay: milliseconds between them }
export async function framesOf(file) {
  if (/^video\//.test(file.type)) {
    const M = await import('./vendor/mediabunny.min.mjs'), input = new M.Input({ source: new M.BlobSource(file), formats: M.ALL_FORMATS });
    try {
      const t = await input.getPrimaryVideoTrack(); if (!t) throw new Error('no video');
      const from = await t.getFirstTimestamp(), secs = Math.min(MAX / FPS, await t.computeDuration() - from), n = Math.max(1, Math.floor(secs * FPS)), frames = [];
      for await (const f of new M.CanvasSink(t, { width: 360 }).canvasesAtTimestamps(Array.from({ length: n }, (_, i) => from + i / FPS))) if (f) frames.push(shrunk(f.canvas, f.canvas.width, f.canvas.height, 360));
      if (!frames.length) throw new Error('no pictures in the video'); return { frames, delay: 1000 / FPS };
    } finally { input.dispose?.(); }
  }
  if (file.type === 'image/gif') {
    const { GifReader } = await import('./vendor/omggif.mjs'), r = new GifReader(new Uint8Array(await file.arrayBuffer())), n = r.numFrames();
    if (n > 1) {
      const { width: w, height: h } = r, px = new Uint8ClampedArray(w * h * 4), c = canvas(w, h), g = c.getContext('2d'), all = [], step = Math.max(1, Math.ceil(n / MAX)); let ms = 0;
      for (let i = 0; i < n; i++) {
        const f = r.frameInfo(i), before = f.disposal === 3 ? px.slice() : null;
        r.decodeAndBlitFrameRGBA(i, px); ms += (f.delay || 10) * 10;
        if (i % step === 0) { g.putImageData(new ImageData(px.slice(), w, h), 0, 0); all.push(shrunk(c, w, h, 360)); }
        if (before) px.set(before); else if (f.disposal === 2) for (let y = f.y; y < f.y + f.height; y++) px.fill(0, (y * w + f.x) * 4, (y * w + f.x + f.width) * 4);
      }
      return { frames: all, delay: ms / all.length };
    }
  }
  const im = new Image(), u = URL.createObjectURL(file);
  try { im.src = u; await im.decode(); return { frames: [shrunk(im, im.naturalWidth, im.naturalHeight, 900)], delay: 0 }; } finally { URL.revokeObjectURL(u); }
}

// strokes: [{ keep: true, pts: [[x, y], ...] }], x and y from 0 to 1. Gives back how much of each dot to keep.
// Only what is joined to the rubbed part counts, so far-off specks are dropped. If the mark missed, everything found stays.
function joined({ w, h, a }, pts) {
  const seen = new Uint8Array(a.length), todo = [], look = i => { if (!seen[i] && a[i] > .3) { seen[i] = 1; todo.push(i); } };
  for (const [x, y] of pts) look(Math.min(h - 1, Math.floor(y * h)) * w + Math.min(w - 1, Math.floor(x * w)));
  if (todo.length) { while (todo.length) { const i = todo.pop(), x = i % w; if (x) look(i - 1); if (x < w - 1) look(i + 1); if (i >= w) look(i - w); if (i < a.length - w) look(i + w); } for (let i = 0; i < a.length; i++) if (!seen[i]) a[i] = 0; }
  return { w, h, a };
}
// Each mark finds its own thing: a keep mark adds it, a rub-out mark takes it away.
const known = new WeakMap();
export async function maskOf(frame, strokes) {
  const s = await brain(), mine = known.get(frame) ?? known.set(frame, new Map()).get(frame); let out;
  for (const k of strokes) {
    if (!mine.has(k)) {
      const pts = k.pts.map(([x, y]) => ({ x, y })), r = s.segment(frame, pts.length > 1 ? { scribble: pts } : { keypoint: pts[0] }), m = r.confidenceMasks[0];
      mine.set(k, joined({ w: m.width, h: m.height, a: m.getAsFloat32Array().slice() }, k.pts)); r.close();
    }
    const m = mine.get(k); out ??= { w: m.w, h: m.h, a: new Float32Array(m.a.length) };
    for (let i = 0; i < m.a.length; i++) out.a[i] = k.keep ? Math.max(out.a[i], m.a[i]) : Math.min(out.a[i], 1 - m.a[i]);
  }
  return out;
}
const edge = v => { v = Math.max(0, Math.min(1, (v - .35) / .3)); return v * v * (3 - 2 * v); };
export function cut(frame, m) {
  const mc = canvas(m.w, m.h), md = new ImageData(m.w, m.h); for (let i = 0; i < m.a.length; i++) md.data[i * 4 + 3] = m.a[i] * 255; mc.getContext('2d').putImageData(md, 0, 0);
  const c = canvas(frame.width, frame.height), g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(mc, 0, 0, c.width, c.height);
  const a = g.getImageData(0, 0, c.width, c.height), p = frame.getContext('2d').getImageData(0, 0, c.width, c.height);
  for (let i = 3; i < p.data.length; i += 4) p.data[i] *= edge(a.data[i] / 255);
  g.putImageData(p, 0, 0); return c;
}
function boxOf(cs) {
  let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
  for (const c of cs) { const { data: d, width: w, height: h } = c.getContext('2d').getImageData(0, 0, c.width, c.height); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 24) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
  return x1 < 0 ? null : [Math.max(0, x0 - 2), Math.max(0, y0 - 2), Math.min(cs[0].width, x1 + 3), Math.min(cs[0].height, y1 + 3)];
}
const middle = m => { let n = 0, x = 0, y = 0; for (let i = 0; i < m.a.length; i++) if (m.a[i] > .5) { n++; x += i % m.w; y += Math.floor(i / m.w); } return n && [x / n / m.w, y / n / m.h]; };
// Cuts every picture and gives back one file: a still PNG, or a moving one.
export async function cutAll({ frames, delay }, strokes, onProgress = () => {}) {
  const done = []; let from, marks = strokes;
  for (const f of frames) {
    const m = await maskOf(f, marks), c = middle(m);
    if (c) { from ??= c; const dx = c[0] - from[0], dy = c[1] - from[1]; marks = strokes.map(s => ({ ...s, pts: s.pts.map(([x, y]) => [Math.min(1, Math.max(0, x + dx)), Math.min(1, Math.max(0, y + dy))]) })); } // the marks follow whatever is moving
    done.push(cut(f, m)); onProgress(done.length / frames.length); await new Promise(r => setTimeout(r));
  }
  const b = boxOf(done); if (!b) throw new Error('nothing was cut out');
  const [x, y, X, Y] = b, out = done.map(c => { const o = canvas(X - x, Y - y); o.getContext('2d', { willReadFrequently: true }).drawImage(c, -x, -y); return o; });
  if (out.length === 1) return new Promise((ok, no) => out[0].toBlob(p => p ? ok(p) : no(new Error('no picture')), 'image/png'));
  return movingPng(out, delay);
}

/* a moving PNG: like a GIF, but with soft see-through edges */
const table = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ n >>> 1 : n >>> 1; return n >>> 0; });
function chunk(type, data) {
  const b = new Uint8Array(12 + data.length), v = new DataView(b.buffer); v.setUint32(0, data.length); for (let i = 0; i < 4; i++) b[4 + i] = type.charCodeAt(i); b.set(data, 8);
  let c = ~0; for (let i = 4; i < 8 + data.length; i++) c = table[(c ^ b[i]) & 255] ^ c >>> 8; v.setUint32(8 + data.length, ~c >>> 0); return b;
}
const nums = (...l) => { const b = new Uint8Array(l.reduce((s, [n]) => s + n, 0)), v = new DataView(b.buffer); let at = 0; for (const [n, x] of l) { n === 4 ? v.setUint32(at, x) : n === 2 ? v.setUint16(at, x) : v.setUint8(at, x); at += n; } return b; };
async function packed(c) {
  const { width: w, height: h } = c, d = c.getContext('2d').getImageData(0, 0, w, h).data, r = w * 4, out = new Uint8Array((r + 1) * h);
  for (let i = 0; i < d.length; i++) if (i % 4 === 3 ? 0 : 1) d[i] = d[i | 3] ? d[i] & 0xf8 : 0; // slightly fewer colours, much smaller file
  for (let y = 0; y < h; y++) { const o = y * (r + 1); out[o] = 1; for (let x = 0; x < r; x++) out[o + 1 + x] = d[y * r + x] - (x > 3 ? d[y * r + x - 4] : 0); }
  return new Uint8Array(await new Response(new Blob([out]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer());
}
export async function movingPng(cs, delay) {
  const w = cs[0].width, h = cs[0].height, parts = [new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', nums([4, w], [4, h], [1, 8], [1, 6], [1, 0], [1, 0], [1, 0])), chunk('acTL', nums([4, cs.length], [4, 0]))]; let seq = 0;
  for (const [i, c] of cs.entries()) {
    const z = await packed(c); parts.push(chunk('fcTL', nums([4, seq++], [4, w], [4, h], [4, 0], [4, 0], [2, Math.round(delay)], [2, 1000], [1, 0], [1, 0])));
    if (i) { const f = new Uint8Array(4 + z.length); new DataView(f.buffer).setUint32(0, seq++); f.set(z, 4); parts.push(chunk('fdAT', f)); } else parts.push(chunk('IDAT', z));
  }
  return new Blob([...parts, chunk('IEND', new Uint8Array())], { type: 'image/png' });
}
