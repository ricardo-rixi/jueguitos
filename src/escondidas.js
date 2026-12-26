// Escondidas. Reglas sin pantalla, para poder probarlas. x, y: centro del lugar en el mapa (de 160 x 90)
export const LUGARES = { torre: { n: 'Torre', en: 'la torre', x: 41.5, y: 34 }, arbol: { n: 'Casa del árbol', en: 'la casa del árbol', x: 79.5, y: 27.6 }, tunel: { n: 'Túnel', en: 'el túnel', x: 117.1, y: 36 }, barco: { n: 'Barco', en: 'el barco', x: 33, y: 56 }, parque: { n: 'Parque', en: 'el parque', x: 82.2, y: 56.5 }, tienda: { n: 'Tienda', en: 'la tienda', x: 127.7, y: 55 } };
const L = Object.keys(LUGARES), uno = (l) => l[Math.floor(Math.random() * l.length)];
export class Escondite {
  constructor(js, meta = 10) { this.js = [...js]; this.meta = meta; this.pts = Object.fromEntries(js.map((i) => [i, 0])); this.r = 0; this.busca = null; this.ya = []; }
  /** Empieza una ronda con quienes siguen conectados. Todos buscan una vez antes de que alguien repita */
  nueva(gente = this.js) { this.r++; let l = gente.filter((i) => !this.ya.includes(i)); if (!l.length) { this.ya = []; l = gente.filter((i) => i !== this.busca); } this.busca = uno(l); this.ya.push(this.busca); this.esc = gente.filter((i) => i !== this.busca); this.en = {}; this.abiertos = []; this.hallados = []; this.quedan = this.esc.length < 3 ? 3 : 4; this.sumas = {}; }
  esconde(i, l) { if (!this.esc.includes(i) || this.en[i] || !LUGARES[l]) return false; this.en[i] = l; return true; }
  todos() { return this.esc.every((i) => this.en[i]); }
  completa() { for (const i of this.esc) this.en[i] ||= uno(L); }
  libres() { return L.filter((l) => !this.abiertos.includes(l)); }
  /** Abre un lugar. Devuelve a quienes estaban ahí, o null si no se puede */
  abre(l) { if (this.quedan < 1 || !LUGARES[l] || this.abiertos.includes(l)) return null; this.quedan--; this.abiertos.push(l); const h = this.esc.filter((i) => this.en[i] === l); this.hallados.push(...h); this.pts[this.busca] += h.length; if (h.length) this.sumas[this.busca] = (this.sumas[this.busca] || 0) + h.length; return h; }
  acabo() { return this.quedan < 1 || this.hallados.length >= this.esc.length; }
  cierra() { this.salvados = this.esc.filter((i) => !this.hallados.includes(i)); for (const i of this.salvados) { this.pts[i] += 2; this.sumas[i] = 2; } return this.salvados; }
  /** Gana quien llega a la meta con más puntos. Si hay empate se juega otra ronda */
  gana() { const m = Math.max(...Object.values(this.pts)), w = this.js.filter((i) => this.pts[i] === m); return m >= this.meta && w.length === 1 ? w[0] : null; }
}
