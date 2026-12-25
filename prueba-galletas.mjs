import { Pueblo } from './src/galletas.js';
import assert from 'node:assert/strict';
const uno = (l) => l[Math.floor(Math.random() * l.length)];
for (let n = 2; n <= 8; n++) { let p = 0, ns = 0, sal = 0, N = 4000; for (let v = 0; v < N; v++) {
  const g = [...'abcdefgh'].slice(0, n), b = ['x', 'y', 'z'].slice(0, Math.max(0, 5 - n)), P = new Pueblo(g, b); assert.equal(P.todos.length, Math.max(5, n)); assert(g.includes(P.det)); assert.equal(new Set([P.det, P.lad, P.abu]).size, 3); const pis = [];
  while (!P.fin) { P.noche(); assert(P.n < 40); for (const i of P.humanos()) { const o = P.blancos(i); assert(i === P.abu || !o.includes(i)); assert(P.toca(i, uno(o))); assert(!P.toca(i, uno(o))); } const a = P.vivos.length, r = P.amanece(); assert.equal(P.vivos.length, a - (r ? 1 : 0)); assert(r !== P.lad); if (!r) sal++; if (P.fin) break;
    if (b.length) { const m = P.migajas(); assert(m.x !== P.lad); pis.push(m); } const pos = (i) => P.todos.indexOf(i), cab = (i) => pis.every((m) => m.lado === 'izq' ? pos(i) < pos(m.x) : pos(i) > pos(m.x));
    if (P.solo()) { const s = P.sospechosos(P.det).filter(cab); assert(s.includes(P.lad)); assert(P.vota(P.det, uno(s))); for (const i of P.humanos()) if (i !== P.det) assert(!P.vota(i, 'nadie')); } else { const x = uno(P.vivos.filter((i) => !P.libres.includes(i))); for (const i of P.humanos()) P.vota(i, i !== x && Math.random() < .7 ? x : 'nadie'); }
    const j = P.juicio(); if (j.ok) assert.equal(P.fin, 'pueblo'); }
  if (P.fin === 'pueblo') { p++; assert(!P.ganan().includes(P.lad)); } else assert(P.ganan().every((i) => i === P.lad)); ns += P.n;
} console.log(`${n} jugadores: gana el pueblo ${(p / N * 100).toFixed(0)}%, noches ${(ns / N).toFixed(1)}, salvados ${(sal / N).toFixed(2)}`); } console.log('galletas ok');
