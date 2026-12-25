// Trazos de Dibuja y adivina: cada uno es [color, grueso, [x, y, x, y…]] en un lienzo de 1000 x 1100
export const COLORES_D = ['#1a1033', '#ff1f4b', '#ff8a1f', '#ffc400', '#1fa82e', '#1d7fe0', '#8a4b1f'], ANCHO = 1000, ALTO = 1100;
const num = (v, m) => Math.max(0, Math.min(m, Math.round(+v || 0)));
/** Une un pedacito que llegó del celular: n = trazos que hay, i = cuál es, f = desde qué número empieza, p = puntos */
export function junta(l, d) {
  if (!(d.n >= 0 && d.n <= 200)) return; if (l.length > d.n) l.length = d.n; if (!(d.i >= 0 && d.i < d.n) || !Array.isArray(d.p) || d.p.length > 900) return; while (l.length < d.i) l.push([COLORES_D[0], 14, []]);
  const c = COLORES_D.includes(d.c) ? d.c : COLORES_D[0], t = l[d.i] ||= [c, 14, []]; t[0] = c; t[1] = Math.max(6, Math.min(60, +d.w || 14)); const f = Math.max(0, d.f | 0); if (f <= t[2].length && t[2].length < 3000) { t[2].length = f; d.p.forEach((v, k) => t[2].push(num(v, (f + k) % 2 ? ALTO : ANCHO))); }
}
export function trazos(cv, l) { const c = cv.getContext('2d'), k = cv.width / ANCHO; c.setTransform(k, 0, 0, k, 0, 0); c.fillStyle = '#fff'; c.fillRect(0, 0, ANCHO, ALTO); c.lineCap = c.lineJoin = 'round'; for (const [col, w, p] of l) { if (!p?.length) continue; c.strokeStyle = c.fillStyle = col; c.lineWidth = w; if (p.length < 5) { c.beginPath(); c.arc(p[0], p[1], w / 2, 0, 7); c.fill(); if (p.length < 4) continue; } c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length - 2; i += 2) c.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[i + 2]) / 2, (p[i + 1] + p[i + 3]) / 2); c.lineTo(p[p.length - 2], p[p.length - 1]); c.stroke(); } }
