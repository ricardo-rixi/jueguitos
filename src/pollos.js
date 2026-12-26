// Pollitos al corral. Para niños chiquitos: solo te mueves. Los pollitos te siguen en fila al corral y uno, el Espantapollos, los espanta.
export const NX = 13, NZ = 7.2, DURAN = 120, RC = 2.1, PACAS = [[-7.4, -3.2], [7.4, 3.2], [-6, 3.8], [6, -3.8]], RP = .85, FILA = 4;
const hip = Math.hypot, lim = (v, a, b) => Math.max(a, Math.min(b, v)), R = .42, az = (a) => (Math.random() * 2 - 1) * a, dang = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
export const cuantos = (k) => [12, 12, 20, 28, 35][k] || 40;
export class Granja {
  constructor(js, esp) {
    this.js = js; this.esp = esp; this.ni = js.filter((i) => i !== esp); this.meta = cuantos(this.ni.length); this.den = 0; this.ev = []; this.t = 0; this.q = {}; this.por = Object.fromEntries(js.map((i) => [i, 0]));
    this.ni.forEach((i, k) => { const a = (k + .5) / this.ni.length * 6.283; this.q[i] = this.nuevo(i, Math.cos(a) * 1.3, Math.sin(a) * 1.3); }); this.q[esp] = this.nuevo(esp, 0, -NZ + .9);
    this.po = Array.from({ length: this.meta }, (_, k) => { let x, z; do { x = az(NX - .8); z = az(NZ - .8); } while (hip(x, z) < RC + 1.6 || PACAS.some(([a, b]) => hip(x - a, z - b) < RP + .5)); return { k, x, z, a: az(3), v: 0, q: null, casa: false, mie: 0, esp: Math.random() * 2, u: x, w: z }; });
  }
  nuevo(i, x, z) { return { i, x, z, a: Math.PI / 2, vx: 0, vz: 0, jx: 0, jz: 0, mov: 0, inm: 0, par: 0, sus: 0, fi: [] }; }
  mueve(i, x, z) { const q = this.q[i], n = hip(x, z); if (!q || !Number.isFinite(n)) return; q.jx = n > 1 ? x / n : x; q.jz = n > 1 ? z / n : z; }
  saca(o, r) { for (const [a, b] of PACAS) { const x = o.x - a, z = o.z - b, d = hip(x, z) || .01; if (d < RP + r) { o.x = a + x / d * (RP + r); o.z = b + z / d * (RP + r); } } o.x = lim(o.x, -NX + r, NX - r); o.z = lim(o.z, -NZ + r, NZ - r); }
  fuera(o, r) { if (!o.x && !o.z) o.z = -.1; const d = hip(o.x, o.z) || .01; if (d < RC + r) { o.x = o.x / d * (RC + r); o.z = o.z / d * (RC + r); } }
  paso(dt) {
    this.t += dt; const Q = this.js.map((i) => this.q[i]), E = this.q[this.esp];
    for (const q of Q) { for (const k of ['inm', 'par', 'sus']) q[k] = Math.max(0, q[k] - dt); const v = q.par > 0 ? 0 : q === E ? Math.min(4, 3.1 + .2 * this.ni.length) : 3.8, k = Math.min(1, 11 * dt); q.vx += (q.jx * v - q.vx) * k; q.vz += (q.jz * v - q.vz) * k; q.x += q.vx * dt; q.z += q.vz * dt; q.mov = hip(q.vx, q.vz); if (hip(q.jx, q.jz) > .2) q.a += dang(Math.atan2(q.jz, q.jx), q.a) * Math.min(1, dt * 13); }
    for (let a = 0; a < Q.length; a++) for (let b = a + 1; b < Q.length; b++) { const p = Q[a], q = Q[b], x = q.x - p.x, z = q.z - p.z, d = hip(x, z) || .01; if (d < R * 2) { const s = (R * 2 - d) / 2; p.x -= x / d * s; p.z -= z / d * s; q.x += x / d * s; q.z += z / d * s; } } for (const q of Q) { this.saca(q, R); if (q === E) this.fuera(q, R + .25); }
    if (!(E.par > 0)) for (const q of Q) if (q !== E && !(q.inm > 0) && q.fi.length && hip(q.x - E.x, q.z - E.z) < 1.05) { this.por[E.i] += q.fi.length; for (const k of q.fi) { const p = this.po[k]; p.q = null; p.mie = 1.3; p.a = Math.atan2(p.z - E.z, p.x - E.x) + az(.9); } this.ev.push({ t: 'espanta', i: q.i, n: q.fi.length }); q.fi = []; q.inm = 2.5; q.sus = 1.2; E.par = 1.5; break; }
    for (const p of this.po) {
      const x0 = p.x, z0 = p.z; if (p.q) { const q = this.q[p.q], n = q.fi.indexOf(p.k), l = n ? this.po[q.fi[n - 1]] : q, d = hip(l.x - p.x, l.z - p.z), m = n ? .66 : .82; if (d > m) { const s = Math.min(d - m, 6 * dt); p.x += (l.x - p.x) / d * s; p.z += (l.z - p.z) / d * s; } this.saca(p, .22); if (hip(p.x, p.z) < RC - .3) { p.casa = true; p.q = null; q.fi.splice(n, 1); this.den++; this.por[q.i]++; this.ev.push({ t: 'mete', i: q.i }); } }
      else if (p.mie > 0) { p.mie -= dt; p.x += Math.cos(p.a) * 4.4 * dt; p.z += Math.sin(p.a) * 4.4 * dt; this.saca(p, .22); this.fuera(p, .4); if (p.mie <= 0) { p.u = p.x; p.w = p.z; } }
      else { if ((p.esp -= dt) <= 0) { p.esp = 1.2 + Math.random() * 2.6; if (p.casa) { const a = az(3.14), d = Math.sqrt(Math.random()) * (RC - .45); p.u = Math.cos(a) * d; p.w = Math.sin(a) * d; } else { p.u = lim(p.x + az(1.8), -NX + .7, NX - .7); p.w = lim(p.z + az(1.8), -NZ + .7, NZ - .7); } } const d = hip(p.u - p.x, p.w - p.z); if (d > .08) { const s = Math.min(d, .9 * dt); p.x += (p.u - p.x) / d * s; p.z += (p.w - p.z) / d * s; } if (!p.casa) { this.saca(p, .22); this.fuera(p, .4); const q = Q.find((q) => q !== E && !(q.sus > 0) && q.fi.length < FILA && hip(q.x - p.x, q.z - p.z) < 1.05); if (q) { p.q = q.i; q.fi.push(p.k); this.ev.push({ t: 'sigue', i: q.i, n: q.fi.length }); } } }
      const x = p.x - x0, z = p.z - z0, v = hip(x, z) / dt; p.v += (v - p.v) * Math.min(1, dt * 12); if (v > .25) p.a += dang(Math.atan2(z, x), p.a) * Math.min(1, dt * 12);
    }
  }
  get listo() { return this.den >= this.meta; }
}
/** Bot. Se distrae y no corre a todo, para que los niños puedan ganarle */
export class PilotoP {
  constructor(c, i) { this.c = c; this.i = i; this.t = 0; this.des = 0; this.o = null; this.car = 2 + Math.floor(Math.random() * 2); }
  paso(dt) {
    if ((this.t -= dt) > 0) return; const s = .15 + Math.random() * .15; this.t = s; const c = this.c, q = c.q[this.i], D = (a, b) => hip(a.x - b.x, a.z - b.z), cer = (l) => l.sort((a, b) => D(a, q) - D(b, q))[0]; if ((this.des -= s) > 0) return; let x, z, f;
    if (this.i === c.esp) { const p = cer(c.ni.map((i) => c.q[i]).filter((o) => o.fi.length && !(o.inm > 0) && hip(o.x, o.z) > RC)); if (!p || Math.random() < .035) { this.des = .5 + Math.random() * 1.1; const a = az(3.14); return c.mueve(this.i, Math.cos(a) * .5, Math.sin(a) * .5); } x = p.x - q.x; z = p.z - q.z; f = .88; const d = hip(q.x, q.z); if (d < RC + 1.6 && (x * q.x + z * q.z) < 0) { const g = Math.sign(q.x * z - q.z * x) || 1; x = -q.z * g; z = q.x * g; } }
    else { const E = c.q[c.esp], n = q.fi.length, li = c.po.filter((p) => !p.casa && !p.q && !(p.mie > 0)); if (this.o && (this.o.casa || this.o.q || this.o.mie > 0)) this.o = null; this.o ||= li.sort((a, b) => D(a, q) - D(b, q))[Math.random() < .3 ? 1 : 0] || li[0]; if (n && (n >= this.car || !this.o)) { x = -q.x; z = -q.z; if (hip(x, z) < .8) { x = -q.vx || .3; z = -q.vz || .2; } } else if (this.o) { x = this.o.x - q.x; z = this.o.z - q.z; } else { x = -q.x * .2; z = -q.z * .2; } if (!n) this.car = 2 + Math.floor(Math.random() * 2); f = .54; const d = D(E, q); if (n && d < 2.6 && !(E.par > 0)) { const m = hip(x, z) || 1; x = x / m + (q.x - E.x) / d * 1.3; z = z / m + (q.z - E.z) / d * 1.3; f = .7; } if (Math.random() < .1) this.des = .6 + Math.random(); }
    for (const [a, b] of PACAS) { const u = a - q.x, w = b - q.z, d = hip(u, w); if (d < 1.7 && u * x + w * z > 0) { const g = Math.sign(x * w - z * u) || 1, m = hip(x, z); x = x / m + w / d * g * .9; z = z / m - u / d * g * .9; } } const m = hip(x, z) || 1; c.mueve(this.i, x / m * f, z / m * f);
  }
}
