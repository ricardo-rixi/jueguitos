// Bolas locas y Canasta brava. Reglas sin pantalla: dos equipos en una arena, uno ataca y el otro defiende.
export const AX = 11, AZ = 6, DURA = 60, PODS = { gigante: ['Gigante', '1f388'], veloz: ['Súper velocidad', '26a1'], hielo: ['Congelar', '1f9ca'], temblor: ['Temblor', '1f4a5'] };
const uno = (l) => l[Math.floor(Math.random() * l.length)], lim = (v, a, b) => Math.max(a, Math.min(b, v)), hip = Math.hypot;
export const META_B = [[-6.6, 0], [6.6, 0], [0, -3.7], [0, 3.7]].map(([x, z]) => ({ x, z, v: 3 })), META_C = [[0, 0, 3], [-5.4, -3.3, 1], [5.4, -3.3, 1], [-5.4, 3.3, 1], [5.4, 3.3, 1]].map(([x, z, v]) => ({ x, z, v })), CESTOS = [{ x: -10, z: 0 }, { x: 10, z: 0 }];
/** Reparte: primero la gente y luego los bots, uno para cada lado */
export function equipos(gente, bots) { const m = (l) => l.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]), g = m(gente), b = m(bots), e = [[], []]; let k = Math.random() < .5 ? 0 : 1; for (const i of g) { e[k].push(i); k = 1 - k; } for (const i of b) (e[0].length <= e[1].length ? e[0] : e[1]).push(i); return e; }
export class Combate {
  constructor(modo, eq, ataca) {
    this.modo = modo; this.eq = eq; this.at = ataca; this.bol = modo === 'bolas'; this.js = [...eq[0], ...eq[1]]; this.pts = 0; this.t = 0; this.ev = []; this.vue = []; this.metas = (this.bol ? META_B : META_C).map((m) => ({ ...m, off: 0 })); this.caj = (this.bol ? [[-3.4, 0], [3.4, 0], [0, 0]] : [[-2.8, -1.4], [2.8, 1.4], [0, 4.6]]).map(([x, z], k) => ({ x, z, t: 3 + k * 2 })); this.q = {}; this.por = {};
    for (const s of [0, 1]) eq[s].forEach((i, k) => { const n = eq[s].length, a = s === ataca, z = (k - (n - 1) / 2) * (this.bol ? 2.5 : 2.1); this.q[i] = { i, s, at: a, x: a ? -8.6 : 2.6 + (k % 2) * 1.6, z, vx: 0, vz: 0, jx: 0, jz: 0, a: a ? 0 : Math.PI, imp: 0, emb: 0, pod: null, veloz: 0, grande: 0, hielo: 0, cae: 0, pel: false, ult: -1, est: 0, mov: 0 }; this.por[i] = 0; });
  }
  r(q) { return (this.bol ? .92 : .46) * (q.grande > 0 ? 1.5 : 1); }
  masa(q) { return (q.grande > 0 ? 3.2 : 1) * (q.emb > 0 ? 2.1 : 1); }
  libre(q) { return !(q.hielo > 0 || q.cae > 0); }
  mueve(i, x, z) { const q = this.q[i]; if (!q) return; const n = hip(x, z); if (!Number.isFinite(n)) return; q.jx = n > 1 ? x / n : x; q.jz = n > 1 ? z / n : z; }
  dir(q) { const n = hip(q.jx, q.jz); return n > .2 ? [q.jx / n, q.jz / n] : [Math.cos(q.a), Math.sin(q.a)]; }
  embiste(i) { const q = this.q[i]; if (!q || q.imp > 0 || !this.libre(q)) return false; const [x, z] = this.dir(q), f = this.bol ? 7.5 : 6.2; q.vx += x * f; q.vz += z * f; q.emb = this.bol ? .55 : .42; q.imp = 3; this.ev.push({ t: 'embiste', i }); return true; }
  rivales(q) { return this.js.map((i) => this.q[i]).filter((o) => o.s !== q.s); }
  usa(i) {
    const q = this.q[i]; if (!q?.pod || !this.libre(q)) return false; const p = q.pod; q.pod = null; if (p === 'gigante') q.grande = 6; if (p === 'veloz') q.veloz = 4.5; if (p === 'hielo') { const o = this.rivales(q).filter((o) => !(o.hielo > 0)).sort((a, b) => hip(a.x - q.x, a.z - q.z) - hip(b.x - q.x, b.z - q.z))[0]; if (o) { o.hielo = 2.4; if (!this.bol) o.vx = o.vz = 0; this.ev.push({ t: 'helado', i: o.i, x: i }); } }
    if (p === 'temblor') for (const o of this.rivales(q)) { const x = o.x - q.x, z = o.z - q.z, d = hip(x, z) || 1; if (d < 5.5) { const f = (this.bol ? 13 : 9) * (1 - d / 8); o.vx += x / d * f; o.vz += z / d * f; if (!this.bol && d < 3.2) this.tumba(o, q); } } this.ev.push({ t: p, i }); return true;
  }
  /** Avienta la pelota al compañero que quede más hacia donde apunta */
  pasa(i) { const q = this.q[i]; if (this.bol || !q?.pel || !this.libre(q)) return false; const [x, z] = this.dir(q), l = this.eq[q.s].map((k) => this.q[k]).filter((o) => o !== q && !o.pel && !(o.cae > 0)).map((o) => { const dx = o.x - q.x, dz = o.z - q.z, d = hip(dx, dz) || 1; return [(dx * x + dz * z) / d - d * .03, o]; }).sort((a, b) => b[0] - a[0]); if (!l.length) return false; const o = l[0][1], d = hip(o.x - q.x, o.z - q.z); q.pel = false; this.vue.push({ de: i, a: o.i, x: q.x, z: q.z, x0: q.x, z0: q.z, t: 0, T: Math.max(.25, d / 13), d }); this.ev.push({ t: 'pase', i }); return true; }
  /** En el círculo de las pelotas no se vale taclear a quien ataca */
  tumba(o, q) { if (o.cae > 0 || o.inm > 0 || (o.at && CESTOS.some((c) => hip(c.x - o.x, c.z - o.z) < 2.1))) return; o.cae = o.at ? 1.3 : .8; o.inm = o.cae + .9; if (o.pel) { o.pel = false; this.ev.push({ t: 'suelta', i: o.i }); } this.ev.push({ t: 'tacle', i: o.i, x: q.i }); }
  punto(q, k) { const m = this.metas[k]; this.pts += m.v; this.por[q.i] += m.v; q.ult = k; m.off = this.bol ? 6 : 1.2; this.ev.push({ t: 'punto', i: q.i, k, v: m.v }); }
  paso(dt) {
    this.t += dt; for (const m of this.metas) m.off = Math.max(0, m.off - dt); for (const c of this.caj) c.t = Math.max(0, c.t - dt); const Q = this.js.map((i) => this.q[i]);
    for (const q of Q) {
      for (const k of ['imp', 'emb', 'veloz', 'grande', 'hielo', 'cae', 'inm']) q[k] = Math.max(0, (q[k] || 0) - dt); const L = this.libre(q), v = (this.bol ? 6.1 : q.at ? (q.pel ? 4.5 : 4.9) : 4.7) * (q.veloz > 0 ? 1.5 : 1), ac = this.bol ? 2.1 : 9, k = L ? ac : this.bol ? .35 : 5;
      if (!(q.emb > 0)) { q.vx += ((L ? q.jx * v : 0) - q.vx) * Math.min(1, k * dt); q.vz += ((L ? q.jz * v : 0) - q.vz) * Math.min(1, k * dt); } else { q.vx *= 1 - .8 * dt; q.vz *= 1 - .8 * dt; } q.x += q.vx * dt; q.z += q.vz * dt; q.mov = hip(q.vx, q.vz); if (L && hip(q.jx, q.jz) > .2) q.a = Math.atan2(q.jz, q.jx);
      const r = this.r(q), X = AX - r, Z = AZ - r, re = this.bol ? .75 : 0; if (Math.abs(q.x) > X) { if (Math.abs(q.vx) > 4 && this.bol) this.ev.push({ t: 'pared', i: q.i }); q.x = Math.sign(q.x) * X; q.vx *= -re; } if (Math.abs(q.z) > Z) { if (Math.abs(q.vz) > 4 && this.bol) this.ev.push({ t: 'pared', i: q.i }); q.z = Math.sign(q.z) * Z; q.vz *= -re; }
    }
    if (!this.bol) for (const q of Q) for (const m of this.metas) { const x = q.x - m.x, z = q.z - m.z, d = hip(x, z) || .01, R = .62 + this.r(q); if (d < R) { q.x = m.x + x / d * R; q.z = m.z + z / d * R; const n = (q.vx * x + q.vz * z) / d; if (n < 0) { q.vx -= n * x / d; q.vz -= n * z / d; } } }
    for (let a = 0; a < Q.length; a++) for (let b = a + 1; b < Q.length; b++) {
      const p = Q[a], q = Q[b], x = q.x - p.x, z = q.z - p.z, d = hip(x, z) || .01, R = this.r(p) + this.r(q); if (d >= R || (!this.bol && (p.cae > 0 || q.cae > 0))) continue; const nx = x / d, nz = z / d, mp = this.masa(p), mq = this.masa(q), s = R - d; p.x -= nx * s * mq / (mp + mq); p.z -= nz * s * mq / (mp + mq); q.x += nx * s * mp / (mp + mq); q.z += nz * s * mp / (mp + mq);
      const v = (p.vx - q.vx) * nx + (p.vz - q.vz) * nz; if (v > 0) { const j = (1 + (this.bol ? .95 : .1)) * v / (1 / mp + 1 / mq); p.vx -= j / mp * nx; p.vz -= j / mp * nz; q.vx += j / mq * nx; q.vz += j / mq * nz; if (v > 3 && this.bol) this.ev.push({ t: 'choque', i: p.i, x: q.i, f: v }); }
      if (!this.bol && p.s !== q.s) { const fp = p.emb > 0 || p.grande > 0, fq = q.emb > 0 || q.grande > 0; if (fp && !(q.emb > 0 && !(p.grande > 0))) this.tumba(q, p); if (fq && !(p.emb > 0 && !(q.grande > 0))) this.tumba(p, q); }
    }
    for (const q of Q) {
      q.x = lim(q.x, -AX + this.r(q), AX - this.r(q)); q.z = lim(q.z, -AZ + this.r(q), AZ - this.r(q));
      for (const c of this.caj) if (!(c.t > 0) && !q.pod && this.libre(q) && hip(c.x - q.x, c.z - q.z) < this.r(q) + .35) { c.t = 8; q.pod = uno(Object.keys(PODS)); this.ev.push({ t: 'caja', i: q.i }); }
      if (q.at && this.libre(q)) { if (this.bol) this.metas.forEach((m, k) => { if (!(m.off > 0) && q.ult !== k && hip(m.x - q.x, m.z - q.z) < .5 && q.mov < 4.6) this.punto(q, k); }); else { if (!q.pel && CESTOS.some((c) => hip(c.x - q.x, c.z - q.z) < 1.35)) { q.pel = true; this.ev.push({ t: 'agarra', i: q.i }); } if (q.pel) this.metas.forEach((m, k) => { if (q.pel && !(m.off > 0) && q.ult !== k && hip(m.x - q.x, m.z - q.z) < 1.26) { q.pel = false; this.punto(q, k); } }); } }
      /* El que defiende no se puede quedar a vivir en un círculo: lo avienta */
      if (this.bol && !q.at) { const m = this.metas.find((m) => hip(m.x - q.x, m.z - q.z) < 1.5); q.est = m ? q.est + dt : Math.max(0, q.est - dt * 2); if (q.est > 2.6) { q.est = 0; const x = q.x - m.x, z = q.z - m.z, d = hip(x, z), f = d > .1; q.vx = (f ? x / d : m.x ? -Math.sign(m.x) : 1) * 10; q.vz = (f ? z / d : 0) * 10; this.ev.push({ t: 'bota', i: q.i }); } }
    }
    this.vue = this.vue.filter((b) => { const o = this.q[b.a]; b.t += dt; const u = Math.min(1, b.t / b.T); b.x = b.x0 + (o.x - b.x0) * u; b.z = b.z0 + (o.z - b.z0) * u; const c = u > .12 && u < .97 && Q.find((q) => !q.at && this.libre(q) && hip(q.x - b.x, q.z - b.z) < .62); if (c) { this.ev.push({ t: 'roba', i: c.i, x: b.de }); return false; } if (u < 1) return true; if (this.libre(o) && !o.pel) { o.pel = true; this.ev.push({ t: 'agarra', i: o.i }); } return false; });
  }
}
/** Bot. Piensa cada ratito, no en cada cuadro, y no siempre le atina */
export class PilotoG {
  constructor(c, i) { this.c = c; this.i = i; this.t = Math.random() * .3; this.m = null; this.tino = .55 + Math.random() * .3; this.ocio = 0; }
  paso(dt) {
    if ((this.t -= dt) > 0) return; this.t = .13 + Math.random() * .17; const c = this.c, q = c.q[this.i]; if (!c.libre(q)) return; const D = (a, b) => hip(a.x - b.x, a.z - b.z), R = c.rivales(q), cer = R.filter((o) => c.libre(o)).sort((a, b) => D(a, q) - D(b, q))[0]; let o = null, emb = false;
    if (q.pod && Math.random() < .1) { if (q.pod !== 'temblor' || (cer && D(cer, q) < 3)) c.usa(q.i); }
    if (q.at) {
      if (!c.bol && !q.pel) o = [...CESTOS].sort((a, b) => D(a, q) - D(b, q))[0]; else { const n = (m, k) => D(m, q) - (c.bol ? 0 : m.v * 1.1) - Math.min(3.5, ...R.map((x) => D(m, x))) * 1.3 + (k === this.m ? -1.6 : 0) + (m.off > 1 ? 4 : 0); const l = c.metas.map((m, k) => [k, n(m, k)]).filter(([k]) => k !== q.ult).sort((a, b) => a[1] - b[1]); this.m = l[0][0]; o = c.metas[this.m]; }
      if (!c.bol && q.pel && cer && D(cer, q) < 2.2 && Math.random() < .3 * this.tino) { const b = c.eq[q.s].map((k) => c.q[k]).find((x) => x !== q && !x.pel && c.libre(x) && Math.min(...R.map((y) => D(x, y))) > 2.4); if (b) { c.mueve(q.i, b.x - q.x, b.z - q.z); c.pasa(q.i); return; } }
      if (!q.pod && !q.pel) { const b = c.caj.find((b) => !(b.t > 0) && D(b, q) < 3); if (b && Math.random() < .7) o = b; }
      if (cer && D(cer, q) < (c.bol ? 2.6 : 1.7) && D(o, q) > 2 && Math.random() < .16) emb = true;
    } else {
      const cl = (x) => (c.bol ? Math.min(...c.metas.map((m, k) => (k === x.ult ? 9 : D(m, x)))) : (x.pel ? 0 : 5) + Math.min(...c.metas.map((m) => D(m, x))) * .4), y = c.eq[q.s], k = y.indexOf(q.i), ob = R.map((x) => [x, D(x, q) * .55 + cl(x) + (y.some((z, j) => j < k && c.q[z].obj === x.i) ? 4 : 0)]).sort((a, b) => a[1] - b[1])[0][0]; q.obj = ob.i;
      const m = c.metas.map((m, j) => [m, D(m, ob) + (j === ob.ult ? 6 : 0) - (c.bol ? 0 : m.v)]).sort((a, b) => a[1] - b[1])[0][0], d = D(ob, q), f = lim(d * .16, 0, .7), px = ob.x + ob.vx * f, pz = ob.z + ob.vz * f, w = d < (c.bol ? 3 : 2.6) ? 0 : .42; o = { x: px + (m.x - px) * w, z: pz + (m.z - pz) * w }; if (d < (c.bol ? 2.7 : 1.75) && (c.bol || ob.pel || Math.random() < .3) && Math.random() < .5 * this.tino) emb = true;
      if (c.bol && q.est > 1.9) o = { x: 0, z: 0 }; if (!c.bol) for (const s of CESTOS) if (D(o, s) < 2.9) { const d = D(o, s) || 1, u = d > .1 ? [(o.x - s.x) / d, (o.z - s.z) / d] : [-Math.sign(s.x), 0]; o = { x: s.x + u[0] * 2.9, z: s.z + u[1] * 2.9 }; }
    }
    const er = (1 - this.tino) * .9; let x = o.x - q.x + (Math.random() - .5) * er * 2, z = o.z - q.z + (Math.random() - .5) * er * 2; if (c.bol) { x -= q.vx * .42; z -= q.vz * .42; } if (q.at) for (const e of R) { const d = D(e, q); if (d < 2.6 && c.libre(e) && d < D(o, q) + 1) { const s = (2.6 - d) * (c.bol ? .8 : 1.5); x += (q.x - e.x) / d * s - (q.z - e.z) / d * s * .5; z += (q.z - e.z) / d * s + (q.x - e.x) / d * s * .5; } }
    if (!c.bol) for (const m of c.metas) { const d = D(m, q); if (m !== o && d < 1.5) { x += (q.x - m.x) / d * 1.2; z += (q.z - m.z) / d * 1.2; } } const n = hip(x, z) || 1, g = Math.min(1, n / (c.bol ? 1.2 : .5)); c.mueve(q.i, x / n * g, z / n * g); if (emb) c.embiste(q.i);
  }
}
