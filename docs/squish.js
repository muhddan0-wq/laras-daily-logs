// Squishy 3D stickers and buttons. One hidden WebGL canvas draws all of them, and only while something is moving.
// Each squishy is an ordinary <canvas> that keeps its last picture, so a page full of them costs nothing at rest.

export const FEELS = { wax: 'butter wax', gel: 'needoh', foam: 'foam' };
export const MARGIN = .28; // spare room around the picture, as a part of its width, for it to bulge into
const MAX_DENTS = 4, KIND = { wax: 0, gel: 1, foam: 2 };

const VERT = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FRAG = `
precision highp float;
varying vec2 v;
uniform sampler2D img, nrm;
uniform float asp, S, lean, kind, puff, shade, R;
uniform vec4 dent[${MAX_DENTS}];
uniform vec3 crack[3];
const float M = ${MARGIN.toFixed(2)};
vec2 rnd(vec2 p){ p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))); return fract(sin(p)*43758.5453); }
// shadows turn warm and pink instead of grey
vec3 lamp(vec3 c, float k){ return k>0.?c*(1.+k):c*mix(vec3(1.),vec3(.80,.60,.62),min(-k*1.35,1.)); }
vec4 pic(vec2 s){ vec2 u=vec2(s.x,s.y/asp); if(u.x<0.||u.y<0.||u.x>1.||u.y>1.) return vec4(0.); return texture2D(img,u); }
float high(vec2 s){ vec2 u=vec2(s.x,s.y/asp); if(u.x<0.||u.y<0.||u.x>1.||u.y>1.) return 0.; return texture2D(nrm,u).b; }
void main(){
  vec2 q=vec2(v.x*(1.+2.*M)-M,(1.-v.y)*(asp+2.*M)-M);
  // the whole thing gets wider as it gets shorter, standing on its bottom edge
  vec2 c=vec2(.5,asp*.94), s=c+(q-c)/vec2(1.+.17*S,1.-.16*S);
  s.x-=lean*(c.y-s.y);
  // each finger mark pushes the picture outwards and leaves a dip with a soft raised rim
  vec2 dip=vec2(0.); float deep=0.;
  for(int i=0;i<${MAX_DENTS};i++){
    vec2 d=q-dent[i].xy; float r2=dot(d,d)/(R*R), g=exp(-r2)*dent[i].z;
    s-=d*g*.46; dip+=g*(1.6-.6*r2)*2.*d/R; deep+=g;
  }
  vec4 a=pic(s);
  vec2 u=vec2(s.x,s.y/asp);
  float soft=smoothstep(0.,.75,high(s-vec2(.025,.05)*min(1.,asp*1.6)*(1.-.4*clamp(S,0.,1.))))*shade;
  if(a.a<.004){ gl_FragColor=vec4(vec3(.42,.28,.30)*soft,soft); return; }
  vec3 base=a.rgb/a.a;
  vec2 n=(texture2D(nrm,u).xy*2.-1.)*1.5*puff-dip*.42;
  vec3 N=normalize(vec3(n,1.)), L=normalize(vec3(-.42,-.62,.66)), H=normalize(L+vec3(0.,0.,1.));
  float lit=dot(N,L)-L.z, shine=max(dot(N,H),0.), edge=1.-N.z, grey=dot(base,vec3(.3,.59,.11));
  vec3 rich=mix(vec3(grey),base,1.35), col;
  if(kind>1.5){                                   // foam: matte, tiny pores, no real shine
    float pore=rnd(floor(s*110.)).x-.5;
    col=lamp(base,.62*lit-deep*.10)*(1.+pore*.05)+.05*pow(shine,8.)*puff;
  } else if(kind>.5){                             // gel: glassy, bright rim, light gathering on the far side
    col=lamp(rich,.45*lit-deep*.06);
    col=mix(col,rich*.75+.38,smoothstep(.08,.6,edge)*.55*puff);
    col+=rich*max(dot(n,vec2(.56,.83)),0.)*.30*puff;
    col+=(.8*smoothstep(.978,.992,shine)*step(.02,edge)+.16*pow(shine,26.))*max(puff,min(deep*2.,1.));
  } else {                                        // wax: a pale brittle shell over something soft and bright
    vec2 p=s*7.5, ip=floor(p), fp=fract(p), mr=vec2(0.), mg=vec2(0.); float md=9., ed=9.;
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 g=vec2(float(i),float(j)),r=g+rnd(ip+g)-fp; float d=dot(r,r); if(d<md){md=d;mr=r;mg=g;} }
    for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){ vec2 g=mg+vec2(float(i),float(j)),r=g+rnd(ip+g)-fp; vec2 k=r-mr; if(dot(k,k)>.0001) ed=min(ed,dot(.5*(mr+r),normalize(k))); }
    vec2 cell=ip+mg, mid=(cell+rnd(cell))/7.5, w=rnd(cell+7.3); float lv=0.;
    for(int i=0;i<3;i++) lv=max(lv,clamp((crack[i].z-distance(mid,crack[i].xy))*6.,0.,1.));
    float gone=step(.5,lv)*step(w.x,.16+.3*clamp(deep*1.5,0.,1.)), gap=lv*(.045+.05*w.y);
    float plate=mix(1.,smoothstep(gap*.4,gap*.4+.05,ed)*(1.-gone),step(.02,lv));
    vec3 T=normalize(vec3(n+(w.yx-.5)*.75*lv,1.));
    vec3 wax=mix(base,vec3(1.,.97,.91),.30);wax=lamp(wax,.5*(dot(T,L)-L.z))+.07*pow(max(dot(T,H),0.),12.)*puff;
    wax+=.16*lv*(1.-smoothstep(gap,gap+.09,ed));
    vec3 under=lamp(rich*.97,.45*lit)*(.70+.30*smoothstep(0.,.2,ed))+.22*pow(shine,34.)*puff;
    col=mix(under,wax,plate);
  }
  float A=a.a+soft*(1.-a.a);
  gl_FragColor=vec4(clamp(col,0.,1.)*a.a+vec3(.42,.28,.30)*soft*(1.-a.a),A);
}`;

let G; // { gl, canvas, u, pics }
function start() {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const make = (type, code) => { const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, make(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, make(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(prog); gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  const u = Object.fromEntries(['img', 'nrm', 'asp', 'S', 'lean', 'kind', 'puff', 'shade', 'R', 'dent', 'crack'].map(n => [n, gl.getUniformLocation(prog, n)]));
  gl.uniform1i(u.img, 0); gl.uniform1i(u.nrm, 1);
  // iPhones take the drawing surface away in the background. Pictures stay on their own canvases, so just start afresh next time.
  canvas.addEventListener('webglcontextlost', () => { G = undefined; });
  return { gl, canvas, u, pics: new Map() };
}
const engine = () => { if (G === undefined) try { G = start(); } catch (e) { console.warn('no 3D here', e); G = null; } return G; };

// Works out how puffy each part should be from the picture's outline, with a little relief from its light and dark.
function bumps(pic, w, h) {
  const k = 144 / Math.max(w, h), W = Math.max(8, Math.round(w * k)), H = Math.max(8, Math.round(h * k)), n = W * H;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(pic, 0, 0, W, H);
  const px = g.getImageData(0, 0, W, H).data, d = new Float32Array(n), lum = new Float32Array(n), cap = Math.min(W, H) * .24;
  for (let i = 0; i < n; i++) { d[i] = px[i * 4 + 3] > 110 ? 1e3 : 0; lum[i] = (px[i * 4] * .3 + px[i * 4 + 1] * .59 + px[i * 4 + 2] * .11) / 255 * (px[i * 4 + 3] / 255); }
  const at = (x, y) => x < 0 || y < 0 || x >= W || y >= H ? 0 : d[y * W + x], D = Math.SQRT2;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) d[y * W + x] = Math.min(at(x, y), at(x - 1, y) + 1, at(x, y - 1) + 1, at(x - 1, y - 1) + D, at(x + 1, y - 1) + D);
  for (let y = H - 1; y >= 0; y--) for (let x = W - 1; x >= 0; x--) d[y * W + x] = Math.min(at(x, y), at(x + 1, y) + 1, at(x, y + 1) + 1, at(x + 1, y + 1) + D, at(x - 1, y + 1) + D);
  let z = d.map(v => { const t = 1 - Math.min(v / cap, 1); return Math.sqrt(1 - t * t); });
  const blur = (a, r) => { for (const [dx, dy] of [[1, 0], [0, 1]]) { const o = new Float32Array(n); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let s = 0; for (let t = -r; t <= r; t++) { const X = x + dx * t, Y = y + dy * t; if (X >= 0 && Y >= 0 && X < W && Y < H) s += a[Y * W + X]; } o[y * W + x] = s / (2 * r + 1); } a = o; } return a; };
  z = blur(blur(z, 2), 2); const l = blur(lum, 1), out = new Uint8Array(n * 4);
  const v = (a, x, y) => a[Math.max(0, Math.min(H - 1, y)) * W + Math.max(0, Math.min(W - 1, x))], byte = t => Math.max(0, Math.min(255, Math.round(t * 127.5 + 127.5)));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4, sx = (v(z, x - 1, y) - v(z, x + 1, y)) * cap * .42 + (v(l, x - 1, y) - v(l, x + 1, y)) * .55, sy = (v(z, x, y - 1) - v(z, x, y + 1)) * cap * .42 + (v(l, x, y - 1) - v(l, x, y + 1)) * .55;
    out[i] = byte(sx); out[i + 1] = byte(sy); out[i + 2] = Math.round(Math.min(1, z[y * W + x]) * 255); out[i + 3] = 255;
  }
  return { W, H, out };
}
function upload(key, pic, w, h) {
  const { gl, pics } = G, had = pics.get(key);
  if (had) { pics.delete(key); pics.set(key, had); return had; }
  if (pics.size >= 48) { const [old, t] = pics.entries().next().value; gl.deleteTexture(t.img); gl.deleteTexture(t.nrm); pics.delete(old); }
  const tex = fill => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, x] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, x); fill(); return t; };
  gl.activeTexture(gl.TEXTURE0);
  const t = {
    img: tex(() => { gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pic); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); }),
    nrm: tex(() => { const b = bumps(pic, w, h); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, b.W, b.H, 0, gl.RGBA, gl.UNSIGNED_BYTE, b.out); }),
  };
  pics.set(key, t); return t;
}

const moving = new Set();
let last = 0;
function tick(now) {
  const dt = Math.min(.034, (now - last) / 1000 || .016); last = now;
  for (const s of [...moving]) { const more = s.step(dt); s.draw(); if (!more || !s.canvas.isConnected) moving.delete(s); }
  if (moving.size) requestAnimationFrame(tick);
}
const wake = s => { if (!moving.size) { last = performance.now(); requestAnimationFrame(tick); } moving.add(s); };

export class Squish {
  // pic: an <img> or <canvas> that has loaded. key: a name for it, so the same picture is only sent to the 3D surface once.
  constructor(pic, key, { feel = 'foam', puff = 1, shade = .3, onFlake } = {}) {
    const w = pic.naturalWidth || pic.width, h = pic.naturalHeight || pic.height;
    Object.assign(this, { pic, key, feel, puff, shade, onFlake, w, h, asp: h / w, dents: [], cracks: [], S: 0, Sv: 0, lean: 0, leanv: 0, held: null, idle: 0, snaps: 0, snapT: 0 });
    this.R = .27 * Math.min(1, Math.max(.6, this.asp));
    this.canvas = document.createElement('canvas'); this.canvas.className = 'squish'; this.canvas.setAttribute('aria-hidden', 'true');
  }
  size(cssWidth) {
    const dpr = Math.min(devicePixelRatio || 1, 2.5), W = Math.min(900, Math.round(cssWidth * (1 + 2 * MARGIN) * dpr)), H = Math.round(W * (this.asp + 2 * MARGIN) / (1 + 2 * MARGIN));
    if (this.canvas.width !== W || this.canvas.height !== H) { this.canvas.width = W; this.canvas.height = H; }
    this.draw(); return this;
  }
  draw() {
    const { canvas: c, S } = this, W = c.width, H = c.height, g = this.ctx ??= c.getContext('2d'), e = engine();
    g.clearRect(0, 0, W, H);
    if (!e) { // No 3D on this phone: a plain squash is still a squash.
      const m = W * MARGIN / (1 + 2 * MARGIN), w = (W - 2 * m) * (1 + .17 * S), h = (H - 2 * m) * (1 - .16 * S); g.drawImage(this.pic, (W - w) / 2, H - m - h, w, h); return;
    }
    const { gl, u } = e, t = upload(this.key, this.pic, this.w, this.h);
    if (e.canvas.width < W || e.canvas.height < H) { e.canvas.width = Math.max(e.canvas.width, W); e.canvas.height = Math.max(e.canvas.height, H); }
    gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, t.nrm); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t.img);
    gl.uniform1f(u.asp, this.asp); gl.uniform1f(u.S, S); gl.uniform1f(u.lean, this.lean); gl.uniform1f(u.kind, KIND[this.feel]); gl.uniform1f(u.puff, this.puff); gl.uniform1f(u.shade, this.shade); gl.uniform1f(u.R, this.R);
    const d = new Float32Array(MAX_DENTS * 4), k = new Float32Array(9);
    this.dents.forEach((n, i) => d.set([n.x, n.y, n.z, 0], i * 4)); this.cracks.forEach((n, i) => k.set([n.x, n.y, n.z], i * 3));
    gl.uniform4fv(u.dent, d); gl.uniform3fv(u.crack, k);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    g.drawImage(e.canvas, 0, e.canvas.height - H, W, H, 0, 0, W, H);
  }
  // x and y are parts of the picture's width, from its top left corner
  press(x, y) {
    let d = this.feel === 'gel' ? null : this.dents[0];
    if (d) { d.x = x; d.y = y; } else {
      if (this.dents.length >= MAX_DENTS) this.dents.splice(this.dents.indexOf(this.dents.reduce((a, b) => b.z < a.z ? b : a)), 1);
      this.dents.push(d = { x, y, z: 0, v: 0, rest: 0 });
    }
    this.held = d; this.down = true; this.t = 0; this.idle = 0;
    if (this.feel === 'wax') {
      if (this.cracks.length >= 3) this.cracks.shift();
      this.cracks.push({ x, y, z: .04 }); this.snaps = 5; this.snapT = .05;
    }
    wake(this);
  }
  move(x, y) {
    const d = this.held; if (!d || !this.down) return;
    if (this.feel === 'gel' && Math.hypot(x - d.x, y - d.y) > this.R * .9) { const t = this.t; this.press(x, y); this.t = t; return; }
    if (this.feel !== 'gel') { d.x = x; d.y = y; }
    if (this.feel === 'wax' && Math.hypot(x - this.cracks.at(-1).x, y - this.cracks.at(-1).y) > .25) this.press(x, y);
  }
  release() { this.down = false; }
  step(dt) {
    const f = this.feel;
    if (this.held) { this.t += dt; if (!this.down && this.t > (f === 'gel' ? .3 : .15)) this.held = null; } // even a quick tap gets a proper squish
    const on = !!this.held, spring = (o, z, v, to, k, c) => { o[v] += ((to - o[z]) * k - o[v] * c) * dt; o[z] += o[v] * dt; };
    if (f === 'gel') {
      for (const d of this.dents) { if (d === this.held) { d.z += (1 - d.z) * (1 - Math.exp(-9 * dt)); d.rest = 0; } else { d.rest += dt; if (d.rest > .6) d.z *= Math.exp(-dt * .75); } }
      this.dents = this.dents.filter(d => d.z > .012 || d === this.held);
      const to = Math.min(1.1, this.dents.reduce((s, d) => s + d.z, 0) * .75); this.S += (to - this.S) * (1 - Math.exp(-8 * dt));
    } else {
      const d = this.dents[0], soft = f === 'wax';
      if (d) spring(d, 'z', 'v', on ? (soft ? .8 : 1) : 0, on ? 520 : soft ? 60 : 330, on ? 34 : soft ? 15 : 8.5);
      spring(this, 'S', 'Sv', on ? (soft ? .55 : .9) : 0, on ? 420 : soft ? 70 : 300, on ? 26 : soft ? 14 : 7.5);
      if (d && !on && Math.abs(d.z) < .004 && Math.abs(d.v) < .03) this.dents = [];
    }
    spring(this, 'lean', 'leanv', 0, 500, 16);
    if (f === 'wax') {
      const k = this.cracks.at(-1); this.idle = on ? 0 : this.idle + dt;
      if (k && this.snaps && (this.snapT -= dt) <= 0) { // it gives way in quick little snaps, not smoothly
        k.z += .1 + Math.random() * .1; this.snaps -= on ? 1 : 2; if (this.snaps < 0) this.snaps = 0;
        this.snapT = .05 + Math.random() * .1; this.leanv += (Math.random() - .5) * 2.4; this.Sv += 3; this.onFlake?.(k.x, k.y);
      }
      if (this.idle > 3) { for (const c of this.cracks) c.z -= dt * .45; this.cracks = this.cracks.filter(c => c.z > 0); } // the wax slowly sets again, ready for next time
    }
    const still = Math.abs(this.S) < .004 && Math.abs(this.Sv) < .03 && Math.abs(this.lean) < .002 && Math.abs(this.leanv) < .02;
    if (!on && !this.dents.length && !this.cracks.length && still) { this.S = this.Sv = this.lean = this.leanv = 0; return false; }
    return true;
  }
}

// Lets a finger squish it. `node` is the box the picture fills exactly.
export function squeezable(node, get) {
  const where = e => { const w = node.offsetWidth || 1; return [e.offsetX / w, e.offsetY / w]; };
  node.addEventListener('pointerdown', e => {
    const s = get(); if (!s || e.target !== node) return;
    s.press(...where(e));
    const move = m => { if (m.pointerId === e.pointerId && m.target === node) s.move(...where(m)); }, up = m => { if (m.pointerId !== e.pointerId) return; s.release(); removeEventListener('pointermove', move); for (const n of ['pointerup', 'pointercancel']) removeEventListener(n, up); };
    addEventListener('pointermove', move); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, up);
  });
}
