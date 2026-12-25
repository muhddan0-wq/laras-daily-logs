// Our scrapbook: the letters our two phones send each other. A letter is a diary page with a `letter` mark, so it is written, drawn on and backed up like any page.
import { get, put, keepLetter, cleanPage, cleanMedia } from './lib.js';
import { newCode, readCode, showCode, lock, list, drop, send, fetchLetter } from './post.js';
import { S, saveSettings, el, pill, pop, sheet, toast, oops, card, when, blank, flush, lettersNow, newPage, showPage, shut, go } from './app.js';
import { openGarden, backHere, delivery } from './garden.js';
import { arrived, sendAgain, showDaily } from './daily.js';
import { chibi } from './chibi.js';
import { burst } from './fx.js';

const $ = s => document.querySelector(s);
export const NAMES = ['Lara', 'Danial']; // in the same order as the two characters
let mine = null; // who holds this phone, and our secret code. Kept apart from the settings, so it is never in a backup
let ready = [], refused = false;
export const whose = () => mine ? mine.me : null;
const later = new Set(); // read, but not kept yet: brought again on the next visit
export const waiting = () => ready.find(p => !later.has(p.id));
const count = async () => { ready = (await lettersNow()).filter(p => p.letter.state === 'new').reverse(); $('#toScrap small').textContent = ready.length ? `${NAMES[ready[0].letter.from]} has a letter for you` : 'letters from us to us'; };
// The line on the way into the garden, when there is a letter there.
export const letterNews = () => ready.length ? `${NAMES[ready[0].letter.from]} is waiting with a letter` : '';
$('#toGarden').onclick = () => { later.clear(); openGarden(); };

/* sending and collecting */
async function deliver(p) {
  const ids = [...new Set([p.pic, ...p.items.map(i => i.src?.startsWith('m:') && i.src.slice(2))])].filter(Boolean), media = (await Promise.all(ids.map(id => get('media', id)))).filter(Boolean);
  await send(mine.code, 1 - mine.me, p, media); p.letter.state = 'sent'; await put('pages', p);
}
async function round() {
  const { me, code } = mine; let fresh = 0, news = '';
  for (const p of await lettersNow()) if (p.letter.state === 'out') await deliver(p);
  for (const id of await list(code, me)) {
    if (!await get('pages', id)) try {
      const got = await fetchLetter(code, me, id); if (!got) continue; if (got.page.daily) { news = await arrived(got.page.daily, me) || news; await drop(code, me, id); continue; }
      const p = cleanPage(got.page); // 'doodle' pictures leave the phone together with the letter they are on
      await keepLetter({ ...p, stars: 0, edited: Date.now(), letter: { from: 1 - me, at: p.letter?.at ?? Date.now(), state: 'new' } }, (await Promise.all(got.media.map(cleanMedia))).map(m => ({ ...m, kind: 'doodle' }))); fresh++;
    } catch (e) { e?.name === 'QuotaExceededError' ? oops(e) : console.warn('a letter stays in the mailbox', e); continue; }
    await drop(code, me, id);
  }
  for (const p of [...S.daily.out]) { await send(code, 1 - me, p, []); S.daily.out = S.daily.out.filter(x => x.id !== p.id); saveSettings(); }
  refused = false; if (news) toast(news); if (!fresh) return;
  await count(); $('#toGarden small').textContent = letterNews(); toast(delivery() ? `${NAMES[1 - me]} has a letter for you` : `${NAMES[1 - me]} sent you a letter. It is waiting in the garden`);
}
let busy = null, looked = 0;
export function check(now) { // at most once a minute, whenever she opens the app or goes to another screen
  if (!mine || !navigator.onLine || (!now && Date.now() - looked < 6e4)) return busy;
  looked = Date.now(); return busy ??= round().catch(e => { console.warn(e); refused = !!e.refused && Date.now() - mine.since > 12e4; }).finally(() => { busy = null; }); // a new lock takes Cloudflare up to a minute to spread
}
// Something new has to go out. If the post is busy just now, right after that.
export const sendSoon = () => { if (mine) (busy ?? Promise.resolve()).then(() => check(true)); };
export async function openPost() {
  mine = await get('kv', 'post') ?? null; await count(); check(true);
  document.addEventListener('visibilitychange', () => document.hidden || check()); addEventListener('online', () => check(true));
}
export const recount = count;

/* the scrapbook */
const date = t => when(t, { day: 'numeric', month: 'long' });
const LINE = { draft: () => 'not sent yet', out: () => 'goes as soon as there is internet', sent: l => `you sent this to ${NAMES[1 - l.from]}, ${date(l.at)}`, kept: l => `from ${NAMES[l.from]}, ${date(l.at)}` };
export async function showScrap() {
  await shut(); await count(); const ps = (await lettersNow()).filter(p => p.letter.state !== 'new');
  $('#scrapBar').replaceChildren(...(waiting() ? [pill(letterNews(), () => openGarden(), true)] : []), pill(!mine ? 'connect our phones' : refused ? 'type in our new code' : 'our secret code', () => mine && !refused ? codeSheet() : setUp()));
  $('#letters').replaceChildren(...(ps.length ? ps.map(p => card(p, p.title || 'a letter', LINE[p.letter.state](p.letter))) : [el('p', { textContent: 'No letters yet. Write the first one.' })])); go('scrap');
}
$('#toScrap').onclick = () => showScrap();
export const writeLetter = () => newPage({ letter: { from: mine?.me ?? 1, at: 0, state: 'draft' } });

/* the top of a letter, where the date and the buttons are */
export function letterTop(p) {
  const { from, at, state } = p.letter, box = $('#letterDo');
  $('.date b').textContent = state === 'new' || state === 'kept' ? 'from ' + NAMES[from] : mine ? 'to ' + NAMES[1 - from] : 'a letter'; if (at) $('.date span').textContent = when(at, { day: 'numeric', month: 'long', year: 'numeric' });
  box.replaceChildren(...(state === 'draft' ? [pill(mine ? 'send to ' + NAMES[1 - mine.me] : 'send', () => sendLetter(p), true)] : state === 'new' ? [pill('keep in scrapbook', () => keep(p), true), pill('later', () => leaveLetter())] : []));
}
export const readLetter = p => showPage(p);
async function keep(p) {
  p.letter.state = 'kept'; p.edited = Date.now(); try { await put('pages', p); } catch (e) { p.letter.state = 'new'; return oops(e); }
  await shut(); await count(); toast('kept in our scrapbook'); backHere('hug');
}
export async function leaveLetter() {
  const p = await shut(); if (p?.letter.state !== 'new') return showScrap();
  later.add(p.id); backHere();
}
async function sendLetter(p) {
  await flush(); if (blank(p)) return toast('write or draw something first'); if (!mine) return setUp();
  const to = NAMES[1 - mine.me]; if (!confirm(`Send this letter to ${to}? You can't change it after that.`)) return;
  p.letter = { from: mine.me, at: Date.now(), state: 'out' }; p.edited = Date.now(); let said = `on its way to ${to}`;
  try { await put('pages', p); await deliver(p); burst('hearts', innerWidth / 2, innerHeight * .4); } catch (e) {
    console.warn(e); if (e.big) { p.letter.state = 'draft'; await put('pages', p).catch(oops); return toast('That letter is too heavy. Take a picture or a GIF off it'); }
    said = e.refused ? 'Our mailbox does not know this code. The letter is saved, and goes once the code is right' : 'No internet just now. It goes by itself the next time you open the diary'; if (e.refused) refused = true;
  }
  await showScrap(); toast(said);
}

/* who holds this phone, and our code */
function setUp() {
  sheet('who holds this phone?', el('div', { className: 'grid us two' }, ...NAMES.map((n, i) => { const b = el('button', { onclick: () => connect(i) }); b.innerHTML = chibi('wave', i, S.us, "I'm " + n); return b; })));
}
const save = async (me, code) => { mine = { me, code, since: Date.now() }; refused = false; await put('kv', mine, 'post'); sendAgain(me); showDaily(); };
const sorry = (e, no) => { console.warn(e); toast(e.refused ? no : 'The mailbox did not answer. Check the internet and try again'); };
function connect(me) {
  const other = NAMES[1 - me], box = el('input', { type: 'text', autocomplete: 'off', autocapitalize: 'characters', spellcheck: false, maxLength: 40, className: 'code' }); box.setAttribute('aria-label', 'Our secret code');
  const join = pill('connect', async () => {
    const code = readCode(box.value); if (!code) return toast('The code is 24 letters and numbers');
    join.disabled = true; try { await list(code, me); await save(me, code); pop.close(); await showScrap(); toast('connected'); check(true); } catch (e) { sorry(e, 'That is not our code. Look at it once more'); } finally { join.disabled = false; }
  }, true);
  const make = pill('make our secret code', async () => {
    const code = newCode(); make.disabled = true; try { await lock(code); await save(me, code); await showScrap(); codeSheet(); } catch (e) { sorry(e, `There is a code already. Look at it on ${other}'s phone and type it in here`); } finally { make.disabled = false; }
  });
  sheet('connect our phones', el('p', { textContent: `Our letters are locked with a secret code. One phone makes it, the other types it in.` }), el('div', { className: 'row menu' }, make), el('h3', { textContent: `or type in the one from ${other}'s phone` }), box, el('div', { className: 'row menu' }, join));
}
function codeSheet() {
  const other = NAMES[1 - mine.me], again = pill('make a new code', async () => {
    if (!confirm(`Make a new code? ${other} has to type it in before letters work again, and letters still on their way are lost.`)) return;
    const code = newCode(); again.disabled = true; try { await lock(code, mine.code); await save(mine.me, code); codeSheet(); } catch (e) { sorry(e, 'The mailbox does not know our old code'); again.disabled = false; }
  });
  sheet('our secret code', el('p', { className: 'code', textContent: showCode(mine.code) }), el('p', { textContent: `This is ${NAMES[mine.me]}'s phone. Show the code to ${other} in person, not in a chat: whoever has it can read our letters.` }), el('div', { className: 'row menu' }, again, pill('set up this phone again', setUp)));
}
