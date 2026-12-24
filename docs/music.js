// The music stickers (record player, jukebox, cassette, radio, music box), the little player and the music screens.
import { el, sheet, pill, toast, pop } from './app.js';
import * as S from './spotify.js';
export const FORMS = { vinyl: 'record player', jukebox: 'jukebox', cassette: 'cassette', radio: 'radio', box: 'music box' };
const INK = '#5f474d', st = `stroke="${INK}" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round"`;
const face = (x, y, s = 1, c = INK) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-11" cy="0" r="3.400" fill="${c}"/><circle cx="11" cy="0" r="3.400" fill="${c}"/><path d="M-5 4Q0 10 5 4" fill="none" stroke="${c}" stroke-width="2.600" stroke-linecap="round"/><ellipse cx="-18" cy="7" rx="5" ry="3.400" fill="#ee8fa4" opacity=".7"/><ellipse cx="18" cy="7" rx="5" ry="3.400" fill="#ee8fa4" opacity=".7"/></g>`;
const heart = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 9C-13 0-12-9-6-10C-3-10.500-1-9 0-6C1-9 3-10.500 6-10C12-9 13 0 0 9Z" fill="${c}"/>`;
const disc = (x, y, r, label) => `<g class="m-spin" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${r}" fill="#4a3b43"/><circle cx="${x}" cy="${y}" r="${r * .8}" fill="none" stroke="#6d5a64" stroke-width="1.500"/><circle cx="${x}" cy="${y}" r="${r * .62}" fill="none" stroke="#6d5a64" stroke-width="1.500"/><path d="M${x} ${y}L${x - r * .5} ${y - r * .8}A${r * .94} ${r * .94} 0 0 1 ${x - r * .12} ${y - r * .93}ZM${x} ${y}L${x + r * .5} ${y + r * .8}A${r * .94} ${r * .94} 0 0 1 ${x + r * .12} ${y + r * .93}Z" fill="#fff" opacity=".2"/><circle cx="${x}" cy="${y}" r="${r * .4}" fill="${label}"/>${heart(x, y, r / 62, '#fffaf3')}</g>`;
const note = (x, y, c) => `<path class="m-note" d="M${x} ${y}V${y - 17}L${x + 11} ${y - 21}V${y - 4}" fill="none" stroke="${c}" stroke-width="3.500" stroke-linejoin="round"/><g class="m-note" fill="${c}"><ellipse cx="${x - 4}" cy="${y}" rx="4.600" ry="3.600"/><ellipse cx="${x + 7}" cy="${y - 4}" rx="4.600" ry="3.600"/></g>`;
const notes = (...l) => `<g class="m-notes">${l.map(([x, y, c], i) => `<g style="animation-delay:${-i * .8}s">${note(x, y, c)}</g>`).join('')}</g>`;
const ART = {
  vinyl: ['0 0 200 156', `<path d="M34 142V150M166 142V150" ${st} stroke-width="9"/><rect x="7" y="14" width="186" height="130" rx="28" fill="#f7cdd6" ${st}/><path d="M9 108V116A28 27 0 0 0 36 142H164A28 27 0 0 0 191 116V108A28 27 0 0 1 164 132H36A28 27 0 0 1 9 108Z" fill="#e9a5b5"/><path d="M34 24H120" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/><circle cx="82" cy="76" r="54" fill="#fffaf3" ${st}/>${disc(82, 76, 48, '#f2a0b4')}<circle cx="82" cy="76" r="3" fill="${INK}"/><g class="m-arm"><path d="M160 40V90L142 110" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M160 40V90L142 110" fill="none" stroke="#fffaf3" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/><circle cx="160" cy="40" r="11" fill="#f3c767" ${st}/></g>${face(161, 118, .8)}${notes([146, 20, '#b9607a'], [30, 26, '#8fa58a'], [178, 34, '#a68fc4'])}`],
  jukebox: ['0 0 160 208', `<path d="M18 196V80A62 62 0 0 1 142 80V196Z" fill="#f4a3b6" ${st}/><path class="m-neon" d="M32 188V80A48 48 0 0 1 128 80V188" fill="none" stroke="#ffe08f" stroke-width="9" stroke-linecap="round"/><path class="m-neon two" d="M43 188V80A37 37 0 0 1 117 80V188" fill="none" stroke="#a9dbe8" stroke-width="6" stroke-linecap="round"/><path d="M52 104V80A28 28 0 0 1 108 80V104Z" fill="#fff4dc" ${st}/>${disc(80, 82, 19, '#a9d3c5')}<rect x="52" y="110" width="56" height="16" rx="8" fill="#fffaf3" ${st}/><g class="m-btns">${[62, 74, 86, 98].map((x, i) => `<circle cx="${x}" cy="118" r="4" fill="${['#ee7d98', '#f3c767', '#93b98a', '#a68fc4'][i]}" style="animation-delay:${i * .15}s"/>`).join('')}</g><rect x="52" y="134" width="56" height="50" rx="12" fill="#fffaf3" ${st}/>${face(80, 154, .95)}<path d="M64 174H96" stroke="#e9a5b5" stroke-width="3" stroke-linecap="round"/><rect x="10" y="188" width="140" height="16" rx="8" fill="#b9607a" ${st}/>${heart(80, 30, .9, '#fffaf3')}${notes([18, 34, '#b9607a'], [136, 30, '#8fa58a'], [150, 74, '#a68fc4'])}`],
  cassette: ['0 0 200 134', `<rect x="6" y="6" width="188" height="122" rx="18" fill="#cdbfe6" ${st}/><rect x="20" y="17" width="160" height="78" rx="12" fill="#fffaf3" ${st}/><path d="M32 27H168" stroke="#f2a0b4" stroke-width="5" stroke-linecap="round"/><path d="M32 36H168" stroke="#f3c767" stroke-width="5" stroke-linecap="round"/><rect x="34" y="46" width="132" height="40" rx="20" fill="#6d5a64" ${st}/>${[56, 144].map(x => `<circle cx="${x}" cy="66" r="15" fill="#4a3b43"/><g class="m-spin" style="transform-origin:${x}px 66px"><circle cx="${x}" cy="66" r="11" fill="#fffaf3"/><path d="M${x} 57V61M${x} 71V75M${x - 9} 66H${x - 5}M${x + 5} 66H${x + 9}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>`).join('')}${face(100, 63, .9, '#fffaf3')}<path d="M50 127L58 104H142L150 127Z" fill="#b5a3d6" ${st}/><circle cx="76" cy="116" r="3.500" fill="${INK}"/><circle cx="124" cy="116" r="3.500" fill="${INK}"/><circle cx="17" cy="116" r="3" fill="${INK}" opacity=".5"/><circle cx="183" cy="116" r="3" fill="${INK}" opacity=".5"/>${notes([40, 14, '#b9607a'], [110, 10, '#8fa58a'], [172, 18, '#c98a3c'])}`],
  radio: ['0 0 200 152', `<path d="M158 38L182 10" ${st}/>${heart(184, 10, .9, '#ee7d98')}<path d="M48 40Q56 14 100 14T146 40" fill="none" ${st} stroke-width="8"/><path d="M42 140V148M158 140V148" ${st} stroke-width="9"/><rect x="7" y="36" width="186" height="106" rx="32" fill="#ffcfa8" ${st}/><path d="M34 46H120" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/><g class="m-beat"><circle cx="62" cy="90" r="37" fill="#fffaf3" ${st}/><circle cx="62" cy="90" r="29" fill="none" stroke="#f0d3bd" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/>${face(62, 87, 1.050)}</g><rect x="110" y="58" width="68" height="28" rx="10" fill="#fffaf3" ${st}/><path d="M120 66V72M130 66V70M140 66V72M150 66V70M160 66V72M170 66V70" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><path class="m-dial" d="M124 64V80" stroke="#e2453c" stroke-width="3.500" stroke-linecap="round"/>${[[126, '#93b98a'], [162, '#f2a0b4']].map(([x, c]) => `<g class="m-turn" style="transform-origin:${x}px 112px"><circle cx="${x}" cy="112" r="13" fill="${c}" ${st}/><path d="M${x} 112V103" ${st}/></g>`).join('')}${notes([30, 34, '#b9607a'], [86, 26, '#8fa58a'], [152, 28, '#a68fc4'])}`],
  box: ['0 0 170 196', `<path d="M24 118L32 44Q34 26 52 24Q85 18 118 24Q136 26 138 44L146 118Z" fill="#bfe0d4" ${st}/><path d="M42 114L48 52Q50 40 62 38Q85 34 108 38Q120 40 122 52L128 114Z" fill="#eef7fb" ${st}/><path d="M58 104L74 48M70 106L82 62" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M85 112V126" ${st} stroke="#c98a3c"/><g class="m-twirl"><path d="M76 60C70 42 76 34 81 40Q84 48 83 58ZM94 60C100 42 94 34 89 40Q86 48 87 58Z" fill="#fffdf9" ${st} stroke-width="3"/><path d="M85 84L62 108Q85 118 108 108Z" fill="#f2a0b4" ${st} stroke-width="3"/><circle cx="85" cy="70" r="16" fill="#fffdf9" ${st} stroke-width="3"/>${face(85, 69, .62)}${heart(85, 95, .5, '#fffaf3')}</g><g class="m-crank"><path d="M146 152H160V134" fill="none" ${st} stroke-width="5"/><circle cx="160" cy="131" r="7" fill="#ee7d98" ${st}/></g><path d="M16 118H154V176Q154 188 142 188H28Q16 188 16 176Z" fill="#a4cfc0" ${st}/><rect x="10" y="110" width="150" height="16" rx="8" fill="#f3c767" ${st}/>${face(85, 150, 1.150)}${heart(38, 158, .8, '#fffaf3')}${heart(132, 158, .8, '#fffaf3')}${notes([28, 26, '#b9607a'], [130, 18, '#8fa58a'], [152, 60, '#a68fc4'])}`],
};
export const drawForm = form => { const [box, inside] = ART[form] ?? ART.vinyl; return `<svg viewBox="${box}" role="img" aria-label="${FORMS[form] ?? FORMS.vinyl}">${inside}</svg>`; };
const webLink = uri => { const [, kind, id] = uri.split(':'); return `https://open.spotify.com/${kind}/${id}`; };
const cover = src => { const i = el('img', { alt: '', draggable: false }); if (src) i.src = src; else i.hidden = true; return i; };
const listen = uri => { const a = el('a', { href: webLink(uri), target: '_blank', rel: 'noopener', textContent: 'listen on Spotify' }); a.onclick = e => e.stopPropagation(); return a; };
const act = fn => (...a) => Promise.resolve(fn(...a)).catch(e => toast(S.sayWhy(e)));
export const go = act(item => { document.querySelectorAll('video').forEach(v => v.pause()); return S.toggle(item); });
export const hush = () => S.pause().catch(() => {}); // when a video starts talking

/* a music sticker on a page. Sizes inside are in em, and the item sets the font size from its width. */
export function tune(it) {
  const d = el('div', { className: 'tune' }), b = el('button', { className: 'play go', onclick: e => { e.stopPropagation(); go(it); } });
  d.innerHTML = drawForm(it.form); d.dataset.uri = it.uri; d.tune = it;
  d.append(b, el('div', { className: 'about' }, cover(it.art), el('span', {}, el('b', { textContent: it.title }), el('small', { textContent: it.artist }), listen(it.uri)))); paint(d); return d;
}
function paint(d) {
  const on = S.now?.uri === d.dataset.uri, playing = on && S.now.playing, t = (on && S.now.track) || d.tune;
  d.classList.toggle('playing', !!playing); d.querySelector('.go').setAttribute('aria-label', playing ? 'Pause the music' : 'Play the music');
  d.querySelector('b').textContent = t.title; d.querySelector('small').textContent = t.artist; const im = d.querySelector('img'); if (t.art && im.getAttribute('src') !== t.art) { im.hidden = false; im.src = t.art; }
}
/* the little player that follows her round the diary while music is on */
const mini = document.querySelector('#mini');
let out = 0, had = false; // out is the timer while the player is slid out. The rest of the time only the cover shows
const slideOut = () => { clearTimeout(out); out = setTimeout(() => { out = 0; refresh(); }, 5000); refresh(); };
export function refresh() {
  document.querySelectorAll('.tune[data-uri]').forEach(paint); const n = S.now;
  mini.hidden = !n || !!document.querySelector(`.screen:not([hidden]) .tune[data-uri="${n.uri}"]`); if (mini.hidden) return;
  mini.classList.toggle('tucked', !out);
  const t = n.track ?? n, open = el('button', { className: 'what', onclick: () => out ? nowPlaying() : slideOut() }, cover(t.art), el('span', {}, el('b', { textContent: t.title }), el('small', { textContent: t.artist }))), b = el('button', { className: 'play go' + (n.playing ? ' on' : ''), inert: !out, onclick: () => { slideOut(); go(n); } });
  open.setAttribute('aria-label', out ? 'What is playing' : 'Show the music player'); b.setAttribute('aria-label', n.playing ? 'Pause the music' : 'Play the music'); mini.replaceChildren(open, b);
}
S.onMusic(n => { n && !had ? slideOut() : refresh(); had = !!n; if (n?.why) toast(n.why); if (nowShown?.isConnected && pop.open) n ? nowPlaying() : pop.close(); });
let nowShown;
function nowPlaying() {
  const n = S.now; if (!n) return; const t = n.track ?? n;
  nowShown = el('div', { className: 'nowplaying' }, cover(t.art), el('b', { textContent: t.title }), el('span', { textContent: t.artist }), listen(t.uri ?? n.uri));
  sheet('now playing', nowShown, el('div', { className: 'row middle' }, pill(n.playing ? 'pause' : 'play', () => go(n)), ...(n.uri.startsWith('spotify:track:') ? [] : [pill('next song', act(S.skip))]), pill('stop the music', () => S.stop())));
}

/* connecting */
const steps = l => el('ol', { className: 'steps' }, ...l.map(x => el('li', {}, ...[].concat(x))));
async function connect(next, play) {
  const who = await S.account(), box = el('input', { type: 'text', autocomplete: 'off', placeholder: 'Client ID', value: who.id, spellcheck: false }); box.setAttribute('aria-label', 'Client ID'); box.className = 'code'; box.autocapitalize = 'off';
  const start = pill('connect Spotify', async () => {
    const id = who.id && !box.isConnected ? who.id : box.value.trim(); if (!/^[0-9a-f]{32}$/i.test(id)) return toast('A Client ID is 32 letters and numbers');
    start.textContent = 'opening Spotify…'; location.href = await S.signInAddress(id);
  });
  const copy = pill('copy the address', async () => { try { await navigator.clipboard.writeText(S.HOME); copy.textContent = 'copied'; } catch { prompt('Copy this address', S.HOME); } });
  const paste = el('input', { type: 'text', autocomplete: 'off', placeholder: 'code' }); paste.className = 'code'; paste.setAttribute('aria-label', 'Code from the other window');
  const late = who.waiting ? [el('h3', { textContent: 'did Spotify open somewhere else?' }), el('p', { className: 'note', textContent: 'If you ended up in Safari with a code, paste it here.' }), paste, el('div', { className: 'row' }, pill('use the code', act(async () => { await S.finish(paste.value); toast('Spotify is connected'); music(next, play); })))] : [];
  const setup = () => [el('p', { textContent: 'Spotify asks for one bit of setting up, only once, by someone with Premium.' }),
    steps(['Open developer.spotify.com/dashboard in a browser and sign in.', 'Press “Create app”. Any name and description will do.', ['Under “Redirect URIs” paste this address: ', el('code', { textContent: S.HOME })], 'Tick “Web API” and “Web Playback SDK”, then save.', 'Under “User Management” add the Spotify email of anyone else who will use it.', 'Copy the “Client ID” into the box here. Leave the secret alone. The diary never needs it.']),
    el('div', { className: 'row' }, copy), box, el('div', { className: 'row' }, start)];
  sheet('music', ...(who.id ? [el('p', { textContent: 'Sign in on Spotify’s own page and you will come straight back.' }), el('div', { className: 'row' }, start, pill('set it up again', () => sheet('music', ...setup())))] : setup()), ...late,
    el('p', { className: 'note', textContent: 'Songs are played by Spotify, so they need the internet and a Premium account.' }));
}
export async function openedFromSpotify() {
  const r = await S.cameBack(); if (!r) { S.warm(); return false; }
  if (r.ok) toast('Spotify is connected. Pick songs in our jukebox, or with the music button on any page'); else if (r.no) toast(r.no);
  else { const c = el('code', { textContent: r.code }), b = pill('copy the code', async () => { try { await navigator.clipboard.writeText(r.code); b.textContent = 'copied'; } catch { getSelection().selectAllChildren(c); } }); sheet('nearly there', el('p', { textContent: 'Spotify came back to this window instead of the diary. Copy this code, open the diary from your Home Screen, press music and paste it in.' }), c, el('div', { className: 'row' }, b)); }
  return true;
}

/* choosing music. With onPick it becomes a sticker, without it just plays, and `play` is what the jukebox does with it. */
let tab = 'liked';
export async function music(onPick, play = go) {
  if (!(await S.account()).on) return connect(onPick, play);
  const list = el('div', { className: 'songs' }), box = el('input', { type: 'text', placeholder: 'search for a song', autocomplete: 'off', enterKeyHint: 'search' }), tabs = el('div', { className: 'row tabs' }); box.setAttribute('aria-label', 'Search for a song'); box.className = 'code';
  let turn = 0, wait;
  const choose = s => onPick ? pickForm(s, onPick) : play(s);
  const row = (s, fn) => el('button', { className: 'song', onclick: fn }, cover(s.art), el('span', {}, el('b', { textContent: s.title }), el('small', { textContent: s.artist })));
  const show = async (load, open = choose, head = []) => {
    const me = ++turn; list.replaceChildren(el('p', { className: 'note', textContent: 'looking…' })); let first = true;
    const more = async next => {
      try {
        const r = await load(next); if (me !== turn) return; if (first) list.replaceChildren(...head); first = false; list.querySelector('.more')?.remove();
        list.append(...r.list.map(s => row(s, () => open(s)))); if (r.next) { const m = pill('show more', () => { m.textContent = 'looking…'; more(r.next); }); m.classList.add('more'); list.append(m); }
        if (list.children.length === head.length) list.append(el('p', { className: 'note', textContent: 'Nothing here yet.' }));
      } catch (e) { if (me === turn) { list.replaceChildren(...head, el('p', { className: 'note', textContent: S.sayWhy(e) })); if (e.kind === 'again') list.append(pill('connect again', () => connect(onPick, play))); } }
    };
    await more();
  };
  const inside = p => show(n => S.playlistSongs(p.id, n), choose, [el('div', { className: 'row' }, pill(onPick ? 'use the whole playlist' : 'play the whole playlist', () => choose(p)), pill('back to playlists', () => pick('playlists')))]);
  const TABS = { liked: ['liked songs', () => show(S.liked)], recent: ['played lately', () => show(S.recent)], playlists: ['playlists', () => show(S.playlists, inside)] };
  const pick = t => { tab = t; box.value = ''; [...tabs.children].forEach((b, i) => b.setAttribute('aria-pressed', Object.keys(TABS)[i] === t)); TABS[t][1](); };
  tabs.append(...Object.keys(TABS).map(t => pill(TABS[t][0], () => pick(t))));
  box.oninput = () => { clearTimeout(wait); const q = box.value.trim(); if (!q) return pick(tab); wait = setTimeout(() => { [...tabs.children].forEach(b => b.setAttribute('aria-pressed', false)); show(() => S.search(q)); }, 450); };
  sheet(onPick ? 'pick a song' : 'music', ...(onPick ? [] : [el('p', { className: 'note', textContent: play === go ? 'Tap a song to play it while you write. The music button on a page turns one into a sticker.' : 'Tap a song and it plays in our house. It stays in the jukebox for next time.' })]), box, tabs, list,
    ...(onPick ? [] : [el('div', { className: 'row' }, pill('disconnect Spotify', async () => { if (!confirm('Disconnect Spotify from the diary? Your music stickers stay on their pages.')) return; await S.disconnect(); pop.close(); toast('Spotify is disconnected'); }))]));
  pick(tab);
}
export function pickForm(song, onPick) {
  sheet('pick a player', el('div', { className: 'grid forms' }, ...Object.keys(FORMS).map(form => { const b = el('button', { onclick: () => { pop.close(); onPick({ form, uri: song.uri, title: song.title, artist: song.artist, art: song.art }); } }); b.innerHTML = `<div class="tune playing">${drawForm(form)}</div>`; b.append(FORMS[form]); return b; })));
}
