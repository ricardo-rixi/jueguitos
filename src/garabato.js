// Garabato exprés. Reglas sin pantalla: uno adivina y los demás dibujan lo mismo a toda velocidad; cada dibujo cae en una rebanada de pizza.
import { LISTA, atina, corrige } from './dibujos.js';
const uno = (l) => l[Math.floor(Math.random() * l.length)], rev = (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/** Los cinco ingredientes de la ruleta: cada uno es una palabra de la carta */
export const INGR = [['1f345', 'Tomate'], ['1f9c0', 'Queso'], ['1f344', 'Hongo'], ['1fad1', 'Pimiento'], ['1f33d', 'Elote']];
export const COLR = ['#2fc25b', '#ffc928', '#2f9bff', '#a04df0', '#ff7a1f', '#ff2f92', '#25c6c0'];
export class Garabato {
  constructor(js, total = 10) { this.js = [...js]; this.total = total; this.pts = Object.fromEntries(js.map((i) => [i, 0])); this.r = 0; this.us = new Set(); this.ya = []; this.loca = false; this.ad = null; }
  /** Empieza una ronda. El que adivina va rotando en orden, como en la mesa */
  nueva(gente = this.js, lista = LISTA) {
    this.r++; let l = this.js.filter((i) => gente.includes(i) && !this.ya.includes(i)); if (!l.length) { this.ya = []; l = this.js.filter((i) => gente.includes(i)); } this.ad = l[0]; this.ya.push(this.ad); this.dib = gente.filter((i) => i !== this.ad); let p = rev(lista.filter((x) => !this.us.has(x))); if (p.length < 5) { this.us.clear(); p = rev(lista); }
    this.carta = p.slice(0, 5); this.k = Math.floor(Math.random() * 5); this.pal = this.carta[this.k]; this.us.add(this.pal); this.doble = this.r === this.total; this.loca = this.r > 1 && !this.loca && Math.random() < .45; this.pila = []; this.tr = {}; this.v = -1; this.fin = null; this.dichos = []; this.gan = {};
  }
  /** Alguien acabó su dibujo: cae boca abajo en la siguiente rebanada */
  entrega(i, tr) { if (!this.dib.includes(i) || this.pila.includes(i) || this.v >= 0) return false; const t = (Array.isArray(tr) ? tr : []).filter((x) => x?.[2]?.length > 1); if (!t.length) return false; this.tr[i] = t; this.pila.push(i); return true; }
  acabaron(faltan = () => false) { return this.dib.every((i) => this.pila.includes(i) || faltan(i)); }
  /** Voltea el siguiente dibujo. false si ya no hay */
  voltea() { if (this.fin) return false; if (this.v + 1 >= this.pila.length) { this.fin = 'nadie'; return false; } this.v++; return true; }
  autor() { return this.pila[this.v]; }
  atina(t) { return atina(t, this.pal) || atina(corrige(t) || '', this.pal); }
  /** Una sola oportunidad por dibujo */
  prueba(i, t) { if (i !== this.ad || this.v < 0 || this.fin || this.dichos.length > this.v) return null; const ok = this.atina(t); this.dichos.push(String(t).slice(0, 30)); if (ok) { this.fin = 'si'; this.suma(); } return ok; }
  pasa() { if (!this.fin && this.dichos.length <= this.v) this.dichos.push(''); }
  /** La ruleta apunta 5 al dibujo que ayudó y sigue dando la vuelta: 4, 3, 2 y 1. El que adivina gana según en cuál le atinó */
  suma() { const n = Math.max(5, this.pila.length), x = this.doble ? 2 : 1; this.gan[this.ad] = Math.max(1, 5 - this.v) * x; this.pila.forEach((i, k) => { this.gan[i] = Math.max(1, 5 - (k - this.v + n) % n) * x; }); for (const i in this.gan) this.pts[i] += this.gan[i]; }
  acabo() { return this.r >= this.total; }
  ganan() { const m = Math.max(...Object.values(this.pts)); return this.js.filter((i) => this.pts[i] === m); }
}
