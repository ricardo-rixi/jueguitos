import { Pueblo } from './src/galletas.js';
import assert from 'node:assert/strict';
const uno = (l) => l[Math.floor(Math.random() * l.length)];
for (let n = 1; n <= 8; n++) { let p = 0, ns = 0, ro = {}, rt = {}, sal = 0, N = 4000; for (let v = 0; v < N; v++) {
  const g = [...'abcdefgh'].slice(0, n), b = ['w', 'x', 'y', 'z'].slice(0, Math.max(0, 5 - n)), P = new Pueblo(g, b); assert.equal(P.todos.length, Math.max(5, n)); assert(n === 1 || g.includes(P.det)); assert.equal(new Set([P.det, P.lad, P.abu]).size, 3); const pis = [];
  while (!P.fin) { P.noche(); assert(P.n < 40); for (const i of P.humanos()) { const o = P.blancos(i); assert(i === P.abu || !o.includes(i)); assert(P.toca(i, uno(o))); assert(!P.toca(i, uno(o))); } const a = P.vivos.length, r = P.amanece(); assert.equal(P.vivos.length, a - (r ? 1 : 0)); assert(r !== P.lad); if (!r) sal++; if (P.fin) break;
    if (b.length) { P.migajas(); assert(P.cabe(P.lad)); } const de = P.votan(); if (n > 1) assert(de.length);
    if (P.solo() && de.length) { const s = P.sospechosos(P.det).filter((i) => P.cabe(i)); assert(s.includes(P.lad)); assert(P.vota(P.det, s.length > 2 ? 'nadie' : uno(s))); for (const i of P.humanos()) if (i !== P.det) assert(!P.vota(i, 'nadie')); } else if (de.length) { const x = uno(P.vivos.filter((i) => !P.libres.includes(i))); for (const i of de) P.vota(i, i !== x && Math.random() < .7 ? x : 'nadie'); }
    const j = P.juicio(); if (j.ok) assert.equal(P.fin, 'pueblo'); }
  if (P.fin === 'pueblo') { p++; assert(!P.ganan().includes(P.lad)); } else assert(P.ganan().every((i) => i === P.lad)); ns += P.n; if (n === 1) { const r = P.rol('a'); rt[r] = (rt[r] || 0) + 1; ro[r] = (ro[r] || 0) + P.ganan().length; }
} console.log(`${n} jugadores: gana el pueblo ${(p / N * 100).toFixed(0)}%, noches ${(ns / N).toFixed(1)}, salvados ${(sal / N).toFixed(2)}`); if (n === 1) console.log('solo, gana cuando es', Object.keys(rt).map((r) => `${r} ${(ro[r] / rt[r] * 100).toFixed(0)}%`).join(', ')); } console.log('galletas ok');
