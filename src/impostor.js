// Impostor: Cuida al Hámster. Reglas sin pantalla, para poder probarlas.
export const COSAS = {
  comida: { t: 'Tengo hambre', ico: '1f37d', b: { cacahuate: ['Cacahuate', '1f95c'], zanahoria: ['Zanahoria', '1f955'], manzana: ['Manzana', '1f34e'], brocoli: ['Brócoli', '1f966'], lechuga: ['Lechuga', '1f96c'], elote: ['Elote', '1f33d'] }, m: { chile: ['Chile picoso', '1f336'], calcetin: ['Calcetín sucio', '1f9e6'], lodo: ['Pastel de lodo', '1f4a9'], cebolla: ['Cebolla cruda', '1f9c5'], limon: ['Limón agrio', '1f34b'] } },
  bano: { t: 'Quiero bañarme', ico: '1f6c1', b: { jabon: ['Jabón', '1f9fc'], esponja: ['Esponja', '1f9fd'], tina: ['Agua tibia', '1f6c1'], burbujas: ['Burbujas', '1fae7'], cepillo: ['Cepillo', '1faa5'] }, m: { hielo: ['Agua helada', '1f9ca'], pintura: ['Pintura', '1f3a8'], miel: ['Miel pegajosa', '1f36f'], salsa: ['Salsa de tomate', '1f96b'] } },
  jugar: { t: 'Quiero jugar', ico: '26bd', b: { pelota: ['Pelota', '26bd'], globo: ['Globo', '1f388'], cometa: ['Papalote', '1fa81'], rompe: ['Rompecabezas', '1f9e9'], yoyo: ['Yoyo', '1fa80'] }, m: { cactus: ['Cactus', '1f335'], arana: ['Araña de broma', '1f577'], payaso: ['Payaso de susto', '1f921'], hongo: ['Hongo raro', '1f344'] } },
  dormir: { t: 'Tengo sueño', ico: '1f634', b: { cama: ['Camita', '1f6cf'], oso: ['Osito', '1f9f8'], cobija: ['Cobijita', '1f9e3'], leche: ['Leche tibia', '1f95b'], luna: ['Cuento de la luna', '1f319'] }, m: { tambor: ['Tambor', '1f941'], reloj: ['Despertador', '23f0'], trompeta: ['Trompeta', '1f3ba'], grito: ['Megáfono', '1f4e2'] } },
};
export const cosa = (p, k) => { const c = COSAS[p]; return c.b[k] || c.m[k]; }, esMala = (p, k) => k in COSAS[p].m;
export const MISIONES = {
  votaX: 'Vota por {x}', dosX: 'Haz que {x} reciba 2 votos o más', ami: 'Haz que alguien vote por ti', ultimo: 'Sé el último en votar', nadie: 'Que nadie sea acusado en esta ronda',
  limpio: 'Que nadie vote por ti', inocente: 'Haz que acusen a un inocente', otra: 'Haz otra travesura la próxima vez que atiendas',
};
const az = (n) => Math.floor(Math.random() * n), uno = (l) => l[az(l.length)], rev = (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = az(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const RONDAS = 8, VIDA = 5;
export class Casa {
  constructor(gente, bots = []) {
    this.gente = [...gente]; this.bots = [...bots]; this.todos = [...gente, ...bots]; this.vivos = [...this.todos]; this.chicos = bots.length > 0; this.vida = VIDA; this.r = 0; this.fin = null; this.hist = []; this.semillas = 2; this.sem = null; this.olio = {}; this.quedan = Object.fromEntries(gente.map((i) => [i, 2])); this.mision = null; this.doble = false; this.busco = {}; this.chat = []; this.veces = Object.fromEntries(this.todos.map((i) => [i, 0])); this.descubiertos = [];
    this.imps = this.chicos ? [Math.random() < .5 ? uno(gente) : uno(bots)] : rev(gente).slice(0, gente.length >= 7 ? 2 : 1); this.conocen = this.imps.length < 2 || Math.random() < .5; this.pedidos = rev(Object.keys(COSAS));
  }
  esImp(i) { return this.imps.includes(i); }
  humanos() { return this.vivos.filter((i) => this.gente.includes(i)); }
  impsVivos() { return this.vivos.filter((i) => this.esImp(i)); }
  nueva() {
    this.r++; if (!this.pedidos.length) this.pedidos = rev(Object.keys(COSAS)); this.pide = this.pedidos.pop(); this.quiere = {}; this.voto = {}; this.orden = []; this.busco = {};
    const k = Math.min(this.vivos.length, this.chicos || this.vivos.length >= 5 ? 3 : this.vivos.length === 4 ? 2 + az(2) : 2), fila = (l) => rev(l).sort((a, b) => this.veces[a] - this.veces[b]); let q = fila(this.vivos).slice(0, k);
    if (this.chicos) { const b = fila(this.vivos.filter((i) => this.bots.includes(i))), h = fila(this.humanos()); const nh = Math.min(h.length, b.length ? k - 1 : k, 1 + az(2)); q = [...h.slice(0, nh), ...b.slice(0, k - nh)]; if (q.length < k) q.push(...h.slice(nh, nh + k - q.length)); }
    // Un impostor que casi nunca atiende no puede jugar: la mascota lo escoge un poco más seguido
    const im = this.impsVivos(); if (im.length && !im.some((i) => q.includes(i)) && Math.random() < .5) { const i = uno(im), b = this.bots.includes(i), p = q.findIndex((j) => (this.chicos ? this.bots.includes(j) === b : true)); if (p >= 0) q[p] = i; }
    this.at = rev(q); this.ops = {}; this.sel = {}; for (const i of this.at) { this.veces[i]++; const c = COSAS[this.pide]; this.ops[i] = this.esImp(i) ? rev([uno(Object.keys(c.b)), ...rev(Object.keys(c.m)).slice(0, 2)]) : rev(Object.keys(c.b)).slice(0, 3); }
    for (const i of this.at) if (this.bots.includes(i)) this.sel[i] = this.esImp(i) && Math.random() < (this.r < 2 ? .35 : .58) ? this.ops[i].find((o) => esMala(this.pide, o)) : this.ops[i].find((o) => !esMala(this.pide, o));
  }
  elige(i, o) { if (!this.sel[i] && this.ops[i]?.includes(o)) { this.sel[i] = o; return true; } }
  listos() { return this.at.every((i) => this.sel[i]); }
  /** Cierra las elecciones. Devuelve lo que pasó, revuelto y sin decir quién fue */
  resuelve() {
    for (const i of this.at) this.sel[i] ||= this.ops[i].find((o) => !esMala(this.pide, o)); let d = 0; const mis = this.mision; this.cumplio = false;
    for (const i of this.at) { const m = esMala(this.pide, this.sel[i]); if (m) { d += this.doble ? 2 : 1; this.doble = false; } if (mis?.t === 'otra' && mis.i === i) { if (m) { this.doble = true; this.cumplio = true; } this.mision = null; } }
    this.dano = d; this.vida = Math.max(0, this.vida - d); this.hist.push({ r: this.r, p: this.pide, q: this.at.map((i) => ({ i, o: this.sel[i], m: esMala(this.pide, this.sel[i]) })) }); this.ultimas = { at: [...this.at], malos: this.at.filter((i) => esMala(this.pide, this.sel[i])) }; if (!this.vida) this.fin = 'imp'; return rev(this.at.map((i) => this.sel[i])).map((o) => ({ o, m: esMala(this.pide, o) }));
  }
  discuten(vot) { const s = vot.filter((i) => this.quiere[i] === 1).length; return this.chicos ? s > 0 : s > vot.length / 2; }
  /** Una misión por discusión, a veces para un inocente y a veces para el impostor */
  daMision(vot) {
    if (this.mision?.t === 'otra') return; this.mision = null; const imp = vot.filter((i) => this.esImp(i)), ino = vot.filter((i) => !this.esImp(i)), x = (i) => uno(this.vivos.filter((j) => j !== i));
    if (imp.length && Math.random() < (this.chicos ? .5 : .38)) { const i = uno(imp), l = this.chicos ? [] : ['limpio', 'inocente', ...(vot.length >= 4 ? ['dosX'] : [])]; if (this.ultimas.malos.includes(i)) l.push('otra'); if (l.length) { const t = uno(l); this.mision = { i, t, x: t === 'dosX' ? x(i) : null }; } }
    else if (!this.chicos && ino.length) { const i = uno(ino), t = uno(['votaX', 'ami', 'ultimo', 'nadie', ...(vot.length >= 4 ? ['dosX'] : [])]); this.mision = { i, t, x: t === 'votaX' || t === 'dosX' ? x(i) : null }; }
  }
  vota(i, x) { if (this.voto[i] !== undefined || (x !== 'nadie' && (!this.vivos.includes(x) || x === i)) || (this.chicos && x !== 'nadie' && !this.quedan[i])) return false; this.voto[i] = x; this.orden.push(i); return true; }
  /** Cuenta los votos. Devuelve a los acusados: [{x, imp, de}] */
  juicio(vot) {
    const n = {}; for (const i of vot) { const x = this.voto[i]; if (x && x !== 'nadie') n[x] = (n[x] || 0) + 1; } this.cuenta = n; let a = [];
    if (this.chicos) a = vot.filter((i) => this.voto[i] && this.voto[i] !== 'nadie').map((i) => { this.quedan[i]--; return { x: this.voto[i], de: i }; }).filter((q, k, l) => l.findIndex((z) => z.x === q.x) === k); else { const x = Object.keys(n).find((j) => n[j] > vot.length / 2); if (x) a = [{ x, de: null }]; }
    for (const q of a) { q.imp = this.esImp(q.x); if (q.imp) { this.descubiertos.push(q.x); this.vivos = this.vivos.filter((i) => i !== q.x); if (this.mision?.i === q.x && this.mision.t === 'otra') this.mision = null; if (this.sem?.x === q.x) this.sem = null; q.gano = q.de; } }
    if (a.some((q) => !q.imp)) this.vida = Math.max(0, this.vida - (this.chicos ? a.filter((q) => !q.imp).length : 1));
    const m = this.mision; this.cumplio = false; if (m && m.t !== 'otra') { const v = this.voto, ok = { votaX: v[m.i] === m.x, dosX: (n[m.x] || 0) >= 2, ami: (n[m.i] || 0) > 0, ultimo: this.orden.length > 1 && this.orden.at(-1) === m.i, nadie: !a.length, limpio: !(n[m.i] || 0), inocente: a.some((q) => !q.imp) }[m.t]; if (ok) { this.cumplio = true; if (this.esImp(m.i)) this.doble = true; else if (this.vida) this.vida = Math.min(VIDA, this.vida + 1); } this.mision = null; }
    this.hist.at(-1).a = a.map((q) => ({ x: q.x, imp: q.imp })); if (!this.impsVivos().length) this.fin = 'cui'; else if (!this.vida) this.fin = 'imp'; return a;
  }
  /** A quién le puede esconder la semilla: solo a quien atendió con él en esta ronda */
  blancos(i) { return this.r >= 3 && this.semillas > 0 && !this.sem && this.vivos.includes(i) && this.esImp(i) && this.at?.includes(i) && this.listos() ? this.at.filter((x) => x !== i && this.vivos.includes(x) && (!this.chicos || this.bots.includes(x)) && !(this.conocen && this.esImp(x))) : []; }
  siembra(i, x) { if (!this.blancos(i).includes(x)) return false; this.semillas--; this.sem = { x, r: this.r, de: i }; return true; }
  oler(i) { if (this.olio[i] || !this.vivos.includes(i)) return null; const h = this.sem?.x === i; this.olio[i] = h ? 'si' : 'no'; if (h) this.sem = null; return this.olio[i]; }
  /** Fin de la ronda: la semilla de la ronda anterior empieza a oler */
  cierra() {
    if (this.chicos && !this.sem && this.impsVivos().some((i) => this.bots.includes(i)) && Math.random() < .3) { const i = this.impsVivos()[0], b = this.blancos(i); if (b.length && this.vivos.length > 3) this.siembra(i, uno(b)); }
    let x = null; if (this.sem && this.sem.r < this.r) { x = this.sem.x; this.sem = null; if (this.vivos.includes(x)) this.saca(x); else x = null; } if (x) this.hist.at(-1).s = x; if (!this.fin && this.r >= RONDAS) this.fin = 'cui'; return x;
  }
  saca(x) { this.vivos = this.vivos.filter((i) => i !== x); if (this.sem?.x === x) this.sem = null; if (this.mision?.i === x) this.mision = null; if (!this.fin && !this.impsVivos().length) this.fin = 'cui'; }
  busca(i, x) { if (this.conocen || this.imps.length < 2 || !this.esImp(i) || this.busco[i] || x === i || !this.vivos.includes(i)) return null; this.busco[i] = x; if (this.esImp(x)) { this.conocen = true; return true; } return false; }
}
