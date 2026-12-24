// Local test server: node tools/serve.mjs, then open http://127.0.0.1:8792/docs/
// http://127.0.0.1:8793/docs/ is a second pretend phone with its own diary. Both share one pretend mailbox, which forgets everything when this stops.
// It also lets the painters in tools/ save finished pictures into docs/art (stickers, spot, house, food, garden and dates). Nothing else can be written.
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import mailbox from '../mailbox/worker.mjs';
import { pretendBox } from '../test/box.mjs';

const root = fileURLToPath(new URL('..', import.meta.url)), host = '127.0.0.1:8792';
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.wasm': 'application/wasm', '.webmanifest': 'application/manifest+json' };
const env = { LETTERS: pretendBox() };
const serve = async (q, r) => {
  const send = (code, body = '', type = 'text/plain') => { r.writeHead(code, { 'content-type': type, 'cache-control': 'no-store' }); r.end(body); };
  try {
    const path = decodeURIComponent(new URL(q.url, 'http://' + host).pathname);
    if (path.startsWith('/mailbox/')) {
      const parts = []; for await (const p of q) parts.push(p); const { 'content-length': size, authorization = '' } = q.headers;
      const a = await mailbox.fetch(new Request('http://' + host + path.slice(8), { method: q.method, headers: { authorization, ...(size && { 'content-length': size }) }, ...(parts.length && { body: Buffer.concat(parts) }) }), env);
      return send(a.status, Buffer.from(await a.arrayBuffer()));
    }
    if (q.method === 'PUT') {
      const name = /^\/docs\/art\/(stickers|spot|house|food|garden|dates)\/([a-z0-9-]+\.webp)$/.exec(path);
      if (!name || q.headers.host !== host || q.headers.origin !== 'http://' + host) return send(403);
      const parts = []; let size = 0;
      for await (const p of q) { if ((size += p.length) > 1e6) return send(413); parts.push(p); }
      await writeFile(join(root, 'docs/art', name[1], name[2]), Buffer.concat(parts)); return send(200, 'saved');
    }
    const file = normalize(join(root, path.endsWith('/') ? path + 'index.html' : path));
    if (!file.startsWith(root.endsWith(sep) ? root : root + sep) || file.includes(sep + '.git')) return send(403);
    send(200, await readFile(file), types[extname(file)] ?? 'application/octet-stream');
  } catch { send(404, 'not found'); }
};
for (const port of [8792, 8793]) createServer(serve).listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}/docs/`));
