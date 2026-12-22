// Local test server: node tools/serve.mjs, then open http://127.0.0.1:8792/docs/
// It also lets tools/stickers.html save finished stickers into docs/art/stickers. Nothing else can be written.
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url)), host = '127.0.0.1:8792';
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.wasm': 'application/wasm', '.webmanifest': 'application/manifest+json' };
createServer(async (q, r) => {
  const send = (code, body = '', type = 'text/plain') => { r.writeHead(code, { 'content-type': type, 'cache-control': 'no-store' }); r.end(body); };
  try {
    const path = decodeURIComponent(new URL(q.url, 'http://' + host).pathname);
    if (q.method === 'PUT') {
      const name = /^\/docs\/art\/stickers\/([a-z0-9-]+\.webp)$/.exec(path);
      if (!name || q.headers.host !== host || q.headers.origin !== 'http://' + host) return send(403);
      const parts = []; let size = 0;
      for await (const p of q) { if ((size += p.length) > 1e6) return send(413); parts.push(p); }
      await writeFile(join(root, 'docs/art/stickers', name[1]), Buffer.concat(parts)); return send(200, 'saved');
    }
    const file = normalize(join(root, path.endsWith('/') ? path + 'index.html' : path));
    if (!file.startsWith(root.endsWith(sep) ? root : root + sep) || file.includes(sep + '.git')) return send(403);
    send(200, await readFile(file), types[extname(file)] ?? 'application/octet-stream');
  } catch { send(404, 'not found'); }
}).listen(8792, '127.0.0.1', () => console.log('http://' + host + '/docs/'));
