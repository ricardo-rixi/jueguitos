// Campanazo: reglas de la mesa de cartas (sin pantalla, para poder probarlas)
export const FRUTAS = { uva: 'uvas', manzana: 'manzanas', naranja: 'naranjas', platano: 'plátanos' };
const POR = [5, 3, 3, 2, 1]; // cuántas cartas hay de 1, 2, 3, 4 y 5 frutas
const rev = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export class Mesa {
  constructor(ids) {
    const b = []; for (let v = 0; v < (ids.length > 4 ? 2 : 1); v++) for (const f in FRUTAS) POR.forEach((c, i) => { for (let k = 0; k < c; k++) b.push({ f, n: i + 1 }); });
    rev(b); const c = Math.floor(b.length / ids.length); this.ids = ids; this.mazo = {}; this.pila = {}; ids.forEach((i, k) => { this.mazo[i] = b.slice(k * c, (k + 1) * c); this.pila[i] = []; }); this.vivos = [...ids]; this.fuera = []; this.turno = ids[0]; this.n = 0; this.antes = null;
  }
  encima(i) { return this.pila[i].at(-1) || null; }
  cinco() { const s = {}; for (const i of this.ids) { const c = this.encima(i); if (c) s[c.f] = (s[c.f] || 0) + c.n; } return Object.keys(s).find((f) => s[f] === 5) || null; }
  sigue(i) { const k = this.ids.indexOf(i), L = this.ids.length; for (let q = 1; q <= L; q++) { const j = this.ids[(k + q) % L]; if (this.vivos.includes(j)) return j; } return i; }
  saca(i) { if (!this.vivos.includes(i)) return; this.vivos = this.vivos.filter((x) => x !== i); this.fuera.push(i); this.pila[i].unshift(...this.mazo[i].splice(0)); if (this.turno === i) this.turno = this.sigue(i); }
  tira(i) { if (this.turno !== i || !this.vivos.includes(i)) return false; this.antes = this.cinco(); this.pila[i].push(this.mazo[i].pop()); this.n++; this.turno = this.sigue(i); if (!this.mazo[i].length) this.saca(i); return true; }
  /** ¿Era correcto tocar? n es la última carta que ese celular había visto */
  buena(n) { return this.cinco() || (n === this.n - 1 ? this.antes : null); }
  enMesa() { return this.ids.reduce((s, i) => s + this.pila[i].length, 0); }
  gana(i) { const t = this.ids.flatMap((j) => this.pila[j].splice(0)); this.mazo[i].unshift(...rev(t)); this.turno = i; this.n++; this.antes = null; return t.length; }
  paga(i) { let d = 0, j = i; const o = this.vivos.length - 1; for (let k = 0; k < o && this.mazo[i].length; k++) { j = this.sigue(j); this.mazo[j].unshift(this.mazo[i].pop()); d++; } if (!this.mazo[i].length) this.saca(i); return d; }
  total() { return this.ids.reduce((s, i) => s + this.mazo[i].length + this.pila[i].length, 0); }
}
