# Laras daily logs
A scrapbook diary that installs from Safari (Share > Add to Home Screen). Everything she adds stays on her phone, except the letters she sends. Only two parts talk to the internet: the music, once Spotify is connected, and the letters, once the two phones share a code.

- `docs/` is the whole app. To put it online, host this folder on any https site.
- After changing anything in `docs/`, change `VERSION` in `docs/sw.js`, or phones keep the old copy.
- `squish.js` is the squishy 3D effect, `buttons.js` the sewing buttons, `chibi.js` + `chibi.css` the two characters, `wardrobe.js` their hair, clothes and bows, `fx.js` the petals and sparkles.
- `music.js` + `music.css` are the music stickers and screens, `spotify.js` the talking to Spotify, `cutout.js` the cutting out, `maker.js` the cut-out and squishy workshops.
- `letters.js` is the scrapbook and its letters, `post.js` scrambles them and talks to the mailbox. The mailbox is `mailbox/worker.mjs`, pasted into a Cloudflare Worker with a KV store bound as `LETTERS`. Its address goes in `MAILBOX` in `post.js` and in `connect-src` in `index.html`. Never put the secret code anywhere: the phones make and keep it.
- Spotify: each person setting it up pastes a Client ID from developer.spotify.com in the app (or put it in `CLIENT_ID` in `spotify.js`). The redirect address is wherever `docs/` is hosted, ending in `/`. Never put a client secret anywhere: the app does not use one.
- `node tools/serve.mjs`, then `/tools/stickers.html` redraws and saves the squishy stickers and `/tools/chibis.html` shows every character pose.
- `node tools/serve.mjs` also gives two pretend phones that can write to each other: ports 8792 and 8793. `node test/mailbox.mjs` checks the mailbox and the scrambling.
- Self-check: run a local server here and open `/test/`, `/test/cutout.html` and `/test/spotify.html` (a pretend Spotify, no account needed).

Credits: flowers from the Cleveland Museum of Art, CC0 (1959.14, 1959.19, 1959.20, 1943.138, 1951.419, 1939.292; stickers from 1934.140, 1963.594.7.a, 1921.915.c; originals in `raw/`). Fonts Gaegu and Gwendolyn, SIL Open Font License. Video shrinking by Mediabunny 1.66.8, MPL-2.0. Cutting out by MediaPipe Tasks Vision 0.10.21 and its magic_touch model, Google, Apache-2.0. GIF reading by omggif, MIT. Music played by Spotify; this app is not made or approved by Spotify.
