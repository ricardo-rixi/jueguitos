// No despiertes al monstruo: le roban dulces de puntitas. Correr, pisar juguetes o hacer ruido de verdad lo despierta.
export const NX = 14, NZ = 7.7, DURAN = 100, PX = -12.4, PR = 2, MX = 8.6, MR = 1.9, CARGA = 5, VISTA = 1.15, R = .42;
const hip = Math.hypot, lim = (v, a, b) => Math.max(a, Math.min(b, v)), uno = (l) => l[Math.floor(Math.random() * l.length)], dang = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b)), az = (a) => (Math.random() * 2 - 1) * a;
export const MUEB = [{ x: -7.4, z: -4, w: 1.6, h: .7, t: 'sofa' }, { x: -7, z: 3.8, w: .75, h: 1.5, t: 'cama' }, { x: -3.4, z: -.3, w: .7, h: 1.4, t: 'caja' }, { x: -1.6, z: -5.6, w: 1.5, h: .6, t: 'libro' }, { x: -.4, z: 5, w: 1.5, h: .65, t: 'sofa' }, { x: 2.6, z: -2.8, w: .7, h: 1.3, t: 'caja' }, { x: 2.7, z: 2.6, w: .7, h: 1.3, t: 'libro' }, { x: 7, z: -6.3, w: 1.5, h: .55, t: 'cama' }, { x: 7.4, z: 6.3, w: 1.5, h: .55, t: 'caja' }];
export class Cuarto {
  constructor(js) {
    this.js = js; this.t = 0; this.ev = []; this.rui = 0; this.est = 'duerme'; this.te = 0; this.a = Math.PI; this.dir = 1; this.par = MUEB; this.dul = []; this.jug = []; this.nd = 0; this.q = {}; this.veces = 0; this.cul = null;
    js.forEach((i, k) => { this.q[i] = { i, k, x: PX + (k % 2) * .9, z: (k - (js.length - 1) / 2) * .95, a: 0, vx: 0, vz: 0, jx: 0, jz: 0, mov: 0, mic: 0, car: 0, pts: 0, vis: 0, sus: 0, rui: 0, f: 0 }; }); for (let k = 0; k < 10 + js.length; k++) this.dulce(k < 2); for (let k = 0; k < 7; k++) this.jug.push(this.juguete(k));
  }
  dentro(x, z, r) { return this.par.some((p) => Math.abs(x - p.x) < p.w + r && Math.abs(z - p.z) < p.h + r); }
  dulce(oro = Math.random() < .14) { for (let n = 0; n < 60; n++) { const a = az(3.14), d = oro ? MR + .7 : MR + 1 + Math.random() * 4.2, x = MX + Math.cos(a) * d, z = Math.sin(a) * d; if (Math.abs(x) < NX - .6 && Math.abs(z) < NZ - .6 && !this.dentro(x, z, .5)) { this.dul.push({ id: ++this.nd, x, z, v: oro ? 3 : 1, t: 0 }); return; } } }
  juguete(k) { for (;;) { const x = -9 + Math.random() * 20, z = az(NZ - .8); if (!this.dentro(x, z, .5) && hip(x - MX, z) > MR + .5) return { id: k, x, z, t: 0 }; } }
  mueve(i, x, z, mic = 0) { const q = this.q[i], n = hip(x, z); if (!q || !Number.isFinite(n)) return; q.jx = n > 1 ? x / n : x; q.jz = n > 1 ? z / n : z; q.mic = lim(+mic || 0, 0, 1); }
  /** Alguien hizo ruido */
  suena(q, n) { if (this.est !== 'duerme') return; n *= this.t > DURAN - 30 ? 1.35 : 1; this.rui = Math.min(100, this.rui + n / (.6 + .1 * this.js.length)); q.rui = .5; q.tot = (q.tot || 0) + n; if (this.rui >= 100) { this.cul = this.js.map((i) => this.q[i]).sort((a, b) => (b.tot || 0) - (a.tot || 0))[0].i; this.pon('ojo'); } }
  pon(e) { this.est = e; this.te = 0; this.ev.push({ t: e, i: this.cul }); if (e === 'mira') { this.veces++; this.dir = Math.random() < .5 ? 1 : -1; this.a = Math.PI - this.dir * 1.5; } if (e === 'duerme') { this.rui = 0; for (const i of this.js) this.q[i].tot = 0; } }
  ve(x, z) { const d = hip(x - MX, z), n = Math.ceil(d / .22); for (let k = 1; k < n; k++) if (this.dentro(MX + (x - MX) * k / n, z * k / n, 0)) return false; return true; }
  rayo(a) { const u = Math.cos(a), w = Math.sin(a); for (let d = MR; d < 30; d += .16) { const x = MX + u * d, z = w * d; if (Math.abs(x) > NX || Math.abs(z) > NZ || this.dentro(x, z, 0)) return d; } return 30; }
  casa(q) { return q.x < PX + PR && Math.abs(q.z) < 3.6; }
  paso(dt) {
    this.t += dt; this.te += dt; if (this.est === 'duerme') this.rui = Math.max(0, this.rui - 6 * dt); else if (this.est === 'ojo' && this.te > 1.5) this.pon('mira'); else if (this.est === 'mira') { this.a += this.dir * dt * 1.02; if (this.te > 5.4) this.pon('duerme'); }
    const Q = this.js.map((i) => this.q[i]); for (const q of Q) {
      q.sus = Math.max(0, q.sus - dt); q.rui = Math.max(0, q.rui - dt); if (q.sus > .9) { q.vx = q.vz = q.mov = 0; continue; } const n = hip(q.jx, q.jz), v = 4.7, m = Math.min(1, 12 * dt); q.vx += (q.jx * v - q.vx) * m; q.vz += (q.jz * v - q.vz) * m; q.x += q.vx * dt; q.z += q.vz * dt; q.mov = hip(q.vx, q.vz); q.f = n; if (n > .15) q.a += dang(Math.atan2(q.jz, q.jx), q.a) * Math.min(1, dt * 12); const ca = this.casa(q); if (q.mov > 2.75 && !ca) this.suena(q, (q.mov - 2.6) * 30 * dt); if (q.mic > .05) this.suena(q, q.mic * 75 * dt); }
    for (let a = 0; a < Q.length; a++) for (let b = a + 1; b < Q.length; b++) { const p = Q[a], q = Q[b], x = q.x - p.x, z = q.z - p.z, d = hip(x, z) || .01; if (d < R * 2) { const s = (R * 2 - d) / 2; p.x -= x / d * s; p.z -= z / d * s; q.x += x / d * s; q.z += z / d * s; } }
    for (const q of Q) {
      for (const p of this.par) { const x = q.x - p.x, z = q.z - p.z, a = p.w + R - Math.abs(x), b = p.h + R - Math.abs(z); if (a > 0 && b > 0) { if (a < b) q.x += a * (x < 0 ? -1 : 1); else q.z += b * (z < 0 ? -1 : 1); } } const e = hip(q.x - MX, q.z) || .01; if (e < MR + R) { q.x = MX + (q.x - MX) / e * (MR + R); q.z = q.z / e * (MR + R); } q.x = lim(q.x, -NX + R, NX - R); q.z = lim(q.z, -NZ + R, NZ - R); if (q.sus > .9) continue;
      const j = this.jug.find((o) => !(o.t > 0) && hip(o.x - q.x, o.z - q.z) < .55); if (j) { Object.assign(j, this.juguete(j.id), { t: 5 }); this.ev.push({ t: 'juguete', i: q.i, x: q.x, z: q.z }); this.suena(q, 46); }
      if (q.car < CARGA) { const k = this.dul.findIndex((o) => o.t > .3 && hip(o.x - q.x, o.z - q.z) < .75); if (k >= 0) { q.car = Math.min(CARGA, q.car + this.dul[k].v); this.ev.push({ t: 'dulce', i: q.i, v: this.dul[k].v }); this.dul.splice(k, 1); } }
      if (q.car && this.casa(q)) { q.pts += q.car; this.ev.push({ t: 'guarda', i: q.i, n: q.car }); q.car = 0; }
      if (this.est === 'mira' && !this.casa(q) && Math.abs(dang(Math.atan2(q.z, q.x - MX), this.a)) < VISTA / 2 && this.ve(q.x, q.z)) { q.vis += dt; if (q.vis > .28) { for (let n = 0; n < q.car; n++) this.dul.push({ id: ++this.nd, x: lim(q.x + az(1), -NX + .6, NX - .6), z: lim(q.z + az(1), -NZ + .6, NZ - .6), v: 1, t: 0 }); this.ev.push({ t: 'visto', i: q.i, x: q.x, z: q.z, n: q.car }); Object.assign(q, { car: 0, vis: 0, sus: 2, x: PX, z: az(2.4), vx: 0, vz: 0 }); } } else q.vis = Math.max(0, q.vis - dt);
    }
    for (const o of this.jug) o.t = Math.max(0, o.t - dt); for (const o of this.dul) o.t += dt; if (this.dul.length < 9 + this.js.length && Math.random() < dt * 1.3) this.dulce();
  }
  get rank() { return [...this.js].sort((a, b) => this.q[b].pts - this.q[a].pts || this.q[b].car - this.q[a].car); }
}
/** Bot. Va de puntitas, a veces se le olvida y corre, y a veces tarda en esconderse */
export class PilotoM {
  constructor(c, i) { this.c = c; this.i = i; this.t = 0; this.cor = 0; this.lle = 2 + Math.floor(Math.random() * 3); this.esc = null; this.e = ''; this.d = 0; }
  paso(dt) {
    if ((this.t -= dt) > 0) return; const s = .12 + Math.random() * .12; this.t = s; this.cor -= s; const c = this.c, q = c.q[this.i]; let x, z, f = this.cor > 0 ? .95 : .52; if (Math.random() < .012) this.cor = .6 + Math.random() * .6; if (this.e !== c.est) { this.e = c.est; this.d = .15 + Math.random() * .9; this.esc = null; } this.d -= s;
    if (c.est !== 'duerme' && this.d < 0) { if (!this.esc) { const l = c.par.map((p) => { const a = Math.atan2(p.z, p.x - MX); return [p.x + Math.cos(a) * (p.w + .75), p.z + Math.sin(a) * (p.h + .75)]; }).filter(([a, b]) => Math.abs(a) < NX && Math.abs(b) < NZ && !c.ve(a, b)); l.push([PX, 0]); this.esc = l.sort((a, b) => hip(a[0] - q.x, a[1] - q.z) - hip(b[0] - q.x, b[1] - q.z))[0]; } x = this.esc[0] - q.x; z = this.esc[1] - q.z; f = 1; if (hip(x, z) < .3) return c.mueve(this.i, 0, 0); }
    else if (q.car >= this.lle || (c.t > DURAN - 14 && q.car)) { x = PX - q.x; z = q.z * -.2; if (c.casa(q)) this.lle = 2 + Math.floor(Math.random() * 3); } else { if (!q.car && c.casa(q)) this.lle = 2 + Math.floor(Math.random() * 3); if (!this.o || !c.dul.includes(this.o)) this.o = c.dul.map((o) => [hip(o.x - q.x, o.z - q.z) + Math.random() * 3 - o.v, o]).sort((a, b) => a[0] - b[0])[0]?.[1]; if (!this.o) return c.mueve(this.i, 0, 0); x = this.o.x - q.x; z = this.o.z - q.z; }
    const n = hip(x, z) || 1; x /= n; z /= n; const j = c.jug.find((o) => !o.t && hip(o.x - q.x, o.z - q.z) < 1.5 && (o.x - q.x) * x + (o.z - q.z) * z > 0); if (j && Math.random() < .85) { const g = Math.sign(x * (j.z - q.z) - z * (j.x - q.x)) || 1; x += z * g * .9; z -= (j.x - q.x) * 0 + x * g * .9; }
    for (let k = 1; k < 9; k++) { if (!c.dentro(q.x + x * .9, q.z + z * .9, R) && hip(q.x + x * .9 - MX, q.z + z * .9) > MR + R) break; const g = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * .5, a = Math.atan2(z, x) + g; x = Math.cos(a); z = Math.sin(a); } const m = hip(x, z) || 1; c.mueve(this.i, x / m * f, z / m * f);
  }
}
