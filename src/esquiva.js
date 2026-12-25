// ¡Esquiva! Reglas sin pantalla. Unidades: el alto del video es 1 y x va de 0 a `ar`, ya en espejo.
const az = (a, b) => a + Math.random() * (b - a), uno = (l) => l[Math.floor(Math.random() * l.length)], D = Math.hypot, med = (a, b, u = .5) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
export const VIDAS = 3, TOPE = 25;
/** Convierte los puntos del detector en un cuerpo hecho de cápsulas. null si no se ve a nadie */
export function cuerpo(lm, ar) {
  if (!lm || lm.length < 29) return null; const p = lm.map((q) => [(1 - q.x) * ar, q.y]), v = (i) => (lm[i].visibility ?? 1) > .5, en = (i) => p[i][0] > -.02 && p[i][0] < ar + .02 && p[i][1] > -.03 && p[i][1] < 1.03;
  if (![11, 12, 23, 24].some((i) => v(i) && en(i)) || !(v(0) || v(7) || v(8))) return null; const h = med(p[11], p[12]), c = med(p[23], p[24]), w = Math.max(.045, Math.min(.34, Math.max(D(p[11][0] - p[12][0], p[11][1] - p[12][1]), D(h[0] - c[0], h[1] - c[1]) * .6)));
  const cab = med(med(p[7], p[8]), p[0], .3), l = [{ n: 'cabeza', a: [cab[0], cab[1] - w * .1], b: [cab[0], cab[1] + w * .08], r: w * .36 }], g = (n, i, j, r) => { if (v(i) && v(j)) l.push({ n, a: p[i], b: p[j], r: w * r }); };
  l.push({ n: 'torso', a: med(p[11], p[23], .08), b: p[23], r: w * .2 }, { n: 'torso', a: med(p[12], p[24], .08), b: p[24], r: w * .2 }, { n: 'torso', a: h, b: c, r: w * .3 }); for (const s of [0, 1]) { g('brazo', 11 + s, 13 + s, .15); g('brazo', 13 + s, 15 + s, .13); if (v(15 + s) && v(19 + s)) l.push({ n: 'mano', a: p[15 + s], b: med(p[15 + s], p[19 + s], 1.25), r: w * .12 }); g('pierna', 23 + s, 25 + s, .2); g('pierna', 25 + s, 27 + s, .15); if (v(27 + s) && v(31 + s) && p[31 + s]) l.push({ n: 'pie', a: p[27 + s], b: p[31 + s], r: w * .11 }); }
  const xs = l.flatMap((q) => [q.a[0] - q.r, q.a[0] + q.r, q.b[0] - q.r, q.b[0] + q.r]), ys = l.flatMap((q) => [q.a[1] - q.r, q.a[1] + q.r, q.b[1] - q.r, q.b[1] + q.r]);
  return { l, w, cab, h, c, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys), manos: [15, 16].filter(v).map((i) => p[i]), entero: v(27) && v(28) && en(27) && en(28) && en(0), dentro: en(0) && (en(23) || en(24)) };
}
const caja = (x, y, a, b) => { const p = Math.abs(x) - a, q = Math.abs(y) - b; return D(Math.max(p, 0), Math.max(q, 0)) + Math.min(Math.max(p, q), 0); }, R2 = Math.SQRT1_2;
/** Qué tan lejos está un punto de la cosa (negativo si está adentro). u: de 0 a 1, cuánto ha pasado del tiempo */
export function lejos(o, x, y, u = 1) { x -= o.x + (o.vx || 0) * u; y -= o.y + (o.vy || 0) * u; return o.t === 'o' ? D(x, y) - o.r : o.t === 'c' ? caja(x, y, o.r * .88, o.r * .88) : o.t === 'b' ? caja(x, y, o.a, o.h) : Math.min(caja((x + y) * R2, (y - x) * R2, o.r, o.r * .27), caja((x + y) * R2, (y - x) * R2, o.r * .27, o.r)); }
/** Partes del cuerpo que tocan algo. Perdona los roces */
export function toca(q, cosas, u = 1) { return q.l.filter((s) => cosas.some((o) => { for (let k = 0; k <= 8; k++) { const [x, y] = med(s.a, s.b, k / 8); if (lejos(o, x, y, u) < s.r * .72 - q.w * .04) return true; } return false; })); }
/** El mismo cuerpo movido a un lado, agachado o con los brazos pegados */
export function mueve(q, dx, ag, pega) {
  const pi = Math.max(q.y1 - q.c[1], q.w), baja = ag * pi * .62, f = ([x, y], n) => { let yy = y; if (y < q.c[1]) yy = y + baja; else yy = y + baja * Math.max(0, 1 - (y - q.c[1]) / pi); return [x + dx, yy]; };
  return { ...q, x0: q.x0 + dx, x1: q.x1 + dx, l: q.l.filter((s) => !(pega && (s.n === 'brazo' || s.n === 'mano'))).map((s) => ({ ...s, a: f(s.a), b: f(s.b) })).concat(pega ? [-1, 1].map((k) => ({ n: 'brazo', a: f([q.h[0] + k * q.w * .5, q.h[1]]), b: f([q.c[0] + k * q.w * .45, q.c[1]]), r: q.w * .14 })) : []) };
}
export function sePuede(q, cosas, ar) { for (const pega of [0, 1]) for (const ag of [0, .4, .75]) for (let k = 0; k <= 26; k++) { const dx = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * q.w * .25, m = mueve(q, dx, ag, pega); if (dx && (m.x0 < .01 || m.x1 > ar - .01)) continue; if (!toca(m, cosas).length) return true; } return false; }
/** Qué sale en cada nivel. C chica, M mediana, G grande, A barra para agacharse, * se mueve */
export const NIVELES = ['C', 'C', 'M', 'CC', 'M', 'CM', 'A', 'MM', 'G', 'CCM', 'GC', 'A', 'M*M', 'GM', 'AC', 'MMC*', 'G*', 'GMC', 'AM*', 'G*M'];
export function genera(n, q, ar) {
  const k = NIVELES[Math.min(n - 1, NIVELES.length - 1)], esp = 1 + Math.max(0, n - NIVELES.length) * .05; for (let z = 0; z < 90; z++) {
    const l = [], w = q.w; for (let i = 0; i < k.length; i++) { const c = k[i]; if (c === '*') continue; const an = k[i + 1] === '*'; let o; if (c === 'A') { const y1 = q.cab[1] + w * az(.12, .4), y0 = Math.max(-.02, q.cab[1] - w * 1.1); o = { t: 'b', x: ar / 2, y: (y0 + y1) / 2, a: ar / 2 + .05, h: (y1 - y0) / 2, k: 'A' }; } else {
        const r = w * esp * { C: az(.36, .5), M: az(.62, .8), G: az(1.05, 1.3) }[c], s = l.length ? null : c === 'G' ? q.l.find((e) => e.n === 'torso') : uno([q.l[0], ...q.l.filter((e) => e.n !== 'pie' && e.n !== 'pierna')]), t = s ? med(s.a, s.b, Math.random()) : [az(q.x0 - w * .9, q.x1 + w * .9), az(q.y0 - w * .1, q.c[1] + w * .6)]; o = { t: uno(['x', 'c', 'o', 'x']), x: t[0] + (s ? az(-.25, .25) * r : 0), y: t[1] + (s ? az(-.25, .25) * r : 0), r, k: c }; }
      if (an) { const d = az(1.1, 1.8) * w * (Math.random() < .5 ? -1 : 1); o.vx = d; o.x -= d; } l.push(o); }
    if (l.some((o, i) => o.t !== 'b' && (o.x + (o.vx || 0) < o.r * .5 || o.x + (o.vx || 0) > ar - o.r * .5 || o.y < o.r * .3 || l.some((e, j) => j < i && e.t !== 'b' && D(e.x + (e.vx || 0) - o.x - (o.vx || 0), e.y - o.y) < (e.r + o.r) * .9)))) continue; if (toca(q, l).length && sePuede(q, l, ar)) return l;
  } return [{ t: 'x', x: q.l[0].a[0], y: q.l[0].a[1], r: q.w * .45, k: 'C' }];
}
