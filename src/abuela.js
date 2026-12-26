// La casa de la abuela. Reglas sin pantalla: casa de dos pisos, tareas, travesuras, juntas y bots.
const uno = (l) => l[Math.floor(Math.random() * l.length)], rev = (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/** Los cuartos van de izquierda a derecha: 0-3 abajo y 4-7 arriba. La escalera une el comedor con la costura */
export const CUARTOS = [['lavadero', 'Lavadero'], ['cocina', 'Cocina'], ['comedor', 'Comedor'], ['sala', 'Sala'], ['bano', 'Baño'], ['cuarto', 'Recámara'], ['costura', 'Costura'], ['atico', 'Ático']].map(([id, n]) => ({ id, n }));
export const ESCALERA = .9, ESC = [2, 6], CERCA = .085, LADO = 4;
/** c: cuarto; x: dónde está (0 a 1); j: minijuego; b: lo que dice el botón */
export const TAREAS = [
  { id: 'ropa', c: 0, x: .38, n: 'Dobla la ropa', b: 'Doblar', j: 'dobla' }, { id: 'plantas', c: 0, x: .74, n: 'Riega las plantas', b: 'Regar', j: 'riega' },
  { id: 'horno', c: 1, x: .3, n: 'Hornea galletas', b: 'Hornear', j: 'horno' }, { id: 'platos', c: 1, x: .66, n: 'Lava los platos', b: 'Lavar', j: 'talla' },
  { id: 'mesa', c: 2, x: .4, n: 'Pon la mesa', b: 'Poner', j: 'lleva' }, { id: 'libros', c: 3, x: .68, n: 'Acomoda los libros', b: 'Acomodar', j: 'lleva' },
  { id: 'tina', c: 4, x: .24, n: 'Talla la tina', b: 'Tallar', j: 'talla' }, { id: 'cama', c: 5, x: .22, n: 'Tiende la cama', b: 'Tender', j: 'cama' },
  { id: 'juguetes', c: 5, x: .72, n: 'Guarda los juguetes', b: 'Guardar', j: 'lleva' }, { id: 'estambre', c: 6, x: .39, n: 'Enrolla el estambre', b: 'Enrollar', j: 'enrolla' },
  { id: 'ventana', c: 7, x: .5, n: 'Limpia la ventana', b: 'Limpiar', j: 'talla' },
];
/** m: cómo se dice cuando la descubren; t: color de la mancha que le queda un rato al travieso */
export const TRAVESURAS = [
  { id: 'lodo', c: 0, x: .92, n: 'Pisar el lodo', m: 'llenaron de lodo el lavadero', t: '#6b3d1d' }, { id: 'cupcakes', c: 1, x: .86, n: 'Comerte el betún', m: 'se comieron el betún de los cupcakes', t: '#ff8fc0' },
  { id: 'tarro', c: 2, x: .72, n: 'Comerte las galletas', m: 'se comieron las galletas del tarro', t: '#c67a34' }, { id: 'mermelada', c: 3, x: .9, n: 'Embarrar mermelada', m: 'embarraron mermelada en la sala', t: '#c4123a' },
  { id: 'papel', c: 4, x: .68, n: 'Desenrollar el papel', m: 'desenrollaron todo el papel del baño', t: '#ffffff' }, { id: 'almohadas', c: 5, x: .47, n: 'Romper la almohada', m: 'rompieron la almohada de la recámara', t: '#fff6d8' },
  { id: 'costura', c: 6, x: .66, n: 'Enredar los hilos', m: 'enredaron los hilos de la costura', t: '#ff4f8a' }, { id: 'pintura', c: 7, x: .88, n: 'Tirar la pintura', m: 'tiraron la pintura del ático', t: '#3f9bf0' },
];
const tarea = (id) => TAREAS.find((t) => t.id === id), MARGEN = .16;
export const VEL = .3;
export class Casa {
  /** gente: personas; bots: los que juega la computadora. Un travieso al azar */
  constructor(gente, bots = []) {
    this.gente = [...gente]; this.bots = [...bots]; this.todos = rev([...gente, ...bots]); this.vivos = [...this.todos]; const n = this.todos.length; this.tra = uno(this.todos); this.fin = null; this.junta = null; this.nj = 0; this.t = 0;
    this.meta = n < 6 ? 5 : 4; this.esp = n < 6 ? 20 : 14; this.hechas = []; this.extra = 0; this.vistas = []; this.libre = 12; this.ta = {}; this.he = {}; this.total = 0; this.mancha = 0; const por = n < 6 ? 6 : 5;
    for (const i of this.todos) { this.ta[i] = rev(TAREAS).slice(0, por).map((t) => t.id); this.he[i] = []; } this.ta[this.tra] = []; this.total = por * (n - 1); this.p = {}; this.ia = {}; this.reune();
  }
  reune() { this.vivos.forEach((i, k) => { const a = (k + .5) / this.vivos.length; this.p[i] = { c: 3, x: .12 + a * .7, z: k % 2 ? .85 : .25, d: 1, m: 0, a: 0 }; }); for (const i of this.bots) this.ia[i] = { va: null, es: 1 + Math.random() * 3, vio: this.ia[i]?.vio || {}, sos: this.ia[i]?.sos || {}, nota: null }; this.libre = Math.max(this.libre, 9); this.mancha = 0; }
  vive(i) { return this.vivos.includes(i); }
  humanos() { return this.vivos.filter((i) => this.gente.includes(i)); }
  bien() { return this.todos.filter((i) => i !== this.tra).reduce((a, i) => a + this.he[i].length, 0); }
  mal() { return this.hechas.length + this.extra; }
  /** Las que alguien puede encontrar: las que todavía no se han platicado */
  pistas() { return this.hechas.filter((h) => !this.vistas.includes(h)); }
  jugando() { return !this.fin && !this.junta; }
  /** El celular avisa dónde anda su personaje */
  mueve(i, c, x, z, d, m, a) { const p = this.p[i]; if (!p || !this.vive(i) || !this.jugando() || !CUARTOS[c]) return false; const n = (v, q) => (Number.isFinite(+v) ? Math.max(0, Math.min(1, +v)) : q); Object.assign(p, { c, x: n(x, p.x), z: n(z, p.z), d: d < 0 ? -1 : 1, m: m ? 1 : 0, a: a ? 1 : 0 }); return true; }
  cerca(i, q) { const p = this.p[i]; return p && p.c === q.c && Math.abs(p.x - q.x) < MARGEN; }
  limpia(i, id) { if (!this.vive(i) || !this.jugando() || !this.ta[i].includes(id) || this.he[i].includes(id) || !this.cerca(i, tarea(id))) return false; this.he[i].push(id); this.revisa(); return true; }
  ensucia(i, id) { const q = TRAVESURAS.find((x) => x.id === id); if (i !== this.tra || !q || !this.vive(i) || !this.jugando() || this.libre > 0 || this.hechas.includes(id) || !this.cerca(i, q)) return false; this.hechas.push(id); this.libre = this.esp; this.mancha = 11; this.revisa(); return true; }
  /** Alguien encontró una travesura y le grita a la abuela */
  grita(i, id) { const q = TRAVESURAS.find((x) => x.id === id); if (!q || !this.vive(i) || !this.jugando() || !this.pistas().includes(id) || !this.cerca(i, q)) return false; this.vistas.push(id); this.nj++; this.junta = { n: this.nj, i, id, voto: {}, salta: {}, dice: [] }; this.platican(); return true; }
  vota(i, x) { const J = this.junta; if (!J || !this.vive(i) || J.voto[i] !== undefined || (x !== 'nadie' && (!this.vive(x) || x === i))) return false; J.voto[i] = x; return true; }
  votaron(l = this.humanos()) { return l.every((i) => this.junta.voto[i] !== undefined); }
  /** Cada bot cuenta algo que sí vio. El travieso le echa la culpa a otro o dice que nada */
  platican() {
    const J = this.junta, q = TRAVESURAS.find((x) => x.id === J.id);
    for (const i of this.bots) {
      if (!this.vive(i)) continue; const v = this.ia[i], o = this.vivos.filter((x) => x !== i); if (i === this.tra) { const x = Math.random() < .55 ? uno(o) : null; J.dice.push({ i, x, k: x ? 'cuarto' : 'nada', c: q.c }); v.cree = x; continue; }
      const man = o.find((x) => v.sos[x] === 2), ahi = o.filter((x) => v.vio[x]?.c === q.c && this.t - v.vio[x].t < 45); v.cree = man || (ahi.length && Math.random() < .35 ? uno(ahi) : null); J.dice.push(man ? { i, x: man, k: 'mancha' } : v.cree ? { i, x: v.cree, k: 'cuarto', c: q.c } : { i, x: null, k: 'nada' });
    }
  }
  juicio() {
    const J = this.junta, cu = {}; for (const i of this.bots) if (this.vive(i) && J.voto[i] === undefined) { const v = this.ia[i], ac = J.dice.filter((d) => d.k === 'mancha' && this.vive(d.x) && d.x !== i); let x = v.cree; if (i === this.tra) { const l = Object.values(J.voto).filter((y) => y !== 'nadie' && y !== i); x = l.length ? uno(l) : x; } else if (!x && ac.length && Math.random() < .45) x = ac[0].x; J.voto[i] = x && x !== i && this.vive(x) ? x : 'nadie'; }
    for (const i of this.vivos) { const x = J.voto[i] || 'nadie'; cu[x] = (cu[x] || 0) + 1; } const o = Object.entries(cu).sort((a, b) => b[1] - a[1]); let x = o[0][0]; if (x === 'nadie' || (o[1] && o[1][1] === o[0][1])) x = null; J.x = x; J.ok = x === this.tra; J.cu = cu;
    if (x) { this.vivos = this.vivos.filter((i) => i !== x); if (!J.ok) this.extra++; } return J;
  }
  /** Se acaba la junta y todos regresan a la sala */
  sigue() { const J = this.junta; this.junta = null; if (J?.ok) this.fin = 'nietos'; this.revisa(); if (!this.fin) this.reune(); }
  revisa() { if (this.fin) return; if (!this.vive(this.tra)) this.fin = 'nietos'; else if (this.mal() >= this.meta) this.fin = 'travieso'; else if (this.bien() >= this.total) this.fin = 'nietos'; else if (this.vivos.length <= 2) this.fin = 'travieso'; }
  /** Se fue alguien: lo que le faltaba ya no cuenta */
  saca(i) { if (!this.vive(i)) return; this.vivos = this.vivos.filter((x) => x !== i); if (i !== this.tra) this.total -= this.ta[i].length - this.he[i].length; if (!this.junta) this.revisa(); }
  /** Ya es de noche: gana quien iba mejor */
  tarde() { if (!this.fin) this.fin = this.bien() / Math.max(1, this.total) >= this.mal() / this.meta ? 'nietos' : 'travieso'; }
  ganan() { return this.gente.filter((i) => (i === this.tra) === (this.fin === 'travieso')); }
  /* ----- bots ----- */
  camina(i, q, dt) {
    const p = this.p[i], piso = (c) => (c >= LADO ? 1 : 0), X = (c, x) => (c % LADO) + x; let mx = X(q.c, q.x), sube = false; if (piso(p.c) !== piso(q.c)) { mx = X(2, ESCALERA); sube = true; } const x0 = X(p.c, p.x), d = mx - x0, v = VEL * .86 * dt;
    if (Math.abs(d) <= v) { if (sube) { p.c = p.c === ESC[0] ? ESC[1] : ESC[0]; p.x = ESCALERA; p.m = 0; return false; } p.c = q.c; p.x = q.x; p.m = 0; return true; } const n = x0 + Math.sign(d) * v, c = Math.max(0, Math.min(3, Math.floor(n))); p.c = c + (piso(p.c) ? LADO : 0); p.x = Math.max(0, Math.min(1, n - c)); p.d = Math.sign(d); p.m = 1; return false;
  }
  paso(dt) {
    if (!this.jugando()) return; this.t += dt; this.libre = Math.max(0, this.libre - dt); this.mancha = Math.max(0, this.mancha - dt);
    for (const i of this.bots) {
      if (!this.vive(i) || !this.jugando()) continue; const p = this.p[i], v = this.ia[i];
      for (const x of this.vivos) if (x !== i && this.p[x].c === p.c) { v.vio[x] = { c: p.c, t: this.t }; if (x === this.tra && this.mancha > 0 && Math.abs(this.p[x].x - p.x) < .35 && Math.random() < dt * .07) v.sos[x] = 2; }
      const h = this.pistas().map((id) => TRAVESURAS.find((x) => x.id === id)).find((x) => x.c === p.c); if (h && i !== this.tra) { v.nota = (v.nota ?? 3 + Math.random() * 7) - dt; if (v.nota <= 0) { if (this.cerca(i, h)) { v.nota = null; this.grita(i, h.id); return; } v.va = { ...h, k: 'grita' }; v.es = 0; } } else v.nota = null;
      if (v.es > 0) { v.es -= dt; p.m = 0; p.a = v.va ? 1 : 0; if (v.es > 0) continue; p.a = 0; if (v.va?.k === 'tarea') this.limpia(i, v.va.id); if (v.va?.k === 'mala' && !this.vivos.some((x) => x !== i && this.p[x].c === p.c)) this.ensucia(i, v.va.id); v.va = null; if (!this.jugando()) return; }
      if (i === this.tra && this.libre <= 0 && v.va?.k !== 'mala') { const l = TRAVESURAS.filter((q) => !this.hechas.includes(q.id)).sort((a, b) => this.lejos(p, a) - this.lejos(p, b)); if (l.length) v.va = { ...uno(l.slice(0, 3)), k: 'mala' }; }
      if (!v.va) { const l = this.ta[i].filter((t) => !this.he[i].includes(t)); v.va = l.length ? { ...tarea(uno(l)), k: 'tarea' } : { c: Math.floor(Math.random() * 8), x: .2 + Math.random() * .6, k: 'paseo' }; if (i === this.tra) v.va = { ...uno(TAREAS), k: 'finge' }; p.z = Math.random(); }
      if (this.camina(i, v.va, dt)) v.es = v.va.k === 'mala' ? 2.6 : v.va.k === 'finge' ? 5 + Math.random() * 6 : v.va.k === 'tarea' ? 10 + Math.random() * 7 : v.va.k === 'grita' ? .1 : 1 + Math.random() * 3;
    }
  }
  lejos(p, q) { const f = p.c >> 2 !== q.c >> 2, X = (o) => (o.c % LADO) + o.x; return f ? Math.abs(X(p) - 2.9) + Math.abs(X(q) - 2.9) : Math.abs(X(p) - X(q)); }
}
