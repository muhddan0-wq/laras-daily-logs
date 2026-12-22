import { get, all, put, del, mediaURL, addMedia, dropMedia, shrinkPhoto, shrinkVideo, makeBackup, readBackup, cleanItems } from './lib.js';

const $ = s => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const icon = id => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), u = document.createElementNS('http://www.w3.org/2000/svg', 'use'); u.setAttribute('href', '#' + id); s.setAttribute('aria-hidden', 'true'); s.append(u); return s; };
const tool = (id, name, fn) => { const b = el('button', { onclick: fn }, icon('i-' + id), name); b.dataset.t = id; return b; };

const FLOWERS = ['bengal', 'agatha', 'rose', 'buds', 'glory', 'bouquet'];
const PAPERS = ['dots', 'lines', 'gingham', 'garden', 'sage', 'lilac'];
const f = (name, x, y, w, r = 0) => ({ k: 'pic', src: 'f:' + name, x, y, w, r });
const GINGHAM = 'repeating-linear-gradient(0deg,#f3bcc655 0 16px,#fff0 16px 32px),repeating-linear-gradient(90deg,#f3bcc655 0 16px,#fff0 16px 32px),#fffaf6';
const COVERS = {
  rose: { bg: '#fdf0ec url(art/wash.svg) center/cover', spine: '#e3a9b5', label: 'left:73px;top:192px;width:218px;height:128px;border-radius:50%/46%', items: [f('buds', 58, 12, 122, -10), f('rose', 184, 26, 158, 10), f('bengal', 32, 296, 160, -14), f('agatha', 168, 324, 156, 12)] },
  sage: { bg: '#e3ebdc radial-gradient(#fff 3px,transparent 3.5px) 0 0/30px 30px', spine: '#a9bda0', label: 'left:58px;top:44px;width:248px;height:104px;border-radius:6px', items: [f('buds', 42, 166, 200, -4), f('agatha', 176, 300, 158, 10)] },
  glory: { bg: 'linear-gradient(160deg,#ecebf8,#dfe4f3)', spine: '#aeb1d6', label: 'left:30px;top:384px;width:304px;height:88px;border-radius:0', items: [f('glory', 44, 14, 282, 0)] },
  gingham: { bg: GINGHAM, spine: '#eda9b8', label: 'left:80px;top:28px;width:204px;height:150px;border-radius:40px 40px 90px 90px', items: [f('rose', 56, 196, 250, 0)] },
  bouquet: { bg: 'linear-gradient(#fdf5df,#fbe9cf)', spine: '#e3bd78', label: 'left:66px;top:404px;width:232px;height:88px;border-radius:44px', items: [f('bouquet', 50, 8, 268, 0)] },
};

const FRESH = { name: 'Laras daily logs', cover: 'rose', covers: {}, paper: 'dots' };
let S, page = null, board = null;
const cleanSettings = s => ({
  name: String(s?.name || FRESH.name).slice(0, 40), cover: COVERS[s?.cover] ? s.cover : 'rose', paper: PAPERS.includes(s?.paper) ? s.paper : 'dots',
  covers: Object.fromEntries(Object.keys(COVERS).filter(k => s?.covers?.[k]).map(k => [k, { pic: /^[\w-]{36}$/.test(s.covers[k].pic) ? s.covers[k].pic : null, items: cleanItems(s.covers[k].items) }])),
});

let toastT;
function toast(msg, stay) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); if (!stay) toastT = setTimeout(() => t.classList.remove('on'), 3200); }
const oops = e => { console.error(e); toast(e?.name === 'QuotaExceededError' ? 'Your phone is full, so that was not saved' : 'Oh no, that did not save. Please try again'); };

/* saving: shortly after each change, and at once when the app is closed */
const dirty = new Map();
let saveT;
const later = (key, fn) => { dirty.set(key, fn); clearTimeout(saveT); saveT = setTimeout(flush, 400); };
const flush = () => { clearTimeout(saveT); const jobs = [...dirty.values()]; dirty.clear(); return Promise.all(jobs.map(j => j())).catch(oops); };
addEventListener('pagehide', flush);
document.addEventListener('visibilitychange', () => document.hidden && flush());
const saveSettings = () => later('S', () => put('kv', S, 'settings'));
// One object per page, so a video that finishes after she has left the page still lands on the same copy.
const live = new Map();
const savePage = p => { p.edited = Date.now(); later(p.id, () => p.gone || put('pages', p)); };

/* a board is anything she can stick things on: the cover or a diary page */
const picSrc = async s => s.startsWith('f:') ? `art/${FLOWERS.includes(s.slice(2)) ? s.slice(2) : 'rose'}.png` : mediaURL(s.slice(2));
function drawItem(it, live) {
  const d = el('div', { className: 'item' });
  const place = () => { d.style.cssText = `left:${it.x}px;top:${it.y}px;width:${it.w}px;rotate:${it.r}deg`; };
  place(); d.place = place;
  if (it.k === 'text') {
    const w = el('div', { className: 'words', textContent: it.text }); w.dataset.hint = 'write here…'; w.style.fontSize = it.fs + 'px'; d.append(w);
  } else {
    const img = el('img', { alt: '', draggable: false });
    if (it.k === 'video') mediaURL(it.src.slice(2), true).then(u => u ? img.src = u : img.style.height = '130px');
    else picSrc(it.src).then(u => { if (u) img.src = u; });
    img.onload = () => live?.fit();
    d.append(img);
    if (it.src.startsWith('f:')) d.classList.add('fl');
    if (it.k !== 'pic') {
      d.classList.add('pol'); d.classList.remove('fl');
      const cap = el('div', { className: 'cap', textContent: it.text }); cap.dataset.hint = 'add a caption';
      d.append(el('i', { className: 'tape t' + it.tape }), cap);
    }
    if (it.k === 'video') { const b = el('button', { className: 'play', onclick: e => { e.stopPropagation(); playVideo(it.src.slice(2)); } }); b.setAttribute('aria-label', 'Play video'); d.append(b); }
  }
  return d;
}
class Board {
  constructor(root, items, save, fit = () => {}, locked = false) { Object.assign(this, { root, items, save, fit, locked, sel: null }); this.render(); }
  render() { this.root.querySelectorAll('.item').forEach(n => n.remove()); this.nodes = new Map(); for (const it of this.items) this.mount(it); this.fit(); }
  mount(it) {
    const d = drawItem(it, this); this.nodes.set(it, d); this.root.append(d);
    if (!this.locked) d.tabIndex = 0;
    d.onkeydown = e => {
      if (e.target !== d) return;
      const step = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key];
      if (e.key === 'Enter') { e.preventDefault(); this.select(it); }
      if (step && this.sel === it) { e.preventDefault(); it.x += step[0]; it.y += step[1]; d.place(); this.save(); this.fit(); }
    };
    d.onclick = e => { if (this.locked) return; e.stopPropagation(); if (this.sel !== it) this.select(it, e); };
    d.onpointerdown = e => { if (this.sel === it && !e.target.closest('.words,.cap,.grip,.play')) this.drag(e, it, d); };
    return d;
  }
  drag(e, it, d, size) {
    e.preventDefault(); e.stopPropagation();
    const x0 = e.clientX, y0 = e.clientY, a = { ...it }, bx = this.root.getBoundingClientRect(), cx = bx.left + a.x + a.w / 2, cy = bx.top + a.y + d.offsetHeight / 2;
    const polar = ev => [Math.hypot(ev.clientX - cx, ev.clientY - cy), Math.atan2(ev.clientY - cy, ev.clientX - cx) * 180 / Math.PI];
    const [l0, t0] = polar(e);
    const move = ev => {
      if (ev.pointerId !== e.pointerId) return;
      if (size) {
        const [l, t] = polar(ev), h = d.offsetHeight;
        it.w = Math.max(48, Math.min(520, a.w * l / l0)); it.r = a.r + t - t0;
        if (Math.abs(((it.r % 360) + 540) % 360 - 180) < 4) it.r = 0;
        it.x = cx - bx.left - it.w / 2; d.place(); it.y += (h - d.offsetHeight) / 2;
      } else { it.x = a.x + ev.clientX - x0; it.y = a.y + ev.clientY - y0; }
      // Always leave a corner on the page so nothing can be lost off the edge.
      it.x = Math.max(30 - it.w, Math.min(this.root.clientWidth - 30, it.x)); it.y = Math.max(30 - d.offsetHeight, it.y);
      d.place();
    };
    const up = ev => { if (ev.pointerId !== e.pointerId) return; for (const [n, h] of on) removeEventListener(n, h); this.corner(it); this.save(); this.fit(); };
    const on = [['pointermove', move], ['pointerup', up], ['pointercancel', up]];
    for (const [n, h] of on) addEventListener(n, h);
  }
  select(it) {
    if (this.locked) return;
    this.unselect(); this.sel = it;
    const d = this.nodes.get(it); d.classList.add('sel');
    const grip = (cls, ic, size) => { const g = el('div', { className: 'grip ' + cls }, icon(ic)); g.onpointerdown = e => this.drag(e, it, d, size); return g; };
    d.append(grip('size', 'i-size', true)); this.corner(it);
    const txt = d.querySelector('.words,.cap');
    if (txt) {
      txt.contentEditable = 'plaintext-only'; if (txt.contentEditable !== 'plaintext-only') txt.contentEditable = 'true';
      txt.oninput = () => { it.text = txt.innerText.replace(/\n$/, ''); if (!it.text) txt.textContent = ''; this.save(); this.fit(); };
    }
    if (it.k === 'text') { d.append(grip('move', 'i-move')); txt.focus(); }
    showItemBar(this, it);
  }
  // Keep the resize handle on a corner she can reach.
  corner(it) {
    const d = this.nodes.get(it), g = d.querySelector('.grip.size'); if (!g) return;
    g.classList.toggle('l', it.x + it.w > this.root.clientWidth - 16);
    g.classList.toggle('t', !page && it.y + d.offsetHeight > this.root.clientHeight - 16);
  }
  unselect() {
    const it = this.sel; if (!it) return; this.sel = null;
    const d = this.nodes.get(it);
    if (d) { d.classList.remove('sel'); d.querySelectorAll('.grip').forEach(g => g.remove()); const t = d.querySelector('.words,.cap'); if (t) { t.contentEditable = 'false'; t.blur(); } }
    showBars();
  }
  add(it, pick = true) { this.items.push(it); this.save(); if (board?.items === this.items) { board.mount(it); board.fit(); if (pick) board.select(it); } }
  remove(it) { this.unselect(); this.items.splice(this.items.indexOf(it), 1); this.nodes.get(it).remove(); this.save(); this.fit(); }
  spot(w) { const r = this.root.getBoundingClientRect(), a = $('#app').getBoundingClientRect(); return { x: (this.root.clientWidth - w) / 2 + Math.random() * 60 - 30, y: Math.max(r.top < a.top ? 0 : page ? 262 : 60, a.top + a.height * .42 - r.top) + Math.random() * 40 }; }
}

/* bottom bars */
function showItemBar(b, it) {
  const bar = $('#itemBar'); bar.replaceChildren(); bar.hidden = false; $('#addBar').hidden = true;
  if (it.k === 'pic' || it.k === 'photo') bar.append(tool('swap', 'change', () => pickPicture(src => { it.src = src; it.start = false; b.save(); b.unselect(); b.render(); })));
  if (it.k === 'text') for (const [id, n, by] of [['small', 'smaller', -3], ['big', 'bigger', 3]]) bar.append(tool(id, n, () => { it.fs = Math.max(15, Math.min(60, it.fs + by)); b.nodes.get(it).querySelector('.words').style.fontSize = it.fs + 'px'; b.save(); b.fit(); }));
  bar.append(
    tool('front', 'to front', () => { b.items.push(...b.items.splice(b.items.indexOf(it), 1)); b.root.append(b.nodes.get(it)); b.save(); }),
    tool('bin', 'remove', () => b.remove(it)),
    tool('tick', 'done', () => b.unselect()));
}
function showBars() { $('#itemBar').hidden = true; $('#addBar').hidden = !board || !!board.locked; }
function fillAddBar(cover) {
  $('#addBar').replaceChildren(
    tool('photo', 'photo', () => pickPicture((src, i) => addPic('photo', src, i), true)),
    ...(cover ? [tool('paper', 'backdrop', coverBack)] : [tool('video', 'video', () => fromPhone('video/*', addVideo))]),
    tool('draw', 'draw', startDrawing),
    tool('sticker', 'stickers', () => pickPicture((src, i) => addPic('pic', src, i), true)),
    ...(cover ? [tool('tick', 'done', () => decorate(false))] : [tool('write', 'write', () => board.add({ k: 'text', text: '', fs: 21, r: 0, w: 230, ...board.spot(230) }))]));
}
function addPic(k, src, last = true) { const w = k === 'photo' ? 190 : 140; board.add({ k, src, w, r: Math.random() * 10 - 5, text: '', tape: 1 + Math.floor(Math.random() * 3), ...board.spot(w) }, last); }

/* sheets that slide up */
const pop = $('#pop');
function sheet(title, ...kids) {
  const x = el('button', { className: 'x', textContent: '×', onclick: () => pop.close() }); x.setAttribute('aria-label', 'Close');
  pop.replaceChildren(el('h2', { textContent: title }), x, ...kids);
  if (!pop.open) pop.showModal();
  pop.scrollTop = 0;
}
pop.onclick = e => { if (e.target === pop && e.clientY < pop.getBoundingClientRect().top) pop.close(); };
function fromPhone(accept, fn, multiple) {
  const i = el('input', { type: 'file', accept, multiple: !!multiple, hidden: true, onchange: () => { fn([...i.files]); i.remove(); }, oncancel: () => i.remove() });
  document.body.append(i); i.click();
}
async function savePictures(files) {
  const ids = [];
  for (const file of files) try { ids.push(await addMedia('pic', await shrinkPhoto(file))); } catch (e) { e?.name === 'QuotaExceededError' ? oops(e) : (console.error(e), toast('That picture could not be opened')); }
  return ids;
}
async function pickPicture(onPick, many) {
  const mine = (await all('media')).filter(m => m.kind === 'pic').sort((a, b) => b.added - a.added);
  const choose = src => { pop.close(); onPick(src, true); };
  const add = el('button', { className: 'add', textContent: '+ add from phone', onclick: () => fromPhone('image/*', async fs => {
    const ids = await savePictures(fs); if (!ids.length) return;
    pop.close(); ids.forEach((id, i) => onPick('m:' + id, i === ids.length - 1));
  }, many) });
  const tile = (src, name) => { const im = el('img', { alt: name }), b = el('button', { onclick: () => choose(src) }, im); picSrc(src).then(u => { if (u) im.src = u; }); return b; };
  sheet('pick a picture', el('h3', { textContent: 'my pictures and GIFs' }), el('div', { className: 'grid' }, add, ...mine.map(m => tile('m:' + m.id, 'my picture'))),
    el('h3', { textContent: 'flowers' }), el('div', { className: 'grid' }, ...FLOWERS.map(n => tile('f:' + n, n + ' flower'))));
}
async function addVideo([file]) {
  if (!file) return;
  const b = board, mb = n => (n / 1048576).toFixed(n < 1e7 ? 1 : 0) + ' MB';
  toast('making your video smaller… 0%', true);
  const lock = await navigator.wakeLock?.request('screen').catch(() => null);
  try {
    const v = await shrinkVideo(file, p => toast(`making your video smaller… ${Math.round(p * 100)}%`, true));
    const id = await addMedia('video', v.blob, { poster: v.poster });
    const at = board === b ? b.spot(200) : { x: 90, y: 280 };
    b.add({ k: 'video', src: 'm:' + id, w: 200, r: Math.random() * 8 - 4, text: '', tape: 2, ...at });
    toast(v.shrunk ? `video added: ${mb(file.size)} is now ${mb(v.blob.size)}` : `video added at its original size (${mb(file.size)})`);
  } catch (e) { oops(e); } finally { lock?.release(); }
}
async function playVideo(id) {
  const v = $('#viewer video'); v.src = await mediaURL(id) || ''; $('#viewer').showModal(); v.play().catch(() => {});
}
$('#viewer button').onclick = () => $('#viewer').close();
$('#viewer').onclose = () => { const v = $('#viewer video'); v.pause(); v.removeAttribute('src'); v.load(); };

/* drawing */
const INKS = ['#5a4a4f', '#c9738a', '#e98a7b', '#e2b25f', '#8fa58a', '#7f9cc0', '#a68fc4', '#ffffff'];
function startDrawing() {
  const box = $('#draw'), c = box.querySelector('canvas'), g = c.getContext('2d'), b = board, W = $('#app').clientWidth, H = $('#app').clientHeight;
  c.width = W * 2; c.height = H * 2; box.hidden = false; $('#addBar').hidden = true;
  let ink = INKS[1], wide = 5, rub = false, strokes = [], cur = null;
  const paint = s => {
    g.globalCompositeOperation = s.rub ? 'destination-out' : 'source-over'; g.strokeStyle = s.ink; g.lineWidth = s.wide; g.lineCap = g.lineJoin = 'round';
    g.beginPath(); g.moveTo(...s.p[0]); if (s.p.length === 1) g.lineTo(...s.p[0]);
    for (let i = 1; i < s.p.length; i++) { const [a, q] = [s.p[i - 1], s.p[i]]; g.quadraticCurveTo(...a, (a[0] + q[0]) / 2, (a[1] + q[1]) / 2); }
    if (s.p.length > 1) g.lineTo(...s.p.at(-1)); g.stroke();
  };
  const redraw = () => { g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); strokes.forEach(paint); };
  const pt = e => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  c.onpointerdown = e => { if (cur) return; e.preventDefault(); c.setPointerCapture(e.pointerId); cur = { ink, wide: rub ? wide * 4 : wide, rub, p: [pt(e)], id: e.pointerId }; strokes.push(cur); redraw(); };
  c.onpointermove = e => { if (cur?.id !== e.pointerId) return; const more = e.getCoalescedEvents?.() ?? []; for (const x of more.length ? more : [e]) cur.p.push(pt(x)); redraw(); };
  c.onpointerup = c.onpointercancel = e => { if (cur?.id === e.pointerId) cur = null; };
  const pens = box.querySelector('.pens'), bar = box.querySelector('nav');
  const mark = () => { [...pens.children].forEach((x, i) => x.setAttribute('aria-pressed', !rub && INKS[i] === ink)); bar.querySelector('[data-t=rub]').setAttribute('aria-pressed', rub); };
  pens.replaceChildren(...INKS.map((k, i) => { const d = el('i'), x = el('button', { onclick: () => { ink = k; rub = false; mark(); } }, d); d.style.background = k; x.setAttribute('aria-label', 'Colour ' + (i + 1)); return x; }));
  const close = () => { box.hidden = true; showBars(); };
  bar.replaceChildren(
    tool('undo', 'undo', () => { strokes.pop(); redraw(); }),
    tool('rub', 'rubber', () => { rub = !rub; mark(); }),
    tool('draw', 'medium', e => { wide = { 5: 11, 11: 2.5, 2.5: 5 }[wide]; e.currentTarget.lastChild.textContent = { 5: 'medium', 11: 'thick', 2.5: 'thin' }[wide]; }),
    tool('bin', 'cancel', close),
    tool('tick', 'done', async () => {
      const inked = strokes.filter(s => !s.rub); if (!inked.length) return close();
      const xs = inked.flatMap(s => s.p.map(p => p[0])), ys = inked.flatMap(s => s.p.map(p => p[1])), m = 8;
      const x = Math.max(0, Math.min(...xs) - m), y = Math.max(0, Math.min(...ys) - m), w = Math.min(W, Math.max(...xs) + m) - x, h = Math.min(H, Math.max(...ys) + m) - y;
      const o = el('canvas', { width: Math.ceil(w * 2), height: Math.ceil(h * 2) }); o.getContext('2d').drawImage(c, -x * 2, -y * 2);
      const app = $('#app').getBoundingClientRect(), r = b.root.getBoundingClientRect();
      try {
        const blob = await new Promise(ok => o.toBlob(ok, 'image/png')), id = await addMedia('doodle', blob);
        close(); b.add({ k: 'pic', src: 'm:' + id, x: x + app.left - r.left, y: y + app.top - r.top, w, r: 0 }, false);
      } catch (e) { oops(e); }
    }));
  mark(); redraw();
}

/* cover */
const coverOf = id => S.covers[id] ?? { pic: null, items: COVERS[id].items };
async function paintBook(root, id) {
  const P = COVERS[id], c = coverOf(id);
  root.style.setProperty('--sp', P.spine); root.style.background = P.bg;
  const label = el('div', { className: 'label', textContent: S.name }); label.style.cssText = P.label;
  root.replaceChildren(el('div', { className: 'spine' }), label);
  // Shrink a long name until it fits its label.
  for (let s = 54; s > 18; s -= 2) { label.style.fontSize = s + 'px'; if (label.scrollHeight <= label.clientHeight + 1 && label.scrollWidth <= label.clientWidth + 1) break; }
  const u = c.pic && await mediaURL(c.pic); if (u) root.style.background = `url(${u}) center/cover`;
  return c;
}
async function showCover() {
  page = null; go('cover');
  const c = await paintBook($('#book'), S.cover);
  board = new Board($('#book'), c.items, () => { S.covers[S.cover] = { pic: coverOf(S.cover).pic, items: board.items }; saveSettings(); }, undefined, true);
  showBars();
  const sw = $('#swatches'); sw.replaceChildren();
  for (const id in COVERS) {
    const mini = el('div', { className: 'book' }), b = el('button', { onclick: () => { S.cover = id; saveSettings(); showCover(); } }, mini);
    b.setAttribute('aria-label', id + ' cover'); b.setAttribute('aria-pressed', id === S.cover); sw.append(b);
    paintBook(mini, id).then(c => mini.append(...c.items.map(it => drawItem(it))));
  }
}
function decorate(on) {
  $('#cover').classList.toggle('decorating', on);
  if (!on) { board.unselect(); showCover(); return; }
  // Work on a copy so the original design is always there to go back to.
  board.items = structuredClone(board.items); board.locked = false; board.render(); fillAddBar(true); showBars(); $('#cover').scrollTop = 0;
  toast('tap any picture to move or change it');
}
function setCover(change) { const c = coverOf(S.cover); S.covers[S.cover] = { pic: c.pic, items: structuredClone(c.items), ...change }; saveSettings(); }
function coverBack() {
  const again = async () => { pop.close(); await paintBook($('#book'), S.cover); board.render(); };
  const pill = (t, fn) => el('button', { className: 'pill', textContent: t, onclick: fn });
  sheet('cover background', el('div', { className: 'row' },
    pill('use one of my pictures', () => pickPicture(src => {
      if (src.startsWith('f:')) return toast('pick one of your own pictures for the background');
      setCover({ pic: src.slice(2), items: board.items }); again();
    })),
    pill('use the original background', () => { setCover({ pic: null, items: board.items }); again(); }),
    pill('put this whole cover back to the original', () => { if (!confirm('Put this cover back to how it started? Your changes to it will go.')) return; pop.close(); delete S.covers[S.cover]; saveSettings(); decorate(false); })));
}

/* list of pages */
const when = (t, o) => new Date(t).toLocaleString('en-GB', o);
const day = t => when(t, { weekday: 'long' }), stamp = t => `${when(t, { day: 'numeric', month: 'long', year: 'numeric' })}, ${when(t, { hour: 'numeric', minute: '2-digit', hour12: true })}`;
const star = on => { const s = icon('star'); s.classList.add('st'); if (on) s.classList.add('on'); return s; };
async function showList() {
  board = null; await flush();
  // A page she opened but never touched isn't worth keeping.
  if (page && !page.title && !page.stars && !page.pic && page.items.every(i => i.start && (i.k !== 'text' || !i.text))) await del('pages', page.id);
  page = null; showBars();
  const ps = (await all('pages')).map(p => live.get(p.id) ?? p).sort((a, b) => b.created - a.created);
  $('#listName').textContent = S.name;
  $('#cards').replaceChildren(...(ps.length ? ps.map(p => {
    const im = el('img', { alt: '' }), hero = p.items.find(i => i.k === 'photo' || i.k === 'video') ?? p.items.find(i => i.k === 'pic');
    if (hero) (hero.k === 'video' ? mediaURL(hero.src.slice(2), true) : picSrc(hero.src)).then(u => { if (u) im.src = u; else im.hidden = true; }); else im.hidden = true;
    if (hero?.k === 'pic') im.className = 'fl';
    const stars = el('span'); stars.setAttribute('aria-label', p.stars + ' stars'); if (p.stars) stars.append(...[1, 2, 3, 4, 5].map(n => star(n <= p.stars)));
    return el('button', { className: 'card', onclick: () => showPage(p) }, im, el('span', {}, el('b', { textContent: p.title || day(p.created) }), el('small', { textContent: when(p.created, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) }), stars));
  }) : [el('p', { textContent: 'No pages yet. Today is a lovely day to start.' })]));
  go('list');
}

/* one page */
function newPage() {
  const p = { id: crypto.randomUUID(), created: Date.now(), edited: 0, title: '', stars: 0, paper: S.paper, pic: null, items: [
    { ...f('bengal', 268, 40, 112, 14), start: true }, { ...f('agatha', 236, 520, 150, -8), start: true },
    { k: 'text', text: '', fs: 21, x: 26, y: 266, w: 240, r: 0, start: true }] };
  savePage(p); showPage(p);
}
async function paintPaper() {
  const s = $('#sheet'), u = page.pic && await mediaURL(page.pic);
  s.className = u ? 'paper-photo' : 'paper-' + (PAPERS.includes(page.paper) ? page.paper : 'dots'); s.style.backgroundImage = u ? `url(${u})` : '';
}
function showPage(p) {
  page = p; live.set(p.id, p); const save = () => savePage(p);
  $('.date b').textContent = day(p.created); $('.date span').textContent = stamp(p.created);
  const t = $('#title'); t.value = p.title; t.oninput = () => { p.title = t.value; save(); }; t.onkeydown = e => { if (e.key === 'Enter') t.blur(); };
  const rate = () => $('#stars').replaceChildren(...[1, 2, 3, 4, 5].map(n => { const b = el('button', { onclick: () => { p.stars = p.stars === n ? 0 : n; save(); rate(); } }, star(n <= p.stars)); b.setAttribute('aria-label', `${n} star${n > 1 ? 's' : ''}`); b.setAttribute('aria-pressed', n <= p.stars); return b; }));
  rate(); paintPaper(); go('page');
  board = new Board($('#board'), p.items, save, () => {
    if (page !== p) return;
    let h = 0; for (const n of $('#board').querySelectorAll('.item')) h = Math.max(h, n.offsetTop + n.offsetHeight); $('#sheet').style.height = h + 130 + 'px';
  });
  fillAddBar(false); showBars(); $('#page').scrollTop = 0;
}
function paperSheet(title, now, choose, own) {
  const tiles = PAPERS.map(n => { const b = el('button', { className: 'paper-' + n, onclick: () => { pop.close(); choose(n); } }); b.setAttribute('aria-label', n + ' paper'); b.setAttribute('aria-pressed', n === now); return b; });
  const grid = el('div', { className: 'grid papers' }, ...tiles);
  if (own) grid.append(el('button', { className: 'add', textContent: 'my own picture', onclick: own }));
  return [title, grid];
}
$('#pagePaper').onclick = () => sheet(...paperSheet('pick your paper', page.pic ? '' : page.paper, n => { page.paper = n; page.pic = null; savePage(page); paintPaper(); },
  () => pickPicture(src => { if (src.startsWith('f:')) return toast('pick one of your own pictures for the paper'); page.pic = src.slice(2); savePage(page); paintPaper(); })));
$('#pageBin').onclick = async () => {
  if (!confirm('Delete this page for good? This cannot be undone.')) return;
  page.gone = true; await flush(); await del('pages', page.id); page = null; await tidy(); showList();
};

/* settings */
function settings() {
  const name = el('input', { type: 'text', value: S.name, maxLength: 40, autocomplete: 'off', oninput: () => { S.name = name.value.trim() || FRESH.name; saveSettings(); } });
  name.setAttribute('aria-label', 'Name on the cover');
  const pill = (t, fn) => el('button', { className: 'pill', textContent: t, onclick: fn });
  const back = pill('make a backup', async () => {
    try {
      back.textContent = 'getting it ready…'; await flush();
      const file = new File([await makeBackup()], `laras-daily-logs-${new Date().toISOString().slice(0, 10)}.backup`, { type: 'application/octet-stream' });
      back.textContent = 'save the backup file'; back.onclick = async () => {
        try { if (navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file] }); } catch (e) { if (e.name === 'AbortError') return; }
        const a = el('a', { href: URL.createObjectURL(file), download: file.name }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      };
    } catch (e) { back.textContent = 'make a backup'; oops(e); }
  });
  const [, papers] = paperSheet('', S.paper, n => { S.paper = n; saveSettings(); toast('new pages will use this paper'); });
  sheet('settings', el('h3', { textContent: 'name on the cover' }), name,
    el('h3', { textContent: 'pictures' }), el('div', { className: 'row' }, pill('decorate the cover', () => { pop.close(); decorate(true); }), pill('tidy my pictures', tidyPictures)),
    el('h3', { textContent: 'paper for new pages' }), papers,
    el('h3', { textContent: 'keep it safe' }), el('div', { className: 'row' }, back, pill('bring back a backup', () => fromPhone('', restore))),
    el('p', { className: 'note', textContent: 'Everything stays on this phone. If the app or the phone goes, so does the diary, so save a backup now and then.' }));
}
pop.onclose = () => { if ($('#cover').hidden === false && !$('#cover').classList.contains('decorating')) showCover(); };
async function restore([file]) {
  if (!file) return;
  try {
    toast('bringing your pages back…', true);
    await flush(); const r = await readBackup(file); live.clear();
    if (r.settings && (!await get('kv', 'settings') || confirm('Use the name and covers from the backup too?'))) { S = cleanSettings(r.settings); await put('kv', S, 'settings'); }
    toast(`${r.added} page${r.added === 1 ? '' : 's'} brought back`); pop.close();
  } catch (e) { console.error(e); toast(e?.name === 'QuotaExceededError' ? 'Your phone is too full to bring everything back' : 'That file is not a diary backup, or part of it is missing'); }
}
const usedMedia = async () => new Set([...(await all('pages')), ...Object.values(S.covers)].flatMap(h => [h.pic, ...h.items.map(i => i.src?.startsWith('m:') && i.src.slice(2))]));
async function tidyPictures() {
  await flush(); const used = await usedMedia(), mine = (await all('media')).filter(m => m.kind === 'pic' && !used.has(m.id));
  sheet('tidy my pictures', el('p', { textContent: mine.length ? 'These are not on any page or cover. Tap one to delete it.' : 'Nothing to tidy. All your pictures are in use.' }), el('div', { className: 'grid' }, ...mine.map(m => {
    const im = el('img', { alt: 'unused picture' }), b = el('button', { onclick: async () => { if (confirm('Delete this picture from the diary?')) { await dropMedia(m.id); b.remove(); } } }, im); mediaURL(m.id).then(u => im.src = u); return b;
  })));
}
// Videos and doodles that are no longer on any page would only fill up the phone.
async function tidy() { await flush(); const used = await usedMedia(); for (const m of await all('media')) if (m.kind !== 'pic' && !used.has(m.id)) await dropMedia(m.id); }

function go(id) { for (const s of document.querySelectorAll('.screen')) s.hidden = s.id !== id; }
document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { board?.unselect(); b.dataset.go === 'cover' ? showCover() : showList(); });
$('#toSettings').onclick = settings; $('#toDecorate').onclick = () => decorate(true);
$('#openDiary').onclick = showList; $('#book').onclick = () => board?.locked && showList(); $('#newPage').onclick = newPage;
$('#app').addEventListener('click', e => { if (board?.sel && !e.target.closest('.item,.bar')) board.unselect(); });
document.addEventListener('focusout', () => scrollTo(0, 0)); // iOS leaves the page shifted after the keyboard closes

try {
  S = cleanSettings(await get('kv', 'settings'));
  await document.fonts.load('700 50px Gwendolyn'); await tidy(); await showCover();
} catch (e) { console.error(e); toast('The diary could not open its storage. Close the app and try again', true); }
navigator.storage?.persist?.();
$('#install').hidden = !/iPhone|iPad/.test(navigator.userAgent) || navigator.standalone === true;
navigator.serviceWorker?.register('sw.js').catch(e => console.warn('offline mode unavailable', e));
