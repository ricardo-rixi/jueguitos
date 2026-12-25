import { Casa } from './src/impostor.js';
import assert from 'node:assert/strict';
const TR = +(process.argv[2] || .6), CE = +(process.argv[3] || 1.6), PF = +(process.argv[4] || .38);
const az = (n) => Math.floor(Math.random() * n), uno = (l) => l[az(l.length)];
for (let n = 2; n <= 8; n++) {
  let cui = 0, rs = 0, imb = 0, fan = 0, vid = 0, mis = 0, dis = 0, N = 3000; for (let v = 0; v < N; v++) {
    const g = [...'abcdefgh'].slice(0, n), b = n < 4 ? ['B1', 'B2', 'B3'].slice(0, 5 - n) : [], c = new Casa(g, b), sos = {}, ju = new Set(); assert.equal(c.imps.length, n >= 7 ? 2 : 1); if (b.includes(c.imps[0])) imb++;
    while (!c.fin) {
      c.nueva(); assert(c.r <= 8 && !ju.has(c.pide)); ju.add(c.pide); assert(c.at.length >= 1 && new Set(c.at).size === c.at.length && c.at.every((i) => c.vivos.includes(i))); if (b.length && c.vivos.some((i) => b.includes(i))) assert(c.at.some((i) => b.includes(i)));
      for (const i of c.at) { const imp = c.esImp(i), adrede = imp && Math.random() < TR; let k = 0; do { k++; assert(k <= 2); } while (c.intento(i, b.includes(i) ? c.quiereBot(i) : adrede ? false : Math.random() > PF)); assert(!c.intento(i, false)); }
      const v0 = c.vida, malos = c.resuelve(); assert(c.vida <= v0 && v0 - c.vida <= 2 && (malos.length > 0 || c.vida === v0)); for (const i of c.at) sos[i] = (sos[i] || 0) + (malos.includes(i) ? 1 : c.fallos[i] ? .1 : -.4); if (c.fin) break;
      const vot = c.humanos(); for (const i of vot) c.quiere[i] = malos.length && Math.random() < .75 ? 1 : 0;
      for (const i of vot) if (c.esImp(i) && Math.random() < .4) { const bl = c.blancos(i); if (bl.length) { if (b.length) assert(bl.every((x) => b.includes(x))); c.siembra(i, uno(bl)); } } for (const i of vot) if (Math.random() < .12) c.oler(i);
      if (c.discuten(vot)) { dis++; const m0 = c.mision; c.daMision(vot); if (c.mision && c.mision !== m0) { mis++; assert(vot.includes(c.mision.i)); } for (const i of vot) { const cand = c.vivos.filter((x) => x !== i && !(c.esImp(i) && c.esImp(x) && c.conocen)).sort((p, q) => (sos[q] || 0) - (sos[p] || 0) + (Math.random() - .5) * 1.6); c.vota(i, (sos[cand[0]] || 0) > CE ? cand[0] : 'nadie'); } assert(!c.vota(vot[0], 'nadie')); const a = c.juicio(vot); for (const q of a) if (!q.imp) sos[q.x] = -9; assert(c.vida >= 0 && c.vida <= 5); if (c.fin) break; }
      const f = c.cierra(); if (f) { fan++; assert(!c.vivos.includes(f)); } if (!c.humanos().length) break;
    }
    if (c.fin === 'cui') cui++; rs += c.r; vid += c.vida;
  }
  console.log(`${n} jugadores: ganan cuidadores ${(cui / N * 100).toFixed(0)}%, rondas ${(rs / N).toFixed(1)}, corazones ${(vid / N).toFixed(1)}, misión en ${(mis / dis * 100).toFixed(0)}% de discusiones, apestados ${(fan / N).toFixed(2)}`);
}
console.log('impostor ok');
