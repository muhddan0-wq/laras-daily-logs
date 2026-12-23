// The parcel she finds after writing a page. A few squeezes and it pops, with a new sticker inside.
import { el, sheet, pill, pop, squishy } from './app.js';
import { burst } from './fx.js';

// Stickers that only come out of parcels: what each one feels like, and what it is called. Drawn in tools/stickers.html.
export const SURPRISES = {
  snail: ['foam', 'a sleepy snail'], mochi: ['foam', 'a mochi cat'], frog: ['gel', 'a frog in a leaf hat'], mushroom: ['foam', 'a shy mushroom'], bee: ['foam', 'a round bee'], icecream: ['wax', 'an ice cream'],
  moon: ['wax', 'a sleepy moon'], axolotl: ['gel', 'an axolotl'], broccoli: ['foam', 'a broccoli. bil'], bunny: ['foam', 'a little bunny'], whale: ['gel', 'a tiny whale'], cake: ['wax', 'a slice of cake'],
};
const SAY = ['It is wrapped up tight. Give it a squeeze.', 'Something is wiggling in there…', 'Nearly… squeeze again!', 'One more!'];
export async function unwrap(name, opened) {
  const [feel, called] = SURPRISES[name], box = el('span', { className: 'squishy' }), stage = el('button', { className: 'squeeze', type: 'button' }, box), say = el('p', { className: 'middling', textContent: SAY[0] }), row = el('div', { className: 'row last' });
  let sq, squeezes = 0, out = false; box.style.width = '180px'; stage.setAttribute('aria-label', 'Squeeze the parcel'); say.setAttribute('role', 'status');
  sheet('a parcel for you', el('div', { className: 'bench' }, stage), say, row);
  sq = await squishy(box, 's:parcel', 'wax', 180);
  stage.onpointerdown = e => { const r = box.getBoundingClientRect(); sq.press(Math.max(.1, Math.min(.9, (e.clientX - r.left) / r.width)), Math.max(.1, Math.min(sq.asp - .1, (e.clientY - r.top) / r.width))); };
  stage.onpointerup = stage.onpointercancel = stage.onpointerleave = () => sq.release();
  stage.onclick = async e => {
    if (!e.detail) { sq.press(.5, sq.asp / 2); sq.release(); } // from a keyboard
    if (out) return;
    if (++squeezes < SAY.length) { say.textContent = SAY[squeezes]; return; }
    out = true; opened(); // kept from this moment on, even if she closes the sheet now
    const r = box.getBoundingClientRect(), old = sq.canvas; sq = await squishy(box, 's:' + name, feel, 180); old.remove();
    burst('hearts', r.left + r.width / 2, r.top + r.height / 2, { n: 18, wide: 60 }); burst('sparkles', r.left + r.width / 2, r.top + r.height / 2, { n: 18, wide: 80 });
    stage.setAttribute('aria-label', called); box.animate([{ scale: '.3' }, { scale: '1.12' }, { scale: '1' }], { duration: 420, easing: 'ease-out' });
    say.textContent = `It's ${called}! You can find it with your stickers.`; row.append(pill('yay!', () => pop.close()));
  };
}
