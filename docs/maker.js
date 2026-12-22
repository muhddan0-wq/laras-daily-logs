// The two workshops: cutting something out of a picture, GIF or video, and building a squishy.
import { el, sheet, pill, toast, oops, pop, fromPhone, squishBox } from './app.js';
import { addMedia, mediaURL, all } from './lib.js';
import { framesOf, maskOf, cut, cutAll } from './cutout.js';
import { SHAPES, shapePath } from './buttons.js';
import { FEELS } from './squish.js';

/* cutting out: she rubs over the part to keep, and the rest fades */
export async function cutter(file, done) {
  const view = el('canvas', { className: 'cutview' }), say = el('p', { className: 'note', textContent: 'opening it…' }), row = el('div', { className: 'row' }), here = () => pop.open && view.isConnected;
  say.setAttribute('role', 'status'); sheet('cut it out', say, view, row); view.hidden = true;
  let film; try { film = await framesOf(file); } catch (e) { console.error(e); say.textContent = 'That one could not be opened.'; return; }
  if (!here()) return;
  const frame = film.frames[0], moves = film.frames.length > 1, g = view.getContext('2d'), marks = []; let keep = true, cur = null, kept = null, busy = false, again = false, saving = false;
  view.hidden = false; view.width = frame.width; view.height = frame.height;
  const hello = `Rub over the part you want to keep.${moves ? ` It will be a moving sticker${/^video/.test(file.type) ? ', from the first 3 seconds' : ''}.` : ''}`; say.textContent = hello;
  const paint = () => {
    g.clearRect(0, 0, view.width, view.height); g.globalAlpha = marks.length ? .25 : 1; g.drawImage(frame, 0, 0); g.globalAlpha = 1; if (kept) g.drawImage(kept, 0, 0);
    if (cur) { g.strokeStyle = cur.keep ? '#ee7d98b0' : '#6d8fc7b0'; g.lineWidth = view.width * .05; g.lineCap = g.lineJoin = 'round'; g.beginPath(); cur.pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x * view.width, y * view.height)); if (cur.pts.length === 1) g.lineTo(cur.pts[0][0] * view.width + .1, cur.pts[0][1] * view.height); g.stroke(); }
  };
  const work = async () => {
    if (busy) { again = true; return; } busy = true; say.textContent = 'snip snip… (the very first time takes a little longer)'; await new Promise(r => setTimeout(r, 30));
    try { do { again = false; kept = marks.length ? cut(frame, await maskOf(frame, marks)) : null; } while (again); say.textContent = marks.length ? 'Rub more to add to it, or use “take away” on anything extra.' : hello; }
    catch (e) { console.error(e); marks.pop(); say.textContent = navigator.onLine ? 'The scissors would not work on this phone, sorry.' : 'The scissors need the internet the first time. Try again when you are online.'; }
    busy = false; ok.disabled = !kept; paint();
  };
  const at = e => { const r = view.getBoundingClientRect(); return [Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), Math.max(0, Math.min(1, (e.clientY - r.top) / r.height))]; };
  view.onpointerdown = e => { if (cur || saving) return; e.preventDefault(); view.setPointerCapture(e.pointerId); cur = { keep, pts: [at(e)], id: e.pointerId }; paint(); };
  view.onpointermove = e => { if (cur?.id !== e.pointerId) return; const p = at(e), q = cur.pts.at(-1); if (Math.hypot(p[0] - q[0], p[1] - q[1]) > .015) { cur.pts.push(p); paint(); } };
  view.onpointerup = view.onpointercancel = e => { if (cur?.id !== e.pointerId) return; marks.push(cur); cur = null; paint(); work(); };
  const mode = k => pill(k ? 'keep' : 'take away', () => { keep = k; a.setAttribute('aria-pressed', k); b.setAttribute('aria-pressed', !k); }, k === keep), a = mode(true), b = mode(false);
  const ok = pill('cut it out', async () => {
    if (saving || busy || !kept) return; saving = true;
    try { const blob = await cutAll(film, marks, p => { ok.textContent = moves ? `cutting… ${Math.round(p * 100)}%` : 'cutting…'; }); if (here()) await done(blob); }
    catch (e) { e?.name === 'QuotaExceededError' ? oops(e) : (console.error(e), say.textContent = 'Nothing was left to keep. Try rubbing over it again.'); } finally { saving = false; ok.textContent = 'cut it out'; }
  }); ok.disabled = true; ok.classList.add('main');
  row.append(a, b, pill('undo', () => { if (!busy && !saving) { marks.pop(); work(); } }), ok); paint();
}
// Cuts something out of a file and keeps it as a sticker.
export const cutSticker = (file, onDone) => cutter(file, async blob => { const id = await addMedia('pic', blob); pop.close(); onDone('m:' + id); });

/* building a squishy */
const CUTS = { as: 'as it is', soft: 'soft corners', ...Object.fromEntries(SHAPES.map(s => [s, s])) };
export async function squishyMaker(onDone) {
  const mine = (await all('media')).filter(m => m.kind === 'pic' && !m.feel).sort((x, y) => y.added - x.added);
  sheet('build a squishy', el('p', { textContent: 'Turn any picture into something you can squish.' }),
    el('div', { className: 'grid' }, el('button', { className: 'add', textContent: '+ from my gallery', onclick: () => fromPhone('image/*', ([f]) => f && build(f, onDone)) }),
      ...mine.map(m => { const im = el('img', { alt: 'my picture' }); mediaURL(m.id).then(u => { if (u) im.src = u; }); return el('button', { onclick: () => build(m.blob, onDone) }, im); })));
}
let tries = 0;
async function build(blob, onDone) {
  let art; try { art = (await framesOf(blob)).frames[0]; } catch (e) { console.error(e); return toast('That picture could not be opened'); }
  const px = art.getContext('2d').getImageData(0, 0, art.width, art.height).data; let clear = 0; for (let i = 3; i < px.length; i += 40) if (px[i] < 200) clear++;
  let feel = 'gel', shape = clear > px.length / 40 * .04 ? 'as' : 'soft', baked;
  const box = el('span', { className: 'squishy' }), stage = el('button', { className: 'squeeze', type: 'button' }, box), body = el('div'); stage.setAttribute('aria-label', 'Squish it'); let sq;
  const bake = () => {
    const free = shape === 'as' || shape === 'soft', k = Math.min(1, 640 / Math.max(art.width, art.height)), c = el('canvas', { width: free ? Math.round(art.width * k) : 560, height: free ? Math.round(art.height * k) : 560 }), g = c.getContext('2d', { willReadFrequently: true }), { width: w, height: h } = c;
    if (shape === 'soft') { const p = new Path2D(), m = Math.min(w, h); p.roundRect(m * .02, m * .02, w - m * .04, h - m * .04, m * .2); g.clip(p); }
    if (!free) { g.translate(w / 2, h / 2); g.clip(shapePath(shape, w * .47)); g.translate(-w / 2, -h / 2); }
    const z = Math.max(w / art.width, h / art.height); g.imageSmoothingQuality = 'high'; g.drawImage(art, (w - art.width * z) / 2, (h - art.height * z) / 2, art.width * z, art.height * z); return c;
  };
  const show = () => {
    baked = bake(); sq?.canvas.remove(); const wide = 170 * Math.min(1, baked.width / baked.height); box.style.width = wide + 'px'; sq = squishBox(box, baked, 'try' + ++tries, wide, { feel, puff: .8 });
    body.replaceChildren(el('h3', { textContent: 'texture' }), el('div', { className: 'row' }, ...Object.keys(FEELS).map(f => pill(FEELS[f], () => { feel = f; show(); poke(); setTimeout(() => sq.release(), 300); }, f === feel))),
      el('h3', { textContent: 'shape' }), el('div', { className: 'row' }, ...Object.keys(CUTS).map(s => pill(CUTS[s], () => { shape = s; show(); }, s === shape)), pill('cut something out of it', () => art.toBlob(b => cutter(b, blob => build(blob, onDone))))),
      el('div', { className: 'row last' }, keepIt));
  };
  const poke = (x = .5, y = sq.asp / 2) => sq.press(x, y);
  stage.onpointerdown = e => { const r = box.getBoundingClientRect(); poke(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), Math.max(0, Math.min(sq.asp, (e.clientY - r.top) / r.width))); }; stage.onpointerup = stage.onpointercancel = stage.onpointerleave = () => sq.release();
  const keepIt = pill('keep my squishy', async () => {
    keepIt.disabled = true;
    try { const b = await new Promise((ok, no) => baked.toBlob(x => x ? ok(x) : no(new Error('no picture')), 'image/png')), id = await addMedia('pic', b, { feel }); pop.close(); onDone('m:' + id, feel); } catch (e) { oops(e); } finally { keepIt.disabled = false; }
  }); keepIt.classList.add('main');
  sheet('build a squishy', el('div', { className: 'bench' }, stage), body); show();
}
