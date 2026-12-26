// Dibuja con la mano. Gestos, goma y trazos sin pantalla. La hoja mide 1600 x 900.
export const AW = 1600, AH = 900;
const d = (a, b, ar) => Math.hypot((a.x - b.x) * ar, a.y - b.y);
/** Qué hace la mano: un dedo pinta, el puño borra y cualquier otra cosa (mano abierta) nada más se mueve */
export function gesto(m, ar) {
  if (!m || m.length < 21) return null; const w = m[0], palma = d(w, m[9], ar) || 1e-6, [f, ...o] = [8, 12, 16, 20].map((t) => d(w, m[t], ar) / palma), max = Math.max(...o), x = (i) => (1 - m[i].x) * AW, y = (i) => m[i].y * AH;
  const cx = (x(0) + x(5) + x(9) + x(17)) / 4, cy = (y(0) + y(5) + y(9) + y(17)) / 4, px = cx, py = cy; if (f > 1.45 && f > max * 1.27) return { g: 'pinta', x: x(8), y: y(8), r: 0, palma, px, py }; if (Math.max(f, max) < 1.45) return { g: 'borra', x: (cx + x(9)) / 2, y: (cy + y(9)) / 2, r: Math.max(45, Math.min(170, palma * AH * .85)), palma, px, py }; return { g: 'mueve', x: x(8), y: y(8), r: 0, palma, px, py };
}
/** Quita el temblor: lento es suave y rápido casi no se atrasa */
export class Suave { constructor(min = 1.6, b = .006) { this.min = min; this.b = b; this.v = null; } pon(x, y, t) { if (!this.v || t - this.v.t > .4) { this.v = { x, y, dx: 0, dy: 0, t }; return [x, y]; } const v = this.v, dt = Math.max(.005, t - v.t), al = (c) => 1 / (1 + 1 / (6.2832 * c * dt)), q = al(1); v.dx += ((x - v.x) / dt - v.dx) * q; v.dy += ((y - v.y) / dt - v.dy) * q; const a = al(this.min + this.b * Math.hypot(v.dx, v.dy)); v.x += (x - v.x) * a; v.y += (y - v.y) * a; v.t = t; return [v.x, v.y]; } }
/** La hoja: une puntos en trazos y borra solo donde pasa el puño */
export class Hoja {
  constructor() { this.tr = []; this.g = null; this.ve = null; this.n = 0; this.s = new Suave(); this.col = '#1a1033'; this.p = null; this.falta = 0; this.mov = 0; }
  /** Un vistazo de la cámara. Hace falta ver el mismo gesto dos veces para cambiar, así un cuadro raro no raya */
  mira(q, t, pinta = true) {
    if (!q) { if (++this.falta > 5) { this.g = null; this.p = null; this.ab = null; } return; } this.falta = 0; if (q.g === this.ve) this.n++; else { this.ve = q.g; this.n = 1; } const an = this.g; if (this.n >= (q.g === 'borra' ? 3 : 2) || !this.g) this.g = q.g; if (an !== this.g) { this.ab = null; if (this.g === 'borra' || an === 'borra') this.s.v = null; }
    if (this.g !== q.g) { if (this.g === 'pinta') this.ab = this.ab || null; return; } const [x, y] = this.s.pon(q.x, q.y, t); const de = this.p; this.p = { x, y, r: q.r }; if (!pinta) { this.ab = null; return; }
    if (this.g === 'pinta') { if (!this.ab || this.ab[0] !== this.col) { this.ab = [this.col, 15, [x, y]]; this.tr.push(this.ab); } else { const l = this.ab[2], a = l[l.length - 2], b = l[l.length - 1], e = Math.hypot(x - a, y - b); if (e > 420) { this.ab = null; return; } if (e > 4) { const k = Math.ceil(e / 16); for (let i = 1; i <= k; i++) l.push(a + (x - a) * i / k, b + (y - b) * i / k); this.mov++; } } }
    if (this.g === 'borra') this.goma(de || this.p, this.p, q.r);
  }
  goma(a, b, r) { const k = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / (r * .6))), c = Array.from({ length: k + 1 }, (_, i) => [a.x + (b.x - a.x) * i / k, a.y + (b.y - a.y) * i / k]), n = []; let q = false; for (const t of this.tr) { let l = []; const corta = () => { if (l.length > 3 || (l.length && l.length === t[2].length)) n.push([t[0], t[1], l]); l = []; }; for (let i = 0; i < t[2].length; i += 2) { if (c.some((p) => Math.hypot(p[0] - t[2][i], p[1] - t[2][i + 1]) < r)) { q = true; corta(); } else l.push(t[2][i], t[2][i + 1]); } corta(); } if (q) this.tr = n; return q; }
  listo() { return this.tr.filter((t) => t[2].length > 5); }
}
/** Con dos manos en la cámara escoge la que dibuja: sigue la misma, y cambia solo si la otra levanta el dedo. La que sostiene el celular no estorba */
export class Elige {
  constructor() { this.p = null; this.n = 0; this.f = 0; }
  de(l, t = this.t0 = (this.t0 || 0) + .033) {
    l = l.filter(Boolean); if (!l.length) { if (++this.f > 12) this.p = null; return null; } const alta = (o) => [...o].sort((a, b) => a.py - b.py)[0], ded = l.filter((q) => q.g === 'pinta'); let q;
    if (!this.p) q = alta(ded.length ? ded : l); else { const c = [...l].sort((a, b) => this.lejos(a) - this.lejos(b))[0], cer = this.lejos(c) < 330 + this.f * 40, otra = ded.find((x) => x !== c); if (!cer) { if (++this.f < 8 && !ded.length) return null; q = alta(ded.length ? ded : l); this.n = 0; } else if (otra && c.g !== 'pinta' && (++this.n >= 3 || (this.n === 1 ? ((this.td = t), false) : t - this.td > .15))) { q = otra; this.n = 0; } else { if (!otra || c.g === 'pinta') this.n = 0; q = c; } }
    this.f = 0; this.p = q; return q;
  }
  lejos(q) { return Math.hypot(q.px - this.p.px, q.py - this.p.py); }
}
