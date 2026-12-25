// El ladrón de galletas. Reglas sin pantalla.
const uno = (l) => l[Math.floor(Math.random() * l.length)], rev = (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const ROLES = { ladron: 'Ladrón de galletas', abuela: 'Abuelita', detective: 'Detective', vecino: 'Vecino' };
export class Pueblo {
  /** gente: personas; bots: animales de relleno. El detective siempre es una persona */
  constructor(gente, bots = []) {
    this.gente = [...gente]; this.bots = [...bots]; this.todos = rev([...gente, ...bots]); this.vivos = [...this.todos]; this.n = 0; this.fin = null; this.libres = []; this.hist = []; this.ultAb = null;
    const g = rev(gente); this.det = g[0]; const resto = this.todos.filter((i) => i !== this.det); this.lad = bots.length ? (g.length > 1 && Math.random() < .55 ? g[1] : uno(bots)) : uno(resto); this.abu = uno(resto.filter((i) => i !== this.lad));
  }
  rol(i) { return i === this.lad ? 'ladron' : i === this.abu ? 'abuela' : i === this.det ? 'detective' : 'vecino'; }
  humanos() { return this.vivos.filter((i) => this.gente.includes(i)); }
  vive(i) { return this.vivos.includes(i); }
  noche() { this.n++; this.elige = {}; this.voto = {}; this.salta = {}; this.acusa = undefined; this.robado = null; this.salvado = null; for (const i of this.vivos) if (this.bots.includes(i)) { const o = this.blancos(i); this.elige[i] = i === this.lad ? uno(this.n < 2 && o.some((x) => this.bots.includes(x)) ? o.filter((x) => this.bots.includes(x)) : o.filter((x) => x !== this.det).concat(o)) : uno(o); } }
  /** A quién puede tocar cada quien en la noche. La abuelita no repite dos noches seguidas y puede cuidarse sola */
  blancos(i) { return i === this.abu ? this.vivos.filter((x) => x !== this.ultAb) : this.vivos.filter((x) => x !== i); }
  toca(i, x) { if (!this.vive(i) || this.elige[i] || !this.blancos(i).includes(x)) return false; this.elige[i] = x; return true; }
  listos(quien = this.humanos()) { return quien.every((i) => this.elige[i]); }
  amanece() {
    const v = this.vive(this.lad) ? (this.elige[this.lad] ||= uno(this.blancos(this.lad))) : null, a = this.vive(this.abu) ? this.elige[this.abu] || null : null; this.ultAb = a; const salva = v && v === a; this.hist.push({ n: this.n, lad: this.lad, v, abu: a ? this.abu : null, a, salva: !!salva });
    if (v && !salva) { this.robado = v; this.vivos = this.vivos.filter((i) => i !== v); this.libres = this.libres.filter((i) => i !== v); } else this.salvado = v; this.revisa(); return this.robado;
  }
  /** Si ya no está el detective, votan todos */
  solo() { return this.vive(this.det); }
  sospechosos(i) { return this.vivos.filter((x) => x !== i && !this.libres.includes(x)); }
  vota(i, x) { if (this.voto[i] !== undefined || !this.humanos().includes(i) || (this.solo() && i !== this.det) || (x !== 'nadie' && !this.sospechosos(i).includes(x))) return false; this.voto[i] = x; return true; }
  juicio() {
    let x = null; if (this.solo()) x = this.voto[this.det]; else { const h = this.humanos(), c = {}; for (const i of h) if (this.voto[i] && this.voto[i] !== 'nadie') c[this.voto[i]] = (c[this.voto[i]] || 0) + 1; x = Object.keys(c).find((k) => c[k] > h.length / 2); }
    if (!x || x === 'nadie') x = null; const ok = x === this.lad; this.hist.at(-1).acu = x; if (x && !ok) this.libres.push(x); if (ok) this.fin = 'pueblo'; else this.revisa(); return { x, ok };
  }
  revisa() { if (this.fin) return; if (!this.vive(this.lad)) this.fin = 'pueblo'; else if (this.vivos.length <= 2 || !this.humanos().some((i) => i !== this.lad)) this.fin = 'ladron'; }
  /** Migajas: pista de dónde está la casa del ladrón. Solo sirve cuando hay animales, que no platican */
  migajas() { const o = this.todos, k = o.indexOf(this.lad), c = o.map((_, i) => i).filter((i) => i !== k); const x = uno(c); return { x: o[x], lado: k < x ? 'izq' : 'der' }; }
  saca(i) { this.vivos = this.vivos.filter((x) => x !== i); if (i === this.lad) this.fin ||= 'pueblo'; else this.revisa(); }
  ganan() { return this.fin === 'ladron' ? this.gente.filter((i) => i === this.lad) : this.gente.filter((i) => i !== this.lad); }
}
