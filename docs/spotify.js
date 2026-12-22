// Talks to Spotify. The only part of the app that uses the internet, and only once somebody has connected it.
// It uses Spotify's own sign-in page (PKCE), so the app never sees a password and there is no secret key to leak.
import { get, put } from './lib.js';
export const CLIENT_ID = ''; // the app number from developer.spotify.com. Not a secret. Filled in here it saves everyone pasting it.
export const HOME = new URL('./', location.href).href;
const SCOPES = 'streaming user-read-email user-read-private user-read-playback-state user-modify-playback-state user-read-recently-played user-library-read playlist-read-private';
const API = 'https://api.spotify.com/v1/';
const SAYS = {
  again: 'Spotify needs you to connect again', net: 'No internet, so no music just now', busy: 'Spotify is busy. Try again in a minute', quota: 'Spotify has had enough for now. Try again later',
  premium: 'Spotify only lets Premium accounts play here', guest: 'Spotify said no. This account may not be on the app’s guest list yet', nowhere: 'Open the Spotify app, play any song for a second, then come back and tap again', gone: 'Spotify could not find that', tap: 'Tap play once more',
};
const fail = kind => Object.assign(new Error(SAYS[kind] ?? 'Spotify did not answer'), { kind, friendly: true });
export const sayWhy = e => e?.friendly ? e.message : (console.error(e), 'Spotify did not answer');

let T; // { id, access, refresh, until, verifier, state }. Its own record, so it is never part of a backup.
const load = async () => T ??= await get('kv', 'spotify') ?? {};
const keep = t => { T = t; return put('kv', t, 'spotify'); };
export const account = async () => { const t = await load(); return { id: CLIENT_ID || t.id || '', on: !!t.refresh, waiting: !!t.verifier }; };

const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const random = () => b64(crypto.getRandomValues(new Uint8Array(48)));
export async function signInAddress(id) {
  const verifier = random(), state = random(); await load(); await keep({ id, verifier, state });
  return 'https://accounts.spotify.com/authorize?' + new URLSearchParams({ client_id: id, response_type: 'code', redirect_uri: HOME, scope: SCOPES, state, code_challenge_method: 'S256', code_challenge: b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))) });
}
// Run when the app opens. Gives back undefined (an ordinary opening), { ok }, { no } or { code } when Spotify came back to a different browser than the one that asked.
export async function cameBack() {
  const q = new URLSearchParams(location.search); if (!q.has('state') || !(q.has('code') || q.has('error'))) return;
  history.replaceState(null, '', HOME); const t = await load();
  if (q.get('error')) return { no: 'Spotify was not connected' };
  if (!t.verifier || t.state !== q.get('state')) return { code: q.get('code') };
  try { await finish(q.get('code')); return { ok: true }; } catch (e) { return { no: sayWhy(e) }; }
}
const ask = async body => {
  let r; try { r = await fetch('https://accounts.spotify.com/api/token', { method: 'POST', body: new URLSearchParams(body) }); } catch { throw fail('net'); }
  if (r.status === 400 || r.status === 401) throw fail('again'); if (!r.ok) throw fail('busy'); return r.json();
};
export async function finish(code) {
  const { id, verifier } = await load(); if (!verifier) throw fail('again');
  const r = await ask({ grant_type: 'authorization_code', code: code.trim(), redirect_uri: HOME, client_id: id, code_verifier: verifier });
  await keep({ id, access: r.access_token, refresh: r.refresh_token, until: Date.now() + r.expires_in * 1000 }); warm();
}
let renewing;
async function token(fresh) {
  const t = await load(); if (!t.refresh) throw fail('again');
  if (!fresh && t.until > Date.now() + 60000) return t.access;
  return renewing ??= (async () => {
    try { const r = await ask({ grant_type: 'refresh_token', refresh_token: t.refresh, client_id: t.id }); await keep({ id: t.id, access: r.access_token, refresh: r.refresh_token || t.refresh, until: Date.now() + r.expires_in * 1000 }); return T.access; }
    catch (e) { if (e.kind === 'again') await keep({ id: t.id }); throw e; } finally { renewing = null; }
  })();
}
async function api(path, { method = 'GET', body } = {}, second) {
  const url = path.startsWith(API) ? path : API + path, key = await token(second);
  let r; try { r = await fetch(url, { method, headers: { Authorization: 'Bearer ' + key, ...(body && { 'Content-Type': 'application/json' }) }, body: body && JSON.stringify(body) }); } catch { throw fail('net'); }
  if (r.status === 401 && !second) return api(path, { method, body }, true);
  if (!r.ok) {
    const why = await r.json().catch(() => ({})), reason = why.error?.reason ?? why.reason;
    throw fail(r.status === 401 ? 'again' : r.status === 429 ? (reason === 'QUOTA_EXCEEDED' ? 'quota' : 'busy') : reason === 'PREMIUM_REQUIRED' ? 'premium' : reason === 'NO_ACTIVE_DEVICE' ? 'nowhere' : r.status === 403 ? 'guest' : r.status === 404 ? 'gone' : 'busy');
  }
  return r.status === 204 ? null : r.text().then(t => { try { return JSON.parse(t); } catch { return null; } });
}

/* finding music */
const art = l => (l?.[1] ?? l?.[0])?.url ?? '';
const song = t => t?.uri?.startsWith('spotify:track:') ? { uri: t.uri, title: t.name, artist: (t.artists ?? []).map(a => a.name).join(', '), art: art(t.album?.images) } : null;
const page = (r, pick) => ({ list: (r?.items ?? []).map(pick).filter(Boolean), next: r?.next?.startsWith(API) ? r.next : null });
export const search = q => api('search?' + new URLSearchParams({ q, type: 'track', limit: 10 })).then(r => page(r.tracks, song));
export const liked = next => api(next ?? 'me/tracks?limit=50').then(r => page(r, x => song(x.track ?? x.item)));
export const recent = () => api('me/player/recently-played?limit=50').then(r => { const p = page(r, x => song(x.track)), seen = new Set(); return { list: p.list.filter(s => !seen.has(s.uri) && seen.add(s.uri)), next: null }; });
export const playlists = next => api(next ?? 'me/playlists?limit=50').then(r => page(r, p => p && { uri: p.uri, title: p.name, artist: 'playlist', art: p.images?.[0]?.url ?? '', id: p.id }));
export const playlistSongs = (id, next) => api(next ?? `playlists/${id}/items?limit=50`).then(r => page(r, x => song(x.item ?? x.track)));

/* playing music */
export let now = null; // { uri, title, artist, art, playing, track }
const ears = new Set(); export const onMusic = fn => ears.add(fn); const tell = () => ears.forEach(f => f(now));
let sdk, player, device, waiting, noSdk = false, elsewhere = null;
// Spotify's own player has to be ready before a tap, because iPhones only allow sound that starts from a tap.
export async function warm() {
  if (sdk || noSdk || !(await load()).refresh || sdk) return sdk;
  return sdk = new Promise(ok => {
    window.onSpotifyWebPlaybackSDKReady = () => {
      player = new Spotify.Player({ name: 'Laras daily logs', volume: .6, getOAuthToken: cb => token().then(cb, () => {}) });
      const bad = () => { noSdk = true; device = null; waiting?.(null); };
      player.addListener('ready', e => { device = e.device_id; waiting?.(device); });
      player.addListener('not_ready', () => { device = null; });
      for (const n of ['initialization_error', 'authentication_error', 'account_error']) player.addListener(n, e => { console.warn(n, e?.message); bad(); });
      player.addListener('playback_error', e => console.warn('playback_error', e?.message));
      player.addListener('autoplay_failed', () => { if (now) { now.playing = false; now.why = SAYS.tap; tell(); now.why = ''; } });
      player.addListener('player_state_changed', s => { if (!now || elsewhere) return; now.playing = !!s && !s.paused; const t = song(s?.track_window?.current_track); if (t) now.track = t; tell(); });
      ok(player);
    };
    const s = document.createElement('script'); s.src = 'https://sdk.scdn.co/spotify-player.js'; s.onerror = () => { s.remove(); sdk = null; ok(null); }; document.head.append(s);
  });
}
const joinIn = () => { player?.activateElement?.(); if (player && !device && !noSdk) player.connect(); }; // straight from the tap
async function speaker() {
  if (device) return device; if (noSdk) return null;
  const late = new Promise(ok => { waiting = ok; setTimeout(ok, 8000, null); });
  if (!player) { const p = await Promise.race([warm(), late]); if (p && !device) p.connect(); }
  return device ?? late;
}
const what = uri => uri.startsWith('spotify:track:') ? { uris: [uri] } : { context_uri: uri };
export async function play(item) {
  joinIn(); const mine = now = { uri: item.uri, title: item.title, artist: item.artist, art: item.art, playing: true, track: null }; tell();
  try {
    let d = await speaker(); if (now !== mine) return; elsewhere = null;
    if (!d) { // Spotify will not play inside the diary on this phone, so ask the Spotify app to do it
      const l = (await api('me/player/devices'))?.devices?.filter(x => !x.is_restricted && x.id) ?? []; if (now !== mine) return;
      d = elsewhere = (l.find(x => x.is_active) ?? l[0])?.id; if (!d) throw fail('nowhere');
    }
    await api('me/player/play?device_id=' + encodeURIComponent(d), { method: 'PUT', body: what(item.uri) });
    if (!elsewhere) api(`me/player/repeat?state=${item.uri.startsWith('spotify:track:') ? 'track' : 'context'}&device_id=${encodeURIComponent(d)}`, { method: 'PUT' }).catch(() => {}); // it is background music, so it goes round again
  } catch (e) { if (now === mine) { now = null; tell(); } throw e; }
}
export async function pause() {
  if (!now?.playing) return; now.playing = false; tell();
  if (elsewhere) await api('me/player/pause?device_id=' + encodeURIComponent(elsewhere), { method: 'PUT' }); else await player?.pause();
}
export async function resume() {
  if (!now || now.playing) return; joinIn(); now.playing = true; tell();
  try { if (elsewhere) await api('me/player/play?device_id=' + encodeURIComponent(elsewhere), { method: 'PUT' }); else await player?.resume(); } catch (e) { if (now) now.playing = false; tell(); throw e; }
}
export const toggle = item => now?.uri === item.uri ? (now.playing ? pause() : resume()) : play(item);
export const skip = () => { joinIn(); return elsewhere || !player ? api('me/player/next', { method: 'POST' }) : player.nextTrack(); };
export async function stop() { const was = now?.playing; if (was) await pause().catch(() => {}); now = null; tell(); }
// When the Spotify app is the one playing, look in on it now and then so the picture matches.
async function lookIn() {
  if (!now || !elsewhere || document.hidden) return; const mine = now;
  try { const s = await api('me/player'); if (now !== mine) return; now.playing = !!s?.is_playing; const t = song(s?.item); if (t) now.track = t; tell(); } catch {}
}
setInterval(lookIn, 15000); document.addEventListener('visibilitychange', lookIn);
export async function disconnect() { await stop(); player?.disconnect(); device = null; const { id } = await load(); await keep({ id }); }
