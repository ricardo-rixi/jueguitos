// Bolitas en el pastel: todos apuntan al mismo tiempo, salen volando juntos y el pastel se va desmoronando.
export const ANI = [7.4, 6.6, 5.8, 5, 4.2, 3.4, 2.6, 1.8], APU = 7, VM = 10.5, RB = .86, PODB = ['grande', 'turbo', 'ancla', 'globo']; const hip = Math.hypot, uno = (l) => l[Math.floor(Math.random() * l.length)], bar = (l) => { l = [...l]; for (let k = l.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [l[k], l[j]] = [l[j], l[k]]; } return l; };
export class Pastelote {
  constructor(js, eqs) {
    this.js = js; this.eqs = eqs; this.t = 0; this.ev = []; this.k = 0; this.n = 0; this.nid = 0; this.et = 'nada'; this.te = 0; this.caj = []; this.fuera = []; this.q = {}; const o = bar(js), g = Math.random() * 6.28;
    js.forEach((i, k) => { const s = eqs ? (eqs[0].includes(i) ? 0 : 1) : k; let x, z; if (eqs) { const l = eqs[s]; x = s ? 3 : -3; z = (l.indexOf(i) - (l.length - 1) / 2) * 2.1; } else { const a = g + o.indexOf(i) / js.length * 6.283, r = js.length < 4 ? 3.4 : 4.7; x = Math.cos(a) * r; z = Math.sin(a) * r; } this.q[i] = { i, k, s, x, z, vx: 0, vz: 0, ax: 0, az: 0, ok: 0, r: RB, m: 1, p: null, pw: null, vivo: true, cae: 0, gol: 0, por: null, tir: 0 }; });
    const a = Math.random() * 6.28; this.gom = [0, 1, 2].map((k) => ({ r: .5, x: Math.cos(a + k * 2.094) * 2.1, z: Math.sin(a + k * 2.094) * 2.1, d: 2.1, b: 0 })).concat([0, 1, 2, 3].map((k) => ({ r: .52, x: Math.cos(a + .6 + k * 1.571) * 5.3, z: Math.sin(a + .6 + k * 1.571) * 5.3, d: 5.3, b: 0 }))).filter((o) => js.every((i) => hip(this.q[i].x - o.x, this.q[i].z - o.z) > 1.6));
  }
  /** Radio firme de ahora y el que queda después de este tiro */
  get R() { return ANI[Math.min(this.k, ANI.length - 1)]; }
  get RN() { return ANI[Math.min(this.k + 1, ANI.length - 1)]; }
  get viv() { return this.js.filter((i) => this.q[i].vivo); }
  get lados() { return [...new Set(this.viv.map((i) => this.q[i].s))]; }
  /** Nueva ronda: aplican los premios que agarraron y salen cajitas */
  ronda(s = APU) {
    this.n++; this.et = 'apunta'; this.te = s; for (const i of this.js) { const q = this.q[i]; q.ax = q.az = q.ok = 0; q.vx = q.vz = 0; q.por = null; q.pw = q.p; if (q.p !== 'globo') q.p = null; q.r = q.pw === 'grande' ? 1.25 : RB; q.m = q.pw === 'grande' ? 2.6 : q.pw === 'ancla' ? 6 : 1; }
    for (let k = this.caj.length; k < (this.n === 1 ? 2 : 1 + Math.floor(Math.random() * 2)); k++) for (let e = 0; e < 30; e++) { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * (this.RN - .6), x = Math.cos(a) * r, z = Math.sin(a) * r; if (this.viv.some((i) => hip(this.q[i].x - x, this.q[i].z - z) < 1.4) || this.gom.some((o) => hip(o.x - x, o.z - z) < 1.1)) continue; this.caj.push({ id: ++this.nid, x, z, t: 0 }); break; } this.ev.push({ t: 'ronda' });
  }
  /** x, z: hacia dónde sale, de 0 a 1 de fuerza */
  apunta(i, x, z, ok) { const q = this.q[i], n = hip(x, z); if (!q?.vivo || this.et !== 'apunta' || !Number.isFinite(n)) return; q.ax = n > 1 ? x / n : x; q.az = n > 1 ? z / n : z; if (ok && !q.ok) this.ev.push({ t: 'listo', i }); q.ok = ok && n > .12 ? 1 : 0; }
  listos() { return this.viv.every((i) => this.q[i].ok); }
  cayo(q) { q.vivo = false; q.cae = this.t; q.en = this.n; this.fuera.push(q.i); const o = q.por && this.q[q.por]; if (o && o.s !== q.s) o.tir++; this.ev.push({ t: 'cae', i: q.i, x: o && o.s !== q.s ? q.por : null }); }
  borde(q) { if (hip(q.x, q.z) <= this.R + .05) return; if (q.p === 'globo' || q.pw === 'globo') { q.p = q.pw = null; const a = Math.atan2(q.z, q.x), r = Math.max(.4, this.RN - 1); q.x = Math.cos(a) * r; q.z = Math.sin(a) * r; q.vx = q.vz = 0; this.ev.push({ t: 'salva', i: q.i }); return; } this.cayo(q); }
  paso(dt) {
    this.t += dt; for (const c of this.caj) c.t += dt; for (const o of this.gom) o.b = Math.max(0, o.b - dt * 4);
    if (this.et === 'apunta') { this.te -= dt; if (this.listos() && this.te > .7) this.te = .7; if (this.te <= 0) { this.et = 'flecha'; this.te = 1; this.ev.push({ t: 'flecha' }); } }
    else if (this.et === 'flecha') { if ((this.te -= dt) <= 0) { this.et = 'mueve'; this.te = 6; for (const i of this.viv) { const q = this.q[i], v = VM * (q.pw === 'turbo' ? 1.5 : 1); q.vx = q.ax * v; q.vz = q.az * v; } this.ev.push({ t: 'lanza' }); } }
    else if (this.et === 'mueve') { this.te -= dt; this.fisica(dt); if (this.te <= 0 || this.viv.every((i) => hip(this.q[i].vx, this.q[i].vz) < .05)) { for (const i of this.js) this.q[i].vx = this.q[i].vz = 0; this.et = 'rompe'; this.te = 1.5; this.k++; this.ev.push({ t: 'rompe' }); this.gom = this.gom.filter((o) => o.d < this.R - .1); this.caj = this.caj.filter((o) => hip(o.x, o.z) < this.R - .1); for (const i of this.viv) this.borde(this.q[i]); } }
    else if (this.et === 'rompe') { if ((this.te -= dt) <= 0) this.et = 'nada'; }
  }
  fisica(dt) {
    const Q = this.viv.map((i) => this.q[i]); for (const q of Q) { const v = hip(q.vx, q.vz); if (v > 0) { const n = Math.max(0, v - (v * 1.05 + 1.6) * dt); q.vx *= n / v; q.vz *= n / v; } q.x += q.vx * dt; q.z += q.vz * dt; }
    for (let a = 0; a < Q.length; a++) for (let c = a + 1; c < Q.length; c++) { const p = Q[a], q = Q[c], x = q.x - p.x, z = q.z - p.z, d = hip(x, z) || .01, R = p.r + q.r; if (d >= R) continue; const nx = x / d, nz = z / d, s = R - d, mt = p.m + q.m; p.x -= nx * s * q.m / mt; p.z -= nz * s * q.m / mt; q.x += nx * s * p.m / mt; q.z += nz * s * p.m / mt; const v = (p.vx - q.vx) * nx + (p.vz - q.vz) * nz; if (v <= 0) continue; const j = 1.86 * v / mt; p.vx -= j * q.m * nx; p.vz -= j * q.m * nz; q.vx += j * p.m * nx; q.vz += j * p.m * nz; p.por = q.i; q.por = p.i; if (v > .8) this.ev.push({ t: 'choca', x: p.x + nx * p.r, z: p.z + nz * p.r, f: Math.min(1, v / 10), i: p.i }); }
    for (const q of Q) { for (const o of this.gom) { const x = q.x - o.x, z = q.z - o.z, d = hip(x, z) || .01, R = q.r + o.r; if (d >= R) continue; const nx = x / d, nz = z / d, v = q.vx * nx + q.vz * nz; q.x = o.x + nx * R; q.z = o.z + nz * R; if (v < 0) { const f = -v * 2.15 + 1; q.vx += nx * f; q.vz += nz * f; o.b = 1; if (v < -.6) this.ev.push({ t: 'bota', x: o.x, z: o.z }); } } const j = this.caj.findIndex((o) => hip(o.x - q.x, o.z - q.z) < q.r + .45); if (j >= 0) { this.caj.splice(j, 1); q.p = uno(PODB); this.ev.push({ t: 'caja', i: q.i, p: q.p }); } this.borde(q); }
  }
  /** Lado que gana, o null si sigue. Si caen todos juntos gana el que aguantó más */
  gana() { const l = this.lados; if (l.length > 1) return null; if (l.length) return l[0]; return this.q[this.fuera[this.fuera.length - 1]].s; }
}
/** Hasta dónde llega un tiro con esta fuerza */
const llega = (f, v = VM) => { let d = 0, s = f * v; while (s > 0) { d += s * .02; s -= (s * 1.05 + 1.6) * .02; } return d; }; const TAB = Array.from({ length: 21 }, (_, k) => llega(k / 20)); const fuerza = (d) => { const k = TAB.findIndex((x) => x >= d); return k < 0 ? 1 : k / 20; };
/** Bot. Escoge a quién pegarle, con error, y no se avienta solo */
export class PilotoB {
  constructor(c, i) { this.c = c; this.i = i; this.n = 0; this.t = 0; this.e = .2 + Math.random() * .16; this.mi = .2 + Math.random() * .15; }
  paso(dt) {
    const c = this.c, q = c.q[this.i]; if (c.et !== 'apunta' || !q.vivo) return; if (this.n !== c.n) { this.n = c.n; this.t = .8 + Math.random() * 3; } if (!(this.t > 0) || (this.t -= dt) > 0) return; const D = hip(q.x, q.z), op = c.viv.map((i) => c.q[i]).filter((o) => o.s !== q.s).map((o) => { const x = o.x - q.x, z = o.z - q.z, d = hip(x, z), nx = x / d, nz = z / d, tapa = c.gom.some((g) => { const u = (g.x - q.x) * nx + (g.z - q.z) * nz; return u > 0 && u < d && Math.abs((g.x - q.x) * nz - (g.z - q.z) * nx) < g.r + q.r * .8; }); let b = 0; while (hip(o.x + nx * b, o.z + nz * b) < c.R && b < 14) b += .3; return { nx, nz, d, b, v: -b - d * .35 - (tapa ? 9 : 0) - (o.pw === 'ancla' ? 6 : 0) + Math.random() * 2.5 }; }).sort((a, b) => b.v - a.v)[0];
    let a, f; if (!op || (D > c.RN - .3 && Math.random() < .55) || Math.random() < this.mi) { a = Math.atan2(-q.z, -q.x) + (Math.random() * 2 - 1) * .4; f = fuerza(Math.max(.8, D * (.6 + Math.random() * .5))); } else { a = Math.atan2(op.nz, op.nx) + (Math.random() + Math.random() - 1) * this.e * 1.5; f = Math.min(1, fuerza(op.d + op.b * .7) + .05) * (.65 + Math.random() * .35); } if (q.pw === 'turbo') f *= .75; c.apunta(this.i, Math.cos(a) * f, Math.sin(a) * f, 1);
  }
}
