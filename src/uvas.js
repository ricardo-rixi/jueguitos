// La uva podrida: 12 uvas en el plato. En tu turno te comes de 1 a 3. La podrida te saca. La picante te obliga a comer mínimo 2 en tu próximo turno.
export const NU = 12, MAXC = 3; const bar = (l) => { l = [...l]; for (let k = l.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [l[k], l[j]] = [l[j], l[k]]; } return l; };
/** Dónde va cada uva en el plato: 3 filas de 4 */
export const LUGU = Array.from({ length: NU }, (_, k) => { const f = Math.floor(k / 4), c = k % 4; return { x: (c - 1.5) + (f === 1 ? .18 : f === 2 ? -.12 : 0), z: (f - 1) * .95 + (c === 0 || c === 3 ? -.1 : .1) }; });
export class Plato {
  constructor(js) { this.js = js; this.viv = [...js]; this.fuera = []; this.nariz = Object.fromEntries(js.map((i) => [i, 1])); this.pica = {}; this.sabe = Object.fromEntries(js.map((i) => [i, {}])); this.tot = Object.fromEntries(js.map((i) => [i, 0])); this.t = Math.floor(Math.random() * js.length); this.n = 0; this.sirve(); }
  /** Plato nuevo. Con 6 o más jugando lleva 2 podridas para que no se haga largo */
  sirve() { this.n++; const o = bar(Array.from({ length: NU }, (_, k) => k)), p = this.viv.length >= 6 ? 2 : 1; this.uv = Array(NU).fill('buena'); o.slice(0, p).forEach((k) => { this.uv[k] = 'podrida'; }); o.slice(p, p + 2).forEach((k) => { this.uv[k] = 'picante'; }); this.hay = Array(NU).fill(true); for (const i of this.js) this.sabe[i] = {}; }
  get quedan() { return this.hay.map((h, k) => (h ? k : -1)).filter((k) => k >= 0); }
  get podridas() { return this.quedan.filter((k) => this.uv[k] === 'podrida'); }
  get de() { return this.viv[this.t % this.viv.length]; }
  /** Cuántas tiene que comer como mínimo y como máximo */
  get min() { return Math.min(this.pica[this.de] ? 2 : 1, this.quedan.length); }
  get max() { return Math.min(MAXC, this.quedan.length); }
  huele(i, k) { if (i !== this.de || !this.nariz[i] || !this.hay[k]) return null; this.nariz[i] = 0; const p = this.uv[k] === 'podrida'; this.sabe[i][k] = p ? 1 : 0; return p; }
  vale(l) { return Array.isArray(l) && new Set(l).size === l.length && l.length >= this.min && l.length <= this.max && l.every((k) => this.hay[k]); }
  empieza() { this.pica[this.de] = 0; this.com = 0; }
  /** Se come una. Devuelve qué era */
  come(k) { const i = this.de, u = this.uv[k]; this.hay[k] = false; if (u === 'podrida') { this.fuera.push(i); this.viv.splice(this.t % this.viv.length, 1); if (this.viv.length) this.t %= this.viv.length; return u; } this.tot[i]++; this.com++; if (u === 'picante') this.pica[i] = 1; return u; }
  /** Pasa el turno. true si recuperó su olfato por comerse 3 */
  sigue() { const i = this.de, r = this.com >= MAXC && !this.nariz[i]; if (r) this.nariz[i] = 1; this.t = (this.t + 1) % this.viv.length; return r; }
  get fin() { return this.viv.length <= 1; }
}
/** Bot: no hace trampa, solo sabe lo que olió */
export function piensa(c) { const i = c.de, s = c.sabe[i], q = c.quedan, mal = q.filter((k) => s[k] === 1), bien = bar(q.filter((k) => s[k] === 0)), no = bar(q.filter((k) => s[k] === undefined)), rie = c.podridas.length / Math.max(1, no.length); if (c.nariz[i] && no.length && q.length <= 8 && Math.random() < .35 + rie) return { huele: no[0] }; const l = [...bien, ...no, ...mal], n = Math.min(c.max, Math.max(c.min, mal.length === c.podridas.length && no.length > 3 ? 3 : Math.random() < .2 + (c.nariz[i] ? 0 : .15) && q.length > 6 ? 2 + Math.floor(Math.random() * 2) : 1)); return { come: l.slice(0, n) }; }
