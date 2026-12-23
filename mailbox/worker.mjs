// Our mailbox. It runs on Cloudflare, not on the phones: paste this whole file into a Worker, with a KV store bound as LETTERS.
// It only ever holds scrambled letters. The first phone to make a secret code locks it, and from then on nobody gets in without that code.
// shortcut: every knock costs one read of the free 100,000 a day, so a stranger could use them up and letters would wait a day. Move the lock into a Worker secret if that ever happens.
const APP = 'https://muhddan0-wq.github.io', MOST = 24e6;
const say = (status, body = null) => new Response(body, { status, headers: { 'access-control-allow-origin': APP, 'access-control-allow-headers': 'authorization', 'access-control-allow-methods': 'GET, PUT, DELETE', 'access-control-max-age': '86400', 'cache-control': 'no-store' } });
const hash = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');

export default {
  async fetch(q, env) {
    if (q.method === 'OPTIONS') return say(204);
    const box = env.LETTERS, path = new URL(q.url).pathname, lock = await box.get('lock');
    const token = /^Bearer ([0-9a-f]{64})$/.exec(q.headers.get('authorization') ?? '')?.[1], known = !!lock && !!token && await hash(token) === lock;
    if (path === '/lock' && q.method === 'PUT' && (known || !lock)) { // a new code. Letters scrambled with the old one could never be read, so they go
      const next = await q.text(); if (!/^[0-9a-f]{64}$/.test(next)) return say(400);
      for (const k of (await box.list({ prefix: 'to:' })).keys) await box.delete(k.name);
      await box.put('lock', next); return say(204);
    }
    if (!known) return say(403);
    const [, to, id] = /^\/to\/([01])(?:\/([0-9a-f-]{36}))?$/.exec(path) ?? [], key = `to:${to}:${id}`;
    if (!to) return say(404);
    if (!id) return q.method === 'GET' ? say(200, JSON.stringify((await box.list({ prefix: `to:${to}:` })).keys.map(k => k.name.slice(5)))) : say(405);
    if (q.method === 'PUT') {
      const size = +q.headers.get('content-length'); if (!(size > 0 && size <= MOST)) return say(413);
      await box.put(key, q.body); return say(204);
    }
    if (q.method === 'GET') { const letter = await box.get(key, 'stream'); return letter ? say(200, letter) : say(404); }
    if (q.method === 'DELETE') { await box.delete(key); return say(204); }
    return say(405);
  },
};
