// Los 8 juegos del hámster. Se juegan en el celular y la laptop dibuja lo mismo con el estado `s` que va llegando.
export const W = 100, H = 110;
export const RETOS = {
  croqueta: { n: 'Croqueta a la boca', t: 'Tengo hambre', ico: '1f36a', c: 'Desliza hacia arriba para lanzarle la croqueta a la boca' },
  bano: { n: 'A bañarse', t: 'Quiero bañarme', ico: '1f9fc', c: 'Talla con el jabón todas las manchas' },
  pelota: { n: 'Pelota al aro', t: 'Quiero jugar', ico: '26bd', c: 'Jala la pelota hacia atrás, apunta y suelta' },
  agua: { n: 'Plato de agua', t: 'Tengo sed', ico: '1f4a7', c: 'Deja apretado para servir y suelta en la zona verde' },
  rueda: { n: 'A correr', t: 'Quiero correr', ico: 'h-feliz', c: 'Toca muy rápido para que corra' },
  semillas: { n: 'Lluvia de semillas', t: 'Quiero semillas', ico: '1f33b', c: 'Mueve el plato y atrápalas. Solo se te puede caer una' },
  laberinto: { n: 'A su casita', t: 'Llévame a mi casa', ico: '1f3e0', c: 'Llévalo con el dedo sin tocar las paredes' },
  dormir: { n: 'A dormir', t: 'Tengo sueño', ico: '1f634', c: 'Toca cuando la rayita esté en la zona verde' },
};
const R = Math.random, az = (a, b) => a + R() * (b - a), lim01 = (v) => Math.max(0, Math.min(1, v)), dist = Math.hypot;
const MANCHAS = [[-11, 24], [12, 30], [-15, 52], [2, 58], [15, 50], [-8, 74], [11, 76], [0, 12]];
const CAMINOS = [[[12, 98], [12, 66], [50, 66], [50, 96], [88, 96], [88, 36], [28, 36], [28, 17]], [[88, 98], [50, 98], [50, 72], [13, 72], [13, 40], [68, 40], [68, 66], [90, 66], [90, 17]], [[14, 98], [86, 98], [86, 72], [14, 72], [14, 45], [60, 45], [60, 17]]];
const alCamino = (p, x, y) => { let m = 1e9; for (let i = 1; i < p.length; i++) { const [a, b] = p[i - 1], [c, d] = p[i], u = lim01(((x - a) * (c - a) + (y - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2)); m = Math.min(m, dist(x - a - u * (c - a), y - b - u * (d - b))); } return m; };
const BOCA = 33;
/** d: dificultad de 0 a 1 */
export class Reto {
  constructor(id, d = 0) { this.id = id; this.d = d; this.t = 0; this.seg = { croqueta: 9, bano: 6.2 - .6 * d, pelota: 11, agua: 9, rueda: 6.5, semillas: 30, laberinto: 13 - 3 * d, dormir: 9 }[id]; this.a = az(0, 6.28); this.s = { q: 1, fin: null, ...this['ini_' + id]() }; }
  acaba(ok) { if (this.s.fin === null) this.s.fin = !!ok; }
  paso(dt) { if (this.s.fin !== null) return; this.t += dt; this.s.q = 1 - this.t / this.seg; this['paso_' + this.id]?.(dt); if (this.t >= this.seg) this.acaba(false); }
  abajo(x, y) { if (this.s.fin === null) this['abajo_' + this.id]?.(x, y); }
  mueve(x, y) { if (this.s.fin === null) this['mueve_' + this.id]?.(x, y); }
  arriba(x, y) { if (this.s.fin === null) this['arriba_' + this.id]?.(x, y); }
  /* croqueta */
  ini_croqueta() { return { x: 50 + 30 * Math.sin(this.a), bx: 50, by: 96, e: 0 }; }
  paso_croqueta(dt) { const s = this.s; this.a += dt * (.95 + .75 * this.d); s.x = 50 + 30 * Math.sin(this.a); if (this.vuelo) { this.vuelo += dt; const u = Math.min(1, (this.vuelo - 1e-6) / .42); s.bx = 50 + (this.dx - 50) * u; s.by = 96 + (BOCA - 96) * u; s.e = u; if (u >= 1) this.acaba(Math.abs(s.bx - s.x) < 8.5 - 1.5 * this.d); } }
  abajo_croqueta(x, y) { this.p0 = [x, y]; }
  arriba_croqueta(x, y) { if (!this.p0 || this.vuelo) return; const dy = this.p0[1] - y; if (dy < 7) return; this.dx = Math.max(-10, Math.min(110, 50 + (x - this.p0[0]) / dy * (96 - BOCA))); this.vuelo = 1e-6; }
  /* baño */
  ini_bano() { const l = [...MANCHAS].sort(() => R() - .5).slice(0, 5 + Math.round(2 * this.d)); return { m: l.map(([x, y]) => [50 + x, 16 + y, 1]), x: 50, y: 100 }; }
  abajo_bano(x, y) { this.s.x = x; this.s.y = y; this.ul = 1; }
  mueve_bano(x, y) { const s = this.s; if (!this.ul) return; const l = dist(x - s.x, y - s.y); s.x = x; s.y = y; for (const m of s.m) if (m[2] > 0 && dist(m[0] - x, m[1] - y) < 11) m[2] = Math.max(0, m[2] - l / 85); if (s.m.every((m) => m[2] <= 0)) this.acaba(true); }
  arriba_bano() { this.ul = 0; }
  /* pelota */
  ini_pelota() { return { ay: 46 + 17 * Math.sin(this.a), x: 24, y: 82, jx: 0, jy: 0 }; }
  paso_pelota(dt) { const s = this.s; this.a += dt * (.8 + .7 * this.d); s.ay = 46 + 17 * Math.sin(this.a); if (this.v) { for (let k = 0; k < 4; k++) { const h = dt / 4, x = s.x; s.x += this.v[0] * h; s.y += this.v[1] * h; this.v[1] += 160 * h; if (x < 80 && s.x >= 80) { this.acaba(Math.abs(s.y - s.ay) < 9.5 - 2 * this.d); return; } } if (s.y > 125 || s.x < -10) this.acaba(false); } }
  abajo_pelota(x, y) { if (!this.v) this.p0 = [x, y]; }
  mueve_pelota(x, y) { if (!this.p0 || this.v) return; let a = x - this.p0[0], b = y - this.p0[1]; const l = dist(a, b), k = l > 46 ? 46 / l : 1; this.s.jx = a * k; this.s.jy = b * k; }
  arriba_pelota() { const s = this.s; if (!this.p0 || this.v) return; this.p0 = null; if (s.jx > -5) { s.jx = s.jy = 0; return; } this.v = [-s.jx * 4.2, -s.jy * 4.2]; s.jx = s.jy = 0; }
  /* agua */
  ini_agua() { return { l: 0, z: az(60, 84), g: 5.5 - 1.5 * this.d, ab: false }; }
  paso_agua(dt) { const s = this.s; if (s.ab) { s.l += dt * (34 + 18 * this.d) * (1 + s.l / 110); if (s.l >= 103) this.acaba(false); } }
  abajo_agua() { this.s.ab = true; }
  arriba_agua() { const s = this.s; if (!s.ab) return; s.ab = false; if (s.l > 8) this.acaba(Math.abs(s.l - s.z) <= s.g); }
  /* rueda */
  ini_rueda() { return { p: 0, g: 0 }; }
  paso_rueda(dt) { const s = this.s; s.p = Math.max(0, s.p - dt * (8 + 2 * this.d)); s.g += dt * s.p * .11; }
  abajo_rueda() { const s = this.s; s.p += 4.6; if (s.p >= 100) { s.p = 100; this.acaba(true); } }
  /* semillas */
  ini_semillas() { const l = []; let x = 50; for (let k = 0; k < 8; k++) { x = Math.max(12, Math.min(88, x + az(14, 40) * (R() < .5 ? -1 : 1))); l.push([x, .5 + k * (.85 - .22 * this.d), 0]); } this.l = l; this.mal = 0; return { x: 50, c: 0, f: 0, m: l.map((q) => [q[0], -20]) }; }
  paso_semillas(dt) { const s = this.s, T = 1.75 - .45 * this.d; this.l.forEach((q, k) => { if (q[2]) return; const u = (this.t - q[1]) / T, y = u < 0 ? -20 : 4 + 88 * u; s.m[k][1] = y; if (y >= 90) { if (Math.abs(q[0] - s.x) < 12.5) { q[2] = 1; s.c++; s.m[k][1] = -20; } else if (y > 97) { q[2] = 2; s.f++; s.m[k][1] = -20; } } }); if (s.f > 1) this.acaba(false); else if (s.c + s.f >= 8) this.acaba(true); s.q = 1 - (s.c + s.f) / 8; }
  abajo_semillas(x) { this.s.x = Math.max(10, Math.min(90, x)); }
  mueve_semillas(x) { this.s.x = Math.max(10, Math.min(90, x)); }
  /* laberinto */
  ini_laberinto() { const c = CAMINOS[Math.floor(R() * CAMINOS.length)], esp = R() < .5; const p = c.map(([x, y]) => [esp ? 100 - x : x, y]); return { p, w: 8.6 - 1.8 * this.d, x: p[0][0], y: p[0][1] }; }
  abajo_laberinto(x, y) { this.ag = dist(x - this.s.x, y - this.s.y) < 14; if (this.ag) this.of = [this.s.x - x, this.s.y - y]; }
  mueve_laberinto(x, y) { const s = this.s; if (!this.ag) return; x += this.of[0]; y += this.of[1]; const n = Math.ceil(dist(x - s.x, y - s.y) / 1.5) || 1, x0 = s.x, y0 = s.y; for (let k = 1; k <= n; k++) { s.x = x0 + (x - x0) * k / n; s.y = y0 + (y - y0) * k / n; if (alCamino(s.p, s.x, s.y) > s.w - 1.6) return this.acaba(false); const f = s.p.at(-1); if (dist(s.x - f[0], s.y - f[1]) < 6) return this.acaba(true); } }
  arriba_laberinto() { this.ag = false; }
  /* dormir */
  ini_dormir() { return { m: 50, z: az(28, 72), g: 9 - 2.5 * this.d }; }
  paso_dormir(dt) { this.a += dt * (2 + 1.3 * this.d); this.s.m = 50 + 42 * Math.sin(this.a); }
  abajo_dormir() { this.acaba(Math.abs(this.s.m - this.s.z) <= this.s.g); }
}
/** Juega solo: para los animales de relleno y las pruebas. ok: si quiere acertar */
export class Piloto {
  constructor(r, ok) { this.r = r; this.ok = ok; this.e = az(.9, 1.9); this.er = ok ? az(-2, 2) : az(13, 20) * (R() < .5 ? -1 : 1); this.u = 0; }
  paso(dt) {
    const r = this.r, s = r.s, t = r.t; if (s.fin !== null) return; this.e -= dt; const espera = this.e > 0;
    if (r.id === 'croqueta') { if (espera || r.vuelo) return; const x = 50 + 30 * Math.sin(r.a + .42 * (.95 + .75 * r.d)) + this.er; r.abajo(50, 96); r.arriba(50 + (x - 50) * 40 / (96 - BOCA), 56); }
    else if (r.id === 'bano') { if (t < .5) return; if (!r.ul) r.abajo(50, 60); const m = !this.ok && s.m.filter((q) => q[2] > 0).length < 3 ? null : s.m.find((q) => q[2] > 0); this.u += dt * 26; if (m) r.mueve(m[0] + 8 * Math.sin(this.u ), m[1] + 5 * Math.cos(this.u * .7)); }
    else if (r.id === 'pelota') { if (r.v) return; if (!r.p0) r.abajo(24, 82); const T = .6, vx = 56 / T, y = 46 + 17 * Math.sin(r.a + T * (.8 + .7 * r.d)) + this.er * 1.1, vy = (y - 82 - 80 * T * T) / T; const u = lim01(1 - this.e / .9); r.mueve(24 - vx / 4.2 * u, 82 - vy / 4.2 * u); if (!espera) r.arriba(0, 0); }
    else if (r.id === 'agua') { if (!espera && !s.ab) r.abajo(); if (s.ab && s.l >= s.z + (this.ok ? 0 : this.er)) r.arriba(); }
    else if (r.id === 'rueda') { this.u += dt * (this.ok ? 7.4 : 4.1); if (this.u > 1) { this.u -= 1; r.abajo(); } }
    else if (r.id === 'semillas') { const k = s.m.map((q, i) => [q[1], i]).filter((q) => q[0] > -10).sort((a, b) => b[0] - a[0])[0]; if (k) { const q = s.m[k[1]], x = q[0] + (!this.ok && k[1] > 2 ? (q[0] > 50 ? -26 : 26) : 0), v = dt * 95; r.mueve(s.x + Math.max(-v, Math.min(v, x - s.x))); } }
    else if (r.id === 'laberinto') { if (!r.ag) { r.abajo(s.x, s.y); this.i = 1; this.x = s.x; this.y = s.y; } if (t < .6) return; let v = dt * 48; const f = !this.ok && this.i > 3; if (f) { this.x += v * .7; this.y += v * .7; } else while (v > 0 && this.i < s.p.length) { const [a, b] = s.p[this.i], l = dist(a - this.x, b - this.y); if (l <= v) { this.x = a; this.y = b; v -= l; this.i++; } else { this.x += (a - this.x) / l * v; this.y += (b - this.y) / l * v; v = 0; } } r.mueve(this.x - r.of[0], this.y - r.of[1]); }
    else if (r.id === 'dormir') { if (!espera && (this.ok ? Math.abs(s.m - s.z) < 3 : Math.abs(s.m - s.z) > 11 && Math.abs(s.m - s.z) < 22)) r.abajo(); }
  }
}
/** Mezcla dos estados para que en la laptop se vea fluido */
export const mezcla = (a, b, u) => typeof a === 'number' && typeof b === 'number' ? a + (b - a) * u : Array.isArray(a) && Array.isArray(b) && a.length === b.length ? a.map((x, i) => mezcla(x, b[i], u)) : a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a) ? Object.fromEntries(Object.keys(b).map((k) => [k, mezcla(a[k], b[k], u)])) : b;
const im = {}, I = (n) => (im[n] ||= Object.assign(new Image(), { src: `h/${n}.webp` }));
export const IMAGENES = ['h-neutral', 'h-feliz', 'h-triste', 'h-enojado', 'h-dormido', 'h-susto', '1f9fc', '26bd', '1f33b', '1f3e0', '1f330'];
export const precargaRetos = () => Promise.all(IMAGENES.map((n) => { const i = I(n); return i.complete ? 1 : new Promise((ok) => { i.addEventListener('load', ok); i.addEventListener('error', ok); }); }));
/** Dibuja el juego en un lienzo de 100 x 110 */
export function dibujaReto(c, id, s, t) {
  const px = c.canvas.width / W; c.setTransform(px, 0, 0, px, 0, 0); c.clearRect(0, 0, W, H); c.lineCap = c.lineJoin = 'round';
  const img = (n, x, y, h, r = 0, a = 1) => { const i = I(n); if (!i.complete || !i.naturalWidth) return; const w = h * i.naturalWidth / i.naturalHeight; c.save(); c.globalAlpha = a; c.translate(x, y); if (r) c.rotate(r); c.drawImage(i, -w / 2, -h / 2, w, h); c.restore(); };
  const caja = (x, y, w, h, r, f) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); }, circ = (x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }, linea = (l, w, f) => { c.strokeStyle = f; c.lineWidth = w; c.beginPath(); l.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
  const fin = s.fin !== null, ok = s.fin === true, g = (n) => (fin ? (ok ? 'h-feliz' : 'h-triste') : n), sal = ok ? -2.5 * Math.abs(Math.sin(t * 9)) : 0; caja(0, 0, W, H, 3, 'rgba(18,6,58,.8)');
  if (id === 'croqueta') { img(g('h-neutral'), s.x, 38 + sal, 52); if (!(fin && ok)) { const r = 6.5 - 2.6 * s.e, y = s.by; c.save(); c.translate(s.bx, y); c.rotate(s.e * 7); c.fillStyle = '#7a3f12'; c.beginPath(); for (let k = 0; k < 40; k++) { const a = k / 40 * 6.283, q = r * (1 + .06 * Math.cos(a * 5)); c[k ? 'lineTo' : 'moveTo'](q * Math.cos(a), q * Math.sin(a)); } c.fill(); c.fillStyle = '#b8692a'; c.beginPath(); c.arc(-r * .12, -r * .14, r * .78, 0, 7); c.fill(); c.fillStyle = '#7a3f12'; for (const [a, b] of [[-.35, -.3], [.25, -.1], [-.1, .3]]) { c.beginPath(); c.arc(a * r, b * r, r * .13, 0, 7); c.fill(); } c.restore(); if (!s.e && !fin) { const y0 = 80 - 5 * ((t * 1.2) % 1); linea([[46, y0 + 4], [50, y0], [54, y0 + 4]], 1.6, `rgba(255,255,255,${.8 - .8 * ((t * 1.2) % 1)})`); } } }
  if (id === 'bano') { img(g('h-enojado'), 50, 56 + sal, 84); for (const [x, y, v] of s.m) if (v > 0) { c.globalAlpha = .35 + .65 * v; for (const [a, b, r] of [[0, 0, 5.4], [4, 2, 3.4], [-4, 1.5, 3.8], [1, -4, 3.2], [0, 4.4, 3]]) circ(x + a, y + b, r * (.6 + .4 * v), '#5b3a12'); c.globalAlpha = 1; } else for (const [a, b, r] of [[-3, 0, 2.6], [2, -2, 2], [2, 3, 1.6]]) { circ(x + a, y + b, r, 'rgba(255,255,255,.8)'); } if (!fin) img('1f9fc', s.x, s.y, 17); }
  if (id === 'pelota') { img(g('h-neutral'), 17, 60 + sal, 38); const y = s.ay; linea([[92, 104], [92, y - 14]], 2.4, '#ffc928'); c.strokeStyle = '#ff2f92'; c.lineWidth = 2.6; c.beginPath(); c.ellipse(80, y, 3.8, 10.5, 0, Math.PI / 2, Math.PI * 1.5); c.stroke(); linea([[84, y], [92, y]], 2.4, '#ffc928'); if (s.jx < -5 && !fin) { const vx = -s.jx * 4.2, vy = -s.jy * 4.2; for (let k = 1; k < 8; k++) { const q = k * .045; circ(24 + vx * q, 82 + vy * q + 80 * q * q, 1.3, `rgba(255,255,255,${1 - k * .11})`); } linea([[24, 82], [24 + s.jx * .5, 82 + s.jy * .5]], 1.4, 'rgba(255,255,255,.6)'); } img('26bd', s.x + s.jx * .5, s.y + s.jy * .5, 13, s.x * .12); c.strokeStyle = '#ff2f92'; c.lineWidth = 2.6; c.beginPath(); c.ellipse(80, y, 3.8, 10.5, 0, -Math.PI / 2, Math.PI / 2); c.stroke(); }
  if (id === 'agua') { img(g('h-neutral'), 78, 74 + sal, 58); const x0 = 12, w = 40, b = 100, al = 70, y = (v) => b - al * v / 100; caja(x0 - 3, b - al - 3, w + 6, al + 6, 4, 'rgba(255,255,255,.22)'); c.save(); c.beginPath(); c.roundRect(x0, b - al, w, al, 2.5); c.clip(); const l = Math.min(100, s.l); c.fillStyle = '#2aa8ff'; c.beginPath(); c.moveTo(x0, b); for (let k = 0; k <= 20; k++) c.lineTo(x0 + w * k / 20, y(l) + (l > 1 ? .9 * Math.sin(k * .7 + t * 7) : 0)); c.lineTo(x0 + w, b); c.fill(); c.fillStyle = 'rgba(70,230,90,.42)'; c.fillRect(x0, y(s.z + s.g), w, al * s.g * 2 / 100); c.restore(); linea([[x0 - 3, y(s.z + s.g)], [x0 + w + 3, y(s.z + s.g)]], .9, '#5dff6e'); linea([[x0 - 3, y(s.z - s.g)], [x0 + w + 3, y(s.z - s.g)]], .9, '#5dff6e'); caja(26, 10, 12, 9, 2, '#25e6d6'); caja(29, 18, 6, 5, 1, '#13a99c'); if (s.ab && !fin) caja(30.2, 22, 3.6, y(l) - 21, 1.8, '#2aa8ff'); if (l >= 100) for (const k of [-1, 1]) for (let q = 0; q < 3; q++) circ(32 + k * (26 + q * 2), 34 + ((t * 40 + q * 14) % 60), 2, '#2aa8ff'); }
  if (id === 'rueda') { const x = 50, y = 56, r = 36; linea([[24, 104], [50, 56], [76, 104]], 4, '#ff2f92'); c.strokeStyle = '#ffc928'; c.lineWidth = 6; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); for (let k = 0; k < 12; k++) { const a = s.g + k * .5236; linea([[x + (r - 3) * Math.cos(a), y + (r - 3) * Math.sin(a)], [x + (r + 3) * Math.cos(a), y + (r + 3) * Math.sin(a)]], 1.8, '#e07a10'); } img(g('h-neutral'), x, y + 6 + (fin ? sal : -Math.abs(Math.sin(s.g * 6)) * 3), 50, fin ? 0 : .06 + s.p * .0012); caja(8, 99, 84, 7, 3.5, 'rgba(255,255,255,.25)'); caja(8, 99, Math.max(7, 84 * s.p / 100), 7, 3.5, '#5dff6e'); }
  if (id === 'semillas') { for (const [x, y] of s.m) if (y > 0) img('1f330', x, y, 10.5, y * .05); img(g('h-neutral'), s.x, 84 + sal, 30); c.fillStyle = '#25e6d6'; c.beginPath(); c.moveTo(s.x - 14, 96); c.quadraticCurveTo(s.x, 109, s.x + 14, 96); c.fill(); caja(s.x - 15, 94, 30, 3.6, 1.8, '#7ff5ea'); c.fillStyle = '#fff'; c.font = '7px Anton, sans-serif'; c.textAlign = 'left'; c.fillText(`${Math.round(s.c)} de 8`, 5, 18); }
  if (id === 'laberinto') { linea(s.p, s.w * 2 + 3, '#ff2f92'); linea(s.p, s.w * 2, '#efe6ff'); const f = s.p.at(-1); img('1f3e0', f[0], f[1] - 1, 17); img(g('h-feliz'), s.x, s.y - 1 + sal, 16); }
  if (id === 'dormir') { img(fin ? (ok ? 'h-dormido' : 'h-susto') : 'h-neutral', 50, 47, 68, fin ? 0 : .05 * Math.sin(t * 2.4)); caja(6, 91, 88, 11, 5.5, 'rgba(255,255,255,.28)'); caja(s.z - s.g, 91, s.g * 2, 11, 2, '#3ee05a'); caja(s.m - 1.3, 87, 2.6, 19, 1.3, '#fff'); if (ok) { c.fillStyle = '#fff'; c.font = '9px Anton, sans-serif'; c.fillText('Z z', 74, 24 - 3 * Math.sin(t * 2)); } }
  if (!fin && id !== 'semillas') { caja(5, 4, 90, 3.2, 1.6, 'rgba(255,255,255,.25)'); caja(5, 4, Math.max(3.2, 90 * lim01(s.q)), 3.2, 1.6, s.q < .3 ? '#ff2f92' : '#ffc928'); }
}
