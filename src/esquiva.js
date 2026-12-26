// ¡Esquiva! Reglas sin pantalla. cuerpo(): el alto del video es 1 y x va de 0 a `ar`, ya en espejo. El juego usa la medida del personaje (3.2 de alto).
const az = (a, b) => a + Math.random() * (b - a), uno = (l) => l[Math.floor(Math.random() * l.length)], lim = (v, a, b) => Math.max(a, Math.min(b, v)), D = Math.hypot, med = (a, b, u = .5) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
export const VIDAS = 3, DURA = 45, LIM = 3.1;
/** Convierte los puntos del detector en un cuerpo hecho de cápsulas. null si no se ve a nadie */
export function cuerpo(lm, ar) {
  if (!lm || lm.length < 29) return null; const p = lm.map((q) => [(1 - q.x) * ar, q.y]), v = (i) => (lm[i].visibility ?? 1) > .5, en = (i) => p[i][0] > -.02 && p[i][0] < ar + .02 && p[i][1] > -.03 && p[i][1] < 1.03;
  if (![11, 12, 23, 24].some((i) => v(i) && en(i)) || !(v(0) || v(7) || v(8))) return null; const h = med(p[11], p[12]), c = med(p[23], p[24]), w = Math.max(.045, Math.min(.34, Math.max(D(p[11][0] - p[12][0], p[11][1] - p[12][1]), D(h[0] - c[0], h[1] - c[1]) * .6)));
  const cab = med(med(p[7], p[8]), p[0], .3), l = [{ n: 'cabeza', a: [cab[0], cab[1] - w * .1], b: [cab[0], cab[1] + w * .08], r: w * .36 }], g = (n, i, j, r) => { if (v(i) && v(j)) l.push({ n, a: p[i], b: p[j], r: w * r }); };
  l.push({ n: 'torso', a: med(p[11], p[23], .08), b: p[23], r: w * .2 }, { n: 'torso', a: med(p[12], p[24], .08), b: p[24], r: w * .2 }, { n: 'torso', a: h, b: c, r: w * .3 }); for (const s of [0, 1]) { g('brazo', 11 + s, 13 + s, .15); g('brazo', 13 + s, 15 + s, .13); if (v(15 + s) && v(19 + s)) l.push({ n: 'mano', a: p[15 + s], b: med(p[15 + s], p[19 + s], 1.25), r: w * .12 }); g('pierna', 23 + s, 25 + s, .2); g('pierna', 25 + s, 27 + s, .15); if (v(27 + s) && v(31 + s) && p[31 + s]) l.push({ n: 'pie', a: p[27 + s], b: p[31 + s], r: w * .11 }); }
  const xs = l.flatMap((q) => [q.a[0] - q.r, q.a[0] + q.r, q.b[0] - q.r, q.b[0] + q.r]), ys = l.flatMap((q) => [q.a[1] - q.r, q.a[1] + q.r, q.b[1] - q.r, q.b[1] + q.r]);
  return { p, v, l, w, cab, h, c, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys), manos: [15, 16].filter(v).map((i) => p[i]), entero: v(27) && v(28) && en(27) && en(28) && en(0), dentro: en(0) && (en(23) || en(24)) };
}
/** Pasa de tu cuerpo al personaje: a los lados, agacharse, saltar, inclinarse y brazos. b es la postura normal, tomada al empezar */
export function control(q, b) {
  const dy = (q.h[1] - b.y) / b.w, ang = (i, j) => (q.v(i) && q.v(j) ? Math.atan2(q.p[i][1] - q.p[j][1], q.p[j][0] - q.p[i][0]) : null);
  return { x: lim((q.h[0] - b.x) / b.w * 1.75, -LIM, LIM), ag: lim((dy - .14) / .85, 0, 1), sa: lim((-dy - .1) * 2.1, 0, 1.7), inc: lim(Math.atan2(q.h[0] - q.c[0], Math.max(.02, q.c[1] - q.h[1])), -.7, .7), cab: lim(Math.atan2(q.p[8][1] - q.p[7][1], Math.abs(q.p[8][0] - q.p[7][0]) + .001) * -.8, -.5, .5), br: [[ang(11, 13), ang(13, 15)], [ang(12, 14), ang(14, 16)]] };
}
export const quieto = () => ({ x: 0, ag: 0, sa: 0, inc: 0, cab: 0, br: [[null, null], [null, null]] });
/** Lo que se golpea del personaje: cabeza y panza. Los brazos y los pies no cuentan, para que sea justo */
export function bultos(c) { const s = 1 - .42 * c.ag, i = Math.sin(c.inc); return [{ n: 'cabeza', x: c.x + i * 1.5 * s, y: 2.32 * s + c.sa, r: .62 }, { n: 'panza', x: c.x + i * .6, y: 1.2 * s + c.sa, r: .5 }]; }
const KS = ['pastel', 'pastel', 'tomate', 'pelota', 'sandia'], RK = { pastel: .46, tomate: .32, pelota: .42, sandia: .62 };
/** Todo lo que vuela en un turno. alto: palo para agacharse. bajo: palo para saltar */
export class Lluvia {
  constructor() { this.t = 0; this.l = []; this.ev = []; this.sig = 1.4; this.barra = 8.5; this.vida = VIDAS; this.bien = 0; this.inm = 0; this.hist = []; this.id = 0; this.racha = 0; }
  get nivel() { return Math.min(1, this.t / 38); }
  lanza(k, x, y, dur, de = null) { const o = { id: ++this.id, k, x, y, r: RK[k] || .3, dur, t: 0, de }; this.l.push(o); this.ev.push({ t: 'lanza', o }); return o; }
  /** Un compañero avienta un pastel. col y fil van de 0 a 2; si le apuntó más o menos bien, se corrige tantito */
  ataca(de, col, fil, c) { const x = (col - 1) * 2.1, y = [2.25, 1.3, .7][fil]; return this.lanza('pastel', Math.abs(x - c.x) < 1.15 ? c.x + (x - c.x) * .35 : x, y, 1.45, de); }
  paso(dt, c) {
    this.t += dt; if (this.inm > 0) this.inm -= dt; this.hist.push([this.t, c.sa, bultos(c)[0].y + .55]); while (this.hist.length && this.hist[0][0] < this.t - .32) this.hist.shift(); const n = this.nivel, dur = 1.95 - .75 * n;
    if (this.t > this.barra) { this.barra = this.t + az(5.5, 8) - 2 * n; const k = Math.random() < .55 ? 'alto' : 'bajo'; this.lanza(k, 0, k === 'alto' ? 2.3 : .3, dur + .35); this.sig = this.t + 1.15; }
    else if (this.t > this.sig) { this.sig = this.t + (1.5 - .85 * n) * az(.8, 1.2); const cae = this.t + dur, b = this.l.some((o) => (o.k === 'alto' || o.k === 'bajo') && Math.abs(this.t + o.dur * (1 - o.t) - cae) < .7); if (!b) { const x = Math.random() < .68 ? lim(c.x + az(-.55, .55), -LIM, LIM) : az(-LIM, LIM), k = uno(KS); this.lanza(k, x, uno([2.25, 2.1, 1.3, 1.2, .8]), dur); if (n > .45 && Math.random() < .35) { const x2 = x + (x > 0 ? -1 : 1) * az(2.7, 3.6); this.lanza(uno(KS), lim(x2, -LIM, LIM), uno([2.2, 1.3]), dur + .12); } } }
    for (const o of this.l) { o.t += dt / o.dur; if (o.t < 1 || o.ya) continue; o.ya = true; let g = null; if (o.k === 'alto') { if (this.hist.every((h) => h[2] > 2.02)) g = 'cabeza'; } else if (o.k === 'bajo') { if (this.hist.every((h) => h[1] < .34)) g = 'pies'; } else g = bultos(c).find((b) => D(b.x - o.x, b.y - o.y) < (b.r + o.r) * .8)?.n || null;
      if (g && this.inm <= 0) { this.vida--; this.inm = 1.1; this.racha = 0; o.pego = g; this.ev.push({ t: 'pega', o, g }); } else if (!g) { this.bien++; this.racha++; this.ev.push({ t: 'libra', o }); } }
    this.l = this.l.filter((o) => (o.pego ? false : o.t < 1.35)); return this.vida > 0;
  }
}
