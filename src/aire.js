// Dibuja con la mano. Gestos, goma y trazos sin pantalla. La hoja mide 1600 x 900.
export const AW = 1600, AH = 900;
const d = (a, b, ar) => Math.hypot((a.x - b.x) * ar, a.y - b.y);
const d3 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
/** Qué hace la mano: abierta completa pinta, el índice borra (aunque apunte a la cámara) y cualquier otra nada más se mueve.
 *  m: puntos en la imagen; w: los mismos en 3D y en metros, que no cambian con el ángulo; an: el gesto de antes, para que no parpadee */
export function gesto(m, w, ar, an) {
  if (!m || m.length < 21) return null; w = w?.length > 20 ? w : m.map((q) => ({ x: q.x * ar * .3, y: q.y * .3, z: (q.z || 0) * ar * .3 })); const b = [5, 9, 13, 17].map((k) => d3(w[k + 3], w[0]) / (d3(w[k], w[0]) || 1e-6)), h = [5, 9, 13, 17].map((k) => (w[k].z - w[k + 3].z) * 100), pul = d3(w[4], w[17]) / (d3(w[0], w[9]) || 1e-6), min = Math.min(...b), pro = (b[0] + b[1] + b[2] + b[3]) / 4;
  const x = (i) => (1 - m[i].x) * AW, y = (i) => m[i].y * AH, px = (x(0) + x(5) + x(9) + x(17)) / 4, py = (y(0) + y(5) + y(9) + y(17)) / 4, tam = Math.max(d(m[0], m[9], ar), d(m[5], m[17], ar) * 1.3) * AH, o = { px, py, tam }, ab = an === 'pinta', in1 = an === 'borra';
  if (min > (ab ? 1.36 : 1.5) && pro > (ab ? 1.48 : 1.6) && pul > (ab ? .74 : .86)) return { ...o, g: 'pinta', x: px, y: py, r: 0 };
  const A = b[0] - (b[1] + b[2] + b[3]) / 3, Z = h[0] - (h[1] + h[2] + h[3]) / 3, f = in1 ? .1 : 0, otros = Math.max(b[2], b[3]);
  if (b[0] > 1.1 - f && ((b[0] > b[1] + .04 - f && otros < 1.45 + f && A > .22 - f) || (Z > 1.4 - f * 6 && otros < 1.2 + f && b[1] < 1.48))) return { ...o, g: 'borra', x: x(8), y: y(8), r: Math.max(48, Math.min(120, tam * .5)) };
  return { ...o, g: 'mueve', x: px, y: py, r: 0 };
}
/** Quita el temblor: lento es suave y rápido casi no se atrasa */
export class Suave { constructor(min = 1.6, b = .006) { this.min = min; this.b = b; this.v = null; } pon(x, y, t) { if (!this.v || t - this.v.t > .4) { this.v = { x, y, dx: 0, dy: 0, t }; return [x, y]; } const v = this.v, dt = Math.max(.005, t - v.t), al = (c) => 1 / (1 + 1 / (6.2832 * c * dt)), q = al(1); v.dx += ((x - v.x) / dt - v.dx) * q; v.dy += ((y - v.y) / dt - v.dy) * q; const a = al(this.min + this.b * Math.hypot(v.dx, v.dy)); v.x += (x - v.x) * a; v.y += (y - v.y) * a; v.t = t; return [v.x, v.y]; } }
/** La hoja: une puntos en trazos y borra solo donde pasa el índice */
export class Hoja {
  constructor() { this.tr = []; this.g = null; this.ve = null; this.n = 0; this.s = new Suave(); this.col = '#1a1033'; this.p = null; this.falta = 0; this.mov = 0; }
  /** Un vistazo de la cámara. Hace falta ver el mismo gesto dos veces para cambiar, así un cuadro raro no raya */
  mira(q, t, pinta = true) {
    if (!q) { if (++this.falta > 5) { this.g = null; this.p = null; this.ab = null; } return; } this.falta = 0; if (q.g === this.ve) this.n++; else { this.ve = q.g; this.n = 1; } const an = this.g; if (this.n >= (q.g === 'mueve' ? 2 : 3) || !this.g) this.g = q.g; if (an !== this.g) { this.ab = null; this.p = null; if (this.g === 'borra' || an === 'borra') this.s.v = null; }
    if (this.g !== q.g) { if (this.g === 'pinta') this.ab = this.ab || null; return; } const [x, y] = this.s.pon(q.x, q.y, t); const de = this.p; this.p = { x, y, r: q.r }; if (!pinta) { this.ab = null; return; }
    if (this.g === 'pinta') { if (!this.ab || this.ab[0] !== this.col) { this.ab = [this.col, 15, [x, y]]; this.tr.push(this.ab); } else { const l = this.ab[2], a = l[l.length - 2], b = l[l.length - 1], e = Math.hypot(x - a, y - b); if (e > 420) { this.ab = null; return; } if (e > 4) { const k = Math.ceil(e / 16); for (let i = 1; i <= k; i++) l.push(a + (x - a) * i / k, b + (y - b) * i / k); this.mov++; } } }
    if (this.g === 'borra') this.goma(de || this.p, this.p, q.r);
  }
  goma(a, b, r) { const k = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / (r * .6))), c = Array.from({ length: k + 1 }, (_, i) => [a.x + (b.x - a.x) * i / k, a.y + (b.y - a.y) * i / k]), n = []; let q = false; for (const t of this.tr) { let l = []; const corta = () => { if (l.length > 3 || (l.length && l.length === t[2].length)) n.push([t[0], t[1], l]); l = []; }; for (let i = 0; i < t[2].length; i += 2) { if (c.some((p) => Math.hypot(p[0] - t[2][i], p[1] - t[2][i + 1]) < r)) { q = true; corta(); } else l.push(t[2][i], t[2][i + 1]); } corta(); } if (q) this.tr = n; return q; }
  listo() { return this.tr.filter((t) => t[2].length > 5); }
}
/** Con dos manos en la cámara escoge la que dibuja: empieza con la más alta que esté abierta o apuntando y la sigue. Cambia solo si la otra está más arriba y hace algo mientras esta no hace nada o está quieta */
export class Elige {
  constructor() { this.p = null; this.n = 0; this.f = 0; }
  de(l, t = this.t0 = (this.t0 || 0) + .033) {
    l = l.filter(Boolean); if (!l.length) { if (++this.f > 12) this.p = null; return null; } const alta = (o) => [...o].sort((a, b) => a.py - b.py)[0], hace = l.filter((q) => q.g !== 'mueve'), ini = () => alta(hace.length ? hace : l); let q;
    if (!this.p) { q = ini(); this.q0 = q; this.tq = t; } else { const c = [...l].sort((a, b) => this.lejos(a) - this.lejos(b))[0], cer = this.lejos(c) < 330 + this.f * 40, otra = (c.g === 'mueve' || t - this.tq > .6) && hace.find((x) => x !== c && x.py < c.py - 60); if (!cer) { if (++this.f < 8) return null; q = ini(); this.n = 0; } else if (otra && (++this.n >= 3 || (this.n === 1 ? ((this.td = t), false) : t - this.td > .15))) { q = otra; this.n = 0; } else { if (!otra) this.n = 0; q = c; } }
    this.f = 0; this.p = q; if (Math.hypot(q.px - this.q0.px, q.py - this.q0.py) > 25) { this.q0 = q; this.tq = t; } return q;
  }
  lejos(q) { return Math.hypot(q.px - this.p.px, q.py - this.p.py); }
}
