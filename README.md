# Laras daily logs
A scrapbook diary that installs from Safari (Share > Add to Home Screen). Everything she adds stays on her phone.

- `docs/` is the whole app. To put it online, host this folder on any https site.
- After changing anything in `docs/`, change `VERSION` in `docs/sw.js`, or phones keep the old copy.
- `squish.js` is the squishy 3D effect, `buttons.js` the sewing buttons, `chibi.js` + `chibi.css` the two characters, `fx.js` the petals and sparkles.
- `node tools/serve.mjs`, then `/tools/stickers.html` redraws and saves the squishy stickers and `/tools/chibis.html` shows every character pose.
- Self-check: run a local server here and open `/test/`.

Credits: flowers from the Cleveland Museum of Art, CC0 (1959.14, 1959.19, 1959.20, 1943.138, 1951.419, 1939.292; stickers from 1934.140, 1963.594.7.a, 1921.915.c; originals in `raw/`). Fonts Gaegu and Gwendolyn, SIL Open Font License. Video shrinking by Mediabunny 1.66.8, MPL-2.0.
