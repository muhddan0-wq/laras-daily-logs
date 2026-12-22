// Keeps the app itself on the phone so it opens with no internet. Change VERSION whenever any app file changes.
const VERSION = 'v1';
const FILES = ['./', 'style.css', 'app.js', 'lib.js', 'manifest.webmanifest', 'vendor/mediabunny.min.mjs', 'fonts/gaegu-400.woff2', 'fonts/gaegu-700.woff2', 'fonts/gwendolyn.woff2', 'fonts/gwendolyn-ext.woff2', 'art/wash.svg', 'art/icon-180.png', ...['rose', 'buds', 'agatha', 'bengal', 'bouquet', 'glory'].map(f => `art/${f}.png`)];
addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', e => { if (e.request.method === 'GET' && e.request.url.startsWith(registration.scope)) e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
