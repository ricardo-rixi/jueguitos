// Impostor: Cuida al Hámster. Reglas sin pantalla, para poder probarlas.
import { RETOS } from './retos.js';
export const MISIONES = {
  votaX: 'Vota por {x}', dosX: 'Haz que {x} reciba 2 votos o más', ami: 'Haz que alguien vote por ti', ultimo: 'Sé el último en votar', nadie: 'Que nadie sea acusado en esta ronda',
  limpio: 'Que nadie vote por ti', inocente: 'Haz que acusen a un inocente', otra: 'La próxima vez que te toque, falla las dos veces',
};
const az = (n) => Math.floor(Math.random() * n), uno = (l) => l[az(l.length)], rev = (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = az(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const RONDAS = 8, VIDA = 5;
export class Casa {
  constructor(gente, bots = []) {
    this.gente = [...gente]; this.bots = [...bots]; this.todos = [...gente, ...bots]; this.vivos = [...this.todos]; this.chicos = bots.length > 0; this.vida = VIDA; this.r = 0; this.fin = null; this.hist = []; this.semillas = 2; this.sem = null; this.olio = {}; this.quedan = Object.fromEntries(gente.map((i) => [i, 2])); this.mision = null; this.doble = false; this.busco = {}; this.chat = []; this.veces = Object.fromEntries(this.todos.map((i) => [i, 0])); this.descubiertos = [];
    this.imps = this.chicos ? [Math.random() < .5 ? uno(gente) : uno(bots)] : rev(gente).slice(0, gente.length >= 7 ? 2 : 1); this.conocen = this.imps.length < 2 || Math.random() < .5; this.pedidos = rev(Object.keys(RETOS));
  }
  esImp(i) { return this.imps.includes(i); }
  humanos() { return this.vivos.filter((i) => this.gente.includes(i)); }
  impsVivos() { return this.vivos.filter((i) => this.esImp(i)); }
  nueva() {
    this.r++; if (!this.pedidos.length) this.pedidos = rev(Object.keys(RETOS)); this.pide = this.pedidos.pop(); this.quiere = {}; this.voto = {}; this.orden = []; this.salta = {}; this.busco = {};
    const k = Math.min(this.vivos.length, this.chicos || this.vivos.length >= 5 ? 3 : this.vivos.length === 4 ? 2 + az(2) : 2), fila = (l) => rev(l).sort((a, b) => this.veces[a] - this.veces[b]); let q = fila(this.vivos).slice(0, k);
    if (this.chicos) { const b = fila(this.vivos.filter((i) => this.bots.includes(i))), h = fila(this.humanos()); const nh = Math.min(h.length, b.length ? k - 1 : k, 1 + az(2)); q = [...h.slice(0, nh), ...b.slice(0, k - nh)]; if (q.length < k) q.push(...h.slice(nh, nh + k - q.length)); }
    // Un impostor que casi nunca atiende no puede jugar: la mascota lo escoge un poco más seguido
    const im = this.impsVivos(); if (im.length && !im.some((i) => q.includes(i)) && Math.random() < .5) { const i = uno(im), b = this.bots.includes(i), p = q.findIndex((j) => (this.chicos ? this.bots.includes(j) === b : true)); if (p >= 0) q[p] = i; }
    this.at = rev(q); this.fallos = {}; this.sale = {}; for (const i of this.at) { this.veces[i]++; this.fallos[i] = 0; }
  }
  /** Lo que intentará un animal de relleno: el impostor casi siempre falla a propósito */
  quiereBot(i) { return Math.random() < (this.esImp(i) ? (this.r < 2 ? .5 : .24) : .7); }
  /** Un intento. Se puede fallar una vez; a la segunda pierde. Devuelve true si le toca otro intento */
  intento(i, ok) { if (!this.at.includes(i) || this.sale[i]) return false; if (ok) { this.sale[i] = 'bien'; return false; } this.fallos[i]++; if (this.fallos[i] >= 2) { this.sale[i] = 'mal'; return false; } return true; }
  listos() { return this.at.every((i) => this.sale[i]); }
  /** Cierra el juego de la ronda: si alguien falló las dos veces se va un corazón (dos si el impostor cumplió su misión) */
  resuelve() {
    for (const i of this.at) this.sale[i] ||= 'bien'; const malos = this.at.filter((i) => this.sale[i] === 'mal'), mis = this.mision; let d = malos.length ? 1 : 0; this.cumplio = false;
    if (this.doble && malos.some((i) => this.esImp(i))) { d = 2; this.doble = false; }
    if (mis?.t === 'otra' && this.at.includes(mis.i)) { if (malos.includes(mis.i)) { this.doble = true; this.cumplio = true; } this.mision = null; }
    this.dano = Math.min(d, this.vida); this.vida -= this.dano; this.hist.push({ r: this.r, p: this.pide, q: this.at.map((i) => ({ i, m: this.sale[i] === 'mal', f: this.fallos[i] })) }); this.ultimas = { at: [...this.at], malos }; if (!this.vida) this.fin = 'imp'; return malos;
  }
  /** Jugando solo de impostor no hay personas que acusen: los animales se fijan en quién ha fallado dos veces. Devuelve a quién acusan */
  sospechan() {
    if (this.gente.length > 1 || !this.esImp(this.gente[0])) return undefined; const c = {}; for (const h of this.hist) for (const q of h.q) if (q.m && this.vivos.includes(q.i) && !this.libres?.includes(q.i)) c[q.i] = (c[q.i] || 0) + 1;
    const l = Object.keys(c).sort((a, b) => c[b] - c[a]), x = l[0]; if (!x || !this.ultimas.malos.length || Math.random() > [0, .08, .3, .5, .7][Math.min(4, c[x])]) return null; if (!this.esImp(x)) (this.libres ||= []).push(x); return x;
  }
  discuten(vot) { const s = vot.filter((i) => this.quiere[i] === 1).length; return this.chicos ? s > 0 : s > vot.length / 2; }
  /** De vez en cuando sale una misión en un solo celular, a veces para un inocente y a veces para el impostor */
  daMision(vot) {
    if (this.mision?.t === 'otra') return; this.mision = null; if (Math.random() > .55) return; const imp = vot.filter((i) => this.esImp(i)), ino = vot.filter((i) => !this.esImp(i)), x = (i) => uno(this.vivos.filter((j) => j !== i));
    if (imp.length && Math.random() < (this.chicos ? .5 : .38)) { const i = uno(imp), l = this.chicos ? [] : ['limpio', 'inocente', ...(vot.length >= 4 ? ['dosX'] : [])]; if (this.ultimas.malos.includes(i)) l.push('otra'); if (l.length) { const t = uno(l); this.mision = { i, t, x: t === 'dosX' ? x(i) : null }; } }
    else if (!this.chicos && ino.length) { const i = uno(ino), t = uno(['votaX', 'ami', 'ultimo', 'nadie', ...(vot.length >= 4 ? ['dosX'] : [])]); this.mision = { i, t, x: t === 'votaX' || t === 'dosX' ? x(i) : null }; }
  }
  vota(i, x) { if (this.voto[i] !== undefined || (x !== 'nadie' && (!this.vivos.includes(x) || x === i)) || (this.chicos && x !== 'nadie' && !this.quedan[i])) return false; this.voto[i] = x; this.orden.push(i); return true; }
  /** Cuenta los votos. Devuelve a los acusados: [{x, imp, de}] */
  juicio(vot, fijo) {
    const n = {}; for (const i of vot) { const x = this.voto[i]; if (x && x !== 'nadie') n[x] = (n[x] || 0) + 1; } this.cuenta = n; let a = [];
    if (fijo !== undefined) a = fijo ? [{ x: fijo, de: null }] : []; else if (this.chicos) a = vot.filter((i) => this.voto[i] && this.voto[i] !== 'nadie').map((i) => { this.quedan[i]--; return { x: this.voto[i], de: i }; }).filter((q, k, l) => l.findIndex((z) => z.x === q.x) === k); else { const x = Object.keys(n).find((j) => n[j] > vot.length / 2); if (x) a = [{ x, de: null }]; }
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
