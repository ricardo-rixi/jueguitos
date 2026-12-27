// Paintball rebotón: bolas de pintura que rebotan. Una vida, corazones para juntar más, y la cancha se encoge.
export const NX = 14, NZ = 7.8, DURAN = 120, CAJAS = ['triple', 'escudo', 'veloz', 'gigante'], VMAX = 5, R = .45;
const hip = Math.hypot, lim = (v, a, b) => Math.max(a, Math.min(b, v)), uno = (l) => l[Math.floor(Math.random() * l.length)], dang = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b)), INI = 8, FIN = 65;
const MAPAS = [[[0, 0, 1.5, .45], [-6.5, -3, .4, 1.7], [-6.5, 3.6, 1.6, .4], [-3.2, 5.3, .5, .5], [-2.8, -4.6, 1.5, .4], [-10, 0, .5, .5]], [[0, 0, .45, 1.8], [-5, 0, 1.7, .4], [-8.8, -4.2, .4, 1.4], [-8.8, 4.2, .4, 1.4], [-3.2, -4.8, .55, .55], [-3.2, 4.8, .55, .55]], [[0, 0, .75, .75], [-4.6, -2.7, 1.5, .4], [-4.6, 2.7, .4, 1.4], [-9.4, 1.6, 1.4, .4], [-8, -5, .5, .5], [-1, 5.4, 1.4, .4]]];
export class Cancha {
  constructor(js, eqs, mapa) {
    this.js = js; this.eqs = eqs; this.t = 0; this.ev = []; this.viv = [...js]; this.sal = []; this.bol = []; this.cor = []; this.caj = []; this.nb = 0; this.no = 0; this.pc = 3; this.pj = 2.5; this.man = []; this.q = {}; this.bx = NX; this.bz = NZ;
    this.par = []; for (const [x, z, w, h] of mapa ?? uno(MAPAS)) { this.par.push({ x, z, w, h }); if (x || z) this.par.push({ x: -x, z: -z, w, h }); } js.forEach((i, k) => { let a = k / js.length * 6.283 + .35, s = k; if (eqs) { s = eqs[0].includes(i) ? 0 : 1; const l = eqs[s], n = l.indexOf(i); this.q[i] = this.nuevo(i, k, s, (s ? 1 : -1) * (NX - 1.4), (n - (l.length - 1) / 2) * 2.6, s ? Math.PI : 0); return; } const x = Math.cos(a) * (NX - 1.6), z = Math.sin(a) * (NZ - 1.3); this.q[i] = this.nuevo(i, k, s, x, z, Math.atan2(-z, -x)); }); for (const i of js) this.saca(this.q[i], R);
  }
  nuevo(i, k, s, x, z, a) { return { i, k, s, x, z, a, vx: 0, vz: 0, jx: 0, jz: 0, mov: 0, ap: false, vid: 1, cd: .5, inm: 0, triple: 0, escudo: 0, veloz: 0, gigante: 0, da: 0, pum: 0 }; }
  vive(i) { return this.viv.includes(i); }
  mueve(i, x, z, c) { const q = this.q[i], n = hip(x, z); if (!q || !Number.isFinite(n)) return; q.jx = n > 1 ? x / n : x; q.jz = n > 1 ? z / n : z; q.ap = !!c; }
  dentro(x, z, r) { return this.par.some((p) => Math.abs(x - p.x) < p.w + r && Math.abs(z - p.z) < p.h + r); }
  saca(o, r) { for (const p of this.par) { const x = o.x - p.x, z = o.z - p.z, a = p.w + r - Math.abs(x), b = p.h + r - Math.abs(z); if (a > 0 && b > 0) { if (a < b) o.x += a * (x < 0 ? -1 : 1); else o.z += b * (z < 0 ? -1 : 1); } } o.x = lim(o.x, -this.bx + r, this.bx - r); o.z = lim(o.z, -this.bz + r, this.bz - r); }
  ve(x, z, u, w) { const d = hip(u - x, w - z), n = Math.ceil(d / .3); for (let k = 1; k < n; k++) if (this.dentro(x + (u - x) * k / n, z + (w - z) * k / n, .15)) return false; return true; }
  enem(q) { return this.viv.map((i) => this.q[i]).filter((o) => o.s !== q.s); }
  dispara(i, ayuda = true) {
    const q = this.q[i]; if (!this.vive(i) || q.cd > 0) return false; q.cd = .55; let a = q.a; if (ayuda) { const l = this.enem(q).map((o) => [Math.abs(dang(Math.atan2(o.z - q.z, o.x - q.x), a)), o]).filter(([d, o]) => d < .3 && this.ve(q.x, q.z, o.x, o.z)).sort((x, y) => x[0] - y[0])[0]; if (l) a = Math.atan2(l[1].z - q.z, l[1].x - q.x); }
    const g = q.gigante > 0, r = g ? .46 : .22; for (const d of q.triple > 0 ? [-.24, 0, .24] : [0]) { let x = q.x + Math.cos(a + d) * .5, z = q.z + Math.sin(a + d) * .5; if (this.dentro(x, z, r)) { x = q.x; z = q.z; } this.bol.push({ id: ++this.nb, i, s: q.s, x, z, vx: Math.cos(a + d) * 8.6, vz: Math.sin(a + d) * 8.6, r, b: g ? 6 : 4, t: 0 }); } q.pum = .15; this.ev.push({ t: 'tiro', i }); return true;
  }
  libre() { for (let k = 0; k < 60; k++) { const x = (Math.random() * 2 - 1) * (this.bx - 1), z = (Math.random() * 2 - 1) * (this.bz - 1); if (!this.dentro(x, z, .7) && this.viv.every((i) => hip(this.q[i].x - x, this.q[i].z - z) > 1.8)) return { id: ++this.no, x, z, t: 0 }; } return null; }
  pega(q, b) {
    this.man.push({ x: q.x, z: q.z, i: b.i, k: Math.random(), g: 1 }); if (q.escudo > 0) { q.escudo = 0; q.inm = .7; this.ev.push({ t: 'escudazo', i: q.i }); return; } q.vid--; const o = this.q[b.i]; o.da++; if (q.vid > 0) { q.inm = 1.6; this.ev.push({ t: 'dano', i: q.i, x: b.i }); return; }
    this.viv.splice(this.viv.indexOf(q.i), 1); this.sal.push(q.i); this.ev.push({ t: 'fuera', i: q.i, x: b.i });
  }
  paso(dt) {
    this.t += dt; const e = lim((this.t - INI) / (FIN - INI), 0, 1), bx = NX - e * (NX - 5.2), bz = NZ - e * (NZ - 3.4); if (bx < this.bx) { this.bx = bx; this.bz = bz; this.par = this.par.filter((p) => { const f = Math.abs(p.x) + p.w * .4 < bx && Math.abs(p.z) + p.h * .4 < bz; if (!f) this.ev.push({ t: 'pared', x: p.x, z: p.z }); return f; }); for (const l of [this.cor, this.caj]) for (const o of l) { o.x = lim(o.x, -bx + .6, bx - .6); o.z = lim(o.z, -bz + .6, bz - .6); } }
    if ((this.pc -= dt) < 0) { this.pc = 5.5 + Math.random() * 4; if (this.cor.length < 2 && this.t < 80) { const o = this.libre(); if (o) { this.cor.push(o); this.ev.push({ t: 'sale' }); } } } if ((this.pj -= dt) < 0) { this.pj = 4 + Math.random() * 3; if (this.caj.length < 3) { const o = this.libre(); if (o) this.caj.push(o); } }
    const Q = this.viv.map((i) => this.q[i]); for (const q of Q) {
      for (const k of ['cd', 'inm', 'triple', 'escudo', 'veloz', 'gigante', 'pum']) q[k] = Math.max(0, q[k] - dt); const v = q.veloz > 0 ? 6.6 : 4.3, m = Math.min(1, 12 * dt); q.vx += (q.jx * v - q.vx) * m; q.vz += (q.jz * v - q.vz) * m; q.x += q.vx * dt; q.z += q.vz * dt; q.mov = hip(q.vx, q.vz); if (hip(q.jx, q.jz) > .2) q.a += dang(Math.atan2(q.jz, q.jx), q.a) * Math.min(1, dt * 15); if (q.ap) this.dispara(q.i); }
    for (let a = 0; a < Q.length; a++) for (let b = a + 1; b < Q.length; b++) { const p = Q[a], q = Q[b], x = q.x - p.x, z = q.z - p.z, d = hip(x, z) || .01; if (d < R * 2) { const s = (R * 2 - d) / 2; p.x -= x / d * s; p.z -= z / d * s; q.x += x / d * s; q.z += z / d * s; } }
    for (const q of Q) { this.saca(q, R); this.saca(q, R); const h = this.cor.findIndex((o) => hip(o.x - q.x, o.z - q.z) < .85); if (h >= 0 && q.vid < VMAX) { this.cor.splice(h, 1); q.vid++; this.ev.push({ t: 'vida', i: q.i }); } const j = this.caj.findIndex((o) => hip(o.x - q.x, o.z - q.z) < .85); if (j >= 0) { this.caj.splice(j, 1); const p = uno(CAJAS); q[p] = p === 'escudo' ? 15 : 7; this.ev.push({ t: 'caja', i: q.i, p }); } }
    for (const o of [...this.cor, ...this.caj]) o.t += dt;
    this.bol = this.bol.filter((b) => { b.t += dt; if (b.t > 3.6) { this.plaf(b); return false; } for (let n = 0; n < 2; n++) { const h = dt / 2; for (const [k, v, l] of [['x', 'vx', 'bx'], ['z', 'vz', 'bz']]) { const a = b[k]; b[k] += b[v] * h; if (Math.abs(b[k]) > this[l] - b.r || this.dentro(b.x, b.z, b.r)) { b[k] = lim(a, -this[l] + b.r, this[l] - b.r); b[v] *= -1; this.man.push({ x: b.x, z: b.z, i: b.i, k: Math.random(), g: .5 }); if (--b.b < 0) { this.plaf(b); return false; } this.ev.push({ t: 'bota' }); } }
        for (const q of Q) if (this.vive(q.i) && q.s !== b.s && !(q.inm > 0) && hip(q.x - b.x, q.z - b.z) < R + b.r) { this.pega(q, b); return false; } } return true; }); if (this.man.length > 110) this.man.splice(0, this.man.length - 110);
  }
  plaf(b) { this.man.push({ x: b.x, z: b.z, i: b.i, k: Math.random(), g: .8 }); }
  /** Queda uno, o un solo equipo */
  get listo() { return new Set(this.viv.map((i) => this.q[i].s)).size <= 1; }
  /** Lados que van ganando: más vidas y luego más pintados */
  gana() { const s = [...new Set(this.js.map((i) => this.q[i].s))], n = (k) => this.js.reduce((a, i) => a + (this.q[i].s === k ? (this.vive(i) ? this.q[i].vid * 100 : 0) + this.q[i].da : 0), 0), m = Math.max(...s.map(n)); return s.filter((k) => n(k) === m); }
  get rank() { return [...[...this.viv].sort((a, b) => this.q[b].vid - this.q[a].vid || this.q[b].da - this.q[a].da), ...[...this.sal].reverse()]; }
}
/** Bot. Apunta regular y a veces se le olvida disparar */
export class PilotoT {
  constructor(c, i) { this.c = c; this.i = i; this.t = 0; this.x = 0; this.z = 0; this.g = 0; this.dis = 3.5 + Math.random() * 3; }
  paso(dt) {
    const c = this.c, q = c.q[this.i]; if (!c.vive(this.i)) return; this.dis -= dt; if ((this.t -= dt) > 0) return; this.t = .12 + Math.random() * .16; const D = (o) => hip(o.x - q.x, o.z - q.z), en = c.enem(q).sort((a, b) => D(a) - D(b))[0]; let x = 0, z = 0; const co = [...c.cor, ...c.caj].filter((o) => D(o) < 7).sort((a, b) => D(a) - D(b))[0], v = en && c.ve(q.x, q.z, en.x, en.z); if (this.g <= 0) { this.g = 1 + Math.random() * 1.6; this.l = Math.random() < .5 ? 1 : -1; } this.g -= this.t;
    const b = c.bol.find((b) => b.s !== q.s && D(b) < 2.6 && (q.x - b.x) * b.vx + (q.z - b.z) * b.vz > 0); if (b && Math.random() < .75) { x = -b.vz * this.l; z = b.vx * this.l; } else if (co) { x = co.x - q.x; z = co.z - q.z; } else if (en) { const d = D(en), X = (en.x - q.x) / d, Z = (en.z - q.z) / d, f = !v || d > 6 ? 1 : d < 3.2 ? -1 : 0; x = X * f - Z * this.l * .8; z = Z * f + X * this.l * .8; }
    const n = hip(x, z) || 1; x /= n; z /= n; for (let k = 0; k < 6 && (c.dentro(q.x + x * .9, q.z + z * .9, R) || Math.abs(q.x + x * .9) > c.bx - .3 || Math.abs(q.z + z * .9) > c.bz - .3); k++) { const a = Math.atan2(z, x) + this.l * .6; x = Math.cos(a); z = Math.sin(a); }
    if (en && this.dis < 0 && (v ? D(en) < 9 : Math.random() < .04)) { this.dis = 2 + Math.random() * 3; q.a = Math.atan2(en.z - q.z, en.x - q.x) + (Math.random() - .5) * 1.7; c.dispara(this.i, false); } c.mueve(this.i, x * .72, z * .72, false);
  }
}
