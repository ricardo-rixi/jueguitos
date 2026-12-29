// Copia la pose: reglas sin pantalla. Cada brazo se mide con dos ángulos: 0 es hacia abajo, 90 hacia afuera, 180 hacia arriba y negativo hacia adentro.
const lim = (v, a, b) => Math.max(a, Math.min(b, v)), bar = (l) => { l = [...l]; for (let k = l.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [l[k], l[j]] = [l[j], l[k]]; } return l; };
/** i y d: brazo izquierdo y derecho de la PANTALLA (como en un espejo). inc: qué tanto se inclina el cuerpo. pie: levanta esa pierna. abre: piernas abiertas */
export const POSES = [
  { n: 'Brazos arriba', i: [168, 174], d: [168, 174], v: 1 }, { n: 'Haz una T', i: [90, 90], d: [90, 90], v: 1 }, { n: 'Manos en la cintura', i: [48, -42], d: [48, -42], v: 1 }, { n: 'Fortachón', i: [88, 176], d: [88, 176], v: 1 }, { n: 'Pide la palabra', i: [12, 8], d: [168, 175], v: 1 }, { n: 'Saluda', i: [12, 8], d: [70, 160], v: 1 },
  { n: 'Superhéroe', i: [172, 176], d: [48, -42], v: 2 }, { n: 'Robot', i: [88, 176], d: [88, 4], v: 2 }, { n: 'Casita', i: [138, -142], d: [138, -142], v: 2 }, { n: 'Tetera', i: [48, -42], d: [80, 140], v: 2 }, { n: 'Reloj a las tres', i: [170, 176], d: [90, 90], v: 2 }, { n: 'Avión de lado', i: [55, 55], d: [125, 125], v: 2 }, { n: 'Arquero', i: [90, 90], d: [88, -92], v: 2 },
  { n: 'Palmera con viento', i: [140, 140], d: [165, -150], inc: 16, v: 3 }, { n: 'Changuito', i: [105, -125], d: [55, -60], v: 3 }, { n: 'Rayo', i: [125, 60], d: [60, 125], inc: -8, v: 3 }, { n: 'Flamenco', i: [90, 90], d: [90, 90], pie: 1, v: 3, p: 1 }, { n: 'Estrella', i: [128, 128], d: [128, 128], abre: 1, v: 3, p: 1 }, { n: 'Futbolista', i: [60, 60], d: [120, 120], pie: 2, v: 3, p: 1 },
];
export const NPO = 8, TPO = [0, 7, 6, 5.5];
/** Las mismas poses para todos: 3 fáciles, 3 regulares y 2 más locas. pies: si se le ven los pies a quien juega */
export function lista(sem) { return [...sem[0].slice(0, 3), ...sem[1].slice(0, 3), ...sem[2].slice(0, 2)]; }
export const semilla = () => [1, 2, 3].map((v) => bar(POSES.map((_, k) => k).filter((k) => POSES[k].v === v && !POSES[k].p)));
export const conPies = (l) => { const p = bar(POSES.map((_, k) => k).filter((k) => POSES[k].p)); return [...l.slice(0, 7), p[0]]; };
const dif = (a, b) => Math.abs(((a - b + 540) % 360) - 180);
/** Ángulo de un pedazo de brazo en la pantalla. s: 0 izquierda, 1 derecha */
export const angulo = (a, b, s) => Math.atan2((b[0] - a[0]) * (s ? 1 : -1), b[1] - a[1]) * 180 / Math.PI;
/** Qué tanto se parece, de 0 a 1, y cada pedazo por separado. q viene de cuerpo() */
export function parecido(q, P) {
  if (!q) return { t: 0, l: [] }; const l = []; for (const s of [0, 1]) { const m = s ? P.d : P.i, A = 11 + s, B = 13 + s, C = 15 + s, ba = m[0] < 25, f = (i, j, g, flo) => (q.v(i) && q.v(j) ? lim(1 - (dif(angulo(q.p[i], q.p[j], s), g) - flo) / 46, 0, 1) : ba ? .8 : 0); l.push(f(A, B, m[0], 12), f(B, C, m[1], 15)); }
  if (P.inc) { const a = Math.atan2(q.h[0] - q.c[0], q.c[1] - q.h[1]) * 180 / Math.PI; l.push(lim(1 - (Math.abs(a - P.inc) - 6) / 16, 0, 1)); } if (P.pie || P.abre) { const v = [25, 26, 27, 28].every((i) => q.v(i)); if (!v) l.push(0); else if (P.abre) l.push(lim((Math.abs(q.p[27][0] - q.p[28][0]) / q.w - 1) / .7, 0, 1)); else { const d = P.pie === 1 ? 0 : 1, sube = q.p[28 - d][1] - q.p[27 + d][1], otro = -sube; l.push(lim(Math.max(sube, otro) / q.w / .45, 0, 1)); } }
  const m = l.reduce((a, b) => a + b, 0) / l.length; return { t: lim(m * .75 + Math.min(...l) * .25, 0, 1), l };
}
/** Puntos de 0 a 100. Es generoso: con parecerse bastante ya es 100 */
export const puntos = (t) => Math.round(lim(t / .9, 0, 1) * 20) * 5;
/** Los puntos del cuerpo de la figura, con hombros separados 1 */
export function figura(P) { const g = (a, s, k) => [Math.sin(a * Math.PI / 180) * (s ? 1 : -1) * k, Math.cos(a * Math.PI / 180) * k], t = (P.inc || 0) * Math.PI / 180, C = [0, 1.55], r = ([x, y]) => [C[0] + (x - C[0]) * Math.cos(t) - (y - C[1]) * Math.sin(t), C[1] + (x - C[0]) * Math.sin(t) + (y - C[1]) * Math.cos(t)], o = { h: [r([-.5, 0]), r([.5, 0])], ca: r([0, -.72]), c: [[-.32, 1.55], [.32, 1.55]], b: [], p: [] }; for (const s of [0, 1]) { const m = s ? P.d : P.i, a = o.h[s], u = g(m[0], s, .8), e = [a[0] + u[0], a[1] + u[1]], w = g(m[1], s, .75); o.b.push([a, e, [e[0] + w[0], e[1] + w[1]]]); const c = o.c[s], q = P.pie === s + 1; o.p.push(q ? [c, [c[0] + (s ? .55 : -.55), 2.05], [c[0] + (s ? .1 : -.1), 2.6]] : P.abre ? [c, [c[0] + (s ? .4 : -.4), 2.35], [c[0] + (s ? .8 : -.8), 3.15]] : [c, [c[0], 2.4], [c[0], 3.25]]); } return o; }
