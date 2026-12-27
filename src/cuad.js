// Cuadritos locos: cada cuadrito que pisas se pinta de tu color. Unos se caen y otros traen sorpresa.
export const COL = 18, FIL = 10, LA = 1.45, NX = COL * LA / 2, NZ = FIL * LA / 2, DURAN = 60, SORP = ['bomba', 'linea', 'veloz', 'congela'], RESP = 2.2;
const hip = Math.hypot, lim = (v, a, b) => Math.max(a, Math.min(b, v)), R = .45, uno = (l) => l[Math.floor(Math.random() * l.length)];
export class Tablero {
  /** eqs: null si es cada quien por su lado, o [[ids],[ids]] */
  constructor(js, eqs) {
    this.js = js; this.eqs = eqs; this.t = 0; this.ev = []; this.c = Array.from({ length: COL * FIL }, () => ({ d: -1, e: 0, t: 0, s: null })); this.pc = 2.2; this.ps = 1.5; this.q = {}; this.n = eqs ? 2 : js.length; this.pts = Array(this.n).fill(0);
    js.forEach((i, k) => { const a = k / js.length * 6.283 + .3, x = Math.cos(a) * NX * .72, z = Math.sin(a) * NZ * .72; this.q[i] = { i, k, s: eqs ? (eqs[0].includes(i) ? 0 : 1) : k, x, z, a: Math.atan2(-z, -x), vx: 0, vz: 0, jx: 0, jz: 0, mov: 0, len: 0, vel: 0, hie: 0, cae: 0, inm: 0, pin: 0 }; });
  }
  id(x, z) { const a = Math.floor((x + NX) / LA), b = Math.floor((z + NZ) / LA); return a < 0 || b < 0 || a >= COL || b >= FIL ? -1 : b * COL + a; }
  cen(k) { return [(k % COL + .5) * LA - NX, (Math.floor(k / COL) + .5) * LA - NZ]; }
  mueve(i, x, z) { const q = this.q[i], n = hip(x, z); if (!q || !Number.isFinite(n)) return; q.jx = n > 1 ? x / n : x; q.jz = n > 1 ? z / n : z; }
  pinta(k, s) { const c = this.c[k]; if (!c || c.e === 2 || c.d === s) return false; if (c.d >= 0) this.pts[c.d]--; c.d = s; this.pts[s]++; return true; }
  usa(q, k) {
    const c = this.c[k], s = c.s; c.s = null; const a = k % COL, b = Math.floor(k / COL); if (s === 'bomba') for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) { if (Math.abs(x) + Math.abs(y) < 4 && a + x >= 0 && a + x < COL && b + y >= 0 && b + y < FIL) this.pinta((b + y) * COL + a + x, q.s); } else if (s === 'linea') { for (let x = 0; x < COL; x++) this.pinta(b * COL + x, q.s); for (let y = 0; y < FIL; y++) this.pinta(y * COL + a, q.s); } else if (s === 'veloz') q.vel = 4; else for (const i of this.js) { const o = this.q[i]; if (o.s !== q.s && !(o.cae > 0)) o.hie = 2; } this.ev.push({ t: s, i: q.i, k });
  }
  /** Un montoncito tiembla y se cae */
  tira() { const n = 2 + Math.floor(Math.random() * 4); if (this.c.filter((c) => c.e).length > COL * FIL * .16) return; let k = Math.floor(Math.random() * COL * FIL); for (let i = 0; i < n; i++) { const c = this.c[k]; if (!c.e) { c.e = 1; c.t = 1.4 + i * .08; } const a = k % COL, b = Math.floor(k / COL), l = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([x, y]) => [a + x, b + y]).filter(([x, y]) => x >= 0 && y >= 0 && x < COL && y < FIL); const [x, y] = uno(l); k = y * COL + x; } this.ev.push({ t: 'tiembla' }); }
  paso(dt) {
    this.t += dt; if ((this.pc -= dt) < 0) { this.pc = lim(2.1 - this.t / 60, 1.1, 2.1) * (.7 + Math.random() * .6); this.tira(); } if ((this.ps -= dt) < 0) { this.ps = 2.4 + Math.random() * 2; if (this.c.filter((c) => c.s).length < 2 + Math.floor(this.js.length / 3)) { const l = this.c.map((c, k) => k).filter((k) => !this.c[k].e && !this.c[k].s && this.js.every((i) => { const [x, z] = this.cen(k); return hip(this.q[i].x - x, this.q[i].z - z) > 3; })); if (l.length) this.c[uno(l)].s = uno(SORP); } }
    this.c.forEach((c, k) => { if (!c.e) return; c.t -= dt; if (c.t > 0) return; if (c.e === 1) { if (c.d >= 0) this.pts[c.d]--; c.d = -1; c.s = null; c.e = 2; c.t = 4.5; } else c.e = 0; });
    const Q = this.js.map((i) => this.q[i]);
    for (const q of Q) {
      if (q.cae > 0) { q.cae -= dt; if (q.cae <= 0) { const l = this.c.map((c, k) => k).filter((k) => !this.c[k].e); const [x, z] = this.cen(uno(l)); Object.assign(q, { x, z, cae: 0, inm: 1.6, vx: 0, vz: 0, hie: 0 }); this.ev.push({ t: 'nace', i: q.i }); } continue; }
      for (const k of ['len', 'vel', 'hie', 'inm']) q[k] = Math.max(0, q[k] - dt); const v = q.hie > 0 ? 0 : 4.9 * (q.vel > 0 ? 1.55 : q.len > 0 ? .55 : 1), m = Math.min(1, 12 * dt); q.vx += (q.jx * v - q.vx) * m; q.vz += (q.jz * v - q.vz) * m; if (q.hie > 0) q.vx = q.vz = 0; q.x += q.vx * dt; q.z += q.vz * dt; q.mov = hip(q.vx, q.vz); if (hip(q.jx, q.jz) > .2 && !(q.hie > 0)) { const d = Math.atan2(q.jz, q.jx) - q.a; q.a += Math.atan2(Math.sin(d), Math.cos(d)) * Math.min(1, dt * 14); }
    }
    for (let a = 0; a < Q.length; a++) for (let b = a + 1; b < Q.length; b++) { const p = Q[a], q = Q[b], x = q.x - p.x, z = q.z - p.z, d = hip(x, z) || .01; if (!p.cae && !q.cae && d < R * 2) { const s = (R * 2 - d) / 2; p.x -= x / d * s; p.z -= z / d * s; q.x += x / d * s; q.z += z / d * s; } }
    for (const q of Q) { if (q.cae > 0) continue; q.x = lim(q.x, -NX + .3, NX - .3); q.z = lim(q.z, -NZ + .3, NZ - .3); const k = this.id(q.x, q.z), c = this.c[k]; if (c.e === 2) { if (!(q.inm > 0)) { q.cae = RESP; q.vx = q.vz = 0; this.ev.push({ t: 'cae', i: q.i }); } continue; } const an = c.d; if (this.pinta(k, q.s)) { q.pin++; if (an >= 0) q.len = .42; this.ev.push({ t: 'pinta', i: q.i }); } if (c.s) this.usa(q, k); }
  }
  /** Lugares de los colores, de más a menos */
  get orden() { return [...this.pts.keys()].sort((a, b) => this.pts[b] - this.pts[a]); }
}
/** Bot. Va a cuadritos cercanos, a veces se distrae y a veces no ve los que tiemblan */
export class PilotoC {
  constructor(c, i) { this.c = c; this.i = i; this.t = 0; this.o = null; this.des = 0; this.f = .62 + Math.random() * .16; }
  paso(dt) {
    if ((this.t -= dt) > 0) return; const s = .1 + Math.random() * .12; this.t = s; const c = this.c, q = c.q[this.i]; if (q.cae > 0) { this.o = null; return; } if ((this.des -= s) > 0) return c.mueve(this.i, 0, 0);
    if (this.o !== null) { const o = c.c[this.o]; if (o.d === q.s || o.e === 2 || (o.e === 1 && Math.random() < .3)) this.o = null; }
    if (this.o === null) { if (Math.random() < .06) this.des = .3 + Math.random() * .7; let m = 1e9; for (let k = 0; k < c.c.length; k++) { const o = c.c[k]; if (o.e || (o.d === q.s && !o.s)) continue; const [x, z] = c.cen(k), d = hip(x - q.x, z - q.z), g = Math.abs(Math.atan2(Math.sin(Math.atan2(z - q.z, x - q.x) - q.a), Math.cos(Math.atan2(z - q.z, x - q.x) - q.a))), v = d + g * .5 + (o.d >= 0 ? 1.1 : 0) - (o.s ? 3 : 0) + Math.random() * 1.8; if (v < m) { m = v; this.o = k; } } }
    if (this.o === null) return c.mueve(this.i, 0, 0); let [x, z] = c.cen(this.o); x -= q.x; z -= q.z; const d = hip(x, z) || 1; x /= d; z /= d; const k = c.id(q.x + x * 1.1, q.z + z * 1.1); if (k >= 0 && c.c[k].e === 2 && Math.random() < .9) { const g = Math.random() < .5 ? 1 : -1; [x, z] = [-z * g, x * g]; this.t = .22; } c.mueve(this.i, x * this.f, z * this.f);
  }
}
