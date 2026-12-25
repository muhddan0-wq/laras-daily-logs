import { get, all, put, del, mediaURL, addMedia, dropMedia, shrinkPhoto, shrinkVideo, makeBackup, readBackup, cleanItems } from './lib.js';
import { Squish, squeezable, FEELS, MARGIN } from './squish.js';
import { drawButton, SHAPES, COLOURS } from './buttons.js';
import { chibi, cleanUs, POSES, SKINS, HAIRCOLOURS, TOPCOLOURS, CHOICES, LIPNAMES } from './chibi.js';
import { lengths, TOPS } from './wardrobe.js';
import { burst, flakes, isCalm } from './fx.js';
import { tune, refresh, hush, music, openedFromSpotify, FORMS } from './music.js';
import { cutSticker, squishyMaker } from './maker.js';
import { SURPRISES, unwrap } from './gift.js';
import { leaveGarden, sizes, news } from './garden.js';
import { cleanGarden, cleanHome, cleanKitchen, cleanMenu, cleanFed, cleanSongs, cleanOutings, cleanDaily, bothDaily } from './kept.js';
import { showDaily, openDaily } from './daily.js';
import { openPost, check, recount, letterNews, letterTop, leaveLetter, showScrap, writeLetter } from './letters.js';
export { S, sewn, soon, picSrc, saveSettings, pickPicture, pickUs, showPage, showList, pagesNow, lettersNow, newPage, card, when, blank, flush, shut, go };

const $ = s => document.querySelector(s);
export const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const icon = id => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), u = document.createElementNS('http://www.w3.org/2000/svg', 'use'); u.setAttribute('href', '#' + id); s.setAttribute('aria-hidden', 'true'); s.append(u); return s; };
const tool = (id, name, fn) => { const k = el('span', { className: 'knob' }, icon('i-' + id)), b = el('button', { onclick: fn }, k, name); b.dataset.t = id; sewn(b, k); return b; };

const FLOWERS = ['bengal', 'agatha', 'rose', 'buds', 'glory', 'bouquet'];
// The squishy stickers and what each one feels like to start with. The drawings come from tools/stickers.html.
const STICKERS = {
  butter: 'wax', strawberry: 'wax', heart: 'wax', macaron: 'wax', love: 'wax', sun: 'wax', jelly: 'gel', gummy: 'gel', jellystar: 'gel', peach: 'gel', bow: 'gel',
  cloud: 'foam', dumpling: 'foam', toast: 'foam', hammy: 'foam', monkey: 'foam', daisy: 'foam', blossom: 'foam', swan: 'foam',
  'button-round': 'wax', 'button-heart': 'wax', 'button-flower': 'gel', 'button-star': 'gel', 'button-bunny': 'foam', 'button-dots': 'foam',
  'butterfly-pink': 'gel', 'butterfly-lilac': 'gel', 'butterfly-sage': 'foam', tulip: 'gel', camellia: 'foam', flutter: 'foam',
};
const DRAWN = { ...STICKERS, ...Object.fromEntries(Object.keys(SURPRISES).map(n => [n, SURPRISES[n][0]])), parcel: 'wax', ozempic: 'gel' };
const PAINTED = /^(butterfly-|tulip|camellia|flutter)/; // museum paintings: only a little puff, so they still look painted
const PAPERS = ['dots', 'lines', 'gingham', 'garden', 'sage', 'lilac'];
const f = (name, x, y, w, r = 0) => ({ k: 'pic', src: 'f:' + name, x, y, w, r });
const GINGHAM = 'repeating-linear-gradient(0deg,#f3bcc655 0 16px,#fff0 16px 32px),repeating-linear-gradient(90deg,#f3bcc655 0 16px,#fff0 16px 32px),#fffaf6';
// Designed on a 520 tall book. `taller` moves everything to where it belongs on the 640 one.
const BOOK_H = 640, taller = it => ({ ...it, y: Math.round(it.y + Math.max(0, Math.min(1, (it.y + it.w * .55) / 520)) * (BOOK_H - 520)) });
const COVERS = {
  rose: { bg: '#fdf0ec url(art/wash.svg) center/cover', spine: '#e3a9b5', label: 'left:73px;top:250px;width:218px;height:128px;border-radius:50%/46%', items: [f('buds', 58, 12, 122, -10), f('rose', 184, 26, 158, 10), f('bengal', 32, 296, 160, -14), f('agatha', 168, 324, 156, 12)] },
  sage: { bg: '#e3ebdc radial-gradient(#fff 3px,transparent 3.5px) 0 0/30px 30px', spine: '#a9bda0', label: 'left:58px;top:58px;width:248px;height:104px;border-radius:6px', items: [f('buds', 42, 166, 200, -4), f('agatha', 176, 300, 158, 10)] },
  glory: { bg: 'linear-gradient(160deg,#ecebf8,#dfe4f3)', spine: '#aeb1d6', label: 'left:30px;top:482px;width:304px;height:88px;border-radius:0', items: [f('glory', 44, 14, 282, 0)] },
  gingham: { bg: GINGHAM, spine: '#eda9b8', label: 'left:80px;top:50px;width:204px;height:150px;border-radius:40px 40px 90px 90px', items: [f('rose', 56, 196, 250, 0)] },
  bouquet: { bg: 'linear-gradient(#fdf5df,#fbe9cf)', spine: '#e3bd78', label: 'left:66px;top:500px;width:232px;height:88px;border-radius:44px', items: [f('bouquet', 50, 8, 268, 0)] },
};

for (const c of Object.values(COVERS)) c.items = c.items.map(taller);

const OPENINGS = { petals: 'petals', butterflies: 'butterflies', hearts: 'hearts', sparkles: 'sparkles', squish: 'squishy pop', plain: 'just the book', none: 'straight in' };
const FRESH = { name: 'Laras daily logs', cover: 'rose', covers: {}, paper: 'dots' };
let S, page = null, board = null;
const cleanSettings = s => ({
  name: String(s?.name || FRESH.name).slice(0, 40), cover: COVERS[s?.cover] ? s.cover : 'rose', paper: PAPERS.includes(s?.paper) ? s.paper : 'dots', v: 2,
  btn: { shape: SHAPES.includes(s?.btn?.shape) ? s.btn.shape : 'flower', colour: Object.hasOwn(COLOURS, s?.btn?.colour) ? s.btn.colour : 'rose', feel: Object.hasOwn(FEELS, s?.btn?.feel) ? s.btn.feel : 'gel' },
  open: Object.hasOwn(OPENINGS, s?.open) ? s.open : 'petals', pops: s?.pops !== false, remind: s?.remind !== false, asked: String(s?.asked ?? '').slice(0, 10), saved: Number(s?.saved) || 0, us: cleanUs(s?.us), hi: String(s?.hi ?? '').slice(0, 10),
  got: [...new Set(Array.isArray(s?.got) ? s.got : [])].filter(n => Object.hasOwn(SURPRISES, n)), gift: Object.hasOwn(SURPRISES, s?.gift) ? s.gift : '', gave: String(s?.gave ?? '').slice(0, 10), garden: cleanGarden(s?.garden), home: cleanHome(s?.home), kitchen: cleanKitchen(s?.kitchen), menu: cleanMenu(s?.menu), songs: cleanSongs(s?.songs), fed: cleanFed(s?.fed), outings: cleanOutings(s?.outings), daily: cleanDaily(s?.daily), // parcels: opened, waiting, and the day of the last one
  covers: Object.fromEntries(Object.keys(COVERS).filter(k => s?.covers?.[k]).map(k => [k, { pic: /^[\w-]{36}$/.test(s.covers[k].pic) ? s.covers[k].pic : null, items: cleanItems(s.covers[k].items).map(it => s.v === 2 ? it : taller(it)) }])),
});

let toastT;
export function toast(msg, stay) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); if (!stay) toastT = setTimeout(() => t.classList.remove('on'), 3200); }
export const oops = e => { console.error(e); toast(e?.name === 'QuotaExceededError' ? 'Your phone is full, so that was not saved' : 'Oh no, that did not save. Please try again'); };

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

/* the app's own buttons are squishy sewing buttons, in the shape, colour and texture she picks */
const buttons = new Set();
function sewn(btn, box = btn, kind = 'icon', look) {
  const b = { btn, box, kind, look }; buttons.add(b); btn.classList.add('sewn');
  btn.addEventListener('pointerdown', e => { const s = b.sq; if (!s) return; const r = box.getBoundingClientRect(), up = () => { s.release(); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
    s.press(Math.max(.1, Math.min(.9, (e.clientX - r.left) / r.width)), Math.max(.1 * s.asp, Math.min(.9 * s.asp, (e.clientY - r.top) / r.width))); addEventListener('pointerup', up); addEventListener('pointercancel', up); });
  btn.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat && b.sq) { b.sq.press(.5, b.sq.asp / 2); b.sq.release(); } });
  requestAnimationFrame(() => skin(b)); return btn;
}
function skin(b) {
  if (!S || !b.box.offsetWidth) return;
  const { shape, colour, feel } = { ...S.btn, ...b.look }, w = b.box.offsetWidth, asp = b.kind === 'pill' ? b.box.offsetHeight / w : 1, key = `${b.kind}:${shape}:${colour}:${asp.toFixed(2)}`;
  if (b.key === key + feel) return; b.key = key + feel;
  b.sq?.canvas.remove(); b.sq = new Squish(drawButton(b.kind === 'pill' ? 'pill' : shape, colour, { icon: b.kind === 'icon', px: b.kind === 'pill' ? 640 : 200, aspect: asp }), key, { feel, puff: b.kind === 'pill' ? .8 : 1, shade: b.kind === 'pill' ? .12 : .34,
    onFlake: (x, y) => { const r = b.box.getBoundingClientRect(); flakes(r.left + x * r.width, r.top + y * r.width, '#fff1e6'); } });
  b.sq.canvas.style.cssText = `left:${-MARGIN * w}px;top:${-MARGIN * w}px;width:${(1 + 2 * MARGIN) * w}px`;
  b.sq.size(w); b.box.prepend(b.sq.canvas); b.btn.style.setProperty('--thread', COLOURS[colour][2]);
}
function reskin() { for (const b of buttons) { if (!b.btn.isConnected && b.key) buttons.delete(b); else skin(b); } }
const soon = fn => () => setTimeout(fn, 190); // a moment to see the squish before the screen changes

/* the two characters popping up to say something */
let palT;
function pal(pose, who, text, fed) {
  if (!S.pops || pop.open || !$('#draw').hidden) return;
  const p = $('#pal'); clearTimeout(palT); p.innerHTML = chibi(pose, who, S.us, text, fed); p.className = POSES[pose].two || POSES[pose].bubble ? 'two on' : 'on';
  palT = setTimeout(() => { p.className = p.className.replace('on', ''); palT = setTimeout(() => p.replaceChildren(), 500); }, 3400);
}

/* a board is anything she can stick things on: the cover or a diary page */
const picSrc = async s => s.startsWith('s:') ? `art/stickers/${Object.hasOwn(DRAWN, s.slice(2)) ? s.slice(2) : 'heart'}.webp` : s.startsWith('f:') ? `art/${FLOWERS.includes(s.slice(2)) ? s.slice(2) : 'rose'}.png` : mediaURL(s.slice(2));
const feelOf = it => it.feel ?? DRAWN[it.src.slice(2)] ?? 'foam';
const loaded = new Map(); // each sticker picture is only fetched and opened once
const loadPic = src => { if (!loaded.has(src)) loaded.set(src, picSrc(src).then(u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { loaded.delete(src); no(new Error('no picture ' + src)); }; i.src = u; }))); return loaded.get(src); };
// Turns a box into a squishy: the picture fills it, with spare room around for the bulge.
export async function squishy(box, src, feel, width) {
  const art = src.startsWith('f:') || PAINTED.test(src.slice(2));
  return squishBox(box, await loadPic(src), src, width, { feel, puff: art ? .35 : src.startsWith('m:') ? .8 : 1, shade: src.startsWith('f:') ? 0 : .3 });
}
export function squishBox(box, pic, key, width, look) {
  const s = new Squish(pic, key, { ...look, onFlake: (x, y) => { const r = box.getBoundingClientRect(); flakes(r.left + x * r.width, r.top + y * r.width, '#fff1e6'); } });
  s.canvas.style.cssText = `left:${-MARGIN * 100}%;top:${-MARGIN * 100 / s.asp}%;width:${(1 + 2 * MARGIN) * 100}%`;
  s.size(width); box.style.aspectRatio = 1 / s.asp; box.prepend(s.canvas); return s;
}
// Moving characters rest while they are off the screen.
const watcher = new IntersectionObserver(l => l.forEach(e => e.target.classList.toggle('off', !e.isIntersecting)));
// Polaroids and videos: the caption grows with the picture, and `cap` is how much bigger or smaller she made it.
const captioned = it => it.k === 'photo' || it.k === 'video';
function drawItem(it, live, flat) {
  const d = el('div', { className: 'item' });
  const place = () => { d.style.cssText = `left:${it.x}px;top:${it.y}px;width:${it.w}px;rotate:${it.r}deg${it.k === 'music' ? `;font-size:${it.w * .094}px` : captioned(it) ? `;font-size:${Math.max(10, it.w * .1 * (it.cap ?? 1))}px` : ''}${d.sq ? `;aspect-ratio:${1 / d.sq.asp}` : ''}`; };
  place(); d.place = place;
  if (it.k === 'text') {
    const w = el('div', { className: 'words', textContent: it.text }); w.dataset.hint = 'write here…'; w.style.fontSize = it.fs + 'px'; d.append(w);
  } else if (it.k === 'chibi') {
    d.classList.add('who'); d.innerHTML = chibi(it.pose, it.who, S.us, it.text); if (!flat) watcher.observe(d);
  } else if (it.k === 'music') {
    d.append(tune(it)); if (!flat) watcher.observe(d);
  } else if (it.k === 'pic' && (it.feel || !it.src.startsWith('m:')) && !flat) {
    d.classList.add('squishy'); if (it.src.startsWith('f:')) d.classList.add('fl');
    squishy(d, it.src, feelOf(it), it.w).then(s => { d.sq = s; live?.fit(); }).catch(e => console.warn(e));
    squeezable(d, () => d.sq);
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
    if (it.k === 'video') playable(d, img, it.src.slice(2));
  }
  return d;
}
class Board {
  constructor(root, items, save, fit = () => {}, locked = false) { Object.assign(this, { root, items, save, fit, locked, sel: null }); this.render(); }
  render() { this.root.querySelectorAll('.item').forEach(n => n.remove()); this.nodes = new Map(); for (const it of this.items) this.mount(it); this.fit(); }
  mount(it) {
    const d = drawItem(it, this, this.locked); this.nodes.set(it, d); this.root.append(d);
    if (!this.locked) d.tabIndex = 0;
    d.onkeydown = e => {
      if (e.target !== d) return;
      const step = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key];
      if (e.key === 'Enter') { e.preventDefault(); this.select(it); }
      if (step && this.sel === it) { e.preventDefault(); it.x += step[0]; it.y += step[1]; d.place(); this.save(); this.fit(); }
    };
    d.onclick = e => { if (this.locked) return; e.stopPropagation(); if (this.sel !== it) this.select(it, e); };
    d.onpointerdown = e => { if (this.sel === it && !e.target.closest('.words,.cap,.grip,.play,a')) this.drag(e, it, d); };
    return d;
  }
  drag(e, it, d, size) {
    e.preventDefault(); e.stopPropagation();
    const x0 = e.clientX, y0 = e.clientY, a = { ...it }, bx = this.root.getBoundingClientRect(), z = bx.width / this.root.clientWidth || 1, cx = bx.left + (a.x + a.w / 2) * z, cy = bx.top + (a.y + d.offsetHeight / 2) * z; // z: the cover is shown a little bigger or smaller than it was designed
    const polar = ev => [Math.hypot(ev.clientX - cx, ev.clientY - cy), Math.atan2(ev.clientY - cy, ev.clientX - cx) * 180 / Math.PI];
    const [l0, t0] = polar(e);
    const move = ev => {
      if (ev.pointerId !== e.pointerId) return;
      if (size) {
        const [l, t] = polar(ev), h = d.offsetHeight;
        it.w = Math.max(48, Math.min(520, a.w * l / l0)); it.r = a.r + t - t0;
        if (Math.abs(((it.r % 360) + 540) % 360 - 180) < 4) it.r = 0;
        it.x = (cx - bx.left) / z - it.w / 2; d.place(); it.y += (h - d.offsetHeight) / 2;
      } else { it.x = a.x + (ev.clientX - x0) / z; it.y = a.y + (ev.clientY - y0) / z; }
      // Always leave a corner on the page so nothing can be lost off the edge.
      it.x = Math.max(30 - it.w, Math.min(this.root.clientWidth - 30, it.x)); it.y = Math.max(30 - d.offsetHeight, it.y);
      d.place();
    };
    const up = ev => { if (ev.pointerId !== e.pointerId) return; for (const [n, h] of on) removeEventListener(n, h); this.corner(it); if (size) d.sq?.size(it.w); this.save(); this.fit(); };
    const on = [['pointermove', move], ['pointerup', up], ['pointercancel', up]];
    for (const [n, h] of on) addEventListener(n, h);
  }
  select(it) {
    if (this.locked || this.read) return;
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
  spot(w) { const r = this.root.getBoundingClientRect(), a = $('#app').getBoundingClientRect(), z = r.width / this.root.clientWidth || 1; return { x: (this.root.clientWidth - w) / 2 + Math.random() * 60 - 30, y: Math.max(r.top < a.top ? 0 : page ? 262 : 60, (a.top + a.height * .42 - r.top) / z) + Math.random() * 40 }; }
}

/* bottom bars */
function showItemBar(b, it) {
  const bar = $('#itemBar'); bar.replaceChildren(); bar.hidden = false; $('#addBar').hidden = true;
  const redo = () => { it.start = false; b.save(); b.unselect(); b.render(); };
  if (it.k === 'pic' || it.k === 'photo') bar.append(tool('swap', 'change', () => pickPicture((src, _, feel) => { it.src = src; delete it.feel; if (feel && it.k === 'pic') it.feel = feel; redo(); }, false, it.k === 'pic')));
  if (it.k === 'pic' && !it.src.startsWith('m:')) {
    const all = Object.keys(FEELS), t = tool('feel', FEELS[feelOf(it)], () => { // each tap tries the next texture, and shows it off
      it.feel = all[(all.indexOf(feelOf(it)) + 1) % all.length]; t.lastChild.textContent = FEELS[it.feel]; b.save();
      const s = b.nodes.get(it)?.sq; if (s) { s.feel = it.feel; s.dents = []; s.cracks = []; s.held = null; s.press(.5, s.asp / 2); setTimeout(() => s.release(), 260); }
    }); bar.append(t);
  }
  if (it.k === 'pic' && it.src.startsWith('m:')) { // her own pictures can be flat or squishy
    const all = [undefined, ...Object.keys(FEELS)], next = all[(all.indexOf(it.feel) + 1) % all.length];
    bar.append(tool('feel', FEELS[it.feel] ?? 'flat', () => { if (next) it.feel = next; else delete it.feel; b.save(); b.unselect(); b.render(); b.select(it); setTimeout(() => { const s = b.nodes.get(it)?.sq; s?.press(.5, s.asp / 2); setTimeout(() => s?.release(), 260); }, 120); }));
  }
  if (it.src?.startsWith('m:') && it.k !== 'chibi') bar.append(tool('cut', 'cut out', async () => {
    const m = await get('media', it.src.slice(2)); if (!m) return; b.unselect();
    cutSticker(m.blob, src => { if (it.k !== 'pic') return addPic('pic', src); it.src = src; redo(); });
  }));
  if (it.k === 'music') bar.append(tool('swap', 'change', () => music(m => { Object.assign(it, m); redo(); })), tool('look', 'player', () => { const all = Object.keys(FORMS); it.form = all[(all.indexOf(it.form) + 1) % all.length]; b.save(); b.unselect(); b.render(); b.select(it); }));
  if (it.k === 'chibi') bar.append(tool('swap', 'change', () => pickUs((pose, who) => { Object.assign(it, { pose, who, text: POSES[pose].say }); redo(); })), tool('write', 'words', () => {
    const box = el('input', { type: 'text', value: it.text, maxLength: 24, autocomplete: 'off', oninput: () => { it.text = box.value; b.nodes.get(it).innerHTML = chibi(it.pose, it.who, S.us, it.text); b.save(); } });
    box.setAttribute('aria-label', 'Words under the character'); b.unselect(); sheet('what do they say?', box);
  }));
  if (it.k === 'text' || captioned(it)) for (const [id, n, by] of [['small', 'smaller', -1], ['big', 'bigger', 1]]) bar.append(tool(id, n, () => {
    const d = b.nodes.get(it);
    if (it.k === 'text') { it.fs = Math.max(15, Math.min(60, it.fs + by * 3)); d.querySelector('.words').style.fontSize = it.fs + 'px'; }
    else { it.cap = Math.max(.6, Math.min(3, Math.round((it.cap ?? 1) * 100 + by * 20) / 100)); d.place(); }
    b.save(); b.fit();
  }));
  bar.append(
    tool('front', 'to front', () => { b.items.push(...b.items.splice(b.items.indexOf(it), 1)); b.root.append(b.nodes.get(it)); b.save(); }),
    tool('bin', 'remove', () => b.remove(it)),
    tool('tick', 'done', () => b.unselect()));
}
function showBars() { $('#itemBar').hidden = true; $('#addBar').hidden = !board || !!board.locked || !!board.read; $('#edit').hidden = !page || (page.letter && page.letter.state !== 'draft'); }
// A diary page is only for reading until she slides the tools out of the corner button.
function edit(on) {
  if (!page || !board) return;
  const bar = $('#addBar'), b = $('#edit'), slide = [{ clipPath: 'inset(-14px calc(100% - 62px) -14px -14px round 28px)' }, { clipPath: 'inset(-14px round 28px)' }];
  board.unselect(); board.read = !on; $('#page').classList.toggle('reading', !on); $('#title').readOnly = !on; $('#title').blur();
  b.setAttribute('aria-expanded', on); b.setAttribute('aria-label', on ? 'Finish changing this page' : 'Change this page'); b.querySelector('use').setAttribute('href', on ? '#i-back' : '#i-draw');
  if (!on) { if (bar.hidden || isCalm()) return showBars(); bar.animate(slide.reverse(), { duration: 220, easing: 'ease-in' }).onfinish = () => board?.sel || showBars(); return; }
  fillAddBar(false); showBars(); if (isCalm()) return;
  bar.animate(slide, { duration: 380, easing: 'cubic-bezier(.3,1.2,.5,1)' });
  [...bar.children].forEach((t, i) => t.animate([{ opacity: 0, transform: 'translateX(-26px) scale(.5)' }, { opacity: 1, transform: 'none' }], { duration: 300, delay: 50 + i * 40, fill: 'backwards', easing: 'cubic-bezier(.3,1.5,.5,1)' }));
}
function fillAddBar(cover) {
  $('#addBar').replaceChildren(
    tool('photo', 'photo', () => pickPicture((src, i) => addPic('photo', src, i), true)),
    ...(cover ? [tool('paper', 'backdrop', coverBack)] : page?.letter ? [] : [tool('video', 'video', () => fromPhone('video/*', addVideo))]),
    tool('draw', 'draw', startDrawing),
    tool('sticker', 'stickers', () => pickPicture((src, i, feel) => addPic('pic', src, i, feel), true, true)),
    ...(cover ? [] : [tool('music', 'music', () => music(m => board.add({ k: 'music', ...m, r: 0, w: 176, ...board.spot(176) })))]),
    tool('us', 'us', () => pickUs((pose, who) => { const w = POSES[pose].two ? 210 : POSES[pose].bubble ? 190 : 130; board.add({ k: 'chibi', pose, who, text: POSES[pose].say, w, r: 0, ...board.spot(w) }); })),
    ...(cover ? [tool('tick', 'done', () => decorate(false))] : [tool('write', 'write', () => board.add({ k: 'text', text: '', fs: 21, r: 0, w: 230, ...board.spot(230) }))]));
}
function addPic(k, src, last = true, feel) { const w = k === 'photo' ? 190 : 140; board.add({ k, src, ...(feel && { feel }), w, r: Math.random() * 10 - 5, text: '', tape: 1 + Math.floor(Math.random() * 3), ...board.spot(w) }, last); }

/* sheets that slide up */
export const pop = $('#pop');
export function sheet(title, ...kids) {
  const x = el('button', { className: 'x', textContent: '×', onclick: () => pop.close() }); x.setAttribute('aria-label', 'Close');
  pop.replaceChildren(el('h2', { textContent: title }), x, ...kids);
  if (!pop.open) pop.showModal();
  pop.scrollTop = 0;
}
pop.onclick = e => { if (e.target === pop && e.clientY < pop.getBoundingClientRect().top) pop.close(); };
export function fromPhone(accept, fn, multiple) {
  const i = el('input', { type: 'file', accept, multiple: !!multiple, hidden: true, onchange: () => { fn([...i.files]); i.remove(); }, oncancel: () => i.remove() });
  document.body.append(i); i.click();
}
async function savePictures(files) {
  const ids = [];
  for (const file of files) try { ids.push(await addMedia('pic', await shrinkPhoto(file))); } catch (e) { e?.name === 'QuotaExceededError' ? oops(e) : (console.error(e), toast('That picture could not be opened')); }
  return ids;
}
async function pickPicture(onPick, many, stickers) {
  const pics = (await all('media')).filter(m => m.kind === 'pic').sort((a, b) => b.added - a.added), mine = pics.filter(m => !m.feel), made = pics.filter(m => m.feel);
  const choose = (src, feel) => { pop.close(); onPick(src, true, feel); };
  const add = el('button', { className: 'add', textContent: '+ add from phone', onclick: () => fromPhone('image/*', async fs => {
    const ids = await savePictures(fs); if (!ids.length) return;
    pop.close(); ids.forEach((id, i) => onPick('m:' + id, i === ids.length - 1));
  }, many) });
  const tile = (src, name) => { const im = el('img', { alt: name }), b = el('button', { onclick: () => choose(src) }, im); picSrc(src).then(u => { if (u) im.src = u; }); return b; };
  const own = [el('h3', { textContent: 'my pictures and GIFs' }), el('div', { className: 'grid' }, add, ...mine.map(m => tile('m:' + m.id, 'my picture')))];
  const flowers = [el('h3', { textContent: 'flowers' }), el('div', { className: 'grid' }, ...FLOWERS.map(n => tile('f:' + n, n + ' flower')))];
  if (!stickers) return sheet('pick a picture', ...own, ...flowers);
  const squish = (src, feel, name, own) => {
    const box = el('span', { className: 'squishy' }), b = el('button', { onclick: soon(() => choose(src, own && feel)) }, box); let sq; b.setAttribute('aria-label', name);
    squishy(box, src, feel, 58).then(s => { sq = s; if (s.asp > 1) box.style.width = 100 / s.asp + '%'; }).catch(e => console.warn(e));
    b.onpointerdown = () => sq?.press(.5, sq.asp / 2); b.onpointerup = b.onpointercancel = b.onpointerleave = () => sq?.release(); return b;
  };
  const soft = Object.keys(FEELS).flatMap(feel => [el('h4', { textContent: FEELS[feel] }), el('div', { className: 'grid soft' }, ...Object.keys(STICKERS).filter(n => STICKERS[n] === feel).map(n => squish('s:' + n, feel, n.replace('-', ' ') + ' sticker')))]);
  const shop = el('div', { className: 'row menu' }, pill('make a cut-out', () => fromPhone('image/*,video/*', ([f]) => f && cutSticker(f, choose))), pill('build a squishy', () => squishyMaker(choose)));
  sheet('stickers', shop, ...(S.got.length ? [el('h3', { textContent: 'from my parcels' }), el('div', { className: 'grid soft' }, ...S.got.map(n => squish('s:' + n, SURPRISES[n][0], SURPRISES[n][1])))] : []), ...(made.length ? [el('h3', { textContent: 'my squishies' }), el('div', { className: 'grid soft' }, ...made.map(m => squish('m:' + m.id, m.feel, 'my squishy', true)))] : []), el('h3', { textContent: 'squishy stickers' }), el('p', { className: 'note', textContent: 'Stick one on, then poke it.' }), ...soft, ...flowers, ...own);
}
let usTab = 2;
function pickUs(onPick) {
  const grid = el('div', { className: 'grid us' }), tabs = el('div', { className: 'row tabs' }), names = [S.us[0].name, S.us[1].name, 'both of us', 'Spot'];
  const show = () => {
    [...tabs.children].forEach((t, i) => t.setAttribute('aria-pressed', i === usTab)); grid.classList.toggle('two', usTab === 2);
    grid.replaceChildren(...Object.keys(POSES).filter(p => !POSES[p].out && (POSES[p].cat ? 3 : POSES[p].two ? 2 : Math.min(usTab, 1)) === usTab).map(p => { const b = el('button', { className: POSES[p].bubble ? 'wide' : '', onclick: () => { pop.close(); onPick(p, usTab % 3); } }); b.innerHTML = chibi(p, usTab, S.us); return b; }));
  };
  tabs.append(...names.map((n, i) => el('button', { className: 'pill', textContent: n, onclick: () => { usTab = i; show(); } })));
  show(); sheet('us', tabs, grid, el('div', { className: 'row' }, el('button', { className: 'pill', textContent: 'change how we look', onclick: () => dressUp(() => pickUs(onPick)) })));
}
/* the dress-up screen */
let dressTab = 0, dressPart = 'hair';
function dressUp(back) {
  const body = el('div'), view = el('div', { className: 'mirror' });
  const show = () => {
    const p = S.us[dressTab], set = (k, v) => { p[k] = v; saveSettings(); show(); }, look = () => { view.innerHTML = chibi('wave', dressTab, S.us, p.name); };
    const words = (title, k, o) => [el('h3', { textContent: title }), el('div', { className: 'row' }, ...Object.keys(o).map(v => { const b = el('button', { className: 'pill', textContent: o[v], onclick: () => set(k, v) }); b.setAttribute('aria-pressed', p[k] === v); return b; }))];
    const dabs = (title, k, o) => [el('h3', { textContent: title }), el('div', { className: 'row dabs' }, ...Object.keys(o).map(v => { const b = el('button', { onclick: () => set(k, v) }); b.style.background = o[v]; b.setAttribute('aria-label', title + ' ' + v); b.setAttribute('aria-pressed', p[k] === v); return b; }))];
    const name = el('input', { type: 'text', value: p.name, maxLength: 14, autocomplete: 'off', oninput: () => { p.name = name.value.trim() || 'me'; saveSettings(); look(); } }); name.setAttribute('aria-label', 'Name');
    const tabs = el('div', { className: 'row tabs' }, ...S.us.map((u, i) => { const b = el('button', { className: 'pill', textContent: u.name, onclick: () => { dressTab = i; show(); } }); b.setAttribute('aria-pressed', i === dressTab); return b; }));
    const top = pop.scrollTop; look();
    const long = lengths(p.hair), parts = { // only what can be seen on them right now
      hair: () => [...words('hair', 'hair', CHOICES.hair), ...long ? words('length', 'len', long) : [], ...dabs('hair colour', 'hairColour', HAIRCOLOURS)],
      face: () => [el('h3', { textContent: 'name' }), name, ...dabs('skin', 'skin', SKINS), ...words('eyes', 'eyes', CHOICES.eyes), ...words('lips', 'lips', LIPNAMES), ...words('face', 'face', CHOICES.face), ...words('glasses', 'glasses', CHOICES.glasses)],
      clothes: () => [...words('top or dress', 'top', CHOICES.top), ...dabs('colour', 'topColour', TOPCOLOURS), ...words('pattern', 'print', CHOICES.print), ...TOPS[p.top].dress ? [] : words('skirt or trousers', 'bottom', CHOICES.bottom), ...words('shoes', 'shoes', CHOICES.shoes)],
      bows: () => [...words('on the head', 'extra', CHOICES.extra), ...words('neck', 'neck', CHOICES.neck), ...p.hair === 'hijab' ? [] : words('earrings', 'ears', CHOICES.ears)],
    };
    const part = el('div', { className: 'row tabs parts' }, ...Object.keys(parts).map(k => { const b = el('button', { className: 'pill', textContent: k, onclick: () => { dressPart = k; show(); } }); b.setAttribute('aria-pressed', k === dressPart); return b; }));
    body.replaceChildren(tabs, part, ...parts[dressPart]()); pop.scrollTop = top;
  };
  show(); sheet('dress up', view, body, el('div', { className: 'row' }, el('button', { className: 'pill', textContent: 'done', onclick: () => { pop.close(); board?.render(); back?.(); } })));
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
// Videos play right where they are stuck. One tap pauses, two quick taps make it big.
function playable(d, img, id) {
  const b = el('button', { className: 'play' }), v = el('video', { playsInline: true, preload: 'metadata', hidden: true }); b.setAttribute('aria-label', 'Play video'); v.setAttribute('playsinline', '');
  let film, last = 0; mediaURL(id).then(u => { film = u; }); d.append(b); img.after(v); // the address is fetched early: iPhones only play what starts straight from the tap
  const play = () => { if (!film) return; if (!v.src) { v.src = film; v.style.aspectRatio = img.naturalWidth ? `${img.naturalWidth}/${img.naturalHeight}` : ''; } img.hidden = true; v.hidden = false; hush(); document.querySelectorAll('.item video').forEach(o => o !== v && o.pause()); v.play().catch(e => { if (e.name !== 'AbortError') { console.warn(e); toast('That video would not play'); } }); };
  v.onplay = () => { b.hidden = true; }; v.onpause = v.onended = () => { b.hidden = false; };
  d.addEventListener('click', e => {
    if (e.target.closest('.cap,.grip')) return; const quick = e.timeStamp - last < 350; last = quick ? 0 : e.timeStamp;
    if (quick) { e.stopPropagation(); v.pause(); return playBig(film, v); }
    if (!v.paused) { e.stopPropagation(); v.pause(); } else if (e.target === b) { e.stopPropagation(); play(); }
  }, true);
}
let small;
function playBig(film, from) { if (!film) return; hush(); small = from; const v = $('#viewer video'); v.src = film; v.currentTime = from.currentTime || 0; $('#viewer').showModal(); v.play().catch(() => {}); }
$('#viewer button').onclick = () => $('#viewer').close();
$('#viewer').onclose = () => { const v = $('#viewer video'); if (small?.src && !v.ended) small.currentTime = v.currentTime; v.pause(); v.removeAttribute('src'); v.load(); };

/* drawing */
const INKS = ['#5a4a4f', '#c9738a', '#e98a7b', '#e2b25f', '#8fa58a', '#7f9cc0', '#a68fc4', '#ffffff'];
function startDrawing() {
  const box = $('#draw'), c = box.querySelector('canvas'), g = c.getContext('2d'), b = board, W = $('#app').clientWidth, H = $('#app').clientHeight;
  c.width = W * 2; c.height = H * 2; box.hidden = false; $('#addBar').hidden = $('#edit').hidden = true;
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
      const app = $('#app').getBoundingClientRect(), r = b.root.getBoundingClientRect(), z = r.width / b.root.clientWidth || 1;
      try {
        const blob = await new Promise(ok => o.toBlob(ok, 'image/png')), id = await addMedia('doodle', blob);
        close(); b.add({ k: 'pic', src: 'm:' + id, x: (x + app.left - r.left) / z, y: (y + app.top - r.top) / z, w: w / z, r: 0 }, false);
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
  for (let s = 58; s > 18; s -= 2) { label.style.fontSize = s + 'px'; if (label.scrollHeight <= label.clientHeight + 1 && label.scrollWidth <= label.clientWidth + 1) break; }
  const u = c.pic && await mediaURL(c.pic); if (u) root.style.background = `url(${u}) center/cover`;
  return c;
}
async function showCover() {
  page = null; go('cover'); fitBook();
  const c = await paintBook($('#book'), S.cover);
  board = new Board($('#book'), c.items, () => { S.covers[S.cover] = { pic: coverOf(S.cover).pic, items: board.items }; saveSettings(); }, undefined, true);
  showBars(); fitBook();
}
function swatches() {
  return el('div', { id: 'swatches' }, ...Object.keys(COVERS).map(id => {
    const mini = el('div', { className: 'book' }), b = el('button', { onclick: () => { S.cover = id; saveSettings(); pop.close(); } }, mini);
    b.setAttribute('aria-label', id + ' cover'); b.setAttribute('aria-pressed', id === S.cover);
    requestAnimationFrame(() => paintBook(mini, id).then(c => mini.append(...c.items.map(it => drawItem(it, null, true))))); return b;
  }));
}
// The book is as big as the phone allows, with one row left under it.
function fitBook() {
  const c = $('#cover'), css = getComputedStyle(c), room = c.clientHeight - parseFloat(css.paddingTop) - parseFloat(css.paddingBottom) - 104; if (c.hidden || !c.clientHeight) return;
  $('#stage').style.setProperty('--z', Math.min(360 / 334, Math.max(.5, room / BOOK_H)).toFixed(4));
}
addEventListener('resize', fitBook);

/* opening and closing the book */
let turning = false;
async function openBook() {
  if (turning || !board?.locked) return;
  if (S.open === 'none' || isCalm()) return showList();
  turning = true; const st = $('#stage'), box = $('#book').getBoundingClientRect(), runs = [];
  const go_ = (n, frames, o) => { const a = n.animate(frames, { fill: 'both', ...o }); runs.push(a); return a; };
  const hurry = () => runs.forEach(a => a.finish()); $('#cover').addEventListener('pointerdown', hurry);
  try {
    if (S.open === 'squish') await go_(st, [{ scale: '1 1' }, { scale: '1.10 .84', offset: .3 }, { scale: '1.12 .80', offset: .5 }, { scale: '.93 1.08', offset: .72 }, { scale: '1.02 .98', offset: .88 }, { scale: '1 1' }], { duration: 620, easing: 'ease-in-out' }).finished;
    st.classList.add('turning');
    const extra = { petals: 'petals', butterflies: 'butterflies', hearts: 'hearts', sparkles: 'sparkles', squish: 'hearts' }[S.open];
    if (extra) setTimeout(() => turning && burst(extra, box.left + box.width * .5, box.top + box.height * .55), 330);
    go_($('.flap'), [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-172deg)' }], { duration: 1050, easing: 'cubic-bezier(.5,.05,.25,1)' });
    document.querySelectorAll('.leaf').forEach((l, i) => go_(l, [{ transform: 'rotateY(0deg)' }, { transform: `rotateY(${-168 + i * 3}deg)` }], { duration: 900, delay: 230 + i * 130, easing: 'cubic-bezier(.5,.05,.3,1)' }));
    go_(st, [{ translate: '0 0', scale: '1' }, { translate: '16% 0', scale: '.97', offset: .4 }, { translate: '4% 0', scale: '1.22' }], { duration: 1450, easing: 'ease-in-out' });
    await Promise.all(runs.map(a => a.finished));
    await showList(); if (extra) await 0;
    $('#list').animate([{ opacity: 0, scale: '.96' }, { opacity: 1, scale: '1' }], { duration: 300, easing: 'ease-out' });
  } finally { runs.forEach(a => a.cancel()); st.classList.remove('turning'); $('#cover').removeEventListener('pointerdown', hurry); turning = false; }
}
async function closeBook() {
  await showCover(); if (S.open === 'none' || isCalm() || turning) return;
  turning = true; const st = $('#stage'); st.classList.add('turning');
  const o = { duration: 620, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both' }, runs = [st.animate([{ translate: '14% 0', scale: '1.1' }, { translate: '0 0', scale: '1' }], o), $('.flap').animate([{ transform: 'rotateY(-165deg)' }, { transform: 'rotateY(0deg)' }], o)];
  await Promise.all(runs.map(a => a.finished)); runs.forEach(a => a.cancel()); st.classList.remove('turning'); turning = false;
}
function decorate(on) {
  if (on && turning) return;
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
// One parcel a day at most, after she has written something, until every surprise has been found.
function wrapParcel() {
  const today = new Date().toLocaleDateString('en-CA'), left = Object.keys(SURPRISES).filter(n => !S.got.includes(n));
  if (S.gift || S.gave === today || !left.length) return false;
  S.gift = left[Math.floor(Math.random() * left.length)]; S.gave = today; saveSettings(); return true;
}
function showParcel() {
  const b = $('#gift'), box = b.querySelector('.squishy'); b.hidden = !S.gift;
  if (S.gift && !box.firstChild) squishy(box, 's:parcel', 'wax', 84).catch(e => console.warn(e));
}
$('#gift').onclick = () => S.gift && unwrap(S.gift, () => { S.got.push(S.gift); S.gift = ''; saveSettings(); showParcel(); }).catch(oops);
const allNow = async () => (await all('pages')).map(p => live.get(p.id) ?? p).sort((a, b) => b.created - a.created), pagesNow = async () => (await allNow()).filter(p => !p.letter), lettersNow = async () => (await allNow()).filter(p => p.letter);
// Opened but never touched.
const blank = p => !p.title && !p.stars && !p.pic && p.items.every(i => i.start && (i.k !== 'text' || !i.text));
// Puts a letter away, and gives back which one it was.
async function shut() { board = null; await flush(); const p = page; if (p?.letter.state === 'draft' && blank(p)) await del('pages', p.id); page = null; showBars(); return p; }
function card(p, name, line, ...more) {
  const im = el('img', { alt: '' }), hero = p.items.find(i => i.k === 'photo' || i.k === 'video') ?? p.items.find(i => i.k === 'pic');
  if (hero) (hero.k === 'video' ? mediaURL(hero.src.slice(2), true) : picSrc(hero.src)).then(u => { if (u) im.src = u; else im.hidden = true; }); else im.hidden = true;
  if (hero?.k === 'pic') im.className = 'fl';
  return el('button', { className: 'card', onclick: () => showPage(p) }, im, el('span', {}, el('b', { textContent: name }), el('small', { textContent: line }), ...more));
}
async function showList() {
  board = null; await flush();
  if (page && page.edited > opened && (page.title || page.items.length > 3 || page.items.some(i => i.text))) wrapParcel() ? pal('love', 1, 'for you!') : new Date().getHours() >= 21 ? pal('sleepy', 1, `night, ${S.us[0].name}`) : pal(...[['love', 1], ['lean', 2], ['plush', 1], ['blow', 0], ['bil', 0]][Math.floor(Math.random() * 5)]);
  // A page she opened but never touched isn't worth keeping.
  if (page && blank(page)) await del('pages', page.id);
  page = null; showBars(); showParcel(); $('#toGarden small').textContent = letterNews() || news(); showDaily();
  const ps = await pagesNow();
  $('#listName').textContent = S.name;
  $('#cards').replaceChildren(...(ps.length ? ps.map(p => {
    const stars = el('span'); stars.setAttribute('aria-label', p.stars + ' stars'); if (p.stars) stars.append(...[1, 2, 3, 4, 5].map(n => star(n <= p.stars)));
    return card(p, p.title || day(p.created), when(p.created, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }), stars);
  }) : [el('p', { textContent: 'No pages yet. Today is a lovely day to start.' })]));
  go('list');
}

/* one page */
let opened = 0;
function newPage(more) {
  const p = { id: crypto.randomUUID(), created: Date.now(), edited: 0, title: '', stars: 0, paper: S.paper, pic: null, items: [
    { ...f('bengal', 268, 40, 112, 14), start: true }, { ...f('agatha', 236, 520, 150, -8), start: true },
    { k: 'text', text: '', fs: 21, x: 26, y: 266, w: 240, r: 0, start: true }], ...more };
  savePage(p); showPage(p); if (!p.letter) toast('tap the little button in the corner to start writing');
}
async function paintPaper() {
  const s = $('#sheet'), u = page.pic && await mediaURL(page.pic);
  s.className = u ? 'paper-photo' : 'paper-' + (PAPERS.includes(page.paper) ? page.paper : 'dots'); s.style.backgroundImage = u ? `url(${u})` : '';
}
function showPage(p) {
  page = p; opened = Date.now(); live.set(p.id, p); const save = () => savePage(p);
  $('.date b').textContent = day(p.created); $('.date span').textContent = stamp(p.created);
  const t = $('#title'); t.value = p.title; t.oninput = () => { p.title = t.value; save(); }; t.onkeydown = e => { if (e.key === 'Enter') t.blur(); };
  const rate = () => $('#stars').replaceChildren(...[1, 2, 3, 4, 5].map(n => { const b = el('button', { onclick: () => { if (board?.read) return; p.stars = p.stars === n ? 0 : n; save(); rate(); if (p.stars === 5) { pal('jump', Math.random() < .5 ? 0 : 1); const q = $('#stars').getBoundingClientRect(); burst('sparkles', q.left + q.width / 2, q.top + 20, { n: 22, wide: 90 }); } else if (p.stars && p.stars <= 2) pal('hug', 2, 'big hug'); } }, star(n <= p.stars)); b.setAttribute('aria-label', `${n} star${n > 1 ? 's' : ''}`); b.setAttribute('aria-pressed', n <= p.stars); return b; }));
  rate(); $('#stars').hidden = !!p.letter; t.placeholder = p.letter ? 'my darling' : 'name your day'; $('#page').classList.toggle('letter', !!p.letter); $('#letterDo').replaceChildren(); if (p.letter) letterTop(p); paintPaper(); go('page');
  board = new Board($('#board'), p.items, save, () => {
    if (page !== p) return;
    let h = 0; for (const n of $('#board').querySelectorAll('.item')) h = Math.max(h, n.offsetTop + n.offsetHeight); $('#sheet').style.height = h + 130 + 'px';
  });
  $('#page').dataset.state = p.letter?.state ?? ''; edit(p.letter?.state === 'draft'); $('#page').scrollTop = 0;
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
  const { letter } = page; if (!confirm(`Delete this ${letter ? 'letter' : 'page'} for good? This cannot be undone.`)) return;
  page.gone = true; await flush(); await del('pages', page.id); page = null; await tidy(); letter ? showScrap() : showList();
};

/* the menu behind the one button on the front, and what it opens */
export const pill = (t, fn, on) => { const b = el('button', { className: 'pill', textContent: t, onclick: fn }); if (on !== undefined) b.setAttribute('aria-pressed', on); return b; };
function menu() {
  sheet('my diary', el('h3', { textContent: 'cover' }), swatches(),
    el('div', { className: 'row menu' }, pill('decorate the cover', () => { pop.close(); decorate(true); }), pill('our characters', () => dressUp(menu)), pill('build a squishy', () => squishyMaker(() => toast('saved. It is with your stickers now'))), pill('music', () => music()), pill('buttons and animations', feelings), pill('name, paper and backup', settings)));
}
function feelings() {
  const set = (k, v) => { S.btn[k] = v; saveSettings(); reskin(); show(); }, body = el('div'), try_ = el('button', { className: 'trybtn', type: 'button' }); try_.setAttribute('aria-label', 'Try your button'); sewn(try_, try_, 'plain');
  const show = () => body.replaceChildren(
    el('h3', { textContent: 'texture' }), el('div', { className: 'row' }, ...Object.keys(FEELS).map(f => pill(FEELS[f], () => { set('feel', f); requestAnimationFrame(() => { const s = [...buttons].find(b => b.btn === try_)?.sq; s?.press(.5, .5); setTimeout(() => s?.release(), 300); }); }, S.btn.feel === f))),
    el('h3', { textContent: 'shape' }), el('div', { className: 'row' }, ...SHAPES.map(n => pill(n, () => set('shape', n), S.btn.shape === n))),
    el('h3', { textContent: 'colour' }), el('div', { className: 'row dabs' }, ...Object.keys(COLOURS).map(c => { const b = el('button', { onclick: () => set('colour', c) }); b.style.background = COLOURS[c][0]; b.setAttribute('aria-label', 'Colour ' + c); b.setAttribute('aria-pressed', S.btn.colour === c); return b; })),
    el('h3', { textContent: 'when the book opens' }), el('div', { className: 'row' }, ...Object.keys(OPENINGS).map(o => pill(OPENINGS[o], () => { S.open = o; saveSettings(); show(); }, S.open === o))),
    el('h3', { textContent: 'our characters popping up' }), el('div', { className: 'row' }, pill('yes please', () => { S.pops = true; saveSettings(); show(); }, S.pops), pill('no thank you', () => { S.pops = false; saveSettings(); show(); }, !S.pops)));
  show(); sheet('buttons and animations', el('div', { className: 'try' }, try_, el('p', { textContent: 'squish me' })), body); requestAnimationFrame(reskin);
}
function backupPill() {
  const back = pill('make a backup', async () => {
    try {
      back.textContent = 'getting it ready…'; await flush();
      const file = new File([await makeBackup()], `laras-daily-logs-${new Date().toISOString().slice(0, 10)}.backup`, { type: 'application/octet-stream' }), saved = () => { S.saved = Date.now(); saveSettings(); };
      back.textContent = 'save the backup file'; back.onclick = async () => {
        try { if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file] }); return saved(); } } catch (e) { if (e.name === 'AbortError') return; }
        const a = el('a', { href: URL.createObjectURL(file), download: file.name }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); saved();
      };
    } catch (e) { back.textContent = 'make a backup'; oops(e); }
  });
  return back;
}
// Once a week, the first time the diary is opened from Monday on, unless she has already made a backup that week.
async function monday() {
  const d = new Date(), first = !S.asked; d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); const week = d.toLocaleDateString('en-CA');
  if (!S.remind || S.asked === week || pop.open || $('#cover').hidden || !board?.locked) return false;
  S.asked = week; saveSettings(); if (S.saved >= d.getTime() || (first && new Date().getDay() !== 1) || !(await all('pages')).length) return false;
  const us = el('div', { className: 'mondayus' }); us.innerHTML = chibi('plush', 0, S.us, 'backup time!');
  sheet('your weekly reminder', us, el('p', { textContent: 'Would you like to save a copy of your diary? It only takes a moment, and then your pages are safe even if the phone is not.' }), el('div', { className: 'row menu' }, backupPill(), pill('maybe later', () => pop.close()))); return true;
}
function settings() {
  const name = el('input', { type: 'text', value: S.name, maxLength: 40, autocomplete: 'off', oninput: () => { S.name = name.value.trim() || FRESH.name; saveSettings(); } });
  name.setAttribute('aria-label', 'Name on the cover');
  const back = backupPill();
  const remind = el('div', { className: 'row' }), ask = () => remind.replaceChildren(...[[true, 'yes please'], [false, 'no thank you']].map(([v, t]) => pill(t, () => { S.remind = v; saveSettings(); ask(); }, S.remind === v))); ask();
  const [, papers] = paperSheet('', S.paper, n => { S.paper = n; saveSettings(); toast('new pages will use this paper'); });
  sheet('name, paper and backup', el('h3', { textContent: 'name on the cover' }), name,
    el('h3', { textContent: 'pictures' }), el('div', { className: 'row' }, pill('tidy my pictures', tidyPictures)),
    el('h3', { textContent: 'paper for new pages' }), papers,
    el('h3', { textContent: 'keep it safe' }), el('div', { className: 'row' }, back, pill('bring back a backup', () => fromPhone('', restore))),
    el('h3', { textContent: 'remind me every Monday' }), remind,
    el('p', { className: 'note', textContent: 'Everything stays on this phone, except the letters you send. If the app or the phone goes, so does the diary, so save a backup now and then.' }));
}
pop.onclose = () => { if ($('#cover').hidden === false && !$('#cover').classList.contains('decorating')) showCover(); };
function hello() { const fed = sizes(), thin = fed.indexOf(-2); if (thin < 0) pal('wave', 1, `hi ${S.us[0].name}!`, fed); else fed[0] === fed[1] ? pal('starving', 2, 'feed us', fed) : pal('starve', thin, 'feed me', fed); }
async function restore([file]) {
  if (!file) return;
  try {
    toast('bringing your pages back…', true);
    await flush(); const r = await readBackup(file); live.clear();
    if (r.settings && (!await get('kv', 'settings') || confirm('Use the name and covers from the backup too?'))) { const { got, menu, songs, outings: o, daily } = S; S = cleanSettings(r.settings); S.got = [...new Set([...got, ...S.got])]; S.menu = cleanMenu([...menu, ...S.menu]); S.songs = cleanSongs([...songs, ...S.songs]); S.daily = bothDaily(daily, S.daily); S.outings = cleanOutings({ ...S.outings, gifts: [...o.gifts, ...S.outings.gifts], fish: [...o.fish, ...S.outings.fish] }); await put('kv', S, 'settings'); }
    await recount(); toast(`${r.added} page${r.added === 1 ? '' : 's'} brought back`); pop.close();
  } catch (e) { console.error(e); toast(e?.name === 'QuotaExceededError' ? 'Your phone is too full to bring everything back' : 'That file is not a diary backup, or part of it is missing'); }
}
const usedMedia = async () => new Set([...S.menu.map(m => ({ pic: m.slice(2), items: [] })), ...(await all('pages')), ...Object.values(S.covers)].flatMap(h => [h.pic, ...h.items.map(i => i.src?.startsWith('m:') && i.src.slice(2))]).concat(S.songs.flatMap(s => s.id ?? [])));
async function tidyPictures() {
  await flush(); const used = await usedMedia(), mine = (await all('media')).filter(m => m.kind === 'pic' && !used.has(m.id));
  sheet('tidy my pictures', el('p', { textContent: mine.length ? 'These are not on any page or cover. Tap one to delete it.' : 'Nothing to tidy. All your pictures are in use.' }), el('div', { className: 'grid' }, ...mine.map(m => {
    const im = el('img', { alt: 'unused picture' }), b = el('button', { onclick: async () => { if (confirm('Delete this picture from the diary?')) { await dropMedia(m.id); b.remove(); } } }, im); mediaURL(m.id).then(u => im.src = u); return b;
  })));
}
// Videos and doodles that are no longer on any page would only fill up the phone.
async function tidy() { await flush(); const used = await usedMedia(); for (const m of await all('media')) if (m.kind !== 'pic' && !used.has(m.id)) await dropMedia(m.id); }

function go(id) { check(); if (id !== 'garden') leaveGarden(); document.querySelectorAll('.item video').forEach(v => v.pause()); for (const s of document.querySelectorAll('.screen')) s.hidden = s.id !== id; requestAnimationFrame(() => { reskin(); refresh(); }); }
document.querySelectorAll('[data-go]').forEach(b => { sewn(b); b.onclick = soon(() => { board?.unselect(); b.dataset.go === 'cover' ? closeBook() : page?.letter ? leaveLetter() : showList(); }); });
sewn($('#toMenu'), $('#toMenu'), 'plain').onclick = soon(function open() { turning ? setTimeout(open, 60) : menu(); }); sewn($('#pagePaper')); sewn($('#pageBin')); sewn($('#edit')).onclick = soon(() => edit(!!board?.read)); sewn($('#newPage'), $('#newPage'), 'pill'); sewn($('#newLetter'), $('#newLetter'), 'pill').onclick = soon(writeLetter);
$('#toDaily').onclick = openDaily; $('#openDiary').onclick = openBook; $('#book').onclick = openBook; $('#newPage').onclick = soon(newPage);
$('#app').addEventListener('click', e => { if (board?.sel && e.target.isConnected && !e.target.closest('.item,.bar')) board.unselect(); });
document.addEventListener('focusout', () => scrollTo(0, 0)); // iOS leaves the page shifted after the keyboard closes

try {
  S = cleanSettings(await get('kv', 'settings'));
  await Promise.all(['700 50px Gwendolyn', '700 22px Gaegu'].map(f => document.fonts.load(f))); // the buttons are cut to fit their words, so the letters have to be there first
  await tidy(); await showCover(); await openPost();
  const back = await openedFromSpotify().catch(e => (console.warn(e), false)), asked = !back && await monday();
  document.addEventListener('visibilitychange', () => document.hidden || monday().catch(console.warn));
  const today = new Date().toLocaleDateString('en-CA'); if (!back && !asked && S.hi !== today) { S.hi = today; saveSettings(); setTimeout(() => $('#cover').hidden || hello(), 700); }
} catch (e) { console.error(e); toast('The diary could not open its storage. Close the app and try again', true); }
navigator.storage?.persist?.();
$('#install').hidden = !/iPhone|iPad/.test(navigator.userAgent) || navigator.standalone === true;
navigator.serviceWorker?.register('sw.js').catch(e => console.warn('offline mode unavailable', e));
