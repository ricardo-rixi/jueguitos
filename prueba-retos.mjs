import { Reto, Piloto, RETOS, mezcla } from './src/retos.js';
import assert from 'node:assert/strict';
for (const id in RETOS) for (const d of [0, .5, 1]) { const c = [0, 0]; let tm = 0; for (const ok of [0, 1]) for (let k = 0; k < 400; k++) { const r = new Reto(id, d), p = new Piloto(r, !!ok); let n = 0; while (r.s.fin === null) { const a = JSON.parse(JSON.stringify(r.s)); p.paso(1 / 60); r.paso(1 / 60); if (n % 30 === 0) mezcla(a, r.s, .5); assert(++n < 2000, id); } if (r.s.fin) c[ok]++; if (ok) tm += r.t; assert(r.t <= r.seg + .1); } console.log(id.padEnd(10), 'dif', d, 'queriendo acertar', (c[1] / 4).toFixed(0) + '%', 'queriendo fallar', (100 - c[0] / 4).toFixed(0) + '%', (tm / 400).toFixed(1) + 's'); assert(c[1] > 360 && c[0] < 20, id + d); }
console.log('retos ok');
