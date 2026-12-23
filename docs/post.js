// The post between our two phones. A letter is scrambled here before it leaves, and only a phone with our secret code can open it.
// The mailbox itself is mailbox/worker.mjs. Its address is public; the code is not, and is never written down in the app.
import { pack, unpack } from './lib.js';
const MAILBOX = location.hostname === '127.0.0.1' ? '/mailbox' : 'https://letters.muhddan0.workers.dev'; // also in the connect-src line of index.html
export const MOST = 20e6;
const utf8 = t => new TextEncoder().encode(t), hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');

/* the code: 24 letters and numbers, without the ones that look alike */
const SIGNS = '0123456789ABCDEFGHJKMNPQRSTVWXYZ', LONG = 24;
export const newCode = () => [...crypto.getRandomValues(new Uint8Array(LONG))].map(b => SIGNS[b & 31]).join('');
export const readCode = t => { const c = String(t).toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1'); return c.length === LONG && [...c].every(s => SIGNS.includes(s)) ? c : null; };
export const showCode = c => c.match(/.{4}/g).join(' ');

// One code makes two keys: one scrambles the letters and stays here, the other only opens the mailbox. Neither can be worked out from the other.
const made = new Map();
async function keys(code) {
  if (!made.has(code)) {
    const raw = await crypto.subtle.importKey('raw', utf8(code), 'HKDF', false, ['deriveKey', 'deriveBits']), how = info => ({ name: 'HKDF', hash: 'SHA-256', salt: utf8('laras-daily-logs'), info: utf8(info) });
    made.set(code, { letter: await crypto.subtle.deriveKey(how('letters'), raw, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']), token: hex(await crypto.subtle.deriveBits(how('mailbox'), raw, 256)) });
  }
  return made.get(code);
}
async function ask(code, method, path, body) {
  const r = await fetch(MAILBOX + path, { method, body, cache: 'no-store', headers: { authorization: 'Bearer ' + (await keys(code)).token } });
  if (method === 'GET' ? r.ok || r.status === 404 : r.status === 204) return r; // 204 is our mailbox's own yes. Just after an update Cloudflare can still answer 200 with an old program, and the letter would be lost
  throw Object.assign(new Error('the mailbox said ' + r.status), { refused: r.status === 403 });
}

// Locks the mailbox with a new code. `old` is the code it has now, if there is one.
export const lock = async (code, old) => { await ask(old ?? code, 'PUT', '/lock', hex(await crypto.subtle.digest('SHA-256', utf8((await keys(code)).token)))); };
export const list = async (code, me) => (await ask(code, 'GET', '/to/' + me)).json();
export const drop = (code, me, id) => ask(code, 'DELETE', `/to/${me}/${id}`);
export async function send(code, to, page, media) {
  const plain = await pack({ app: 'laras-letter', page }, media).arrayBuffer(); if (plain.byteLength > MOST) throw Object.assign(new Error('too big'), { big: true });
  const iv = crypto.getRandomValues(new Uint8Array(12)), at = `/to/${to}/${page.id}`;
  await ask(code, 'PUT', at, new Blob([iv, await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: utf8(at) }, (await keys(code)).letter, plain)]));
}
// Gives back { page, media }, or null if the letter is already gone.
export async function fetchLetter(code, me, id) {
  const at = `/to/${me}/${id}`, r = await ask(code, 'GET', at); if (!r.ok) return null;
  const b = await r.arrayBuffer(), plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12), additionalData: utf8(at) }, (await keys(code)).letter, b.slice(12));
  const { d, media } = await unpack(new Blob([plain]), 'laras-letter'); if (d.page?.id !== id) throw new Error('not that letter');
  return { page: d.page, media };
}
