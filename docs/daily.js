// The question of the day: the same one on both phones. An answer goes over as a scrambled letter, and stays shut until the other one has answered too.
import { S, el, pill, sheet, pop, toast, when, saveSettings } from './app.js';
import { NAMES, whose, sendSoon, showScrap } from './letters.js';
import { ASKED, LONG, dayOf, cleanDaily, scheduled } from './kept.js';
import { QUESTIONS } from './questions.js';
import { put } from './lib.js';
import { burst } from './fx.js';

const $ = s => document.querySelector(s), log = () => S.daily.log, other = () => NAMES[1 - whose()], later = (d, n) => dayOf(new Date(+d.slice(0, 4), d.slice(5, 7) - 1, +d.slice(8) + n));
const nice = d => when(new Date(+d.slice(0, 4), d.slice(5, 7) - 1, +d.slice(8)).getTime(), { weekday: 'short', day: 'numeric', month: 'long' });
// One of our own if there is one for that day, otherwise the next one from the app. It jumps about, so the kinds are mixed, and it is a long time before one comes back.
export const questionFor = (day, daily = S.daily) => daily.log[day]?.q ?? scheduled(daily.own)[day]?.q ?? QUESTIONS[(Date.UTC(+day.slice(0, 4), day.slice(5, 7) - 1, +day.slice(8)) / 864e5 * 47 + 5) % QUESTIONS.length];
const state = (day, me = whose()) => { const a = log()[day]?.a ?? []; return a[me] && a[1 - me] ? 'open' : a[me] ? 'waiting' : a[1 - me] ? 'turn' : 'fresh'; };

/* what travels. Phones with an older app see a letter that asks them to update */
const letter = daily => ({ id: crypto.randomUUID(), created: Date.now(), edited: Date.now(), title: 'Update the app to read this', stars: 0, paper: 'dots', pic: null, items: [{ k: 'text', x: 40, y: 260, w: 280, r: 0, fs: 24, text: 'This is an answer to the question of the day. Close the app and open it again, and it will be there from the next one on.' }], daily });
const queue = daily => { S.daily.out.push(letter(daily)); };
// Something arrived from the other phone. It is on this one for good before it leaves the mailbox.
export async function arrived(d, me) {
  const from = 1 - me, c = cleanDaily({ log: d?.kind === 'answer' ? { [d.day]: { q: d.q, a: from ? [null, d.text] : [d.text, null] } } : {}, own: d?.kind === 'ask' ? [{ ...d, by: from }] : [] }), day = Object.keys(c.log)[0], ask = c.own[0]; let news = '';
  if (day) { const had = log()[day] ??= { q: c.log[day].q, a: [null, null] }; if (!had.a[from]) { had.a[from] = c.log[day].a[from]; news = had.a[me] ? 'Both answers are open now' : `${NAMES[from]} answered ${day === dayOf() ? "today's" : 'a'} question. Your turn`; } }
  if (ask && !S.daily.own.some(o => o.id === ask.id)) { S.daily.own.push(ask); news = `${NAMES[from]} wrote a secret question for one of these days`; }
  await put('kv', S, 'settings'); showDaily(); if (pop.open && $('.daily')) ask_(shown); return news;
}
// With a new code whatever was on its way is lost, so what the other one may not have goes again.
export function sendAgain(me) { S.daily.out = []; const since = later(dayOf(), -14); for (const [day, { q, a }] of Object.entries(log())) if (a[me] && day >= since) queue({ kind: 'answer', day, q, text: a[me] }); for (const o of S.daily.own) if (o.by === me && o.day >= since) queue({ kind: 'ask', ...o }); saveSettings(); }

/* the button in the list */
export function showDaily() {
  const b = $('#toDaily'), day = dayOf(), me = whose(); b.querySelector('b').textContent = questionFor(day);
  b.querySelector('small').textContent = me === null ? 'question of the day' : { open: 'both answers are open', waiting: `you answered. Waiting for ${other()}`, turn: `${other()} answered. Your turn`, fresh: 'question of the day' }[state(day)]; b.classList.toggle('yourturn', me !== null && state(day) === 'turn');
}

/* answering, and reading */
let shown = '';
const says = (who, text, shut) => el('div', { className: `says s${who}${shut ? ' shut' : ''}` }, el('b', { textContent: NAMES[who] }), el('p', { textContent: text }));
function ask_(day = dayOf()) {
  shown = day; const me = whose(), q = questionFor(day), box = el('div', { className: 'daily' }), show = (...kids) => { box.append(...kids); sheet(day === dayOf() ? 'question of the day' : nice(day), box); };
  box.append(el('p', { className: 'theq', textContent: q }));
  if (me === null) return show(el('p', { textContent: 'We both get the same question. To send each other the answers, our phones have to be connected first.' }), el('div', { className: 'row menu' }, pill('connect our phones', () => { pop.close(); showScrap(); }, true)));
  const st = state(day), a = log()[day]?.a ?? [];
  if (st === 'open') box.append(says(0, a[0]), says(1, a[1]));
  else if (st === 'waiting') box.append(says(me, a[me]), says(1 - me, `opens when ${other()} has answered`, true));
  else {
    const t = el('textarea', { rows: 3, maxLength: LONG, placeholder: 'your answer' }); t.setAttribute('aria-label', 'Your answer'); t.value = drafts.get(day) ?? ''; t.oninput = () => drafts.set(day, t.value);
    const go = pill('lock it in', () => {
      const text = t.value.trim(); if (!text) return toast('write something first'); const e = log()[day] ??= { q, a: [null, null] }; if (e.a[me]) return; e.a[me] = text; drafts.delete(day); queue({ kind: 'answer', day, q: e.q, text }); saveSettings(); sendSoon(); showDaily(); if (e.a[1 - me]) burst('hearts', innerWidth / 2, innerHeight * .4); ask_(day);
    }, true); box.append(says(1 - me, st === 'turn' ? `${other()} has answered. It opens when you have too` : `${other()} has not answered yet`, true), t, el('div', { className: 'row menu' }, go), el('p', { className: 'note', textContent: 'You cannot change it after that.' }));
  }
  const missed = Object.keys(log()).filter(d => d !== day && state(d) === 'turn').sort().at(-1), past = Object.keys(log()).filter(d => state(d) === 'open').length;
  show(el('div', { className: 'row menu' }, ...(day !== dayOf() ? [pill("today's question", () => ask_())] : missed ? [pill(`answer the one from ${nice(missed)}`, () => ask_(missed))] : []), pill('write our own question', write), ...(past ? [pill('all our answers', all)] : [])));
}
const drafts = new Map(); // what is typed but not sent stays there when the sheet is closed
function write() {
  const me = whose(), t = el('textarea', { rows: 3, maxLength: ASKED, placeholder: 'what do you want to know?' }); t.setAttribute('aria-label', 'Your question'); const theirs = Object.entries(scheduled(S.daily.own)).filter(([d, o]) => d > dayOf() && o.by !== me).length;
  sheet('write our own question', el('div', { className: 'daily' }, el('p', { textContent: `You both get it on the next free day. It is a surprise for ${other()} until then, and it is only ever on our two phones.` }), t, el('div', { className: 'row menu' }, pill('add it', () => {
    const q = t.value.trim(); if (!q) return toast('write a question first'); if (S.daily.own.length >= 400) return toast('That is a lot of questions. Answer some of them first'); const taken = scheduled(S.daily.own); let day = later(dayOf(), 1); while (taken[day]) day = later(day, 1);
    const o = { id: crypto.randomUUID(), q, by: me, day }; S.daily.own.push(o); queue({ kind: 'ask', ...o }); saveSettings(); sendSoon(); toast(`We both get it on ${nice(day)}`); ask_();
  }, true), pill('back', () => ask_())), ...(theirs ? [el('p', { className: 'note', textContent: `${other()} has ${theirs === 1 ? 'a secret question' : theirs + ' secret questions'} waiting for you.` })] : [])));
}
function all() {
  const days = Object.keys(log()).filter(d => state(d) === 'open').sort().reverse(); let n = 0; const list = el('div', { className: 'daily past' }), more = pill('older ones', () => add()), add = () => { more.remove(); for (const d of days.slice(n, n += 20)) list.append(el('p', { className: 'note', textContent: nice(d) }), el('p', { className: 'theq', textContent: log()[d].q }), says(0, log()[d].a[0]), says(1, log()[d].a[1])); if (n < days.length) list.append(more); }; add();
  sheet('all our answers', el('div', { className: 'row menu' }, pill('back', () => ask_())), list);
}
export const openDaily = () => { sendSoon(); ask_(); };
