import { Globos, parejas } from './src/globos.js';
import assert from 'node:assert/strict';
for (let n = 2; n <= 8; n++) { let g = 0, p = 0, c = 0, N = 300, em = 0; for (let v = 0; v < N; v++) {
  const js = [...'abcdefgh'].slice(0, n), eq = parejas(js, 'X'); assert.equal(eq.length, n < 3 ? n : Math.ceil(n / 2)); assert.equal(new Set(eq.flat()).size, n < 3 ? n : n + n % 2); const G = new Globos(eq); let ac = 0;
  for (let t = 0; t < 60; t += .05) { if (Math.abs(t - 30) < .02) { const a = G.eq.map((e) => G.infla(e)); G.cambia(); if (n > 2) G.eq.forEach((e, k) => assert.notEqual(G.infla(e), a[k])); } G.paso(.05); ac += .05 * 6.5; if (ac > 1) { ac--; for (const e of G.eq) { G.toca(G.infla(e), 1); if (n > 2) assert.equal(G.toca(G.amarra(e), 1), null); } } for (const e of G.eq) { assert(e.l <= e.max && e.min < e.max); if (e.l > e.min + 7 + Math.random() * 12) G.ata(G.amarra(e)); if (Math.random() < .002) G.ata(G.amarra(e)); } }
  for (const e of G.eq) { g += e.n / G.eq.length; p += e.pum / G.eq.length; c += e.chi / G.eq.length; } if (!G.gana()) em++;
} console.log(`${n} jugadores: ${(g / N).toFixed(1)} buenos, ${(p / N).toFixed(1)} tronados, ${(c / N).toFixed(1)} chiquitos, empates ${(em / N * 100).toFixed(0)}%`); } console.log('globos ok');
