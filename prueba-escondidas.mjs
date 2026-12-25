import { Escondite, LUGARES } from './src/escondidas.js';
import assert from 'node:assert/strict';
const L = Object.keys(LUGARES), uno = (l) => l[Math.floor(Math.random() * l.length)];
for (let n = 2; n <= 8; n++) {
  let rs = 0, sal = 0, tot = 0; for (let v = 0; v < 2000; v++) {
    const js = [...'abcdefgh'].slice(0, n), e = new Escondite(js); let w = null, ant = null;
    while (!w) {
      e.nueva(); assert.notEqual(e.busca, ant); ant = e.busca; assert.equal(e.esc.length, n - 1); assert(!e.esconde(e.busca, 'torre')); for (const i of e.esc) if (Math.random() < .9) assert(e.esconde(i, uno(L))); e.completa(); assert(e.todos()); assert(!e.esconde(e.esc[0], 'torre'));
      const p0 = { ...e.pts }; let k = 0; while (!e.acabo()) { const l = uno(e.libres()), h = e.abre(l); assert(h.every((i) => e.en[i] === l)); assert.equal(e.abre(l), null); k++; } assert(k <= (n < 4 ? 3 : 4)); const s = e.cierra(); assert.equal(s.length + e.hallados.length, n - 1);
      for (const i of js) assert.equal(e.pts[i] - p0[i], i === e.busca ? e.hallados.length : s.includes(i) ? 2 : 0); assert(s.every((i) => !e.abiertos.includes(e.en[i]))); sal += s.length; tot += n - 1; w = e.gana(); assert(e.r < 200);
    } assert(e.pts[w] >= 10 && js.every((i) => i === w || e.pts[i] < e.pts[w])); rs += e.r;
  } console.log(`${n} jugadores: ${(rs / 2000).toFixed(1)} rondas, se salvan ${(sal / tot * 100).toFixed(0)}%`);
} console.log('escondidas ok');
