// Carrera de laberinto. Reglas sin pantalla. Las medidas van en cuadritos del laberinto.
const az = (n) => Math.floor(Math.random() * n), uno = (l) => l[az(l.length)], rev = (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = az(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]], RAD = .27, VEL = 2.05, PUNTOS = [10, 7, 5, 4, 3, 2, 1, 1];
/** Cada poder: nombre y qué tan seguido sale yendo hasta adelante y hasta atrás */
export const PODERES = { veloz: ['Súper velocidad', 3, 4], salto: ['Saltar pared', 3, 4], cascara: ['Cáscara', 4, 2], hielo: ['Congelar', 0, 3], cambio: ['Cambiar lugar', 0, 2] };
export class Mapa {
  /** w x h cuadritos. p[c] = paredes del cuadrito c: 1 arriba, 2 derecha, 4 abajo, 8 izquierda */
  constructor(w = 21, h = 11) {
    this.w = w; this.h = h; for (let v = 0; v < 90; v++) { this.p = new Uint8Array(w * h).fill(15); this.cava(); this.sal = this.c(0, h >> 1); this.meta = this.c(w - 1, h >> 1); this.dist = this.lejos(this.meta); if (this.dist[this.sal] >= 50 && this.dist[this.sal] <= 72) break; }
    const n = w * h, l = rev([...Array(n).keys()].filter((i) => this.dist[i] > 3 && this.dist[i] < this.dist[this.sal] + 14 && Math.abs(this.x(i)) + Math.abs(this.y(i) - (h >> 1)) > 2)), e = []; for (const i of l) { if (e.length >= 18) break; if (e.every((j) => Math.abs(this.x(i) - this.x(j)) + Math.abs(this.y(i) - this.y(j)) > 2)) e.push(i); } this.cajas = e;
  }
  c(x, y) { return y * this.w + x; } x(c) { return c % this.w; } y(c) { return Math.floor(c / this.w); }
  va(c, d) { const x = this.x(c) + DIR[d][0], y = this.y(c) + DIR[d][1]; return x < 0 || y < 0 || x >= this.w || y >= this.h ? -1 : this.c(x, y); }
  abre(c, d) { const o = this.va(c, d); if (o < 0) return; this.p[c] &= ~(1 << d); this.p[o] &= ~(1 << (d + 2) % 4); }
  libre(c, d) { return !(this.p[c] >> d & 1); }
  cava() {
    const ya = new Set([az(this.w * this.h)]), pila = [...ya]; while (pila.length) { const c = Math.random() < .82 ? pila.at(-1) : uno(pila), o = rev([0, 1, 2, 3]).find((d) => { const v = this.va(c, d); return v >= 0 && !ya.has(v); }); if (o === undefined) { pila.splice(pila.indexOf(c), 1); continue; } const v = this.va(c, o); this.abre(c, o); ya.add(v); pila.push(v); }
    // Casi sin callejones: así siempre hay otro camino y quien se equivoca puede alcanzar
    for (const c of rev([...Array(this.w * this.h).keys()])) { const l = [0, 1, 2, 3].filter((d) => !this.libre(c, d)); if (l.length === 3 && Math.random() < .5) { const q = l.filter((d) => this.va(c, d) >= 0); if (q.length) this.abre(c, uno(q)); } }
  }
  lejos(m) { const d = new Int16Array(this.w * this.h).fill(-1), q = [m]; d[m] = 0; for (const c of q) for (let k = 0; k < 4; k++) if (this.libre(c, k)) { const v = this.va(c, k); if (d[v] < 0) { d[v] = d[c] + 1; q.push(v); } } return d; }
}
export class Carrera {
  constructor(js, mapa = new Mapa()) {
    this.m = mapa; this.js = [...js]; this.t = 0; this.ll = []; this.cas = []; this.ev = []; this.caj = mapa.cajas.map((c) => ({ c, x: mapa.x(c) + .5, y: mapa.y(c) + .5, t: 0 })); const y0 = (mapa.h >> 1) + .5, n = js.length;
    this.q = Object.fromEntries(rev(js).map((i, k) => [i, { i, x: .3 + (k % 2) * .34, y: y0 + (n > 1 ? (Math.floor(k / 2) / Math.max(1, Math.ceil(n / 2) - 1) - .5) * .42 : 0), a: 0, vx: 0, vy: 0, jx: 0, jy: 0, co: 0, can: 1, sin: false, pod: null, hielo: 0, cae: 0, vel: 0, sal: null, inm: 0, mano: 0, lug: 0 }]));
  }
  celda(q) { return this.m.c(Math.max(0, Math.min(this.m.w - 1, Math.floor(q.x))), Math.max(0, Math.min(this.m.h - 1, Math.floor(q.y)))); }
  falta(q) { return q.lug ? -100 + q.lug : this.m.dist[this.celda(q)]; }
  orden() { return Object.values(this.q).sort((a, b) => this.falta(a) - this.falta(b)); }
  mueve(i, jx, jy, co) { const q = this.q[i]; if (!q) return; const m = Math.hypot(jx, jy); if (!(m >= 0)) return; const f = m > 1 ? 1 / m : 1; q.jx = jx * f; q.jy = jy * f; q.co = co ? 1 : 0; }
  avisa(t, i, x) { this.ev.push({ t, i, x }); }
  /** El que va ganando sin contar a i */
  puntero(i) { return this.orden().find((q) => q.i !== i && !q.lug); }
  usa(i) {
    const q = this.q[i]; if (!q || !q.pod || q.lug || q.hielo > 0 || q.cae > 0 || q.sal) return false; const p = q.pod;
    if (p === 'veloz') q.vel = 3; else if (p === 'cascara') { this.cas.push({ x: q.x - Math.cos(q.a) * .34, y: q.y - Math.sin(q.a) * .34, de: i, t: .7 }); if (this.cas.length > 24) this.cas.shift(); }
    else if (p === 'salto') { const c = this.celda(q), d = Math.abs(Math.cos(q.a)) > Math.abs(Math.sin(q.a)) ? (Math.cos(q.a) > 0 ? 1 : 3) : (Math.sin(q.a) > 0 ? 2 : 0), o = [d, (d + 1) % 4, (d + 3) % 4].find((k) => !this.m.libre(c, k) && this.m.va(c, k) >= 0); if (o === undefined) return false; const v = this.m.va(c, o); q.sal = { x0: q.x, y0: q.y, x1: this.m.x(v) + .5, y1: this.m.y(v) + .5, t: 0 }; q.a = Math.atan2(DIR[o][1], DIR[o][0]); }
    else { const o = this.puntero(i); if (!o || o.sal) return false; if (p === 'hielo') { if (o.inm > 0) return false; o.hielo = 2.4; this.avisa('helado', o.i, i); } else { [q.x, q.y, o.x, o.y] = [o.x, o.y, q.x, q.y]; q.vx = q.vy = o.vx = o.vy = 0; this.avisa('cambiado', o.i, i); } }
    q.pod = null; this.avisa(p, i); return true;
  }
  da(q) { const o = this.orden().filter((x) => !x.lug), f = o.length > 1 ? o.indexOf(q) / (o.length - 1) : .3, l = Object.entries(PODERES).map(([k, [, a, b]]) => [k, this.js.length < 2 && (k === 'hielo' || k === 'cambio') ? 0 : a + (b - a) * f]); let s = Math.random() * l.reduce((a, x) => a + x[1], 0); for (const [k, v] of l) { s -= v; if (s <= 0 && v) return k; } return 'veloz'; }
  /** Choque del círculo contra las paredes de su cuadrito y las esquinas */
  choca(q) {
    const m = this.m, R = RAD, cx = Math.max(0, Math.min(m.w - 1, Math.floor(q.x))), cy = Math.max(0, Math.min(m.h - 1, Math.floor(q.y))), c = m.c(cx, cy), g = .08;
    if (!m.libre(c, 0)) q.y = Math.max(q.y, cy + R + g); if (!m.libre(c, 2)) q.y = Math.min(q.y, cy + 1 - R - g); if (!m.libre(c, 3)) q.x = Math.max(q.x, cx + R + g); if (!m.libre(c, 1)) q.x = Math.min(q.x, cx + 1 - R - g);
    for (const [ex, ey] of [[cx, cy], [cx + 1, cy], [cx, cy + 1], [cx + 1, cy + 1]]) { const dx = q.x - ex, dy = q.y - ey, d = Math.hypot(dx, dy); if (d < R + g && d > 1e-6) { q.x = ex + dx / d * (R + g); q.y = ey + dy / d * (R + g); } }
  }
  paso(dt) {
    this.t += dt; const m = this.m; for (const b of this.caj) if (b.t > 0) b.t -= dt; for (const c of this.cas) if (c.t > 0) c.t -= dt;
    for (const q of Object.values(this.q)) {
      if (q.inm > 0) q.inm -= dt; if (q.vel > 0) q.vel -= dt; if (q.lug) { q.vx = q.vy = 0; continue; }
      if (q.sal) { const s = q.sal; s.t += dt / .55; const u = Math.min(1, s.t); q.x = s.x0 + (s.x1 - s.x0) * u; q.y = s.y0 + (s.y1 - s.y0) * u; if (u >= 1) { q.sal = null; q.vx = q.vy = 0; } continue; }
      if (q.hielo > 0) { q.hielo -= dt; if (q.hielo <= 0) q.inm = 3; q.vx = q.vy = 0; continue; } if (q.cae > 0) { q.cae -= dt; if (q.cae <= 0) q.inm = 1.2; q.x += q.vx * dt * .5; q.y += q.vy * dt * .5; q.vx *= Math.exp(-dt * 5); q.vy *= Math.exp(-dt * 5); this.choca(q); continue; }
      const j = Math.hypot(q.jx, q.jy), an = j > .18; let v = an ? VEL * Math.min(1, .35 + j * .75) : 0; const corre = q.co && an && !q.sin; if (corre) { v *= 1.42; q.can -= dt / 2.6; if (q.can <= 0) { q.can = 0; q.sin = true; } } else { q.can = Math.min(1, q.can + dt / 4.5); if (q.sin && q.can > .35) q.sin = false; } if (q.vel > 0) v *= 1.75;
      const px = q.x, py = q.y, tx = an ? q.jx / j * v : 0, ty = an ? q.jy / j * v : 0, k = 1 - Math.exp(-dt * 14); q.vx += (tx - q.vx) * k; q.vy += (ty - q.vy) * k;
      if (an) { // Ayudita: si por donde empujas hay pasillo, te va centrando para no atorarte en las esquinas
        const c = this.celda(q), h = Math.abs(q.jx) > Math.abs(q.jy), d = h ? (q.jx > 0 ? 1 : 3) : (q.jy > 0 ? 2 : 0), e = Math.min(1, dt * v * 2.6); if (m.libre(c, d) && m.va(c, d) >= 0) { if (h) q.y += (Math.floor(q.y) + .5 - q.y) * e; else q.x += (Math.floor(q.x) + .5 - q.x) * e; }
      }
      const n = Math.ceil(Math.hypot(q.vx, q.vy) * dt / .15) || 1; for (let s = 0; s < n; s++) { q.x += q.vx * dt / n; q.y += q.vy * dt / n; this.choca(q); }
      const mx = q.x - px, my = q.y - py; q.mov = Math.hypot(mx, my) / dt; if (an) q.a = Math.atan2(q.jy, q.jx);
      for (const b of this.caj) if (b.t <= 0 && Math.hypot(b.x - q.x, b.y - q.y) < .5) { b.t = 6; if (!q.pod) q.pod = this.da(q); this.avisa('caja', q.i, q.pod); }
      if (q.inm <= 0 && q.vel <= 0) { const z = this.cas.findIndex((c) => c.t <= 0 && Math.hypot(c.x - q.x, c.y - q.y) < .36); if (z >= 0) { const [c] = this.cas.splice(z, 1); q.cae = 1.25; this.avisa('resbala', q.i, c.de); } }
      if (this.celda(q) === m.meta && q.x > m.w - .62) { this.ll.push(q.i); q.lug = this.ll.length; q.pod = null; this.avisa('meta', q.i, q.lug); }
    }
  }
  /** Puntos de esta carrera: quienes no llegaron no suman */
  puntos() { return Object.fromEntries(this.ll.map((i, k) => [i, PUNTOS[k] || 1])); }
}
/** Un bot: sigue el camino a la meta, pero a veces se equivoca, se distrae con una caja y tarda en usar su poder */
export class PilotoL {
  constructor(car, i, tino = .52 + Math.random() * .16) { this.c = car; this.i = i; this.tino = tino; this.obj = null; this.ant = -1; this.esp = 1 + Math.random() * 2; this.vel = .5 + Math.random() * .18; this.vis = new Map(); }
  paso(dt) {
    const c = this.c, m = c.m, q = c.q[this.i]; if (!q || q.lug) return; const ce = c.celda(q); if (q.sal || q.hielo > 0 || q.cae > 0) { this.obj = null; return; }
    if (ce === m.meta) this.obj = m.meta; const lej = this.obj !== null && this.obj !== ce && ![0, 1, 2, 3].some((d) => m.libre(ce, d) && m.va(ce, d) === this.obj);
    if (ce !== m.meta && (this.obj === null || lej || (ce === this.obj && Math.hypot(q.x - m.x(ce) - .5, q.y - m.y(ce) - .5) < .22))) {
      this.vis.set(ce, (this.vis.get(ce) || 0) + 1); const l = [0, 1, 2, 3].filter((d) => m.libre(ce, d)).map((d) => m.va(ce, d)), s = l.filter((v) => v !== this.ant), o = s.length ? s : l, b = !q.pod && o.find((v) => c.caj.some((x) => x.c === v && x.t <= 0)); let v = l.reduce((a, x) => (m.dist[x] < m.dist[a] ? x : a)); if (b && Math.random() < .6) v = b; else if (o.length > 1 && Math.random() > this.tino && (this.vis.get(ce) || 0) < 2) v = uno(o); this.ant = ce; this.obj = v;
    }
    const dx = m.x(this.obj) + (this.obj === m.meta ? .75 : .5) - q.x, dy = m.y(this.obj) + .5 - q.y, d = Math.hypot(dx, dy) || 1; c.mueve(this.i, dx / d * this.vel, dy / d * this.vel, (q.can > .95 && Math.random() < .004) || (q.co && !q.sin));
    if (q.pod) { this.esp -= dt; if (this.esp <= 0) { if (q.pod === 'salto') { const o = [0, 1, 2, 3].filter((k) => !m.libre(ce, k) && m.va(ce, k) >= 0 && m.dist[m.va(ce, k)] < m.dist[ce] - 5)[0]; if (o === undefined) { this.esp = .25; if ((this.tar = (this.tar || 0) + .25) > 9) { this.tar = 0; q.pod = null; } return; } q.a = Math.atan2(DIR[o][1], DIR[o][0]); this.obj = null; } if (c.usa(this.i)) { this.esp = 1.2 + Math.random() * 3; this.tar = 0; } else this.esp = .8; } }
  }
}
