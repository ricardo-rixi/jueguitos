import { Mesa } from './src/campana.js';
import assert from 'node:assert/strict';
let tur = 0, max = 0;
for (let n = 2; n <= 8; n++) for (let v = 0; v < 400; v++) {
  const m = new Mesa([...'abcdefgh'].slice(0, n)), T = m.total(); let k = 0;
  while (m.vivos.length > 1 && k < 20000) {
    k++; const t = m.turno; assert(m.vivos.includes(t)); assert(m.mazo[t].length); assert(m.tira(t)); if (m.vivos.length < 2) break;
    const q = m.vivos[Math.floor(Math.random() * m.vivos.length)]; if (m.cinco() && Math.random() < .8) { m.gana(q); assert.equal(m.enMesa(), 0); assert.equal(m.turno, q); } else if (!m.cinco() && Math.random() < .03) m.paga(q);
    assert.equal(m.total(), T); for (const i of m.vivos) assert(m.mazo[i].length > 0);
  }
  assert.equal(m.vivos.length, 1); tur += k; max = Math.max(max, k);
}
const m = new Mesa(['b', 'a']); m.pila.b = [{ f: 'naranja', n: 4 }]; assert.equal(m.cinco(), null); m.pila.a = [{ f: 'naranja', n: 1 }]; assert.equal(m.cinco(), 'naranja'); m.pila.b.push({ f: 'uva', n: 2 }); assert.equal(m.cinco(), null); m.pila.a.push({ f: 'uva', n: 4 }); assert.equal(m.cinco(), null);
console.log('campanazo ok, turnos por partida', Math.round(tur / 2800), 'máximo', max);
