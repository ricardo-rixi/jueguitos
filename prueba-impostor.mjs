import { Casa, esMala, COSAS } from './src/impostor.js';
import assert from 'node:assert/strict';
const TR = +(process.argv[2] || .7), CE = +(process.argv[3] || 1.2);
const az = (n) => Math.floor(Math.random() * n), uno = (l) => l[az(l.length)];
for (let n = 2; n <= 8; n++) {
  let cui = 0, rs = 0, imb = 0, fan = 0, N = 3000; for (let v = 0; v < N; v++) {
    const g = [...'abcdefgh'].slice(0, n), b = n < 4 ? ['B1', 'B2', 'B3'].slice(0, 5 - n) : [], c = new Casa(g, b); assert.equal(c.imps.length, n >= 7 ? 2 : 1); if (b.includes(c.imps[0])) imb++; const sos = {};
    while (!c.fin) {
      c.nueva(); assert(c.r <= 8); assert(c.at.length >= 1 && new Set(c.at).size === c.at.length && c.at.every((i) => c.vivos.includes(i))); if (b.length && c.vivos.some((i) => b.includes(i))) assert(c.at.some((i) => b.includes(i)));
      if (!b.length && c.vivos.length >= 6) assert.equal(c.at.length, 3);
      for (const i of c.at) if (g.includes(i)) { const m = c.ops[i].filter((o) => esMala(c.pide, o)).length; assert.equal(c.ops[i].length, 3); assert.equal(new Set(c.ops[i]).size, 3); assert.equal(m, c.esImp(i) ? 2 : 0); c.elige(i, c.esImp(i) && Math.random() < TR ? c.ops[i].find((o) => esMala(c.pide, o)) : c.ops[i].find((o) => !esMala(c.pide, o))); }
      const v0 = c.vida, res = c.resuelve(); assert.equal(res.length, c.at.length); const malas = res.filter((x) => x.m).length; for (const i of c.at) sos[i] = (sos[i] || 0) + (malas ? 1 : -.6); if (c.fin) break;
      const vot = c.humanos(); for (const i of vot) c.quiere[i] = malas && Math.random() < .75 ? 1 : 0;
      for (const i of vot) if (c.esImp(i) && Math.random() < .4) { const bl = c.blancos(i); if (bl.length) { if (b.length) assert(bl.every((x) => b.includes(x))); c.siembra(i, uno(bl)); } } for (const i of vot) if (Math.random() < .12) c.oler(i);
      if (c.discuten(vot)) { c.daMision(vot); if (c.mision) assert(vot.includes(c.mision.i)); for (const i of vot) { const cand = c.vivos.filter((x) => x !== i && !(c.esImp(i) && c.esImp(x) && c.conocen)).sort((p, q) => (sos[q] || 0) - (sos[p] || 0) + (Math.random() - .5) * 1.6); c.vota(i, (sos[cand[0]] || 0) > CE ? cand[0] : 'nadie'); } assert(!c.vota(vot[0], 'nadie')); c.juicio(vot); assert(c.vida >= 0 && c.vida <= 5); if (c.fin) break; }
      const f = c.cierra(); if (f) { fan++; assert(!c.vivos.includes(f)); } if (!c.humanos().length) break;
    }
    if (c.fin === 'cui') cui++; rs += c.r;
  }
  console.log(`${n} jugadores: ganan cuidadores ${(cui / N * 100).toFixed(0)}%, rondas ${(rs / N).toFixed(1)}, apestados ${(fan / N).toFixed(2)}${n < 4 ? `, impostor bot ${(imb / N * 100).toFixed(0)}%` : ''}`);
}
for (const k in COSAS) assert(Object.keys(COSAS[k].b).length >= 3 && Object.keys(COSAS[k].m).length >= 2); console.log('impostor ok');
