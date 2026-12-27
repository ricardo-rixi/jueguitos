// Luz roja, luz verde. Uno es el semáforo y decide cuándo voltear. Los demás corren agitando el celular y se congelan.
export const NX = 18, NZ = 7.8, SAL = -16.8, META = 14, DURAN = 100, AMA = .65, GRA = .4, ROJ = 2.6, ESP = .8, VMAX = 2.55;
export const PODL = ['auto', 'veloz', 'empuja', 'brinca']; const lim = (v, a, b) => Math.max(a, Math.min(b, v));
export class Calle {
  constructor(js, sem) {
    this.js = js; this.sem = sem; this.co = js.filter((i) => i !== sem); this.luz = 'verde'; this.tl = 0; this.t = 0; this.lle = []; this.ev = []; this.vis = 0; this.q = {}; this.caj = []; this.cha = []; this.nc = 0; this.sp = .5; const n = this.co.length;
    this.co.forEach((i, k) => { const z = n === 1 ? 0 : -NZ + 1 + k * (NZ * 2 - 2) / (n - 1); this.q[i] = { i, k, x: SAL, z, v: 0, f: 0, vu: 0, sx: SAL, pod: null, auto: false, vel: 0, hie: false, meta: 0, emp: 0, bri: 0, inm: true, vistas: 0, mx: SAL }; for (const l of [0, 1]) this.caj.push({ k, l, z, t: 0, x: this.azar(l) }); });
  }
  /** Dónde sale la cajita: cada vez en otro lado */
  azar(l) { return l ? 1 + Math.random() * (META - 3) : SAL + 3.5 + Math.random() * (-SAL - 4); }
  /** Un charco de la nada, en cualquier parte. Casi siempre en el camino de alguien */
  charco() { const l = this.co.map((i) => this.q[i].z), z = Math.random() < .7 ? l[Math.floor(Math.random() * l.length)] + (Math.random() - .5) * 1.1 : (Math.random() * 2 - 1) * (NZ - .6); this.cha.push({ id: ++this.nc, x: SAL + 2.4 + Math.random() * (META - SAL - 3.6), z, r: .75 + Math.random() * .85, a: Math.random() * 6.28, t: 0, v: 5 + Math.random() * 6 }); }
  /** Qué tan fuerte agita, de 0 a 1 */
  mueve(i, f) { const q = this.q[i]; if (q && Number.isFinite(f)) q.f = lim(f, 0, 1); }
  /** El semáforo voltea, o se regresa antes de tiempo */
  voltea(i) { if (i !== this.sem) return false; if (this.luz === 'verde' && this.tl >= ESP) { this.pon('amarilla'); return true; } if (this.luz === 'roja' && this.tl > .8) { this.pon('verde'); return true; } return false; }
  pon(l) { this.luz = l; this.tl = 0; this.ev.push({ t: l }); if (l === 'verde') for (const i of this.co) { const q = this.q[i]; q.hie = false; q.inm = false; } }
  usa(i) {
    const q = this.q[i], p = q?.pod; if (!p || q.meta || q.vu > 0) return false; if (p === 'empuja') { const o = this.co.map((x) => this.q[x]).filter((x) => x !== q && !x.meta && !(x.vu > 0)).sort((a, b) => b.x - a.x)[0]; if (!o) return false; o.emp = .45; this.ev.push({ t: 'empuja', i, x: o.i }); } else if (this.luz !== 'verde') return false; else { if (p === 'veloz') q.vel = 3; else q.bri = .55; this.ev.push({ t: p, i }); } q.pod = null; return true;
  }
  enCharco(q) { return this.cha.some((c) => c.t > .15 && Math.abs(c.x - q.x) < c.r && Math.abs(c.z - q.z) < c.r * .62 + .25); }
  paso(dt) {
    this.t += dt; this.tl += dt; if (this.luz === 'amarilla' && this.tl >= AMA) this.pon('roja'); else if (this.luz === 'roja' && this.tl >= ROJ) this.pon('verde');
    for (const b of this.caj) if (b.t > 0 && (b.t = Math.max(0, b.t - dt)) < 8.5 && !b.m) { b.m = 1; b.x = this.azar(b.l); } else if (!b.t) b.m = 0; for (const h of this.cha) h.t += dt; this.cha = this.cha.filter((h) => h.t < h.v); if ((this.sp -= dt) < 0) { this.sp = .35 + Math.random() * .8; if (this.cha.length < 6 + this.co.length) this.charco(); }
    for (const i of this.co) {
      const q = this.q[i]; if (q.meta) { q.meta += dt; q.v = q.x < META + .9 ? 1.6 : 0; q.x = Math.min(META + .9, q.x + q.v * dt); continue; } if (q.vu > 0) { q.vu = Math.max(0, q.vu - dt); q.x = q.vu ? SAL + (q.sx - SAL) * Math.min(1, q.vu / .8) : SAL; q.v = 0; continue; }
      q.vel = Math.max(0, q.vel - dt); if (q.emp > 0) { q.emp -= dt; q.x = Math.max(SAL, q.x - 7 * dt); continue; } if (q.bri > 0) { q.bri -= dt; q.x += 5.5 * dt; } const ch = this.enCharco(q); let m = q.hie ? 0 : q.f * (VMAX - .08 * this.co.length) * (q.vel > 0 ? 1.7 : 1); q.v += (m - q.v) * Math.min(1, dt * (m < q.v ? (ch ? 2.6 : 9) : 8)); if (q.hie) q.v = 0; if (q.v < .03) q.v = 0; q.x += q.v * dt; q.mx = Math.max(q.mx, q.x);
      const b = this.caj.find((c) => c.k === q.k && !c.t && Math.abs(c.x - q.x) < .55); if (b && (!q.pod || !q.auto)) { let p = PODL[Math.floor(Math.random() * 4)]; if (p === 'auto' && q.auto) p = 'veloz'; if (p !== 'auto' && q.pod) p = q.auto ? null : 'auto'; if (p) { b.t = 9; if (p === 'auto') q.auto = true; else q.pod = p; this.ev.push({ t: 'caja', i, p }); } }
      if (q.x >= META) { q.meta = .001; this.lle.push(i); this.ev.push({ t: 'llega', i, n: this.lle.length }); continue; }
      if (this.luz === 'roja' && this.tl > GRA && !q.hie && !q.inm && !(q.bri > 0) && (q.f > .1 || q.v > .55)) { if (q.auto) { q.auto = false; q.hie = true; q.v = 0; this.ev.push({ t: 'auto', i }); } else { this.ev.push({ t: 'visto', i }); this.vis++; q.vistas++; q.sx = q.x; q.vu = 1.1; q.v = 0; q.inm = true; q.vel = 0; } }
    }
  }
  get rank() { return [...this.lle, ...this.co.filter((i) => !this.lle.includes(i)).sort((a, b) => this.q[b].x - this.q[a].x)]; }
}
/** Bot. A veces reacciona tarde */
export class PilotoZ {
  constructor(c, i) { this.c = c; this.i = i; this.l = ''; this.d = 0; this.f = .7; }
  paso(dt) {
    const c = this.c; if (this.i === c.sem) { if (this.l !== c.luz) { this.l = c.luz; this.d = c.luz === 'verde' ? ESP + Math.random() * 2 : 1.1 + Math.random() * 1.5; } if ((this.d -= dt) < 0) { this.d = 9; c.voltea(this.i); } return; }
    if (this.l !== c.luz) { const a = this.l; this.l = c.luz; if (c.luz === 'amarilla') this.d = .25 + Math.random() * .85 + (Math.random() < .14 ? .5 : 0); else if (c.luz === 'verde') { this.d = .2 + Math.random() * .5; this.f = .5 + Math.random() * .4; } else if (a === '') this.d = 0; }
    this.d -= dt; const q = c.q[this.i]; if (c.luz === 'verde') c.mueve(this.i, this.d < 0 ? this.f : 0); else if (this.d < 0) c.mueve(this.i, 0); if (q.pod && Math.random() < dt * .8) c.usa(this.i);
  }
}
