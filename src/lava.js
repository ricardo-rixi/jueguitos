// El piso es lava: carrera de lado a lado. Se corre por el piso, y cuando avisan hay que treparse. Se puede saltar entre las cosas con lava, pero es arriesgado.
export const LM = 100, AZ = 4.4, GR = 17, VEL = 2.9, AVISO = 2.3, CARGA = .95, RL = .28, ALTO = .42;
export const MAPL = [{ n: 'Casa', m: '1f3e0' }, { n: 'Escuela', m: '1f3eb' }, { n: 'Patio de juegos', m: '1f6dd' }, { n: 'Juguetería', m: '1f9f8' }, { n: 'Videojuego', m: '1f3ae' }];
export const alcance = (car, sup) => (1 + car * 4.4) * (sup ? 1.45 : 1);
const lim = (v, a, b) => Math.max(a, Math.min(b, v)), uno = (l) => l[Math.floor(Math.random() * l.length)], rnd = (a, b) => a + Math.random() * (b - a);
export class PisoL {
  constructor(js, eqs, m) {
    this.js = js; this.eqs = eqs; this.m = m; this.q = {}; this.ev = []; this.t = 0; this.et = 'piso'; this.tt = 5; this.ly = -.5; this.cic = 0; this.fre = 0; this.no = 0; this.fin = null; this.lleg = 0; this.cie = null; this.it = []; this.haz();
    js.forEach((i, k) => { this.q[i] = { i, k, s: eqs ? eqs.findIndex((e) => e.includes(i)) : k, x: -3 + (k % 2) * 1.3, z: (k - (js.length - 1) / 2) * Math.min(1.05, 7 / js.length), y: .9, vx: 0, vy: 0, vz: 0, on: 0, ix: 0, iz: 0, car: 0, cg: false, d: 0, viv: true, lle: 0, cor: 0, inv: 0, sup: 0, bot: 0, botT: 0, hie: 0, tre: 0, vu: null, mov: 0, max: 0 }; });
    for (let k = 0; k < 4; k++) this.saca('cor', 8 + k * 18, 26 + k * 18); for (let k = 0; k < 6; k++) this.saca(uno(['salto', 'botas', 'hielo']), 6 + k * 14, 20 + k * 14);
  }
  /** Columnas de muebles: siempre hay cómo pasar de una a la siguiente brincando */
  haz() {
    const P = this.p = [{ id: 0, x: -2.2, z: 0, w: 4.4, d: 9.4, h: .9, t: -1 }]; let x = 3.6, z = rnd(-2, 2); while (x < LM - 2) { const n = Math.random() < .45 ? 3 : 2, col = []; z = lim(z + rnd(-2.2, 2.2), -3.2, 3.2); for (let k = 0; k < n; k++) { const w = rnd(1.5, 2.5), d = rnd(1.35, 2.1); let Z = k ? null : z; for (let v = 0; !k ? false : v < 14; v++) { const c = rnd(-3.5, 3.5); if (col.every((o) => Math.abs(o.z - c) > (o.d + d) / 2 + .55)) { Z = c; break; } } if (Z === null) continue; col.push({ id: P.length + col.length, x: x + (k ? rnd(-.7, .7) : 0), z: Z, w, d, h: rnd(.85, 1.35), t: Math.floor(Math.random() * 5) }); } col.forEach((p, k) => { p.hun = k ? (Math.random() < .55 ? 1 : 0) : Math.random() < .3 ? 1 : 0; if (k && !p.hun && Math.random() < .45 && col.length < 3) { p.mv = { e: Math.random() < .6 ? 'x' : 'z', a: rnd(.7, 1.1), v: rnd(.7, 1.2), f: Math.random() * 6 }; p.t = 5; if (p.mv.e === 'z') p.z = lim(p.z, -2.7, 2.7); } P.push(p); }); const X = x; x += rnd(3.7, 4.5); if (x >= LM - 2 && X < LM - 5) x = Math.max(X + 2.9, LM - 3.3); }
    P.forEach((p, k) => { p.id = k; }); P.push({ id: P.length, x: LM + 2.4, z: 0, w: 4.8, d: 9.4, h: .9, t: -2 }); for (const p of P) { p.X = p.x; p.Z = p.z; p.s = 0; p.dx = p.dz = 0; p.n = 0; }
  }
  get activos() { return this.js.map((i) => this.q[i]).filter((q) => q.viv && !q.lle); }
  saca(t, a, b) { const l = this.p.filter((p) => p.t >= 0 && p.x > a && p.x < b && !this.it.some((o) => o.p === p.id)); if (!l.length || this.it.length > 11) return null; const o = { id: ++this.no, t, p: uno(l).id }; this.it.push(o); return o; }
  mueve(i, x, z, c) { const q = this.q[i]; if (!q) return; const m = Math.hypot(x, z); q.ix = m > 1 ? x / m : x; q.iz = m > 1 ? z / m : z; if (c && !q.cg && q.on !== null && !q.vu) { q.cg = true; q.car = 0; } else if (!c && q.cg) this.salta(i); }
  /** Un toque rapidito también brinca */
  toque(i) { const q = this.q[i]; if (q && !q.cg && q.on !== null && !q.vu) { q.car = .06; this.salta(i); } }
  salta(i, dist) {
    const q = this.q[i]; q.cg = false; if (!q.viv || q.lle || q.on === null || q.vu) { q.car = 0; return; } const sup = q.sup > 0, D = dist ?? alcance(q.car, sup); let vy = GR * (.5 + D * .055) / 2; if (q.on === -1) vy = Math.max(vy, 7.9); const T = 2 * vy / GR; q.vy = vy; q.vx = Math.cos(q.d) * D / T; q.vz = Math.sin(q.d) * D / T; q.on = null; q.car = 0; q.nc = 0; if (sup) q.sup--; this.ev.push({ t: 'salta', i, D });
  }
  dentro(p, x, z, m = 0) { return Math.abs(x - p.X) < p.w / 2 + m && Math.abs(z - p.Z) < p.d / 2 + m; }
  alto(p) { return p.h - p.s; }
  /** Dónde se puede parar en el piso, o null si quema */
  suelo(q) { if (this.ly < .02) return 0; if (this.fre > 0 || q.botT > 0) return this.ly; return null; }
  quema(q) {
    if (q.inv > 0) return; if (q.bot > 0) { q.bot = 0; q.botT = 5; q.on = -1; q.y = this.ly; q.vx = q.vz = q.vy = 0; this.ev.push({ t: 'botas', i: q.i }); return; }
    if (q.cor > 0) { q.cor--; q.inv = 2.6; q.cg = false; const l = this.p.filter((p) => this.alto(p) > this.ly + .35 && p.t !== -2), p = l.sort((a, b) => Math.hypot(a.X - q.x, a.Z - q.z) - Math.hypot(b.X - q.x, b.Z - q.z))[0]; q.vu = { t: 0, x: q.x, y: q.y, z: q.z, p }; q.on = null; this.ev.push({ t: 'salva', i: q.i }); return; }
    q.viv = false; q.on = null; q.cg = false; this.ev.push({ t: 'quema', i: q.i, x: q.x, z: q.z });
  }
  paso(dt) {
    if (this.fin) return; this.t += dt; this.tt -= dt; const E = this.ev;
    if (this.et === 'piso') { this.ly = Math.max(-.5, this.ly - dt * 1.6); if (this.tt <= 0) { this.et = 'aviso'; this.tt = AVISO; E.push({ t: 'aviso' }); } } else if (this.et === 'aviso') { if (this.tt <= 0) { this.et = 'lava'; this.cic++; this.tt = rnd(6.8, 8.8); const h = this.activos.some((q) => q.hie); if (h) { for (const q of this.activos) q.hie = 0; this.fre = 4.5; E.push({ t: 'hielo' }); } E.push({ t: 'lava' }); this.regala(); } } else { this.ly = Math.min(ALTO, this.ly + dt * 2.6); if (this.tt <= 0) { this.et = 'piso'; this.tt = rnd(3.4, 5.2) - Math.min(.8, this.cic * .12); E.push({ t: 'piso' }); this.regala(); } }
    this.fre = Math.max(0, this.fre - dt); for (const p of this.p) { p.n = 0; if (p.mv) { const a = p.mv.a * Math.sin(this.t * p.mv.v + p.mv.f), x = p.x + (p.mv.e === 'x' ? a : 0), z = p.z + (p.mv.e === 'z' ? a : 0); p.dx = x - p.X; p.dz = z - p.Z; p.X = x; p.Z = z; } }
    const ac = this.activos, lid = Math.max(...ac.map((q) => q.x), -9); for (const q of ac) if (q.on > 0) this.p[q.on].n++;
    for (const p of this.p) { if (!p.hun) continue; if (this.ly > .2 && !(this.fre > 0)) { if (p.n) p.s = Math.min(p.h, p.s + dt * (.07 + .075 * p.n)); } else if (this.et === 'piso') p.s = Math.max(0, p.s - dt * .7); }
    for (const q of ac) {
      q.inv = Math.max(0, q.inv - dt); if (q.botT > 0) { q.botT -= dt; if (q.botT <= 0 && this.ly < .02) q.botT = 0; } const m = Math.hypot(q.ix, q.iz); q.mov = 0; q.max = Math.max(q.max, q.x);
      if (q.vu) { const v = q.vu; v.t += dt / .85; const f = Math.min(1, v.t), y = this.alto(v.p); q.x = v.x + (v.p.X - v.x) * f; q.z = v.z + (v.p.Z - v.z) * f; q.y = v.y + (y - v.y) * f + Math.sin(f * Math.PI) * 2.6; if (f >= 1) { q.vu = null; q.on = v.p.id; q.y = y; } continue; }
      if (m > .2) q.d = Math.atan2(q.iz, q.ix);
      if (q.on !== null) {
        if (q.cg) q.car = Math.min(1, q.car + dt / CARGA); let x = q.x, z = q.z; if (!q.cg && m > .12) { const v = VEL * (q.x < lid - 16 ? 1.25 : 1); x += q.ix * v * dt; z += q.iz * v * dt; q.mov = m; } x = lim(x, -4, LM + 4.4); z = lim(z, -AZ, AZ);
        if (q.on >= 0) { const p = this.p[q.on]; x += p.dx; z += p.dz; if (!this.dentro(p, x, z, .1)) { if (this.et !== 'piso' || this.ly > .02) { x = lim(x, p.X - p.w / 2 + .05, p.X + p.w / 2 - .05); z = lim(z, p.Z - p.d / 2 + .05, p.Z + p.d / 2 - .05); } else { q.on = null; q.vy = 0; q.vx = q.ix * VEL; q.vz = q.iz * VEL; q.cg = false; } } q.x = x; q.z = z; q.y = this.alto(p); if (q.y <= this.ly + .02 && this.ly > .02 && this.suelo(q) === null) this.quema(q); }
        else { const s = this.suelo(q); if (s === null) { this.quema(q); continue; } q.y = Math.max(0, s); const p = this.p.find((p) => this.alto(p) > q.y + .15 && this.dentro(p, x, z, RL)); if (p) { q.tre += dt; if (q.tre > .15) { q.tre = 0; q.on = p.id; q.x = lim(x, p.X - p.w / 2 + .3, p.X + p.w / 2 - .3); q.z = lim(z, p.Z - p.d / 2 + .25, p.Z + p.d / 2 - .25); q.y = this.alto(p); q.nc = 0; E.push({ t: 'trepa', i: q.i }); } } else { q.tre = 0; q.x = x; q.z = z; } }
      } else {
        q.vy -= GR * dt; q.y += q.vy * dt; q.x = lim(q.x + q.vx * dt, -4, LM + 4.4); q.z = lim(q.z + q.vz * dt, -AZ, AZ); const p = this.p.find((p) => this.dentro(p, q.x, q.z, .16)); if (p) { const h = this.alto(p); if (q.y <= h && q.vy <= 0 && q.y > h - .8) { q.y = h; q.on = p.id; q.vy = 0; q.x = lim(q.x, p.X - p.w / 2 + .08, p.X + p.w / 2 - .08); q.z = lim(q.z, p.Z - p.d / 2 + .08, p.Z + p.d / 2 - .08); E.push({ t: 'cae', i: q.i }); } else if (q.y < h - .3 && q.vy > 0) { q.x -= q.vx * dt; q.z -= q.vz * dt; } }
        if (q.on === null) { const s = this.suelo(q); if (s !== null && q.y <= s) { q.y = Math.max(0, s); q.on = -1; q.vy = 0; } else if (s === null && q.y <= this.ly) this.quema(q); }
      }
      if (q.viv && q.x >= LM + .2 && q.on !== null && !q.vu) { q.lle = ++this.lleg; q.cg = false; E.push({ t: 'llega', i: q.i }); if (this.cie === null) this.cie = this.eqs ? 30 : 13; }
      if (q.viv && !q.vu) for (const o of this.it) { const p = this.p[o.p]; if (Math.hypot(q.x - p.X, q.z - p.Z) < .8 && Math.abs(q.y - this.alto(p)) < .7) { this.it = this.it.filter((a) => a !== o); if (o.t === 'cor') q.cor++; else if (o.t === 'salto') q.sup = 3; else if (o.t === 'botas') q.bot = 1; else if (this.et === 'lava') { this.fre = 4.5; E.push({ t: 'hielo' }); } else q.hie = 1; E.push({ t: 'item', i: q.i, o: o.t }); break; } }
    }
    for (const a of ac) for (const b of ac) if (a.k < b.k && a.on !== null && b.on !== null && a.on === b.on && !a.cg && !b.cg) { const dx = a.x - b.x || .01, dz = a.z - b.z || .02, d = Math.hypot(dx, dz); if (d < .5) { const f = (.5 - d) * dt * 3 / d; a.x += dx * f; a.z += dz * f; b.x -= dx * f; b.z -= dz * f; } }
    if (this.cie !== null) this.cie -= dt; this.termina();
  }
  /** A veces sale algo: adelante, o atrás para el que se quiera arriesgar */
  regala() { const a = this.activos; if (!a.length || Math.random() < .25) return; const xs = a.map((q) => q.x), mn = Math.min(...xs), mx = Math.max(...xs), at = Math.random() < .5 && mn > 7, t = Math.random() < .6 ? 'cor' : uno(['salto', 'botas', 'hielo']), o = at ? this.saca(t, mn - 11, mn - 2.5) : this.saca(t, mx + 3, mx + 18); if (o) this.ev.push({ t: 'sale', o: o.t, at }); }
  termina() {
    const a = this.activos, C = this.js.map((i) => this.q[i]); if (this.eqs) { const l = this.eqs.map((e) => e.filter((i) => this.q[i].lle).length), k = this.eqs.findIndex((e, k) => l[k] === e.length); if (k >= 0) { this.fin = { g: this.eqs[k], c: 1 }; return; } if (!a.length || this.cie <= 0 && this.cie !== null || this.t > 240) { const pr = this.eqs.map((e) => e.reduce((s, i) => s + this.q[i].max, 0) / e.length), or = this.eqs.map((e) => Math.min(...e.map((i) => this.q[i].lle || 99))); const w = l[0] !== l[1] ? (l[0] > l[1] ? 0 : 1) : or[0] !== or[1] ? (or[0] < or[1] ? 0 : 1) : pr[0] >= pr[1] ? 0 : 1; this.fin = { g: this.eqs[w], c: 0 }; } return; }
    if (!a.length || (this.cie !== null && this.cie <= 0) || this.t > 240) { const o = this.orden; this.fin = { g: [o[0]], c: this.q[o[0]].lle ? 1 : 0 }; }
  }
  get orden() { return [...this.js].sort((a, b) => { const A = this.q[a], B = this.q[b]; return (A.lle || 99) - (B.lle || 99) || B.max - A.max; }); }
}
/** Bot */
export class PilotoLv {
  constructor(c, i) { this.c = c; this.i = i; this.r = rnd(.3, 1.1); this.val = rnd(.35, .9); this.w = 0; this.o = null; }
  paso(dt) {
    const c = this.c, q = c.q[this.i]; if (!q.viv || q.lle || q.vu) return; if (q.on === null) { c.mueve(this.i, 0, 0, 0); return; } const ir = (x, z, k = 0) => { const dx = x - q.x, dz = z - q.z, d = Math.hypot(dx, dz) || 1; c.mueve(this.i, dx / d, dz / d, k); };
    if (this.o) { const o = this.o, p = c.p[o.p], T = .62, tx = p.X + p.dx / dt * T * .8 + o.ex, tz = p.Z + p.dz / dt * T * .8 + o.ez, D = Math.hypot(tx - q.x, tz - q.z); ir(tx, tz, 1); if (alcance(q.car, q.sup > 0) >= Math.min(D, alcance(1, q.sup > 0) - .02) || q.car >= 1) { q.d = Math.atan2(tz - q.z, tx - q.x); c.mueve(this.i, q.ix, q.iz, 0); this.o = null; this.w = rnd(.5, 1.6) * (1.6 - this.val); } return; }
    const seg = c.ly < .02 && c.et === 'piso', ac = c.activos; if (c.et === 'aviso') this.ra = (this.ra ?? this.r) - dt; else this.ra = undefined;
    if (q.on === -1 && !seg && (c.et !== 'aviso' || this.ra <= 0)) { const p = c.p.filter((p) => p.t !== -2 || true).map((p) => [Math.hypot(Math.max(0, Math.abs(p.X - q.x) - p.w / 2), Math.max(0, Math.abs(p.Z - q.z) - p.d / 2)) + (p.X < q.x ? .5 : 0) + ac.filter((o) => o !== q && o.on === p.id).length * .5, p]).sort((a, b) => a[0] - b[0])[0][1]; return ir(p.X, p.Z); }
    if (seg || q.on === -1) { const h = c.it.map((o) => [o, c.p[o.p]]).filter(([, p]) => p.X > q.x - 1 && p.X < q.x + 5 && c.tt > 1.5)[0]; if (h) return ir(h[1].X, h[1].Z); let z = q.z, me = 99; for (let k = -4; k <= 4; k++) { const cz = k, m = Math.abs(cz - q.z) + c.p.filter((p) => p.t >= 0 && p.id !== q.on && p.X > q.x - .3 && p.X < q.x + 3.4 && Math.abs(p.Z - cz) < p.d / 2 + .4).length * 4; if (m < me) { me = m; z = cz; } } return ir(q.x + 1.6, z); }
    if (q.on === 0 && c.et === 'aviso') return c.mueve(this.i, 0, 0, 0); const p = c.p[q.on]; if (q.x > LM) return ir(LM + 3, 0); this.w -= dt; const le = p.hun ? (c.alto(p) - c.ly) / (.07 + .075 * Math.max(1, p.n)) : 99, ur = le < 1.7; if (c.et === 'aviso' || (!ur && this.w > 0)) return c.mueve(this.i, 0, 0, 0); const mx = alcance(1, q.sup > 0) - .15;
    const l = c.p.filter((o) => o !== p && c.alto(o) > c.ly + .3 && Math.hypot(o.X - q.x, o.Z - q.z) < mx && (ur || o.X > q.x + .8)).map((o) => [(o.X - q.x) * 1 - o.n * 1.3 - (o.hun ? .5 : 0) - (o.mv ? .8 : 0) - Math.max(0, Math.hypot(o.X - q.x, o.Z - q.z) - 4.6) + (c.it.some((a) => a.p === o.id) ? 2 : 0) + Math.random() * .8, o]).sort((a, b) => b[0] - a[0]); if (!l.length) { this.w = .5; const dx = lim(p.X + p.w / 2 - .25 - q.x, -1, 1); return c.mueve(this.i, Math.abs(dx) > .1 ? dx : 0, 0, 0); } if (!ur && Math.random() > this.val) { this.w = rnd(.6, 1.6); return; } const er = .5 + (1 - this.val) * .8, g = () => (Math.random() + Math.random() + Math.random() - 1.5) * 1.5 * er; this.o = { p: l[0][1].id, ex: g(), ez: g() };
  }
}
