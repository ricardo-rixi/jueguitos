import qrcode from 'qrcode';
import { PERSONAJES, PAISES, bandera, pais } from './datos.js';
import { nuevoPartido, goles, anotar, muerteSubita, nuevoTorneo, avanzar, siguiente, nombreRonda, barajar } from './partido.js';
import { conectar, nuevoCodigo } from './red.js';
import { cargarElenco } from './elenco.js';
import { Estadio } from './estadio.js';
import { Sonido } from './sonido.js';
import { CFG0, valida, panelCfg, lee } from './ajustes.js';
import { ANIMALES, mazo, ronda } from './animales.js';
import { Garra, COLORES } from './garra.js';
import { Mesa, FRUTAS } from './campana.js';
import { Pista, COLP, TEMAS } from './pista.js';
import { Mapa, Carrera, PilotoL, PODERES } from './laberinto.js';
import { Ojo } from './ojo.js';
import { Sala } from './sala.js';
import { dobles, robables, roba } from './poderes.js';
import { Calle, PilotoZ, DURAN as DURAL } from './luz.js'; import { Avenida, COLC, COLS } from './luzv.js'; import { Gorra } from './gorra.js'; import { Rueda, COLO } from './gorrav.js'; import { Granja, PilotoP, DURAN as DURAP } from './pollos.js'; import { Corral, COLN, COLX } from './pollosv.js'; import { Noche, PilotoN, DURAN, BASES } from './noche.js'; import { Campo } from './nochev.js'; import { Combate, PilotoG, equipos, DURA as DURAG } from './gladia.js'; import { Coliseo, COLE, NOME } from './gladiav.js'; import { Torre, eligeBot, PASO, radio } from './torre.js'; import { Vista, cargaTorre } from './torrev.js'; import { Hoja } from './aire.js'; import { Mano, trazosAire } from './mano.js';
import { Garabato, INGR, COLR } from './garabato.js';
import { Casa as Hogar, CUARTOS, TRAVESURAS } from './abuela.js'; import { mancha } from './abuelam.js'; import { Platica } from './abuchat.js';
import { Pizarra } from './dibujos.js';
import { COLORES_D, trazos, junta } from './lienzo.js';
import { JUEGOS, juego, delRey } from './juegos.js';
import { Camara } from './camara.js';
import { cuerpo, control, quieto, Lluvia, VIDAS, DURA } from './esquiva.js';
import { Arena } from './arena.js';
import { Globos, parejas } from './globos.js';
import { Escondite, LUGARES } from './escondidas.js';
import { Casa, RONDAS, VIDA } from './impostor.js';
import { RETOS, Reto, Piloto, dibujaReto, mezcla, precargaRetos } from './retos.js';
import { esc, $, pinta, img, cara, eligeBots, COSAS, gorritos, nombre, despierta, ICO } from './util.js';
const MAX = 8, AUS = 8000, WO = 25000, BOT = 'bot', ROBOS = ['bot', 'bot2', 'bot3', 'bot4', 'bot5', 'bot6', 'bot7'], FAUNA = ['conejo', 'panda', 'pato', 'tigre'], ahora = () => Date.now();
const lento = +(new URLSearchParams(location.search).get('ritmo') || 1);
const guarda = (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch {} }, trae = (k) => { try { return JSON.parse(sessionStorage.getItem(k)); } catch { return null; } };
const S = { cod: '', f: 'sala', jug: {}, orden: [], cfg: { ...CFG0 }, modo: 'penales', m: null, T: null, cola: [], listos: {}, sel: {}, tn: '', lim: 0, ack: {}, u: null, g: null, pron: {}, run: 0, orden2: null, instr: false, camp: null, F: null, sac: [] };
let M = null, E = null, son = new Sonido(), red = null, abierto = false, empezado = false, panel = false, pedido = null, vence = 0, ultimo = 0, enlace = '';
const J = (id) => S.jug[id], vivos = () => S.orden.filter((i) => J(i) && !J(i).fuera), on = (j) => j.bot || ahora() - j.visto < AUS, anfitrion = () => (S.gano && J(S.gano) && !J(S.gano).fuera && !J(S.gano).bot && on(J(S.gano)) ? S.gano : null) || vivos().find((i) => on(J(i))) || vivos()[0];
const lado = (id) => S.m && (S.m.a === id ? 'a' : S.m.b === id ? 'b' : null), otro = (l) => (l === 'a' ? 'b' : 'a');

/* ---------- red ---------- */
function estado() {
  const m = S.m; return { v: 1, f: S.f, q: Math.max(0, S.lim - ahora()), seg: S.cfg.seg, tn: S.tn, js: vivos().concat(Object.keys(S.jug).filter((i) => J(i).bot)).map((i) => { const j = J(i); return { i, n: j.n, p: j.p, c: j.c, w: j.w || 0, o: on(j) ? 1 : 0 }; }), h: anfitrion(), ack: S.ack, modo: S.modo, cfg: S.cfg,
    m: m && { a: m.a, b: m.b, t: m.turno, ga: goles(m, 'a'), gb: goles(m, 'b'), ti: m.tiros, k: m.r.a.length + m.r.b.length }, ls: Object.keys(S.listos), sel: Object.keys(S.sel), u: S.u, g: S.g, cola: S.cola, T: S.T && { r: S.T.rondas.map((r) => r.map((x) => [x.a, x.b, x.g])), n: S.nr }, instr: S.instr, camp: S.camp, pr: Object.keys(S.pron), F: S.F && publico(S.F), mj: S.mj ? 1 : 0, R: S.R && { t: S.R.t, k: S.R.k, id: S.R.id, pts: S.R.pts, g: S.R.g, x: S.R.x ? 1 : 0, op: S.R.op, ver: S.R.ver ?? 0, d: S.R.d, q: S.f === 'tabla' ? Object.fromEntries(Object.keys(S.R.pts).map((i) => [i, robables(S.R, i)])) : {} }, sac: S.sac };
}
let tEnv = 0; const avisa = () => { if (!tEnv) tEnv = setTimeout(() => { tEnv = 0; ultimo = ahora(); red?.enviar(estado()); }, 100); };
function cambio() { avisa(); dibuja(); persiste(); }
function persiste() { guarda('jgt', { cod: S.cod, jug: S.jug, orden: S.orden, cfg: S.cfg, T: S.T, modo: S.modo, instr: S.instr }); }
function recibe(d) {
  if (!d || typeof d.id !== 'string' || d.id.length > 40 || /^bot\d?$/.test(d.id)) return;
  if (d.t === 'v') { avisa(); return; }
  if (d.t === 'h') return hola(d);
  const j = J(d.id); if (!j || j.fuera) return; j.visto = ahora();
  if (d.t === 'r') return reaccion(j, d.e);
  if (d.t === 'x') { if (S.f === 'glad') return gladDedo(d); if (S.f === 'noche') return nocheDedo(d); if (S.f === 'pollos') return polloDedo(d); if (S.f === 'luz') return luzDedo(d); if (S.f === 'laber') return laberDedo(d); if (S.f === 'torre') { S.F.T?.mueve(d.id, +d.x); return; } if (S.f === 'abuela') { const F = S.F; if (F.C && d.k === F.k && F.C.gente.includes(d.id)) F.C.mueve(d.id, d.c, d.x, d.z, d.d, d.m, d.a); return; } if (S.f === 'dibuja') { const F = S.F; if (F.P && d.id === F.P.dib && d.k === F.P.r && ['dibuja', 'lista'].includes(F.et)) junta(F.tr, d); return; } if (S.f === 'globo') { if (S.F.et === 'juega' && S.F.js.includes(d.id) && d.g > 0 && d.k === S.F.jk) { const F = S.F, a = F.tap[d.id] || 0; if (d.g > a) { F.tap[d.id] = d.g; globoToca(d.id, d.g - a); } } return; } if (S.f === 'casa' && S.F.k && d.k === S.F.k && d.id === S.F.tu && d.s && typeof d.s === 'object') { S.F.buf.push([ahora(), d.s]); if (S.F.buf.length > 6) S.F.buf.shift(); S.F.ini = 1; return; } if (S.f === 'garra' && M && S.F.js.includes(d.id) && d.x >= 0 && d.x <= 1) M.mueve(S.F.js.indexOf(d.id), +d.x); return; }
  if (d.t === 'a') { if (!(d.n > (S.ack[d.id] || 0))) { avisa(); return; } S.ack[d.id] = d.n; accion(j, d.k, d.v); avisa(); }
}
function hola(d) {
  let j = J(d.id); const n = nombre(d.n) || 'Jugador', p = PERSONAJES.some((x) => x.id === d.p) ? d.p : 'leon', quiere = PAISES.some((x) => x.id === d.c) ? d.c : null;
  const usados = new Set(vivos().filter((i) => i !== d.id).map((i) => J(i).c)); for (const i in S.jug) if (J(i).bot) usados.add(J(i).c);
  if (d.vuelve) S.sac = S.sac.filter((i) => i !== d.id); if ((j?.fuera && !d.vuelve) || S.sac.includes(d.id)) { avisa(); return; }
  if (!j || j.fuera) {
    if (vivos().length >= MAX) { avisa(); return; } const nuevo = !j; j = S.jug[d.id] = { id: d.id, n, p, c: quiere && !usados.has(quiere) ? quiere : PAISES.find((x) => !usados.has(x.id)).id, visto: ahora() }; if (d.n0 > 0 || nuevo) S.ack[d.id] = d.n0 || 0;
    S.orden = S.orden.filter((i) => i !== d.id).concat(d.id); if (S.f !== 'sala' && S.modo === 'penales') S.cola.push(d.id); son.entra(); if (S.f === 'sala') E && (E.humor = .7); return cambio();
  }
  const antes = on(j); j.visto = ahora(); let c = !antes; if ((S.ack[d.id] || 0) > (d.n0 || 0) + 1000) S.ack[d.id] = d.n0;
  const jugando = S.f !== 'sala' && (lado(d.id) || S.T || S.F); if (!jugando && (j.n !== n || j.p !== p || (quiere && quiere !== j.c && !usados.has(quiere)))) { j.n = n; j.p = p; if (quiere && !usados.has(quiere)) j.c = quiere; c = true; }
  if (c) cambio();
}
function accion(j, k, v) {
  const jefe = j.id === anfitrion(), l = lado(j.id);
  if (k === 'zona' && S.f === 'turno' && l && v?.tn === S.tn && !S.sel[l] && v.z >= 0 && v.z < 6) { S.sel[l] = { z: v.z | 0 }; son.listo(); cambio(); }
  else if (k === 'listo' && S.f === 'versus' && l) { S.listos[l] = 1; son.listo(); cambio(); }
  else if (k === 'listo' && S.f === 'intro' && S.F.js.includes(j.id)) { S.listos[j.id] = 1; son.listo(); cambio(); }
  else if (k === 'baja' && S.f === 'torre') { const T = S.F.T; if (T && S.F.et === 'apunta' && v?.n === S.F.tn) { T.mueve(j.id, +v.x); T.suelta(j.id); } }
  else if (k === 'baja' && S.f === 'garra' && M && S.F.js.includes(j.id)) { const i = S.F.js.indexOf(j.id); if (v?.x >= 0 && v.x <= 1) M.mueve(i, +v.x); if (M.baja(i)) son.boton(); avisa(); }
  else if (k === 'tira' && S.f === 'campana' && S.F.et === 'juega' && v?.n === S.F.M.n && S.F.M.turno === j.id) S.F.tirar = j.id;
  else if (k === 'campana' && S.f === 'campana' && S.F.et === 'juega' && S.F.M.vivos.includes(j.id)) { S.F.tq[j.id] ??= { n: +v?.n || 0, ms: Math.max(120, Math.min(60000, +v?.ms || 60000)) }; }
  else if (k === 'toca' && S.f === 'pista' && v?.n === S.F.n && S.F.et === 'juega' && S.F.si.includes(v.a) && S.F.js.includes(j.id)) { S.F.tq[j.id] ??= { a: v.a, ms: Math.max(150, Math.min(60000, +v.ms || 60000)) }; }
  else if (k === 'mal' && S.f === 'pista' && v?.n === S.F.n) { S.F.mal[j.id] = (S.F.mal[j.id] || 0) + 1; son.tono([[190, .16, 0, 120]], 'square', .08); cambio(); }
  else if (k === 'bots' && S.f === 'sala' && j.id === anfitrion()) ponBots(v);
  else if (k === 'abre' && S.f === 'sala' && j.id === anfitrion()) { S.mj = v ? 1 : 0; son.boton(); cambio(); }
  else if (k === 'cuantos' && S.f === 'cuantos' && j.id === anfitrion()) ponCuantos(+v);
  else if (k === 'seguir' && S.f === 'tabla') { if (j.id === anfitrion()) pedido = 'seguir'; }
  else if (k === 'tira2' && S.f === 'esquiva') esqTira(j.id, v);
  else if (k === 'quien' && S.f === 'esquiva' && S.F.et === 'quien' && S.F.falt.includes(v)) S.F.quien = v;
  else if (k === 'robo' && S.f === 'tabla' && S.R && J(v)) { const R = S.R; if (roba(R, j.id, v)) { R.cola.push({ a: j.id, b: v }); cambio(); } }
  else if (k === 'gopa' && S.f === 'gorra' && S.F.et === 'juega' && v) S.F.C.pasa(j.id, +v.h);
  else if (k === 'abu' && S.f === 'abuela' && S.F.C && v) abuAccion(j.id, v);
  else if (k === 'dib' && S.f === 'dibuja' && S.F.P && j.id === S.F.P.dib && v?.k === S.F.P.r && Array.isArray(v.t) && ['dibuja', 'adivina'].includes(S.F.et)) S.F.tr = v.t.slice(0, 200);
  else if (k === 'gar' && S.f === 'gara' && S.F.G && v) garaAccion(j.id, v);
  else if (k === 'col' && S.f === 'mano' && j.id === S.F.P?.dib && S.F.H && COLORES_D.includes(v)) { S.F.H.col = v; son.boton(); cambio(); }
  else if (k === 'adi' && (S.f === 'dibuja' || S.f === 'mano') && v?.r === S.F.P?.r && ['dibuja', 'adivina'].includes(S.F.et)) { const x = S.F.P.prueba(j.id, String(v.t || '').slice(0, 40)); if (x === 'no') { S.F.nop[j.id] = (S.F.nop[j.id] || 0) + 1; son.tono([[240, .09, 0, 200]], 'triangle', .14); } cambio(); }
  else if (k === 'glo' && S.f === 'globo' && S.F.et === 'juega' && v?.jk === S.F.jk) globoSale(S.F.G.ata(j.id));
  else if (k === 'esc' && S.F?.modo === 'escon' && S.F.X && v?.n === S.F.X.r) { const X = S.F.X; if (S.F.et === 'esconde' && X.esconde(j.id, v.l)) { son.listo(); cambio(); } else if (S.F.et === 'busca' && j.id === X.busca && !S.F.pide && v.k === X.abiertos.length && X.libres().includes(v.l)) S.F.pide = v.l; }
  else if (k === 'cas' && S.F?.modo === 'casa' && S.F.C && v) casaAccion(j.id, v);
  else if (k === 'pron' && S.f === 'turno' && !l && v?.tn === S.tn) { S.pron[j.id] = v.g ? 1 : 0; cambio(); }
  else if (k === 'salir') { S.sac.push(j.id); saca(j.id); }
  else if (k === 'fin' && ['rev', 'sig', 'menu'].includes(v) && (jefe || l) && (S.f === 'fin' || S.f === 'campeon' || S.f === 'podio' || S.f === 'final' || S.f === 'rey') && !(S.R && S.f !== 'rey')) pedido = v;
  else if (jefe && k === 'seguir' && S.f === 'llave') pedido = 'seguir';
  else if (jefe && k === 'jugar') jugar(v);
  else if (jefe && k === 'menu') alMenu();
  else if (jefe && k === 'sacar' && J(v)) { S.sac.push(v); saca(v); }
  else if (jefe && k === 'cfg' && v && valida(v.k, v.v)) ponCfg(v.k, v.v);
}
function saca(id) { const j = J(id); if (!j) return; j.fuera = true; S.cola = S.cola.filter((i) => i !== id); if (S.f === 'sala') { delete S.jug[id]; S.orden = S.orden.filter((i) => i !== id); } cambio(); }
function ponCfg(k, v) { S.cfg[k] = v; if (k === 'mus' || k === 'efe') { son.vol(S.cfg.mus / 10, S.cfg.efe / 10); if (k === 'efe') son.boton(); } if (k === 'cal') { E?.calidad(v === 'auto' ? 'alta' : v); E?.mediaFps(); } cambio(); }
const EXP = ['alegre', 'enojado', 'triste', 'guino'];
function reaccion(j, e) { if (!EXP.includes(e) || ahora() - (j.ur || 0) < 350) return; j.ur = ahora(); const d = document.createElement('div'); d.className = 'burbuja'; d.style.left = 6 + Math.random() * 84 + '%'; d.innerHTML = `<img src="${cara(j, e)}" alt=""><b style="--c:${pais(j.c).c[0]}">${esc(j.n)}</b>`; $('#burbujas').append(d); setTimeout(() => d.remove(), 3200); son.tono([[300 + Math.random() * 200, .08, 0, 620]], 'triangle', .16); if (E) E.humor = Math.max(E.humor, .5); }

/* ---------- partida ---------- */
class Corte extends Error {}
const pausa = (ms, r) => espera(() => false, ms, r);
function espera(cond, ms, r) { const fin = ahora() + ms * lento; return new Promise((ok, no) => { const t = setInterval(() => { if (S.run !== r) { clearInterval(t); no(new Corte()); } else if (cond()) { clearInterval(t); ok(true); } else if (ahora() >= fin) { clearInterval(t); ok(false); } }, 40); }); }
const sigue = (r) => { if (S.run !== r) throw new Corte(); };
function alMenu() { S.run++; limpiaSala(); }
function limpiaSala() { S.f = 'sala'; S.m = S.T = S.u = S.g = S.camp = S.F = S.R = null; S.mj = 0; cierraGarra(); S.cola = []; S.listos = {}; S.sel = {}; S.lim = 0; sinRobos(); for (const i of S.orden) if (J(i)?.fuera) delete S.jug[i]; S.orden = S.orden.filter((i) => J(i)); panel = false; E?.quitar(); E?.limpiarConfeti(); if (E) { E.b.visible = false; E.letrero('Jueguitos'); E.camara([0, 4.2, 15], [0, 4.4, 0], 1.2, 46); } son.musica('menu'); son.gente(.25); cambio(); }
async function jugar(modo) {
  if (S.f !== 'sala' || !E) return; const l = vivos().filter((i) => on(J(i))); if (!l.length || !['torneo', 'penales', 'garra', 'pista', 'campana', 'casa', 'escon', 'globo', 'esquiva', 'dibuja', 'abuela', 'laber', 'gara', 'mano', 'torre', 'bolas', 'canasta', 'noche', 'pollos', 'gorra', 'luz', 'rey'].includes(modo)) return;
  const r = ++S.run; S.modo = modo; son.boton(); panel = false; try { modo === 'torneo' ? await torneo(l, r) : modo === 'penales' ? await reta(l, r) : modo === 'rey' ? await rey(l, r) : modo === 'casa' ? await impostor(l, r) : modo === 'abuela' ? await abuelas(l, r) : await fiesta(modo, l, r); } catch (e) { if (!(e instanceof Corte)) { console.error(e); if (S.run === r) alMenu(); } }
}
const sinRobos = () => { for (const i in S.jug) if (J(i).bot) delete S.jug[i]; };
const ponBots = (v) => { S.cfg.bots = Math.max(-1, Math.min(7, Math.round(+v) || 0)); son.boton(); cambio(); };
const esBot = (i) => !!J(i)?.bot, gente = (l) => l.filter((i) => !esBot(i));
/** Mete bots hasta tener n. Primero conejo, panda, pato y tigre (los que nadie escogió); si hacen falta más, otros personajes */
function robots(n) { for (const id of ROBOS.slice(0, n)) { if (J(id)) continue; const o = Object.values(S.jug).filter((j) => !j.fuera), sin = (l, k) => l.filter((x) => !o.some((j) => j[k] === x.id)), f = sin(PERSONAJES.filter((x) => FAUNA.includes(x.id)), 'p'), q = f.length ? f : sin(PERSONAJES, 'p'), c = sin(PAISES, 'c'), p = barajar(q.length ? q : PERSONAJES)[0]; S.jug[id] = { id, bot: true, n: o.some((j) => j.n === p.n) ? p.n + ' 2' : p.n, p: p.id, c: barajar(c.length ? c : PAISES)[0].id }; } return ROBOS.slice(0, n); }
/** Cuántos bots entran: los que pidió el jefe, o los que falten si está en automático */
function cuantosBots(h, modo) { const c = S.cfg.bots ?? -1, au = { casa: h < 4 ? 5 - h : 0, abuela: 5 - h, gara: 4 - h, mano: h < 2 ? 3 : 0, torre: 4 - h, bolas: h < 2 ? 3 : h % 2, canasta: h < 2 ? 3 : h % 2, noche: h < 2 ? 3 : h % 2, pollos: Math.max(0, 4 - h), gorra: Math.max(0, 4 - h), luz: Math.max(0, 4 - h), torneo: 4 - h, rey: h < 2 ? 3 : 0, escon: h < 2 ? 3 : 0, laber: h < 2 ? 3 : 0 }[modo] ?? 2 - h, min = { casa: 4, abuela: 4, gara: 3, torneo: 3 }[modo] || 2; const n = Math.max(0, Math.min(MAX - h, c < 0 ? (modo === 'torneo' && h > 2 ? 0 : au) : Math.max(c, min - h))); return GLAD.includes(modo) && (h + n) % 2 ? (h + n < MAX ? n + 1 : n - 1) : n; }
/** Agrega los bots a la lista. En el Rey de los Jueguitos ya vienen puestos y son los mismos todo el torneo */
function conBots(l, modo) { if (S.R) return l; l = gente(l); sinRobos(); return l.concat(robots(cuantosBots(l.length, modo))); }
/** Para los juegos de roles: [personas, bots]. En el torneo se completan los que falten */
function mesaBots(l, modo) { const g = gente(l), n = l.length - g.length, b = S.R ? robots(Math.max(n, Math.min(MAX - g.length, modo === 'casa' ? (g.length < 4 ? 5 - g.length : 0) : 5 - g.length))) : conBots(g, modo).filter(esBot); return [g, Object.fromEntries(b.map((i) => [i, { n: J(i).n, im: cara(J(i), 'neutral') }]))]; }
const bot = () => robots(1)[0];
async function reta(l, r) {
  S.cola = l.slice(2); let a = l[0], b = l[1] || bot();
  for (;;) {
    const g = await partido(a, b, r); const w = g === 'a' ? a : b, p = g === 'a' ? b : a; if (!J(p)?.fuera && !J(p)?.bot) S.cola.push(p); S.cola = S.cola.filter((i) => J(i) && !J(i).fuera && i !== w);
    await verFin(w, p, r); pedido = null; const hay = S.cola.some((i) => i !== p); S.haySig = hay; S.lim = hay ? ahora() + 25000 * lento : 0; cambio();
    await espera(() => pedido, hay ? 25000 : 6e8, r); const q = pedido || 'sig'; son.boton(); if (q === 'menu') return alMenu();
    if (q === 'rev' && !J(w)?.fuera && !J(p)?.fuera) { S.cola = S.cola.filter((i) => i !== p); [a, b] = [b, a]; continue; }
    const libre = () => { while (S.cola.length) { const i = S.cola.shift(); if (J(i) && !J(i).fuera && on(J(i))) return i; } return null; };
    a = J(w) && !J(w).fuera && !J(w).bot ? w : libre(); if (!a) return alMenu(); b = libre() || bot(); if (b !== BOT) sinRobos();
  }
}
async function torneo(l, r) {
  for (;;) {
    l = conBots(l, 'torneo'); const T = S.T = nuevoTorneo(l); S.camp = null; let s;
    while ((s = siguiente(T))) {
      if (J(s.a).bot && J(s.b).bot) { const w = Math.random() < .5 ? s.a : s.b; avanzar(T, s.r, s.k, w); S.camp = w; continue; } // entre robots se resuelve sin verlo
      S.m = null; S.prox = s; S.nr = nombreRonda(T, s.r); S.f = 'llave'; pedido = null; S.lim = ahora() + 9000 * lento; E.quitar(); E.b.visible = false; E.camara([0, 4.2, 15], [0, 4.4, 0], 1, 46); son.musica('menu'); cambio(); await espera(() => pedido, 9000, r);
      const g = await partido(s.a, s.b, r), w = g === 'a' ? s.a : s.b; avanzar(T, s.r, s.k, w); if (siguiente(T)) { await verFin(w, g === 'a' ? s.b : s.a, r); S.lim = ahora() + 6000 * lento; pedido = null; cambio(); await espera(() => pedido, 6000, r); if (pedido === 'menu') return alMenu(); } else S.camp = w;
    }
    premia([S.camp]); S.f = 'campeon'; S.g = S.camp; S.lim = 0; const c = J(S.camp); E.letrero('Campeón'); E.vitrina([c], 0); E.actores[0].g.position.set(-.9, 0, 5); E.trofeo(1.25, 5.1); E.camara([-1.8, 1.4, 11.5], [.1, 1.9, 5], 0, 38); E.camara([1.6, 2.4, 11], [.1, 1.9, 5], 9, 38); E.humor = 1; son.fanfarria(); son.toca('gol', .9); son.gente(.6); son.musica('menu'); cambio();
    pedido = null; const conf = setInterval(() => { if (S.run !== r || S.f !== 'campeon') return clearInterval(conf); E.lanzarConfeti({ x: 0, y: 0, z: 4.5 }, 1, [...pais(c.c).c, '#ffc928', '#ffffff']); E.humor = 1; }, 3600); E.lanzarConfeti({ x: 0, y: 0, z: 4.5 }, 1, [...pais(c.c).c, '#ffc928', '#ffffff']);
    await espera(() => pedido, 6e8, r); clearInterval(conf); son.boton(); if (pedido !== 'rev') return alMenu(); l = vivos().filter((i) => on(J(i))); if (!l.length) return alMenu();
  }
}
/** Cada juego ganado le pone algo nuevo al personaje */
let tPre = 0; function premia(l) {
  const g = [...new Set(l)].map(J).filter((j) => j && !j.bot && !j.fuera); if (g.length) S.gano = barajar(g)[0].id; for (const j of g) j.w = (j.w || 0) + 1; const n = g.filter((j) => j.w <= 6); if (!n.length) return; let d = $('#pre'); if (!d) { d = document.createElement('div'); d.id = 'pre'; document.body.append(d); }
  clearTimeout(tPre); tPre = setTimeout(() => { d.innerHTML = n.map((j) => `<div><img src="${cara(j, 'alegre')}" alt=""><p><b>${esc(j.n)}</b> se ganó ${COSAS[j.w]}</p></div>`).join(''); tPre = setTimeout(() => { d.innerHTML = ''; }, 5500); }, 1300);
}
async function verFin(w, p, r) {
  if (!S.T) premia([w]);
  S.f = 'fin'; S.g = w; S.lim = 0; S.haySig = false; const jw = J(w), jp = J(p); E.letrero(`${pais(jw.c).n} gana`); E.vitrina([jw, jp], 0); E.actores[0].g.position.set(-1.7, 0, 5.4); E.actores[1].g.position.set(1.9, 0, 4.4); E.camara([-.6, 1.7, 13], [0, 1.9, 4.5], 0, 36); E.camara([.5, 2.0, 12.4], [0, 1.9, 4.5], 6, 36); E.humor = 1; E.lanzarConfeti({ x: 0, y: 0, z: 4 }, 1, [...pais(jw.c).c, '#ffc928', '#ffffff']); son.fanfarria(); son.gente(.5); son.musica('menu'); cambio(); await pausa(1200, r);
}
const faltan = (id) => { const j = J(id); return !j || j.fuera || (!j.bot && ahora() - j.visto > WO); };
async function partido(a, b, r) {
  const m = S.m = nuevoPartido(a, b, S.cfg.tiros), pid = Math.random().toString(36).slice(2, 6); Object.assign(S, { f: 'versus', listos: {}, sel: {}, u: null, g: null, pron: {}, lim: ahora() + 15000 * lento }); if (J(a).bot) S.listos.a = 1; if (J(b).bot) S.listos.b = 1;
  E.letrero([pais(J(a).c).n, pais(J(b).c).n], oscuro(pais(J(a).c).c), '#25e6d6'); E.vitrina([J(a), J(b)]); E.actores[0].g.position.set(-2.5, 0, 5); E.actores[1].g.position.set(2.5, 0, 5); E.actores[0].g.rotation.y = .35; E.actores[1].g.rotation.y = -.35; E.camara([0, 1.6, 15], [0, 1.95, 4.5], 0, 34); E.camara([0, 1.9, 13.6], [0, 1.95, 4.5], 2, 34); E.actores.forEach((x) => x.cara('enojado')); son.musica('partido'); son.gente(.4); son.zas(); cambio();
  await espera(() => (S.listos.a && S.listos.b) || faltan(a) || faltan(b), 15000, r); S.instr = true; await pausa(350, r);
  const wo = () => (faltan(a) ? 'b' : faltan(b) ? 'a' : null); let k = 0, avisoMS = false;
  for (;;) {
    if (wo()) { S.wo = true; return wo(); } S.wo = false;
    const t = m.turno, d = otro(t), ms = muerteSubita(m) && m.r.a.length === m.r.b.length; if (ms && !avisoMS) { avisoMS = true; gran('Muerte súbita', 'ms'); son.toca('silbato', .5); await pausa(1700, r); gran(''); }
    E.poner(J(m[t]), J(m[d])); if (!k) { E.camara([-7, 3.4, 16], [0, 2, 0], 0, 38); E.planoTurno(1.6); } else E.planoTurno(0); E.limpiarConfeti();
    Object.assign(S, { f: 'turno', tn: `${pid}-${k++}`, sel: {}, pron: {}, u: null, lim: ahora() + S.cfg.seg * 1000 * lento }); for (const l of [t, d]) if (J(m[l]).bot) setTimeout(() => { if (S.run === r && S.f === 'turno' && !S.sel[l]) { S.sel[l] = { z: Math.floor(Math.random() * 6) }; cambio(); } }, (900 + Math.random() * 1800) * lento);
    son.toca('silbato', .45); cambio(); await espera(() => (S.sel.a && S.sel.b) || wo(), S.cfg.seg * 1000 + 1300, r); if (wo()) continue;
    for (const l of 'ab') S.sel[l] ||= { z: Math.floor(Math.random() * 6), az: 1 };
    const zt = S.sel[t].z, zp = S.sel[d].z, gol = zt !== zp, prueba = structuredClone(m), decide = !!anotar(prueba, gol) || muerteSubita(m); S.f = 'tiro'; S.lim = 0; cambio(); await pausa(420, r);
    await E.tirar(zt, zp, { patada: () => { son.toca('patada', 1); son.zas(); }, contacto: (g) => { if (g) { son.toca('gol', 1); son.gente(.9); } else { son.toca('patada', .7); son.toca('uy', .9); son.gente(.7); } gran(g ? '¡Gol!' : '¡Atajada!', g ? 'gol' : 'ata'); } }, decide && !document.hidden); sigue(r);
    const w = anotar(m, gol); S.f = 'res'; S.u = { gol: gol ? 1 : 0, t: m[t], d: m[d], w: w ? m[w] : null }; cambio(); E.reaccion(gol); await pausa(2700, r); gran(''); son.gente(.4); if (w) return w;
  }
}
const oscuro = (c) => c.find((h) => [1, 3, 5].reduce((n, i) => n + parseInt(h.slice(i, i + 2), 16), 0) < 430) || '#ff2f92';
/* ---------- garra y encuentra ---------- */
const NOMBRE = { garra: 'Garra de peluches', pista: 'Encuentra el personaje', campana: 'Campanazo', casa: 'Impostor: Cuida al Hámster', escon: 'Escondidas', globo: 'Infla el globo', esquiva: '¡Esquiva!', dibuja: 'Dibuja y adivina', abuela: 'La casa de la abuela', gara: 'Garabato exprés', mano: 'Dibuja con la mano', torre: 'Torre de animales', bolas: 'Bolas locas', canasta: 'Canasta brava', noche: 'Banderas de noche', pollos: 'Pollitos al corral', gorra: 'Gorra caliente', luz: 'Luz roja, luz verde', laber: 'Carrera de laberinto' }, META = { garra: 3, pista: 5, campana: 0, escon: 10, globo: 0, esquiva: 0, dibuja: 6, mano: 5 };
const publico = (F) => F.modo === 'luz' ? luzPublico(F) : F.modo === 'gorra' ? gorraPublico(F) : F.modo === 'pollos' ? polloPublico(F) : F.modo === 'noche' ? nochePublico(F) : esGlad(F) ? gladPublico(F) : F.modo === 'casa' ? casaPublico(F) : F.modo === 'escon' ? esconPublico(F) : F.modo === 'globo' ? globoPublico(F) : F.modo === 'dibuja' ? dibuPublico(F) : F.modo === 'abuela' ? abuPublico(F) : F.modo === 'laber' ? labePublico(F) : F.modo === 'gara' ? garaPublico(F) : F.modo === 'mano' ? manoPublico(F) : F.modo === 'torre' ? torrePublico(F) : F.modo === 'esquiva' ? { mo: 'esquiva', js: F.js, pts: F.pts, meta: 0, et: F.et, tu: F.tu || null, falt: F.falt || [], vida: F.vida, js2: F.js.length, eqg: F.eqg || null, orden: F.orden } : ({ mo: F.modo, js: F.js, pts: F.pts, meta: F.meta, ...(F.modo === 'campana' ? { msg: F.msg, et: F.et, ...(F.M ? { n: F.M.n, tu: F.M.turno, vi: F.M.vivos, mz: Object.fromEntries(F.js.map((i) => [i, F.M.mazo[i].length])) } : {}) } : F.modo === 'garra' ? { lib: F.js.map((_, i) => (M?.libre(i) ? 1 : 0)), msg: F.msg } : { n: F.n, et: F.et, ops: F.et === 'juega' || F.et === 'ya' ? F.ops : null, si: F.et === 'juega' || F.et === 'ya' ? F.si : null, gan: F.gan }), orden: F.orden });
const fotos = {}, foto = (u) => (fotos[u] ||= new Promise((ok) => { const i = new Image(); i.onload = i.onerror = () => ok(i); i.src = u; }));
const precarga = (g) => Promise.all(Object.keys(ANIMALES).map((a) => foto(`p/${a}${g ? '' : '-m'}.webp`)));
function cierraGarra() { M?.fin(); M = null; if (E) E.oculto = false; }
async function fiesta(modo, l, r) {
  for (;;) {
    if (modo === 'esquiva') l = gente(l); else l = conBots(l, modo);
    const F = S.F = { modo, js: l.slice(0, MAX), pts: Object.fromEntries(l.map((i) => [i, 0])), meta: META[modo], n: 0, et: '', msg: {}, mal: {}, tq: {} }; S.listos = {}; for (const i of F.js) if (J(i).bot) S.listos[i] = 1; S.g = null; S.f = 'intro'; S.lim = ahora() + 15000 * lento; E.quitar(); E.b.visible = false; E.limpiarConfeti(); E.oculto = true; son.musica(modo); son.gente(0); son.zas(); cambio();
    await espera(() => F.js.every((i) => S.listos[i] || !on(J(i)) || J(i).fuera), 15000, r); await Promise.race([modo === 'esquiva' || modo === 'dibuja' || modo === 'laber' || modo === 'gara' || modo === 'mano' || modo === 'torre' || esGlad(F) || modo === 'noche' || modo === 'pollos' || modo === 'gorra' || modo === 'luz' ? null : modo === 'globo' ? Promise.all(['g/feria.webp', 'g/meta.webp', ...GCOL.map((c) => `g/${c[0]}.webp`)].map(foto)) : modo === 'escon' ? Promise.all(['m/mapa.webp', ...F.js.flatMap((i) => [img(J(i)), img(J(i), 't')])].map(foto)) : modo === 'campana' ? precargaMesa() : Promise.all([precarga(0), modo === 'pista' && precarga(1)]), pausa(9000, r)]); await pausa(400, r);
    const w = modo === 'garra' ? await juegaGarra(F, r) : modo === 'pista' ? await juegaPista(F, r) : modo === 'escon' ? await juegaEscon(F, r) : modo === 'globo' ? await juegaGlobo(F, r) : modo === 'esquiva' ? await juegaEsquiva(F, r) : modo === 'dibuja' ? await juegaDibuja(F, r) : modo === 'laber' ? await juegaLaber(F, r) : modo === 'gara' ? await juegaGarabato(F, r) : modo === 'mano' ? await juegaMano(F, r) : modo === 'torre' ? await juegaTorre(F, r) : esGlad(F) ? await juegaGlad(F, r) : modo === 'noche' ? await juegaNoche(F, r) : modo === 'pollos' ? await juegaPollos(F, r) : modo === 'gorra' ? await juegaGorra(F, r) : modo === 'luz' ? await juegaLuz(F, r) : await juegaCampana(F, r); if (!w) return S.R ? null : alMenu(); await podio(F, w, r); if (S.R) { await pausa(4500, r); return F.eqg || [w]; }
    pedido = null; await espera(() => pedido, 6e8, r); son.boton(); if (pedido !== 'rev') return alMenu(); l = vivos().filter((i) => on(J(i))); if (!l.length) return alMenu();
  }
}
const quedan = (F) => F.js.filter((i) => !faltan(i) && !J(i).bot), mejor = (F) => [...F.js].sort((a, b) => F.pts[b] - F.pts[a]);
async function juegaGarra(F, r) {
  let gana = null; const di = (k, t) => { F.msg[F.js[k]] = { n: (F.msg[F.js[k]]?.n || 0) + 1, t }; };
  M = new Garra($('#c2'), F.js.length, (q, k, a) => {
    if (S.run !== r) return; const id = F.js[k]; if (q === 'baja') son.tono([[520, .5, 0, 240]], 'triangle', .14); if (q === 'cierra') son.tono([[240, .05, 0], [180, .07, .05]], 'square', .1);
    if (q === 'nada') di(k, 'nada'); if (q === 'cae') { di(k, 'cae'); son.tono([[500, .28, 0, 150]], 'triangle', .22); } if (q === 'ajeno') { di(k, 'ajeno'); son.tono([[200, .14, 0], [160, .2, .15]], 'square', .1); }
    if (q === 'punto') { F.pts[id]++; F.pre[id].push(a); di(k, 'punto'); son.tono([[660, .1, 0], [880, .1, .09], [1320, .24, .18]], 'triangle', .3); if (F.pts[id] >= F.meta && !gana) gana = id; }
    cambio();
  }); F.pre = Object.fromEntries(F.js.map((i) => [i, []])); window.JGM2 = M; S.f = 'garra'; S.lim = ahora() + 180000 * lento; cambio();
  const tb = {}, rob = setInterval(() => { if (S.run !== r || !M || S.f !== 'garra') return clearInterval(rob); F.js.forEach((i, kb) => { if (!esBot(i) || ahora() < (tb[i] ||= ahora() + 2500 + Math.random() * 2500) || !M.libre(kb)) return; const o = M.alcance(kb); if (!o.length) return; const p = o[Math.floor(Math.random() * o.length)]; M.garras[kb].tx = p.x + (Math.random() + Math.random() - 1) * p.r * 1.15; tb[i] = ahora() + 5200 + Math.random() * 2500; setTimeout(() => M?.baja(kb), 1100); }); }, 200);
  await espera(() => gana || !quedan(F).length, 180000, r); if (!gana) { const o = mejor(F); if (F.pts[o[0]] === F.pts[o[1]] && quedan(F).length) { S.lim = 0; cambio(); await espera(() => { const q = mejor(F); return gana || F.pts[q[0]] !== F.pts[q[1]] || !quedan(F).length; }, 120000, r); } } await pausa(900, r); clearInterval(rob); return gana || mejor(F)[0];
}
async function juegaPista(F, r) {
  let baraja = []; for (;;) {
    if (!baraja.length) baraja = mazo(); const R = ronda(baraja.pop()); Object.assign(F, { n: F.n + 1, et: 'lista', ops: R.ops, si: R.si, txt: R.t, gan: null, mal: {}, tq: {} }); S.f = 'pista'; S.lim = 0; cambio(); son.zas(); await pausa(1500, r);
    F.et = 'juega'; S.lim = ahora() + 12000 * lento; son.listo(); cambio(); for (const i of F.js.filter(esBot)) { const n = F.n, ms = 5200 + Math.random() * 6500; setTimeout(() => { if (S.run === r && F.n === n && F.et === 'juega') F.tq[i] ??= { a: R.si[Math.floor(Math.random() * R.si.length)], ms }; }, ms * lento); }
    await espera(() => Object.keys(F.tq).length || !quedan(F).length, 12600, r); if (Object.keys(F.tq).length) await pausa(350, r); if (!quedan(F).length) return mejor(F)[0];
    const q = Object.entries(F.tq).sort((a, b) => a[1].ms - b[1].ms)[0]; F.et = 'ya'; S.lim = 0; F.gan = q ? { i: q[0], a: q[1].a } : null; if (q) { F.pts[q[0]]++; son.tono([[660, .1, 0], [880, .1, .09], [1320, .24, .18]], 'triangle', .3); } else son.tono([[300, .2, 0], [220, .35, .2]], 'triangle', .25); cambio(); await pausa(q ? 2900 : 3300, r); if (q && F.pts[q[0]] >= F.meta) return q[0];
  }
}
const precargaMesa = () => Promise.all([...Object.keys(FRUTAS).map((f) => foto(`p/f-${f}.webp`)), foto('p/campana.webp')]);
async function juegaCampana(F, r) {
  const M = F.M = new Mesa(F.js), di = (i, t, v) => { F.msg[i] = { n: (F.msg[i]?.n || 0) + 1, t, v }; }, fin = ahora() + 300000 * lento, cuenta = () => { for (const i of F.js) F.pts[i] = M.mazo[i].length; }; F.et = 'juega'; F.fin = fin; F.no5 = 0; cuenta(); S.f = 'campana'; S.lim = 0; cambio(); son.toca('silbato', .4); await pausa(900, r);
  let desde = ahora(), nb = -1; const robo = () => { if (nb === M.n) return; const n = nb = M.n; for (const i of M.vivos.filter(esBot)) { if (M.turno === i) setTimeout(() => { if (S.run === r && F.et === 'juega' && M.n === n && M.turno === i) F.tirar = i; }, (1100 + Math.random() * 900) * lento); if (M.cinco() ? Math.random() < .62 : Math.random() < .03) { const ms = 1600 + Math.random() * 2300; setTimeout(() => { if (S.run === r && F.et === 'juega' && M.n === n) F.tq[i] ??= { n, ms }; }, ms * lento); } } };
  while (M.vivos.length > 1 && ahora() < fin && quedan(F).length) {
    for (const i of [...M.vivos]) if (faltan(i)) { M.saca(i); di(i, 'fuera'); } if (M.vivos.length < 2) break; F.tq = {}; F.tirar = null; robo(); cuenta(); cambio();
    const t = M.turno, n0 = M.n; await espera(() => Object.keys(F.tq).length || (F.tirar === t && ahora() - desde > 750) || faltan(t), Math.max(60, desde + 5400 * lento - ahora()) / lento, r);
    if (Object.keys(F.tq).length) {
      await pausa(300, r); const q = Object.entries(F.tq).map(([i, x]) => ({ i, ms: x.ms, f: M.buena(x.n) })).filter((x) => M.vivos.includes(x.i)).sort((a, b) => a.ms - b.ms), c = q.find((x) => x.f) || q[0]; if (!c) continue; son.campana(); F.et = 'ya'; F.res = { i: c.i, f: c.f, c: M.enMesa(), k: 0 };
      if (c.f) { gran(`¡5 ${FRUTAS[c.f]}!`, 'cinco'); for (const i of F.js) di(i, i === c.i ? 'gano' : 'otro', i === c.i ? F.res.c : J(c.i)?.n); cambio(); await pausa(1500, r); gran(''); F.res = { ...F.res, k: 1 }; son.zas(); cambio(); await pausa(750, r); M.gana(c.i); son.entra(); }
      else { son.tono([[220, .25, .25], [160, .4, .5]], 'square', .12); gran('No había 5', 'no5'); const a = M.vivos.filter((i) => i !== c.i); const d = M.paga(c.i); F.res.c = d; di(c.i, 'mal', d); for (const i of a) di(i, 'regalo', J(c.i)?.n); cuenta(); cambio(); await pausa(1900, r); gran(''); }
      if (S.run === r && !M.vivos.includes(c.i)) di(c.i, 'fuera'); F.res = null; F.et = 'juega'; desde = ahora(); cuenta(); cambio(); continue;
    }
    if (M.n === n0 && M.turno === t && M.vivos.includes(t)) { M.tira(t); son.carta(); if (!M.vivos.includes(t)) { di(t, 'fuera'); son.tono([[300, .2, .1], [200, .35, .3]], 'triangle', .2); } desde = ahora(); }
  }
  cuenta(); const o = [...M.vivos].sort((a, b) => M.mazo[b].length - M.mazo[a].length); F.rank = [...o, ...M.fuera.reverse()]; F.et = 'ya'; cambio(); await pausa(1100, r); return F.rank.find((i) => J(i) && !J(i).fuera) || F.rank[0];
}
function mesaBase(F) { const n = F.js.length; return `<div class="mesa m${n}"><div class="pano"></div>${F.js.map((i, k) => { const a = n === 2 ? (k ? 0 : Math.PI) : Math.PI / 2 + k / n * Math.PI * 2, x = 80 + Math.cos(a) * (n > 4 ? 60 : 54), y = 45.5 + Math.sin(a) * (n > 4 ? 30 : 28); return `<div class="silla" id="si${k}" style="left:${x.toFixed(1)}rem;top:${y.toFixed(1)}rem" data-x="${x}" data-y="${y}"><div class="pl"></div><div class="mz"></div><div class="ct"></div></div>`; }).join('')}<div class="cam"><img src="p/campana.webp" alt=""></div><div class="dicho"></div><div class="crono"></div></div>`; }
function mesaViva() {
  const F = S.F, M = F.M, me = $('.mesa'); if (!M || !me) return; const R = F.res, g = R && R.k ? $('#si' + F.js.indexOf(R.i)) : null;
  F.js.forEach((i, k) => {
    const s = $('#si' + k), j = J(i), v = M.vivos.includes(i), tu = F.et === 'juega' && v && M.turno === i && M.vivos.length > 1, c = M.encima(i), n = M.mazo[i].length; s.className = `silla ${v ? '' : 'muerta'} ${tu ? 'tu' : ''} ${R?.i === i ? (R.f ? 'bien' : 'mala') : ''}`;
    pinta($('.pl', s), `<img src="${cara(j, R?.i === i ? (R.f ? 'alegre' : 'triste') : v ? 'neutral' : 'triste')}" alt=""><b>${esc(j?.n)}</b><em>${v ? n : 'Fuera'}</em>${tu ? `<i class="cu" data-n="${M.n}" style="animation-duration:${5 * lento}s"></i>` : ''}`);
    pinta($('.mz', s), n ? `<div class="do" style="--g:${Math.min(10, Math.ceil(n / 3))}"></div>` : ''); const ct = $('.ct', s); pinta(ct, c ? `<div class="cf" data-q="${M.pila[i].length}"><div class="fr f${c.n}">${`<img src="p/f-${c.f}.webp" alt="">`.repeat(c.n)}</div></div>` : ''); ct.classList.toggle('es', !!(R?.f && c?.f === R.f)); ct.classList.toggle('va', !!g); if (g) { ct.style.setProperty('--dx', g.dataset.x - s.dataset.x + 'rem'); ct.style.setProperty('--dy', g.dataset.y - s.dataset.y + 'rem'); }
  });
  $('.cam').classList.toggle('suena', F.et === 'ya' && !!R); pinta($('.dicho'), R ? `<span class="${R.f ? '' : 'malo'}">${esc(J(R.i)?.n)} ${R.f ? `se lleva ${R.c} cartas` : `paga ${R.c} ${R.c === 1 ? 'carta' : 'cartas'}`}</span>` : '');
}
/* ---------- la casa de la abuela ---------- */
/** Acomoda nombres y globitos donde cae cada quien en la sala */
function lugares() { const C = S.F?.C; if (S.F?.modo !== 'abuela' || !C || !sala?.lis) return; C.todos.forEach((i, k) => { const d = $('#cc' + k); if (!d) return; const [x, y] = sala.lugar(k, 0), [u, w] = sala.lugar(k, 1); d.style.cssText = `--x:${x.toFixed(2)}%;--y:${Math.min(97, y).toFixed(2)}%;--u:${u.toFixed(2)}%;--w:${w.toFixed(2)}%`; }); }
let sala = null; const aVot = () => S.F.C.humanos().filter((i) => !faltan(i)), trav = (id) => TRAVESURAS.find((x) => x.id === id);
function abuPublico(F) {
  const C = F.C, b = { mo: 'abuela', js: F.js, pts: {}, meta: 0, bots: F.bots, et: F.et }; if (!C) return b; const J1 = C.junta, pr = {};
  for (const i of C.gente) pr[i] = { rol: i === C.tra ? 'travieso' : 'nieto', ta: C.ta[i], he: C.he[i], lib: i === C.tra ? +C.libre.toFixed(1) : 0, ...(i === C.tra ? { emb: C.puede ? 1 : 0, inv: C.invU ? 0 : 1, invs: +C.inv.toFixed(1) } : {}) };
  return { ...b, pr, k: F.k, ro: F.ro, ini: F.ini, viv: C.vivos, todos: C.todos, pis: C.pistas(), hec: C.hechas, bar: [C.bien(), C.total, C.mal(), C.meta], jn: J1 ? { n: J1.n, i: J1.i, id: J1.id, vot: Object.keys(J1.voto), sal: Object.keys(J1.salta), ch: F.pl ? F.pl.li.slice(-26).map((m) => [m.i, m.x]) : [] } : null, fin: F.et === 'final' ? { g: C.fin, tra: C.tra } : null };
}
function abuAccion(i, v) {
  const F = S.F, C = F.C; if (!C.vive(i)) return; const J1 = C.junta; if (F.et === 'juega' && v.id) { C.mueve(i, v.c, v.x, v.z, C.p[i].d, 0, 0);
    if (v.q === 'tarea' && C.limpia(i, v.id)) { son.bien(); F.av = ['bi', '¡Una tarea más!', ahora() + 2200]; cambio(); } else if (v.q === 'mala' && C.ensucia(i, v.id)) cambio(); else if (v.q === 'grita' && C.grita(i, v.id)) cambio(); else if (v.q === 'emb' && C.embarra(i, v.id)) cambio(); else if (v.q === 'inv' && C.esconde(i)) { son.tono([[900, .5, 0, 200], [1200, .5, .1, 260]], 'sine', .12); cambio(); } return; }
  if (v.q === 'dice' && J1 && v.n === J1.n && F.et === 'junta' && F.pl?.escribe(i, v.x)) { son.tono([[720, .05, 0]], 'sine', .1); return cambio(); }
  if (!J1 || v.n !== J1.n) return; if (v.q === 'salta' && F.et === 'junta') { J1.salta[i] = 1; son.boton(); cambio(); } else if (v.q === 'voto' && F.et === 'votan' && C.vota(i, v.x)) { son.boton(); cambio(); }
}
/** Echa a andar la plática de los bots mientras dura la junta */
function charla(F) { const P = F.pl = new Platica(F.C, (i) => quien(i).n); let u = ahora(); const iv = setInterval(() => { if (S.F !== F || F.pl !== P || F.et !== 'junta') return clearInterval(iv); const t = ahora(), d = Math.min(.4, (t - u) / 1000) / lento; u = t; if (P.paso(d)) { son.tono([[560, .05, 0]], 'sine', .08); cambio(); } else if (P.li.some((m) => P.t - m.t > 8 && !m.v && (m.v = 1))) cambio(); }, 120); }
/** Mueve a los bots y le avisa a los celulares dónde anda cada quien */
function casaCorre(F) {
  let u = ahora(), e = 0, b = 0, m = 0; const iv = setInterval(() => { if (S.F !== F) return clearInterval(iv); const t = ahora(), dt = Math.min(.3, (t - u) / 1000) / lento; u = t; if (F.et !== 'juega') return; const C = F.C; C.paso(dt); if (C.bien() !== b) { b = C.bien(); F.av = ['bi', '¡Una tarea más!', t + 2200]; son.bien(); cambio(); } if (C.mal() !== m) { if (C.mal() > m) { F.av = ['ma', '¡ALGUIEN HIZO UNA TRAVESURA!', t + 4200]; son.mal(); } m = C.mal(); cambio(); }
    if (t - e > 140) { e = t; const a = {}, iv2 = C.inv > 0; if (iv2 !== F.iv) { F.iv = iv2; cambio(); } for (const i of C.vivos) { const p = C.p[i], m = C.man[i]; if (C.seve(i)) a[i] = [p.c, Math.round(p.x * 100), Math.round(p.z * 10), p.d, p.m, p.a, m ? 1 + TRAVESURAS.findIndex((q) => q.id === m.id) : 0]; } red?.enviar({ t: 'p', k: F.k, a }); abuViva(); } }, 50);
}
async function abuelas(l, r) {
  for (;;) {
    const [g, bots] = mesaBots(l, 'abuela');
    const F = S.F = { modo: 'abuela', js: g, pts: {}, meta: 0, bots, et: '', msg: {}, mal: {}, tq: {} }; S.listos = {}; S.g = null; S.f = 'intro'; S.lim = ahora() + 30000 * lento; E.quitar(); E.b.visible = false; E.limpiarConfeti(); E.oculto = true; son.musica('galleta'); son.gente(0); son.zas(); cambio();
    await espera(() => g.every((i) => S.listos[i] || !on(J(i)) || J(i).fuera), 30000, r); await Promise.race([Promise.all(['c/sala-dia.webp', ...CUARTOS.map((c) => `c/casa-${c.id}.webp`)].map(foto)), pausa(9000, r)]); await pausa(300, r);
    sala ||= new Sala(); const C = F.C = new Hogar(g, Object.keys(bots)); window.JGP = C; F.k = Math.random().toString(36).slice(2, 7); F.ro = 0; const junta1 = () => { F.ro++; F.ini = Object.fromEntries(C.vivos.map((i) => [i, [+C.p[i].x.toFixed(2), C.p[i].z]])); }; junta1(); S.f = 'abuela';
    const fase = (et, s) => { F.et = et; F.lt = s; S.lim = s ? ahora() + s * 1000 * lento : 0; cambio(); }, falta = () => { for (const i of C.humanos()) if (faltan(i)) C.saca(i); return C.fin || !aVot().length; }; let queda = 360000 * lento; fase('papel', 0); son.tono([[262, .3, 0], [311, .3, .3], [370, .6, .6]], 'triangle', .2); await pausa(6500, r); casaCorre(F);
    while (!C.fin) {
      if (!C.gente.some((i) => !faltan(i))) break; fase('juega', 0); const t0 = ahora(); F.fin = t0 + queda; for (const i of C.gente) if (faltan(i)) C.saca(i); await espera(() => { for (const i of C.humanos()) if (faltan(i)) C.saca(i); return C.fin || C.junta || ahora() > F.fin || !C.gente.some((i) => !faltan(i)); }, 1e8, r); queda -= ahora() - t0; if (C.fin) break; if (!C.junta) { C.tarde(); break; }
      const q = C.junta; F.ver = 0; son.toca('silbato', .4); son.mal(); fase('grito', 0); await pausa(3600, r); const h = C.humanos().length; fase('junta', h ? 90 : 0); charla(F); if (h) await espera(() => { const v = aVot(); return v.every((i) => q.salta[i]) || falta(); }, 90000, r); else await pausa(9000, r); F.pl.fin = 1;
      falta(); if (C.humanos().length) { son.zas(); fase('votan', 25); await espera(() => C.votaron(aVot()) || falta(), 25000, r); } C.juicio(); fase('juicio', 0); if (q.x) { son.redoble(1.7); await pausa(2200, r); F.ver = 1; if (q.ok) { son.fanfarria(); son.toca('gol', .6); } else son.mal(); cambio(); } else son.zas(); await pausa(4200, r); C.sigue(); junta1();
    }
    if (!C.gente.some((i) => !faltan(i))) return S.R ? null : alMenu(); C.fin ||= 'nietos'; F.fin = 0; premia(C.ganan()); F.et = 'final'; S.f = 'final'; S.lim = 0; if (C.fin === 'nietos') { son.fanfarria(); son.toca('gol', .7); } else { son.mal(); son.toca('uy', .8); } son.musica('menu'); cambio(); await pausa(1500, r);
    if (S.R) { await pausa(6000, r); return C.todos.filter((i) => (i === C.tra) === (C.fin === 'travieso')); } pedido = null; await espera(() => pedido, 6e8, r); son.boton(); if (pedido !== 'rev') return alMenu(); l = vivos().filter((i) => on(J(i))); if (!l.length) return alMenu();
  }
}
const enCasa = (F) => ['papel', 'juega', 'grito'].includes(F.et);
const abuHtml = () => enCasa(S.F) ? `<div class="aci"></div><div class="ate"></div><div class="aca">${[4, 5, 6, 7, 0, 1, 2, 3].map((k) => `<div class="acu" id="ac${k}" style="background-image:url(c/casa-${CUARTOS[k].id}.webp)"><b>${CUARTOS[k].n}</b></div>`).join('')}</div><div class="aba"></div><div class="aju"></div><div class="aav"></div>`
  : `<div class="cie"></div><div class="csa"></div><div class="cap">${(S.F.C?.todos || []).map((i, k) => `<div class="cca" id="cc${k}"></div>`).join('')}</div><div class="ctx"></div><div class="cti"></div>`;
const abuBarras = (C) => `<div class="bni"><span>Tareas</span><i style="--n:${C.bien() / Math.max(1, C.total)}"></i><em>${C.bien()} de ${C.total}</em></div><div class="btr"><span>Travesuras</span><i style="--n:${C.mal() / C.meta}"></i><em>${C.mal()} de ${C.meta}</em></div>`;
function abuViva() {
  const F = S.F, C = F?.C; if (F?.modo !== 'abuela' || !C) return; const e = F.et, n = (i) => esc(quien(i).n);
  if (enCasa(F)) {
    if (!$('.aca')) return; const q = C.junta && trav(C.junta.id); pinta($('.aba'), abuBarras(C)); pinta($('.aju'), C.todos.map((i) => `<div class="${C.vive(i) ? '' : 'cas'}"><img src="${cara(J(i), C.vive(i) ? 'neutral' : 'triste')}" alt=""><b>${n(i)}</b></div>`).join(''));
    CUARTOS.forEach((c, k) => { const d = $('#ac' + k); d.classList.toggle('mal', !!q && q.c === k); let g = d.querySelector('.aqi'); if (!g) { g = document.createElement('div'); g.className = 'aqi'; d.append(g); } pinta(g, (C.inv > 0 ? [] : C.vivos).filter((i) => C.p[i]?.c === k).map((i) => `<span><img src="${cara(J(i), 'neutral')}" alt=""><b>${n(i)}</b></span>`).join('')); let m = d.querySelector('.man'); const l = TRAVESURAS.filter((t) => t.c === k && C.vistas.includes(t.id)); if (l.length && !m) { m = document.createElement('div'); m.className = 'man'; d.append(m); } if (m) { m.style.left = (l[0]?.x || 0) * 86 + 3 + '%'; pinta(m, l.map(mancha).join('')); } });
    pinta($('.aav'), e === 'papel' ? '<h2>Miren su celular en secreto</h2><p>Uno de ustedes es el travieso</p>' : e === 'grito' ? `<img src="h/1f475.webp" alt=""><h2 class="ma">¡Abuelaaa!</h2><p><b>${n(C.junta.i)}</b> vio que ${q.m}</p>` : C.inv > 0 ? '<img class="fan" src="h/1f47b.webp" alt=""><h3 class="iv">¡Alguien se hizo invisible!</h3>' : F.av && ahora() < F.av[2] ? `<h3 class="${F.av[0]}">${F.av[1]}</h3>` : ''); return;
  }
  if (!sala || !$('.csa')) return; const q = C.junta, x = q?.x, fi = e === 'final';
  if (F.sal !== C) { F.sal = C; sala.arma(C.todos.map((i) => ({ j: J(i) || { p: 'leon', c: 'MEX' } }))); sala.noche(false, true); sala.nuevo = lugares; } if (!sala.cv.isConnected) { $('.csa').append(sala.cv); sala.lis = false; }
  C.todos.forEach((i, k) => { const v = C.vive(i) || x === i, g = fi && (i === C.tra) === (C.fin === 'travieso'), ju = e === 'juicio' && x === i, d = e === 'junta' && [...(F.pl?.li || [])].reverse().find((z) => z.i === i && F.pl.t - z.t < 8), li = C.gente.includes(i) && C.vive(i) && ((e === 'junta' && q?.salta[i]) || (e === 'votan' && q?.voto[i] !== undefined));
    sala.pon(k, { cara: fi ? (g ? 'alegre' : 'triste') : !v ? 'triste' : ju ? (F.ver ? 'triste' : 'enojado') : 'neutral', plato: false, migas: false, marca: ju || (e === 'junta' && q?.i === i), triste: !v && !fi, salta: g });
    const vo = e === 'juicio' && q?.cu?.[i]; pinta($('#cc' + k), `<b>${n(i)}</b>${fi && i === C.tra ? '<em class="r-ladron">El travieso</em>' : !v && !fi ? '<em class="sg">Castigado</em>' : vo ? `<em class="ino">${vo} ${vo === 1 ? 'voto' : 'votos'}</em>` : d ? `<em class="dic">${esc(d.x)}</em>` : li ? '<em class="ino">Listo</em>' : ''}`); }); lugares();
  let t = ''; if (e === 'junta') t = `<h2>¿Quién fue?</h2><p><b>${n(q.i)}</b> vio que ${trav(q.id).m}. ¡Platiquen o escriban en su celular!</p>`; else if (e === 'votan') t = '<h2>Voten en su celular</h2><p>La abuela castiga al que tenga más votos</p>'; else if (e === 'juicio') t = !x ? '<h2>La abuela no castigó a nadie</h2>' : !F.ver ? `<h2>La abuela castiga a… ${n(x)}</h2>` : q.ok ? `<h2 class="bi">¡${n(x)} era el travieso!</h2>` : `<h2 class="ma">${n(x)} no hizo nada</h2><p>El travieso sigue suelto, y cuenta como otra travesura</p>`; else if (fi) t = `<h2 class="${C.fin === 'nietos' ? 'bi' : 'ma'}">${C.fin === 'nietos' ? '¡Ganaron los nietos!' : '¡Ganó el travieso!'}</h2><p>El travieso era <b>${n(C.tra)}</b></p>`;
  pinta($('.ctx'), t); pinta($('.cti'), `${S.lim ? '<div id="reloj"></div>' : ''}${fi && !S.R ? `<div class="bts">${btn('fin', 'Revancha', 'oro', 'rev')}${btn('fin', 'Menú', '', 'menu')}</div>` : ''}`);
}
/* ---------- dibuja y adivina ---------- */
function dibuPublico(F) { const P = F.P, b = { mo: 'dibuja', js: F.js, pts: F.pts, meta: F.meta, et: F.et, eqg: F.eqg || null, orden: F.orden }; return P ? { ...b, r: P.r, dib: P.dib, pr: ['lista', 'dibuja'].includes(F.et) ? { [P.dib]: P.pal } : {}, pal: F.et === 'fin' ? P.pal : null, gano: P.gana, nop: F.nop || {}, ad: P.adivinan } : b; }
let OJO = null; const abreOjo = () => (OJO ||= Promise.all([fetch('o/ojo.bin').then((x) => x.arrayBuffer()), fetch('o/ojo.json').then((x) => x.json())]).then(([b, j]) => new Ojo(b, j)).catch((e) => { OJO = null; throw e; }));
/** El robot dibuja poco a poco, como si tuviera el lápiz */
function dibujaBot(F, P, o) { const q = o.dibujo(P.pal), N = q.reduce((a, t) => a + t.length / 2, 0), r = P.r, t0 = ahora(), dur = 11000 * lento, iv = setInterval(() => { if (S.F !== F || P.r !== r || !['dibuja', 'adivina'].includes(F.et)) return clearInterval(iv); let n = Math.ceil((ahora() - t0) / dur * N); F.tr = []; for (const t of q) { if (n < 1) break; F.tr.push([COLORES_D[0], 16, t.slice(0, n * 2)]); n -= t.length / 2; } if (ahora() - t0 > dur) clearInterval(iv); }, 60); }
/** El robot mira tu dibujo y va diciendo lo que cree que es */
function adivinaBot(F, P, o, yo, ini) { const r = P.r, ya = new Set(); let ant = 0, u = ahora(), t0 = u; const iv = setInterval(() => { if (S.F !== F || P.r !== r || P.gana || !['dibuja', 'adivina'].includes(F.et)) return clearInterval(iv); const tr = F.tr.map((t) => t[2]).filter((t) => t.length > 3), n = tr.reduce((a, t) => a + t.length, 0), h = (ahora() - t0) / lento; if (n < 20 || ahora() - u < 4000 * lento || h < ini) return; const li = o.mira(tr).filter((x) => !ya.has(x[0])), [p, s] = li[h < 27000 && Math.random() < .55 ? 1 + Math.floor(Math.random() * 4) : 0]; if (n === ant && ya.size > 5) return; u = ahora(); ant = n; ya.add(p); F.dice[yo] = p; const x = P.prueba(yo, p); if (x === 'no') { F.nop[yo] = (F.nop[yo] || 0) + 1; son.tono([[240, .09, 0, 200]], 'triangle', .14); } cambio(); }, 250); }
async function juegaDibuja(F, r) {
  const hb = F.js.some(esBot), o = hb ? await Promise.race([abreOjo(), pausa(20000, r)]).catch(() => null) : null; if (hb && !o) return null;
  const P = F.P = new Pizarra(F.js, F.meta); F.pts = P.pts; window.JGD = P; const fase = (et, s) => { F.et = et; F.lt = s; S.lim = s ? ahora() + s * 1000 * lento : 0; cambio(); };
  for (;;) {
    const g = F.js.filter((i) => !faltan(i)); if (!quedan(F).length) return null; if (g.length < 2) return mejor(F)[0]; P.nueva(g, o ? o.p : undefined); F.dice = {}; F.tr = []; F.nop = {}; S.f = 'dibuja'; son.zas(); fase('lista', 0); await pausa(4000, r);
    const ya = () => P.gana || faltan(P.dib) || P.adivinan.every(faltan); son.toca('silbato', .35); fase('dibuja', 15); if (o) { if (esBot(P.dib)) dibujaBot(F, P, o); const ini = P.adivinan.some((i) => !esBot(i)) ? 20000 : 13000; P.adivinan.filter(esBot).forEach((i, k) => adivinaBot(F, P, o, i, ini + k * 2200 + Math.random() * 3500)); } await espera(ya, 15000, r); if (!P.gana && !ya()) { son.listo(); fase('adivina', 20); await espera(ya, 20000, r); }
    if (P.gana) { son.fanfarria(); son.toca('gol', .4); } else son.toca('uy', .7); fase('fin', 0); await pausa(4600, r); const w = P.ganador(); if (w) { if (w.length > 1) F.eqg = w; return w[0]; }
  }
}
const dibuHtml = () => '<div class="ptab"><canvas id="lpiz" width="960" height="1056"></canvas></div><div class="ptx"></div><div class="pca"></div><div class="pre"></div><div class="egen pju"></div>';
function dibuViva() {
  const F = S.F, P = F.P; if (!P || !$('.ptab')) return; const n = (i) => esc(J(i)?.n || ''), fi = F.et === 'fin', d = P.dib;
  pinta($('.pca'), `<img src="${cara(J(d), fi ? (P.gana ? 'alegre' : 'triste') : 'neutral')}" alt=""><small>Dibuja</small><b>${n(d)}</b>`);
  pinta($('.ptx'), F.et === 'lista' ? '<h2>Prepárense</h2>' : F.et === 'dibuja' ? '<h2>¿Qué es?</h2><p>Escriban en su celular</p>' : F.et === 'adivina' ? '<h2>¡Últimos segundos!</h2><p>¿Qué dibujó?</p>' : ''); pinta($('.pre'), `${S.lim ? '<div id="reloj"></div>' : ''}${fi ? `<div class="pfi ${P.gana ? 'bi' : ''}"><small>Era</small><b>${esc(P.pal)}</b><em>${P.gana ? `¡${n(P.gana)} le atinó!` : 'Nadie le atinó'}</em></div>` : ''}`);
  pinta($('.pju'), F.js.filter((i) => J(i)).map((i) => { const su = fi && P.gana && (i === P.gana || i === d); return `<div class="${i === d ? 'bu' : ''}"><img src="${cara(J(i), su ? 'alegre' : 'neutral')}" alt=""><b>${n(i)}</b><strong>${F.pts[i]}</strong>${su ? '<u>+1</u>' : ''}${i === d ? '<em>Dibuja</em>' : !fi && F.nop[i] ? `<em>${F.dice?.[i] ? `¿${esc(F.dice[i])}?` : `${F.nop[i]} ${F.nop[i] === 1 ? 'intento' : 'intentos'}`}</em>` : ''}</div>`; }).join(''));
}
function pintaPiz() { requestAnimationFrame(pintaPiz); if (S.f !== 'dibuja' || !S.F?.tr) return; const c = $('#lpiz'); if (c) trazos(c, S.F.tr); }
requestAnimationFrame(pintaPiz);
/* ---------- bolas locas y canasta brava ---------- */
let col3 = null; const GLAD = ['bolas', 'canasta', 'noche'], esGlad = (F) => F?.modo === 'bolas' || F?.modo === 'canasta';
function gladPublico(F) { const c = F.C, b = { mo: 'glad', v: F.modo, js: F.js, pts: F.pts, meta: 0, et: F.et, eqg: F.eqg || null, orden: F.orden, eq: F.eqs ? F.eqs.map((m, k) => ({ m, n: F.ep[k], c: k ? 'azul' : 'rojo' })) : null }; return c ? { ...b, jk: F.jk, at: c.at, pr: Object.fromEntries(c.js.map((i) => { const q = c.q[i]; return [i, { p: q.pod, b: q.pel ? 1 : 0, e: F.avi[i] || null }]; })) } : b; }
/** Lo que manda el celular: joystick y cuántas veces ha tocado cada botón */
function gladDedo(d) { const F = S.F, c = F.C, q = c?.q[d.id]; if (!q || d.k !== F.jk) return; F.vis[d.id] = ahora(); const ju = F.et === 'corre', a = F.toq[d.id] ||= { p: 0, i: 0, s: 0 }; if (ju) c.mueve(d.id, +d.x || 0, +d.y || 0); for (const [k, f] of [['p', 'usa'], ['i', 'embiste'], ['s', 'pasa']]) if (d[k] > a[k]) { a[k] = +d[k]; if (ju) c[f](d.id); } }
async function juegaGlad(F, r) {
  col3 ||= new Coliseo(); const fase = (et, s) => { F.et = et; F.lt = s; S.lim = s ? ahora() + s * 1000 * lento : 0; cambio(); }, js = F.js.filter((i) => J(i)); let ne = 0; F.avi = {}; const avisa = (i, t, x) => { F.avi[i] = [++ne, t, x || null]; };
  F.eqs = equipos(gente(js), js.filter(esBot)); F.ep = [0, 0]; F.por = Object.fromEntries(js.map((i) => [i, 0])); const emp = Math.random() < .5 ? 0 : 1; F.jk = '';
  for (F.n = 1; F.n <= 4; F.n++) {
    if (F.n === 3 && F.ep[0] !== F.ep[1]) break; if (!quedan(F).length) return null; const dura = F.n > 2 ? 20 : DURAG, at = (emp + F.n + 1) % 2, c = F.C = new Combate(F.modo, F.eqs, at); window.JGB = c; F.jk = Math.random().toString(36).slice(2, 7); F.toq = {}; F.vis = {}; F.voz = null; col3.tic = null; col3.arma(c, c.js.map(J)); const pil = c.js.map((i) => (esBot(i) ? new PilotoG(c, i) : null)).filter(Boolean), rel = {}; S.f = 'glad';
    if (F.n === 1) { son.zas(); fase('equipos', 0); await pausa(4800, r); } son.zas(); fase('lista', 0); await pausa(3000, r); for (F.cu = 3; F.cu > 0; F.cu--) { fase('cuenta', 0); son.tic(false); await pausa(850, r); }
    son.toca('silbato', .5); let res = 0; col3.tic = (d) => { if (S.F !== F || F.et !== 'corre') return; res = Math.min(.5, res + d / lento); while (res >= 1 / 60) { res -= 1 / 60; for (const p of pil) p.paso(1 / 60); for (const i of c.js) if (!esBot(i) && ahora() - (F.vis[i] || 0) > 1500) { if (faltan(i)) (rel[i] ||= new PilotoG(c, i)).paso(1 / 60); else c.mueve(i, 0, 0); } c.paso(1 / 60); } if (c.ev.length) gladSuena(F, c.ev.splice(0), avisa); };
    fase('corre', dura); await espera(() => !quedan(F).length, dura * 1000, r); col3.tic = null; for (const i of c.js) c.mueve(i, 0, 0); F.ep[at] += c.pts; for (const i of c.js) F.por[i] += c.por[i]; c.pts0 = c.pts; c.pts = 0; son.toca('silbato', .6); fase('alto', 0); await pausa(3000, r);
  }
  const g = F.ep[0] === F.ep[1] ? null : F.ep[0] > F.ep[1] ? 0 : 1; F.C.fin = true; F.C.gan = g; F.gan = g; for (let k = 0; k < 2; k++) for (const i of F.eqs[k]) F.pts[i] = F.ep[k]; if (g !== null) { son.fanfarria(); son.toca('gol', .6); for (const i of F.eqs[g]) col3.chispas(F.C.q[i].x, F.C.q[i].z, [ORO3, COLE[g], '#ffffff'], 26); col3.anima = 6; } fase('gana', 0); await pausa(4200, r);
  const w = g === null ? js : F.eqs[g], o = (l) => [...l].sort((a, b) => F.por[b] - F.por[a]); F.eqg = w; F.rank = g === null ? o(js) : [...o(F.eqs[g]), ...o(F.eqs[1 - g])]; return F.rank.find((i) => !esBot(i) && w.includes(i)) || F.rank[0];
}
const ORO3 = '#ffc928';
function gladSuena(F, ev, avisa) {
  const c = F.C; let ca = false; for (const e of ev) { const n = J(e.i)?.n, x = J(e.x)?.n, q = c.q[e.i];
    if (e.t === 'choque') { const o = c.q[e.x]; son.tono([[120, .12, 0, 55]], 'sine', Math.min(.5, e.f * .05)); if (e.f > 6) { col3.chispas((q.x + o.x) / 2, (q.z + o.z) / 2, ['#ffffff', ORO3], 6, .9, .7); col3.tie = Math.max(col3.tie, Math.min(1, (e.f - 6) / 9)); } } else if (e.t === 'pared') son.tono([[90, .1, 0, 50]], 'sine', .16); else if (e.t === 'embiste') son.tono([[180, .2, 0, 620]], 'sawtooth', .05);
    else if (e.t === 'punto') { ca = true; const m = c.metas[e.k]; col3.humo(m.x, m.z, COLE[q.s]); col3.chispas(m.x, m.z, [COLE[q.s], ORO3, '#ffffff'], 22, .8); son.bien(); if (e.v > 1) son.toca('gol', .22); avisa(e.i, 'punto', e.v); F.voz = [`¡${n} +${e.v}!`, ahora(), q.s]; }
    else if (e.t === 'caja') { ca = true; son.tono([[660, .07, 0], [990, .12, .07]], 'triangle', .16); col3.chispas(q.x, q.z, ['#ffd23a', '#ff4f9a', '#25b8ff']); } else if (e.t === 'gigante') { ca = true; son.tono([[160, .4, 0, 420]], 'square', .1); } else if (e.t === 'veloz') { ca = true; son.tono([[300, .35, 0, 1200]], 'sawtooth', .07); } else if (e.t === 'hielo') ca = true; else if (e.t === 'temblor') { ca = true; son.tono([[70, .6, 0, 35]], 'sawtooth', .3); col3.tie = 1; col3.chispas(q.x, q.z, ['#ffffff', COLE[q.s]], 30, .3, 1.5); }
    else if (e.t === 'helado') { ca = true; avisa(e.i, 'hielo', x); son.tono([[1800, .1, 0], [1400, .1, .08], [2200, .25, .16]], 'sine', .16); col3.chispas(q.x, q.z, '#bff0ff', 16); } else if (e.t === 'bota') { ca = true; avisa(e.i, 'bota'); son.tono([[200, .25, 0, 900]], 'square', .1); col3.chispas(q.x, q.z, ORO3, 14, .3); }
    else if (e.t === 'tacle') { ca = true; if (e.x) avisa(e.i, 'tacle', x); son.tono([[150, .16, 0, 50]], 'triangle', .4); col3.chispas(q.x, q.z, '#ffffff', 9, .5); col3.tie = Math.max(col3.tie, .5); } else if (e.t === 'agarra') { ca = true; son.tono([[520, .07, 0, 760]], 'triangle', .14); } else if (e.t === 'pase') { ca = true; son.tono([[700, .16, 0, 380]], 'triangle', .16); } else if (e.t === 'roba') { ca = true; son.tono([[420, .1, 0], [300, .16, .1]], 'square', .12); F.voz = [`¡${n} cortó el pase!`, ahora(), q.s]; }
  } if (ca) cambio();
}
const gladHtml = () => `<div class="lpi"></div><div class="lno gno3">${S.F.js.map((i, k) => `<b id="gn${k}">${esc(J(i)?.n || '')}</b>`).join('')}</div><div class="gma"></div><div class="pre gre3"></div><div class="lce gce"></div>`;
function gladViva() {
  const F = S.F, c = F.C, d = $('.lpi'); if (!d || !c || !col3) return; if (!col3.cv.isConnected) { d.append(col3.cv); col3.lis = 0; } const n = (i) => esc(J(i)?.n || ''), e = F.et, tot = (k) => F.ep[k] + (c.at === k ? c.pts : 0), cal = (k, l = F.eqs[k]) => l.map((i) => `<img src="${cara(J(i), F.gan === k ? 'alegre' : F.gan !== undefined && F.gan !== null ? 'triste' : 'neutral')}" alt="">`).join('');
  F.js.forEach((i, k) => { const b = $('#gn' + k), q = c.q[i]; if (b && q) b.style.setProperty('--c', COLE[q.s]); });
  pinta($('.gma'), [0, 1].map((k) => `<div class="g${k}" style="--c:${COLE[k]}"><span>${cal(k)}</span><b>${NOME[k]}<small>${c.at === k ? 'Atacan' : 'Defienden'}</small></b><strong>${tot(k)}</strong></div>`).join('')); pinta($('.gre3'), S.lim && e === 'corre' ? '<div id="reloj"></div>' : ''); let h = ''; const que = F.modo === 'bolas' ? ['Entren justo al centro de un círculo', 'Empújenlos para que no entren'] : ['Metan pelotas en los botes', 'Tacléenlos para que las suelten'];
  if (e === 'equipos') h = `<div class="gvs">${[0, 1].map((k) => `<div style="--c:${COLE[k]}"><h2>${NOME[k]}</h2>${F.eqs[k].map((i) => `<p><img src="${img(J(i))}" alt=""><b>${n(i)}</b></p>`).join('')}</div>`).join('<i>VS</i>')}</div>`; else if (e === 'lista') h = `<div class="gli" style="--c:${COLE[c.at]}"><h2>${F.n > 2 ? '¡Tiempo extra! ' : ''}Atacan los ${NOME[c.at]}</h2><p>${que[0]}</p><p class="de" style="--c:${COLE[1 - c.at]}"><b>${NOME[1 - c.at]}:</b> ${que[1].toLowerCase()}</p></div>`; else if (e === 'cuenta') h = `<i hidden>${F.cu}</i><h2 class="lcu">${F.cu}</h2>`;
  else if (e === 'alto') h = `<h2 class="gba">¡Tiempo! +${c.pts0}</h2>`; else if (e === 'gana') h = `<h2 class="gba" style="color:${F.gan === null ? '#fff' : COLE[F.gan]}">${F.gan === null ? '¡Empate!' : `¡Ganan los ${NOME[F.gan]}!`}</h2>`; else if (e === 'corre' && F.voz && ahora() - F.voz[1] < 1700) h = `<p class="lvo" style="background:${COLE[F.voz[2]]}">${esc(F.voz[0])}</p>`; pinta($('.gce'), h);
  col3.luego = () => { if (S.F !== F || S.f !== 'glad') return; const ve = F.et !== 'equipos'; F.js.forEach((i, k) => { const b = $('#gn' + k), p = ve ? col3.lugar(i) : null; if (!b) return; b.style.display = p ? '' : 'none'; if (p) b.style.transform = `translate(-50%,-100%) translate(${(p[0] * 1.6).toFixed(2)}rem,${(p[1] * .9).toFixed(2)}rem)`; }); if (F.voz && ahora() - F.voz[1] > 1700) { F.voz = null; dibuja(); } };
}
/* ---------- banderas de noche ---------- */
let cam3 = null;
function nochePublico(F) { const c = F.C, b = { mo: 'noche', js: F.js, pts: F.pts, meta: 0, et: F.et, eqg: F.eqg || null, orden: F.orden, eq: F.eqs ? F.eqs.map((m, k) => ({ m, n: c ? c.pts[k] : 0, c: k ? 'azul' : 'rojo' })) : null }; return c ? { ...b, jk: F.jk, par: c.par.map((p) => [p.x, p.z, p.w, p.h]), pr: Object.fromEntries(c.js.map((i) => { const q = c.q[i]; return [i, { p: q.pod, l: q.luz ? 1 : 0, f: q.fuera > 0 ? 1 : 0, b: c.ban.some((x) => x.q === i) ? 1 : 0, e: F.avi[i] || null }]; })) } : b; }
function nocheDedo(d) { const F = S.F, c = F.C, q = c?.q[d.id]; if (!q || d.k !== F.jk) return; F.vis[d.id] = ahora(); const ju = F.et === 'corre', a = F.toq[d.id] ||= { p: 0, i: 0, s: 0 }; if (ju) c.mueve(d.id, +d.x || 0, +d.y || 0, d.c); for (const [k, f] of [['i', 'dispara'], ['p', 'usa'], ['s', 'luz']]) if (d[k] > a[k]) { a[k] = +d[k]; if (ju) c[f](d.id); } }
async function juegaNoche(F, r) {
  cam3 ||= new Campo(); const fase = (et, s) => { F.et = et; F.lt = s; S.lim = s ? ahora() + s * 1000 * lento : 0; cambio(); }, js = F.js.filter((i) => J(i)); let ne = 0; F.avi = {}; const avisa = (i, t, x) => { F.avi[i] = [++ne, t, x || null]; };
  F.eqs = equipos(gente(js), js.filter(esBot)); F.toq = {}; F.vis = {}; F.fin = 0; const c = F.C = new Noche(F.eqs); window.JGN = c; F.jk = Math.random().toString(36).slice(2, 7); cam3.tic = null; cam3.arma(c, c.js.map(J)); const pil = c.js.filter(esBot).map((i) => new PilotoN(c, i)), rel = {}; S.f = 'noche'; son.zas(); fase('equipos', 0); await pausa(4800, r); son.zas(); fase('lista', 0); await pausa(4200, r); for (F.cu = 3; F.cu > 0; F.cu--) { fase('cuenta', 0); son.tic(false); await pausa(850, r); }
  son.toca('silbato', .5); let res = 0, u = 0; cam3.tic = (d) => { if (S.F !== F || F.et !== 'corre') return; res = Math.min(.5, res + d / lento); while (res >= 1 / 60) { res -= 1 / 60; for (const p of pil) p.paso(1 / 60); for (const i of c.js) if (!esBot(i) && ahora() - (F.vis[i] || 0) > 1500) { if (faltan(i)) (rel[i] ||= new PilotoN(c, i)).paso(1 / 60); else c.mueve(i, 0, 0, 0); } c.paso(1 / 60); } if (c.ev.length) nocheSuena(F, c.ev.splice(0), avisa); if (ahora() - u > 150) { u = ahora(); const a = {}; for (const i of c.js) { const q = c.q[i]; a[i] = [Math.round(q.x * 10), Math.round(q.z * 10), Math.round(q.a * 100), q.bol]; } red?.enviar({ t: 'p', k: F.jk, a, b: c.ban.map((f) => [Math.round(f.x * 10), Math.round(f.z * 10)]) }); } };
  fase('corre', DURAN); await espera(() => !quedan(F).length, DURAN * 1000, r); if (!quedan(F).length) return null; if (c.pts[0] === c.pts[1]) { F.voz = ['¡Empate! La siguiente bandera gana', ahora(), 0]; F.oro = 1; fase('corre', 60); await espera(() => c.pts[0] !== c.pts[1] || !quedan(F).length, 60000, r); }
  cam3.tic = null; for (const i of c.js) c.mueve(i, 0, 0, 0); const g = c.pts[0] === c.pts[1] ? null : c.pts[0] > c.pts[1] ? 0 : 1; c.fin = true; c.gan = g; F.gan = g; for (let k = 0; k < 2; k++) for (const i of F.eqs[k]) F.pts[i] = c.pts[k]; son.toca('silbato', .6); if (g !== null) { son.fanfarria(); son.toca('gol', .6); } fase('gana', 0); await pausa(4600, r);
  const w = g === null ? js : F.eqs[g], o = (l) => [...l].sort((a, b) => c.por[b] - c.por[a]); F.eqg = w; F.rank = g === null ? o(js) : [...o(F.eqs[g]), ...o(F.eqs[1 - g])]; return F.rank.find((i) => !esBot(i) && w.includes(i)) || F.rank[0];
}
function nocheSuena(F, ev, avisa) {
  const c = F.C; let ca = false; for (const e of ev) { const n = J(e.i)?.n, x = J(e.x)?.n, q = c.q[e.i], di = (t) => { F.voz = [t, ahora(), q.s]; };
    if (e.t === 'tiro') son.tono([[420, .07, 0, 160]], 'square', .06); else if (e.t === 'plaf') son.tono([[150, .07, 0, 70]], 'triangle', .1); else if (e.t === 'luz') { ca = true; son.tono([[1500, .03, 0]], 'square', .05); } else if (e.t === 'nace') ca = true;
    else if (e.t === 'pintado') { ca = true; avisa(e.i, 'pintado', x); avisa(e.x, 'pintaste', n); son.tono([[260, .22, 0, 60]], 'triangle', .4); cam3.chispas(q.px, q.pz, [COLE[1 - q.s], '#ffffff', COLE[1 - q.s]], 18); } else if (e.t === 'roba') { ca = true; son.tono([[520, .1, 0], [780, .1, .1], [1040, .2, .2]], 'square', .12); avisa(e.i, 'roba'); di(`¡${n} trae la bandera!`); } else if (e.t === 'suelta') { ca = true; di(`¡A ${n} se le cayó la bandera!`); } else if (e.t === 'salva') { ca = true; son.bien(); di(`¡${n} salvó su bandera!`); } else if (e.t === 'vuelve') ca = true;
    else if (e.t === 'punto') { ca = true; son.fanfarria(); son.toca('gol', .5); avisa(e.i, 'punto'); di(`¡Bandera para los ${NOME[e.s]}!`); cam3.chispas(BASES[e.s].x, BASES[e.s].z, [COLE[e.s], '#ffc928', '#ffffff'], 34, .8, 1.5); } else if (e.t === 'caja') { ca = true; son.tono([[660, .07, 0], [990, .12, .07]], 'triangle', .16); cam3.chispas(q.x, q.z, ['#ffd23a', '#ff4f9a', '#25b8ff']); } else if (e.t === 'bengala') { ca = true; son.tono([[300, .5, 0, 1800], [900, .5, .45, 300]], 'sawtooth', .08); di(`¡Bengala de ${n}!`); } else if (e.t === 'escudazo') { son.tono([[1200, .2, 0, 700]], 'sine', .2); cam3.chispas(q.x, q.z, '#7de8ff', 12); } else if (e.t === 'escudo' || e.t === 'rafaga' || e.t === 'veloz') { ca = true; son.tono([[300, .35, 0, 1200]], 'sawtooth', .07); }
  } if (ca) cambio();
}
const nocheHtml = () => `<div class="lpi"></div><div class="lno gno3">${S.F.js.map((i, k) => `<b id="nn${k}">${esc(J(i)?.n || '')}</b>`).join('')}</div><div class="gma"></div><div class="pre nre"></div><div class="lce gce"></div>`;
function nocheViva() {
  const F = S.F, c = F.C, d = $('.lpi'); if (!d || !c || !cam3) return; if (!cam3.cv.isConnected) { d.append(cam3.cv, cam3.os); cam3.lis = 0; } const n = (i) => esc(J(i)?.n || ''), e = F.et;
  F.js.forEach((i, k) => { const b = $('#nn' + k), q = c.q[i]; if (b && q) b.style.setProperty('--c', COLE[q.s]); });
  pinta($('.gma'), [0, 1].map((k) => `<div class="g${k}" style="--c:${COLE[k]}"><span>${F.eqs[k].map((i) => `<img src="${cara(J(i), F.gan === k ? 'alegre' : F.gan === 1 - k || c.q[i].fuera > 0 ? 'triste' : 'neutral')}" alt="">`).join('')}</span><b>${NOME[k]}<small>${c.ban[k].q ? '¡Les robaron!' : 'Banderas'}</small></b><strong>${c.pts[k]}</strong></div>`).join('')); pinta($('.nre'), S.lim && e === 'corre' ? '<div id="reloj"></div>' : ''); let h = '';
  if (e === 'equipos') h = `<div class="gvs">${[0, 1].map((k) => `<div style="--c:${COLE[k]}"><h2>${NOME[k]}</h2>${F.eqs[k].map((i) => `<p><img src="${img(J(i))}" alt=""><b>${n(i)}</b></p>`).join('')}</div>`).join('<i>VS</i>')}</div>`; else if (e === 'lista') h = '<div class="gli" style="--c:#4a22c4"><h2>¡Roben la bandera!</h2><p>Llévenla a su base. Si los pintan, regresan y se les cae</p><p>Apaguen su linterna para que nadie los vea</p></div>'; else if (e === 'cuenta') h = `<i hidden>${F.cu}</i><h2 class="lcu">${F.cu}</h2>`; else if (e === 'gana') h = `<h2 class="gba" style="color:${F.gan === null ? '#fff' : COLE[F.gan]}">${F.gan === null ? '¡Empate!' : `¡Ganan los ${NOME[F.gan]}!`}</h2>`; else if (F.voz && ahora() - F.voz[1] < 2200) h = `<p class="lvo" style="background:${COLE[F.voz[2]]}">${esc(F.voz[0])}</p>`; pinta($('.gce'), h);
  cam3.luego = () => { if (S.F !== F || S.f !== 'noche') return; const ve = F.et !== 'equipos'; F.js.forEach((i, k) => { const b = $('#nn' + k), p = ve ? cam3.lugar(i) : null; if (!b) return; b.style.display = p ? '' : 'none'; if (p) b.style.transform = `translate(-50%,-100%) translate(${(p[0] * 1.6).toFixed(2)}rem,${(p[1] * .9).toFixed(2)}rem)`; }); if (F.voz && ahora() - F.voz[1] > 2200) { F.voz = null; dibuja(); } };
}
/* ---------- pollitos al corral ---------- */
let gra3 = null;
const polloPublico = (F) => { const c = F.C, b = { mo: 'pollos', js: F.js, pts: F.pts, meta: 0, et: F.et, eqg: F.eqg || null, orden: F.orden }; return c ? { ...b, jk: F.jk, esp: c.esp, gan: F.gan ?? null, pr: Object.fromEntries(c.js.map((i) => [i, { n: c.q[i].fi.length, c: i === c.esp ? COLX : COLN[c.ni.indexOf(i)], e: F.avi[i] || null }])) } : b; };
const polloDedo = (d) => { const F = S.F; if (!F.C?.q[d.id] || d.k !== F.jk) return; F.vis[d.id] = ahora(); if (F.et === 'corre') F.C.mueve(d.id, +d.x || 0, +d.y || 0); };
async function juegaPollos(F, r) {
  gra3 ||= new Corral(); const fase = (et, s) => { F.et = et; F.lt = s; S.lim = s ? ahora() + s * 1000 * lento : 0; cambio(); }, js = F.js.filter((i) => J(i)); S.espa ||= []; let li = js.filter((i) => !S.espa.includes(i)); if (!li.length) { S.espa = S.espa.filter((i) => !js.includes(i)); li = js; } const esp = li[Math.floor(Math.random() * li.length)]; S.espa.push(esp);
  F.avi = {}; F.vis = {}; F.fin = 0; F.gan = null; let ne = 0; const avisa = (i, t) => { F.avi[i] = [++ne, t]; }, c = F.C = new Granja(js, esp); window.JGN = c; F.jk = Math.random().toString(36).slice(2, 7); gra3.tic = null; gra3.arma(c, js.map(J)); const pil = js.filter(esBot).map((i) => new PilotoP(c, i)), rel = {};
  S.f = 'pollos'; son.zas(); fase('quien', 0); await pausa(4800, r); fase('lista', 0); son.zas(); await pausa(3600, r); for (F.cu = 3; F.cu > 0; F.cu--) { fase('cuenta', 0); son.tic(false); await pausa(850, r); }
  son.toca('silbato', .5); let res = 0; gra3.tic = (d) => { if (S.F !== F || F.et !== 'corre') return; res = Math.min(.5, res + d / lento); while (res >= 1 / 60) { res -= 1 / 60; for (const p of pil) p.paso(1 / 60); for (const i of js) if (!esBot(i) && ahora() - (F.vis[i] || 0) > 1500) { if (faltan(i)) (rel[i] ||= new PilotoP(c, i)).paso(1 / 60); else c.mueve(i, 0, 0); } c.paso(1 / 60); } if (c.ev.length) { for (const e of c.ev.splice(0)) { const q = c.q[e.i]; if (e.t === 'sigue') { const h = 1500 + e.n * 160; son.tono([[h, .05, 0, h * 1.3], [h * 1.2, .06, .08, h * 1.5]], 'sine', .1); avisa(e.i, 'sigue'); } else if (e.t === 'mete') { son.tono([[784, .07, 0], [1175, .12, .07]], 'triangle', .16); gra3.chispas(0, 0, ['#ffd23a', '#ffffff', '#ff8a1f'], 8); avisa(e.i, 'mete'); } else { son.tono([[900, .12, 0, 300], [1100, .1, .1, 400], [700, .25, .2, 180]], 'square', .1); gra3.chispas(q.x, q.z, ['#ffd23a', '#ffffff', COLX], 16); avisa(e.i, 'espanta'); avisa(esp, 'bu'); F.voz = [`¡Bu! Corrieron ${e.n === 1 ? 'el pollito' : 'los pollitos'} de ${J(e.i)?.n}`, ahora()]; } } cambio(); } };
  fase('corre', DURAP); await espera(() => c.listo || !quedan(F).length, DURAP * 1000, r); if (!quedan(F).length) return null; gra3.tic = null; for (const i of js) c.mueve(i, 0, 0); for (const i of js) c.q[i].mov = 0; const g = F.gan = c.gan = c.listo ? 0 : 1; c.fin = true; for (const i of js) F.pts[i] = c.por[i]; son.toca('silbato', .6); son.fanfarria(); fase('gana', 0); await pausa(4800, r);
  const o = [...c.ni].sort((a, b) => c.por[b] - c.por[a]); F.eqg = g ? [esp] : c.ni; F.rank = g ? [esp, ...o] : [...o, esp]; return g ? esp : o.find((i) => !esBot(i)) || o[0];
}
const polloHtml = () => `<div class="lpi"></div><div class="lno gno3">${S.F.js.map((i, k) => `<b id="np${k}">${esc(J(i)?.n || '')}</b>`).join('')}</div><div class="poc"></div><div class="pre pore"></div><div class="lce gce"></div>`;
function polloViva() {
  const F = S.F, c = F.C, d = $('.lpi'); if (!d || !c || !gra3) return; if (!gra3.cv.isConnected) { d.append(gra3.cv); gra3.lis = 0; } const n = (i) => esc(J(i)?.n || ''), e = F.et; F.js.forEach((i, k) => $('#np' + k)?.style.setProperty('--c', i === c.esp ? COLX : COLN[c.ni.indexOf(i)]));
  pinta($('.poc'), `<img src="h/1f425.webp" alt=""><i style="--n:${c.den / c.meta}"></i><b>${c.den} de ${c.meta}</b>`); pinta($('.pore'), S.lim && e === 'corre' ? '<div id="reloj"></div>' : ''); let h = '';
  if (e === 'quien') h = `<div class="poq"><img src="${cara(J(c.esp), 'alegre')}" alt=""><div><h2>${n(c.esp)}</h2><p>es el Espantapollos</p></div></div>`; else if (e === 'lista') h = '<div class="gli" style="--c:#ff8a1f"><h2>¡Pollitos al corral!</h2><p>Acércate a un pollito y llévalo al corral</p><p>¡Cuidado con el Espantapollos!</p></div>'; else if (e === 'cuenta') h = `<i hidden>${F.cu}</i><h2 class="lcu">${F.cu}</h2>`; else if (e === 'gana') h = `<h2 class="gba pog">${F.gan ? `¡Ganó ${n(c.esp)}!` : '¡Todos al corral!'}</h2>`; else if (F.voz && ahora() - F.voz[1] < 2000) h = `<p class="lvo" style="background:${COLX}">${esc(F.voz[0])}</p>`; pinta($('.gce'), h);
  gra3.luego = () => { if (S.F !== F || S.f !== 'pollos') return; F.js.forEach((i, k) => { const b = $('#np' + k), p = gra3.lugar(i); if (!b) return; b.style.display = p && F.et !== 'quien' ? '' : 'none'; if (p) b.style.transform = `translate(-50%,-100%) translate(${(p[0] * 1.6).toFixed(2)}rem,${((p[1] - (i === c.esp ? 4 : 0)) * .9).toFixed(2)}rem)`; }); if (F.voz && ahora() - F.voz[1] > 2000) { F.voz = null; dibuja(); } };
}
const barajea = (l) => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
/* ---------- gorra caliente ---------- */
let rue3 = null;
const gorraPublico = (F) => { const c = F.C, b = { mo: 'gorra', js: F.js, pts: F.pts, meta: 0, et: F.et, orden: F.orden }; return c ? { ...b, h: c.h, tr: c.trae, sg: c.trae ? c.sig(c.trae) : null, viv: c.viv, bu: F.bu || null, gan: c.gan || null } : b; };
async function juegaGorra(F, r) {
  rue3 ||= new Rueda(); const js = barajea(F.js.filter((i) => J(i))), fase = (et) => { F.et = et; cambio(); }, c = F.C = new Gorra(js); window.JGN = c; F.fin = 0; F.bu = null; rue3.tic = null; rue3.vis = null; rue3.arma(c, js.map(J)); S.f = 'gorra'; S.lim = 0; son.zas(); fase('lista'); await pausa(3800, r);
  const hay = () => c.viv.some((i) => !esBot(i) && !faltan(i)); let h = -1, d = 0; rue3.tic = (x) => { if (S.F !== F || !c.on) return; const dt = Math.min(.25, x / lento); if (h !== c.h) { h = c.h; d = !hay() ? .5 + Math.random() * .5 : 1.9 + Math.random() * 2 + (Math.random() < .22 ? 1.3 : 0); } if (esBot(c.trae) || faltan(c.trae)) { if ((d -= dt) < 0) c.pasa(c.trae, c.h); } c.paso(dt); let ca = false; for (const e of c.ev.splice(0)) { if (e.t === 'tic') { rue3.pul = 1; son.tono([[e.q > .75 ? 1050 : 820, .035, 0]], 'square', .09); } else if (e.t === 'pasa') { ca = true; rue3.vuela(e.i, e.x); son.tono([[380, .16, 0, 980]], 'sine', .2); } else { ca = true; F.bu = e.i; rue3.vis = js.filter((i) => c.viv.includes(i) || i === e.i); } } if (ca) cambio(); };
  while (c.viv.length > 1) { F.bu = null; rue3.vis = null; await pausa(600, r); c.empieza(hay() ? undefined : 4); rue3.vuela(null, c.trae); fase('juega'); son.tono([[1100, .4, 0, 420]], 'sine', .16); await espera(() => F.bu, 90000, r); if (!F.bu) return null; rue3.truena(F.bu); son.tono([[140, .5, 0, 40]], 'sawtooth', .5); son.zas(); fase('bum'); await pausa(2000, r); son.toca('uy', .5); rue3.saca(F.bu); await pausa(900, r); if (!quedan(F).length) return null; }
  rue3.vis = null; rue3.tic = null; const w = c.viv[0]; F.rank = c.rank; F.rank.forEach((i, k) => { F.pts[i] = F.rank.length - 1 - k; }); F.bu = null; await pausa(300, r); c.gan = w; c.fin = true; son.fanfarria(); son.toca('gol', .5); fase('gana'); await pausa(4200, r); return w;
}
const gorraHtml = () => `<div class="lpi"></div><div class="lno gno3">${S.F.js.map((i, k) => `<b id="ng${k}">${esc(J(i)?.n || '')}</b>`).join('')}</div><div class="gfu"></div><div class="lce gce"></div>`;
function gorraViva() {
  const F = S.F, c = F.C, d = $('.lpi'); if (!d || !c || !rue3) return; if (!rue3.cv.isConnected) { d.append(rue3.cv); rue3.lis = 0; } const n = (i) => esc(J(i)?.n || ''), e = F.et; F.js.forEach((i, k) => $('#ng' + k)?.style.setProperty('--c', COLO[c.rue.indexOf(i)]));
  pinta($('.gfu'), c.sal.filter((i) => i !== F.bu).map((i) => `<span><img src="${cara(J(i), 'triste')}" alt=""><b>${n(i)}</b></span>`).join('')); pinta($('.gce'), e === 'lista' ? '<div class="gli" style="--c:#f0283c"><h2>¡Gorra caliente!</h2><p>Haz el retito y pásala. ¡Que no truene contigo!</p></div>' : e === 'bum' ? `<h2 class="gba gbu">¡Pum! ${n(F.bu)} queda fuera</h2>` : e === 'gana' ? `<h2 class="gba gbu">¡Ganó ${n(c.gan)}!</h2>` : '');
  rue3.luego = () => { if (S.F !== F || S.f !== 'gorra') return; F.js.forEach((i, k) => { const b = $('#ng' + k), p = rue3.lugar(i); if (!b) return; b.style.display = p ? '' : 'none'; if (p) b.style.transform = `translate(-50%,0) translate(${(p[0] * 1.6).toFixed(2)}rem,${(p[1] * .9).toFixed(2)}rem)`; }); };
}
/* ---------- luz roja, luz verde ---------- */
let cal3 = null; const LUZT = { verde: '¡Corran!', amarilla: '¡Ya va a voltear!', roja: '¡Quietos!' };
const luzPublico = (F) => { const c = F.C, b = { mo: 'luz', js: F.js, pts: F.pts, meta: 0, et: F.et, orden: F.orden }; return c ? { ...b, jk: F.jk, sem: c.sem, luz: c.luz, gan: c.gan || null, pr: Object.fromEntries(c.js.map((i) => [i, i === c.sem ? { c: COLS } : { c: COLC[c.co.indexOf(i)], p: c.q[i].pod, a: c.q[i].auto ? 1 : 0, m: c.q[i].meta ? 1 : 0, e: F.avi[i] || null }])) } : b; };
function luzDedo(d) { const F = S.F, c = F.C; if (!c?.js.includes(d.id) || d.k !== F.jk) return; F.vis[d.id] = ahora(); const ju = F.et === 'corre', a = F.toq[d.id] ||= { p: 0, i: 0 }; if (d.id === c.sem) { if (d.i > a.i) { a.i = +d.i; if (ju) c.voltea(d.id); } return; } if (ju) c.mueve(d.id, +d.x || 0); if (d.p > a.p) { a.p = +d.p; if (ju) c.usa(d.id); } }
async function juegaLuz(F, r) {
  cal3 ||= new Avenida(); const fase = (et, s) => { F.et = et; F.lt = s; S.lim = s ? ahora() + s * 1000 * lento : 0; cambio(); }, js = F.js.filter((i) => J(i)); S.sema ||= []; let li = js.filter((i) => !S.sema.includes(i)); if (!li.length) { S.sema = S.sema.filter((i) => !js.includes(i)); li = js; } const sem = li[Math.floor(Math.random() * li.length)]; S.sema.push(sem);
  F.avi = {}; F.vis = {}; F.toq = {}; F.fin = 0; let ne = 0; const avisa = (i, t) => { F.avi[i] = [++ne, t]; }, c = F.C = new Calle(js, sem); window.JGN = c; F.jk = Math.random().toString(36).slice(2, 7); cal3.tic = null; cal3.arma(c, js.map(J)); const pil = js.filter(esBot).map((i) => new PilotoZ(c, i)), rel = {};
  S.f = 'luz'; son.zas(); fase('quien', 0); await pausa(4800, r); fase('lista', 0); son.zas(); await pausa(4200, r); for (F.cu = 3; F.cu > 0; F.cu--) { fase('cuenta', 0); son.tic(false); await pausa(850, r); }
  let res = 0, pri = 0; cal3.tic = (d) => { if (S.F !== F || F.et !== 'corre') return; res = Math.min(.5, res + d / lento); while (res >= 1 / 60) { res -= 1 / 60; for (const p of pil) p.paso(1 / 60); for (const i of js) if (!esBot(i) && ahora() - (F.vis[i] || 0) > 1500) { if (faltan(i)) (rel[i] ||= new PilotoZ(c, i)).paso(1 / 60); else c.mueve(i, 0); } c.paso(1 / 60); } if (!c.ev.length) return;
    for (const e of c.ev.splice(0)) { const q = c.q[e.i], n = J(e.i)?.n; if (e.t === 'verde') son.tono([[660, .1, 0], [990, .16, .1]], 'triangle', .22); else if (e.t === 'amarilla') son.tono([[880, .09, 0], [880, .09, .2], [880, .09, .4]], 'square', .13); else if (e.t === 'roja') { son.tono([[196, .4, 0, 130]], 'sawtooth', .22); son.toca('silbato', .3); } else if (e.t === 'visto') { avisa(e.i, 'visto'); son.tono([[700, .4, 0, 140]], 'square', .13); cal3.chispas(q.sx, q.z, ['#ff2f3f', '#ffffff'], 14); F.voz = [`¡${n} se movió!`, ahora(), '#ff2f3f']; } else if (e.t === 'auto') { avisa(e.i, 'auto'); son.tono([[1500, .25, 0, 900]], 'sine', .2); cal3.chispas(q.x, q.z, ['#a8ecff', '#ffffff'], 14); } else if (e.t === 'empuja') { avisa(e.x, 'empuja'); son.tono([[240, .2, 0, 70]], 'triangle', .4); F.voz = [`¡${n} empujó a ${J(e.x)?.n}!`, ahora(), '#8a4dff']; } else if (e.t === 'caja') { avisa(e.i, 'caja'); son.tono([[660, .07, 0], [990, .12, .07]], 'triangle', .16); cal3.chispas(q.x, q.z, ['#ffd23a', '#ff4f9a', '#25b8ff'], 12); } else if (e.t === 'llega') { avisa(e.i, 'llega'); son.fanfarria(); cal3.chispas(q.x, q.z, ['#ffd23a', '#ffffff', '#2fe06a'], 30, .8, 1.5); F.voz = [`¡${n} ya cruzó!`, ahora(), '#1fa850']; pri ||= c.t; } else son.tono([[300, .35, 0, 1200]], 'sawtooth', .07); } cambio(); };
  c.pon('verde'); fase('corre', DURAL); await espera(() => (pri && (c.t - pri > 8 || c.lle.length === c.co.length)) || !quedan(F).length, DURAL * 1000, r); if (!quedan(F).length) return null; cal3.tic = null; for (const i of c.co) { c.mueve(i, 0); c.q[i].v = 0; }
  F.rank = c.lle.length ? [...c.lle, sem, ...c.rank.filter((i) => !c.lle.includes(i))] : [sem, ...c.rank]; F.rank.forEach((i, k) => { F.pts[i] = F.rank.length - 1 - k; }); c.gan = F.rank[0]; c.fin = true; son.toca('silbato', .5); son.fanfarria(); fase('gana', 0); await pausa(4600, r); return c.gan;
}
const luzHtml = () => `<div class="lpi"></div><div class="lno gno3">${S.F.js.map((i, k) => `<b id="nl${k}">${esc(J(i)?.n || '')}</b>`).join('')}</div><div class="luh"></div><div class="pre pore"></div><div class="lce gce"></div>`;
function luzViva() {
  const F = S.F, c = F.C, d = $('.lpi'); if (!d || !c || !cal3) return; if (!cal3.cv.isConnected) { d.append(cal3.cv); cal3.lis = 0; } const n = (i) => esc(J(i)?.n || ''), e = F.et; F.js.forEach((i, k) => $('#nl' + k)?.style.setProperty('--c', i === c.sem ? '#c47d00' : COLC[c.co.indexOf(i)]));
  pinta($('.luh'), e === 'corre' ? `<div class="${c.luz}"><i></i><i></i><i></i><b>${LUZT[c.luz]}</b></div>` : ''); pinta($('.pore'), S.lim && e === 'corre' ? '<div id="reloj"></div>' : ''); let h = '';
  if (e === 'quien') h = `<div class="poq loq"><img src="${cara(J(c.sem), 'enojado')}" alt=""><div><h2>${n(c.sem)}</h2><p>es el semáforo</p></div></div>`; else if (e === 'lista') h = '<div class="gli" style="--c:#1fa850"><h2>Luz roja, luz verde</h2><p>Agita tu celular para correr. En roja, ¡no te muevas!</p><p>Si te ven, regresas al principio</p></div>'; else if (e === 'cuenta') h = `<i hidden>${F.cu}</i><h2 class="lcu">${F.cu}</h2>`; else if (e === 'gana') h = `<h2 class="gba gbu">${c.gan === c.sem ? `¡Nadie cruzó! Ganó ${n(c.sem)}` : `¡Ganó ${n(c.gan)}!`}</h2>`; else if (F.voz && ahora() - F.voz[1] < 1800) h = `<p class="lvo" style="background:${F.voz[2]}">${esc(F.voz[0])}</p>`; pinta($('.gce'), h);
  cal3.luego = () => { if (S.F !== F || S.f !== 'luz') return; F.js.forEach((i, k) => { const b = $('#nl' + k), p = cal3.lugar(i); if (!b) return; b.style.display = p && F.et !== 'quien' ? '' : 'none'; if (p) b.style.transform = `translate(-50%,-100%) translate(${(p[0] * 1.6).toFixed(2)}rem,${(p[1] * .9).toFixed(2)}rem)`; }); if (F.voz && ahora() - F.voz[1] > 1800) { F.voz = null; dibuja(); } };
}
/* ---------- torre de animales ---------- */
let TV = null;
const torrePublico = (F) => { const T = F.T, b = { mo: 'torre', js: F.js, pts: F.pts, meta: 0, et: F.et, eqg: null, orden: F.orden }; return T ? { ...b, tu: F.tu, viv: T.vivos, tn: F.tn || 0, sale: F.sale || null } : b; };
async function juegaTorre(F, r) {
  await Promise.race([cargaTorre(), pausa(12000, r)]); const T = F.T = new Torre(F.js), fase = (et, s) => { F.et = et; F.lt = s; S.lim = s ? ahora() + s * 1000 * lento : 0; cambio(); }; window.JGO = T; F.tn = 0; S.f = 'torre'; F.toco = true;
  const iv = setInterval(() => { if (S.F !== F || S.run !== r) return clearInterval(iv); const t = ahora(), dt = Math.min(.12, (t - (F.u || t)) / 1000) / lento * (gente(T.vivos).length ? 1 : 1.8); F.u = t; if (T.et !== 'cae') { F.ac = 0; return; } F.ac = (F.ac || 0) + dt; let k = 0; while (F.ac >= PASO && T.et === 'cae' && k++ < 14) { F.ac -= PASO; for (const q of T.paso()) { TV?.puf(q.x, -2.4, 16); if (TV) TV.sac = .8; son.tono([[420, .35, 0, 90]], 'triangle', .3); } if (!F.toco) for (let c = T.ult.getContactList(); c; c = c.next) if (c.contact.isTouching()) { F.toco = true; son.tono([[130, .16, 0, 60]], 'sine', .5); TV?.puf(T.ult.getPosition().x, T.ult.getPosition().y - radio(T.ult.a) * .7, 5); break; } } }, 16);
  try {
    while (T.et !== 'fin') {
      const g = quedan(F); if (!g.length) return null; const i = T.turno((x) => faltan(x)); if (!i) break; F.tu = i; F.tn++; F.sale = null; F.toco = false; son.zas(); fase('apunta', 15);
      if (esBot(i)) { const rap = !gente(T.vivos).length; await pausa(rap ? 500 : 900, r); const u = eligeBot(T); await pausa(rap ? 500 : 1100 + Math.random() * 900, r); T.mueve(i, u); await pausa(rap ? 500 : 900, r); T.suelta(i); }
      else { await espera(() => T.et !== 'apunta' || faltan(i), 15000, r); if (T.et === 'apunta') { if (faltan(i)) continue; T.suelta(i); } } son.tono([[620, .18, 0, 260]], 'triangle', .16); fase('cae', 0); await espera(() => T.et !== 'cae', 40000, r);
      if (T.cierra()) { F.sale = i; son.toca('uy', .7); son.mal(); fase('fuera', 0); await pausa(T.et === 'fin' ? 1800 : 2500, r); } else { son.bien(); cambio(); await pausa(450, r); }
    }
    F.rank = T.orden(); F.rank.forEach((i, k) => { F.pts[i] = F.js.length - k; }); return T.gana;
  } finally { clearInterval(iv); }
}
const torreHtml = () => '<canvas id="tor" width="1600" height="900"></canvas><div class="toa"></div><div class="pre tor"></div><div class="tol"></div>';
function torreViva() {
  const F = S.F, T = F?.T, e = F?.et; if (!T || !$('#tor')) return; const n = (i) => esc(J(i)?.n || '');
  pinta($('.toa'), e === 'fuera' ? `<h2 class="ma">¡${n(F.sale)} queda fuera!</h2>` : F.tu ? `<div class="toq"><img src="${cara(J(F.tu), 'neutral')}" alt=""><b>Turno de ${n(F.tu)}</b></div>` : ''); pinta($('.tor'), S.lim ? '<div id="reloj"></div>' : '');
  pinta($('.tol'), `<p>Animales <strong>${T.b.length}</strong></p>${T.js.filter((i) => J(i)).map((i) => { const v = T.vivos.includes(i); return `<div class="${i === F.tu && v ? 'es' : ''} ${v ? '' : 'fu'}"><img src="${cara(J(i), v ? 'neutral' : 'triste')}" alt=""><b>${n(i)}</b></div>`; }).join('')}`);
}
let toU = 0;
function pintaTorre(t) { requestAnimationFrame(pintaTorre); const dt = Math.min(.06, (t - toU) / 1000); toU = t; const cv = S.f === 'torre' && S.F?.T && $('#tor'); if (!cv) { if (S.f !== 'torre') TV = null; return; } if (!TV || TV.cv !== cv) { const v = new Vista(cv); if (TV) { v.cam = TV.cam; v.L = TV.L; v.E = TV.E; v.x = TV.x; } TV = v; } const j = J(S.F.tu); TV.pinta(S.F.T, dt, j ? pais(j.c).c[0] : '#ffc928'); }
requestAnimationFrame(pintaTorre);
/* ---------- dibuja con la mano ---------- */
let KM = null;
function manoPublico(F) { const P = F.P, b = { mo: 'mano', js: F.js, pts: F.pts, meta: F.meta, et: F.et, eqg: F.eqg || null, orden: F.orden }; return P ? { ...b, r: P.r, dib: P.dib, pr: ['lista', 'dibuja'].includes(F.et) ? { [P.dib]: P.pal } : {}, pal: F.et === 'fin' ? P.pal : null, gano: P.gana, nop: F.nop || {}, ad: P.adivinan, col: F.H?.col } : b; }
async function juegaMano(F, r) {
  const fase = (et, s) => { F.et = et; F.lt = s; S.lim = s ? ahora() + s * 1000 * lento : 0; cambio(); }; S.f = 'mano'; K?.cierra(); KM?.cierra(); const k = KM = new Mano();
  try {
    fase('camara', 0); let ok = null; k.abre().then(() => { ok = 1; }, (e) => { console.warn(e); ok = e; }); await espera(() => ok, 90000, r); if (ok !== 1) { F.err = ok?.name === 'NotAllowedError' ? 'permiso' : ok?.name === 'NotFoundError' ? 'no hay' : 'falla'; fase('sincam', 0); await pausa(9000, r); return null; }
    const hb = F.js.some(esBot), o = hb ? await Promise.race([abreOjo(), pausa(20000, r)]).catch(() => null) : null; if (hb && !o) return null; const P = F.P = new Pizarra(F.js, F.meta); F.pts = P.pts; window.JGD = P;
    for (;;) {
      const g = F.js.filter((i) => !faltan(i)), h = gente(g); if (!quedan(F).length || !h.length) return null; if (g.length < 2) return mejor(F)[0]; P.nueva(g, o ? o.p : undefined, h); const H = F.H = new Hoja(); window.JGH = H; F.dice = {}; F.tr = []; F.nop = {}; F.vio = 0; k.ve = (q, t) => { H.mira(q, t, F.et === 'dibuja'); if (q) F.vio = ahora(); F.tr = H.listo(); }; son.zas(); fase('lista', 0); await pausa(4500, r); let b = 0; await espera(() => { b = ahora() - F.vio < 500 ? b || ahora() : 0; return (b && ahora() - b > 900 * lento) || faltan(P.dib); }, 40000, r);
      const ya = () => P.gana || faltan(P.dib) || P.adivinan.every(faltan); H.tr = []; son.toca('silbato', .4); fase('dibuja', 60); if (o) { const ini = P.adivinan.some((i) => !esBot(i)) ? 30000 : 20000; P.adivinan.filter(esBot).forEach((i, q) => adivinaBot(F, P, o, i, ini + q * 2500 + Math.random() * 4000)); } await espera(ya, 60000, r);
      if (P.gana) { son.fanfarria(); son.toca('gol', .4); } else son.toca('uy', .7); fase('fin', 0); await pausa(5200, r); const w = P.ganador(); if (w) { if (w.length > 1) F.eqg = w; return w[0]; }
    }
  } finally { k.cierra(); if (KM === k) KM = null; }
}
const manoHtml = () => '<canvas id="mcam" width="1280" height="720"></canvas><div class="mti"></div><div class="pre mre"></div><div class="mge"></div><div class="egen pju mpj"></div><div class="qtx"></div>';
const GEST = [['pinta', '270b', 'Mano abierta pinta'], ['borra', '261d', 'Dedo índice borra'], ['mueve', '270a', 'Otra mano no hace nada']];
function manoViva() {
  const F = S.F, P = F?.P, e = F?.et; if (!$('#mcam')) return; const n = (i) => esc(J(i)?.n || ''), d = P?.dib, fi = e === 'fin';
  pinta($('.qtx'), e === 'camara' ? '<div class="qpa"><h2>Preparando la cámara</h2><p>Si la laptop pregunta, toca <b>Permitir</b>. El video no sale de la laptop.</p></div>' : e === 'sincam' ? `<div class="qpa"><h2>No se pudo usar la cámara</h2><p>${F.err === 'permiso' ? 'Falta el permiso. Toca el candado junto a la dirección, permite la cámara y recarga la página.' : F.err === 'no hay' ? 'Esta computadora no tiene cámara, o está apagada.' : 'Revisa que ningún otro programa la esté usando e intenta otra vez.'}</p></div>` : e === 'lista' ? `<h2 class="qar">Pasa ${n(d)}</h2><h2 class="qar ab">Mira tu palabra, párate frente a la cámara y enseña tu mano abierta</h2>` : ''); if (!P) return;
  pinta($('.mti'), e === 'dibuja' ? `<img src="${cara(J(d), 'neutral')}" alt=""><b>Dibuja ${n(d)}</b>` : ''); pinta($('.mge'), e === 'dibuja' || e === 'lista' ? GEST.map((g) => `<div data-g="${g[0]}"><img src="h/${g[1]}.webp" alt=""><span>${g[2]}</span></div>`).join('') : '');
  pinta($('.mre'), `${S.lim ? '<div id="reloj"></div>' : ''}${fi ? `<div class="pfi ${P.gana ? 'bi' : ''}"><small>Era</small><b>${esc(P.pal)}</b><em>${P.gana ? `¡${n(P.gana)} le atinó!` : 'Nadie le atinó'}</em></div>` : ''}`);
  pinta($('.pju'), e === 'lista' ? '' : F.js.filter((i) => J(i)).map((i) => { const su = fi && P.gana && (i === P.gana || i === d); return `<div class="${i === d ? 'bu' : ''}"><img src="${cara(J(i), su ? 'alegre' : 'neutral')}" alt=""><b>${n(i)}</b><strong>${F.pts[i]}</strong>${su ? '<u>+1</u>' : ''}${i === d ? '<em>Dibuja</em>' : !fi && F.nop[i] ? `<em>${F.dice?.[i] ? `¿${esc(F.dice[i])}?` : `${F.nop[i]} ${F.nop[i] === 1 ? 'intento' : 'intentos'}`}</em>` : ''}</div>`; }).join(''));
}
function pintaMano() {
  requestAnimationFrame(pintaMano); const F = S.F; if (S.f !== 'mano' || !F || !KM) return; const m = $('#mcam'); if (!m) return; const c = m.getContext('2d'), W = 1280, H = 720; KM.pinta(c, W, H); const h = F.H; if (!h) return; trazosAire(c, h.tr, W);
  const p = h.p, g = h.g, k = W / 1600; for (const x of document.querySelectorAll('.mge>div')) x.classList.toggle('si', !!p && x.dataset.g === g); if (!p || (F.et !== 'dibuja' && F.et !== 'lista')) return; const x = p.x * k, y = p.y * k; c.lineWidth = 5; c.beginPath();
  if (g === 'borra') { c.setLineDash([14, 10]); c.arc(x, y, p.r * k, 0, 7); c.fillStyle = 'rgba(255,47,146,.18)'; c.fill(); c.strokeStyle = '#ff2f92'; c.stroke(); c.setLineDash([]); } else if (g === 'pinta') { c.arc(x, y, 11, 0, 7); c.fillStyle = h.col; c.fill(); c.strokeStyle = '#fff'; c.stroke(); } else { c.arc(x, y, 18, 0, 7); c.strokeStyle = '#12063a'; c.stroke(); c.beginPath(); c.arc(x, y, 5, 0, 7); c.fillStyle = h.col; c.fill(); }
}
requestAnimationFrame(pintaMano);
/* ---------- garabato exprés ---------- */
function garaPublico(F) {
  const G = F.G, b = { mo: 'gara', js: F.js, pts: F.pts, meta: 0, et: F.et, eqg: F.eqg || null, orden: F.orden }; if (!G) return b; const ve = !['carta', 'dibuja', 'junta'].includes(F.et), pr = {};
  if (!ve) for (const i of G.dib) if (!esBot(i)) pr[i] = { ca: G.carta, k: F.giro ? G.k : -1 }; return { ...b, pr, r: G.r, tot: G.total, ad: G.ad, dib: G.dib, pila: G.pila, loca: G.loca ? 1 : 0, dob: G.doble ? 1 : 0, v: G.v, au: ve ? G.autor() || null : null, di: G.dichos, fin: F.et === 'fin' ? { p: G.pal, g: G.gan, si: G.fin === 'si' ? 1 : 0 } : null };
}
function garaAccion(i, v) {
  const F = S.F, G = F.G; if (v.r !== G.r) return; if (v.q === 'listo' && ['dibuja', 'junta'].includes(F.et)) { const l = []; (Array.isArray(v.t) ? v.t : []).slice(0, 200).forEach((t, k, a) => { if (Array.isArray(t?.[2])) for (let f = 0; f < t[2].length; f += 800) junta(l, { n: k + 1, i: k, c: t[0], w: t[1], f, p: t[2].slice(f, f + 800) }); }); if (G.entrega(i, l)) { son.boton(); son.tono([[300, .12, 0, 160]], 'sine', .3); cambio(); } }
  else if (v.q === 'di' && F.et === 'voltea' && v.v === G.v) garaDice(F, i, String(v.t || '').slice(0, 30));
}
function garaDice(F, i, t) { const x = F.G.prueba(i, t); if (x === null) return; if (!x) son.tono([[260, .16, 0, 200], [200, .3, .16, 130]], 'triangle', .2); cambio(); }
async function juegaGarabato(F, r) {
  const hb = F.js.some(esBot), o = hb ? await Promise.race([abreOjo(), pausa(20000, r)]).catch(() => null) : null; if (hb && !o) return null; await Promise.race([foto('c/pizza.webp'), pausa(5000, r)]);
  const G = F.G = new Garabato(F.js, S.R ? Math.min(5, Math.max(3, F.js.length)) : 10); F.pts = G.pts; window.JGG2 = G; const fase = (et, s) => { F.et = et; F.lt = s; S.lim = s ? ahora() + s * 1000 * lento : 0; cambio(); }, tarde = (f, ms) => { const n = G.r, v = G.v, e = F.et; setTimeout(() => { if (S.F === F && S.run === r && G.r === n && G.v === v && F.et === e) f(); }, ms * lento); };
  while (!G.acabo()) {
    const g = F.js.filter((i) => !faltan(i)); if (!quedan(F).length) return null; if (g.length < 3) return mejor(F)[0]; G.nueva(g, o ? o.p : undefined); F.giro = 0; F.ang = (F.ang || 0) - (F.ang || 0) % 360 + 1440 + G.k * 72 + (Math.random() - .5) * 40; S.f = 'gara'; son.zas(); fase('carta', 0); await pausa(1900, r); F.gira = G.r; son.redoble(2.2); cambio(); await pausa(2600, r); F.giro = 1; son.bien(); cambio(); await pausa(2600, r);
    son.toca('silbato', .4); fase('dibuja', 45); for (const i of G.dib.filter(esBot)) tarde(() => { if (G.entrega(i, o.dibujo(G.pal).map((p) => [COLORES_D[0], 16, p]))) { son.tono([[300, .12, 0, 160]], 'sine', .3); cambio(); } }, 15000 + Math.random() * 17000);
    await espera(() => G.acabaron(faltan) || faltan(G.ad), 45000, r); if (!G.acabaron(faltan)) { son.listo(); fase('junta', 0); await espera(() => G.acabaron(faltan), 2500, r); } else await pausa(700, r);
    while (!faltan(G.ad) && G.voltea()) {
      son.zas(); fase('voltea', 25); if (esBot(G.ad)) tarde(() => { const l = o.mira(G.tr[G.autor()].map((t) => t[2]).filter((t) => t.length > 3)).filter((x) => !G.dichos.includes(x[0])); garaDice(F, G.ad, l[Math.random() < .45 ? 1 + Math.floor(Math.random() * 4) : 0][0]); }, 4500 + Math.random() * 4000);
      await espera(() => G.fin || G.dichos.length > G.v || faltan(G.ad), 25000, r); if (G.fin) break; G.pasa(); fase('mal', 0); await pausa(1900, r);
    }
    G.fin ||= 'nadie'; if (G.fin === 'si') { son.fanfarria(); son.toca('gol', .4); } else son.toca('uy', .7); fase('fin', 0); await pausa(6200, r);
  }
  const w = G.ganan(); if (w.length > 1) F.eqg = w; return w[0];
}
const garaHtml = () => '<div class="gpi"><img src="c/pizza.webp" alt=""><div class="gre"></div><div class="gru"></div></div><div class="gla"></div><div class="pre gcr"></div><div class="egen pju"></div>';
function garaViva() {
  const F = S.F, G = F?.G; if (!G || !$('.gpi')) return; const e = F.et, n = (i) => esc(J(i)?.n || ''), N = Math.max(5, G.dib.length), ve = ['voltea', 'mal', 'fin'].includes(e), P = (k, d) => { const a = (-90 + k * 360 / N) * Math.PI / 180; return `left:${50 + Math.cos(a) * d}%;top:${50 + Math.sin(a) * d}%`; };
  const lin = Array.from({ length: N }, (_, k) => { const a = (-90 + (k + .5) * 360 / N) * Math.PI / 180; return `<line x1="50" y1="50" x2="${50 + Math.cos(a) * 41}" y2="${50 + Math.sin(a) * 41}"/>`; }).join('');
  const re = $('.gre'); pinta(re, `<svg viewBox="0 0 100 100">${lin}</svg>${Array.from({ length: N }, (_, k) => `<div style="${P(k, 29)};--c:${COLR[k]}"></div>`).join('')}`);
  re.querySelectorAll(':scope > div').forEach((d, k) => { const i = G.pila[k], ab = i && ve && k <= G.v, c = `${i ? 'hay' : ''} ${ab ? 'ab' : ''} ${ab && k === G.v ? 'es' : ''} ${G.fin === 'si' && e === 'fin' && k === G.v ? 'ok' : ''}`; if (d.className !== c) d.className = c; if (pinta(d, i ? (ab ? `<canvas width="200" height="220" data-r="${G.r}"></canvas>` : `<i>${k + 1}</i>`) : `<em>${k + 1}</em>`) && ab) trazos(d.firstChild, G.tr[i]); });
  const ru = $('.gru'); if (!ru.firstChild) ru.innerHTML = `<div class="gdi">${INGR.map((x, k) => `<img src="h/${x[0]}.webp" alt="" style="--a:${k * 72}deg">`).join('')}</div><b></b>`; const fl = ru.querySelector('b'); if (F.gira === G.r) fl.style.transform = `rotate(${F.ang}deg)`; ru.classList.toggle('ch', ve || !F.giro ? false : e !== 'carta'); ru.querySelectorAll('img').forEach((x, k) => x.classList.toggle('si', !!F.giro && k === G.k));
  let h = ''; if (e === 'carta') h = `<small>Ronda ${G.r} de ${G.total}</small><img src="${cara(J(G.ad), 'guino')}" alt=""><h2>Adivina ${n(G.ad)}</h2><p>Los demás miren su celular. ¡No lo digan!</p>`; else if (e === 'dibuja' || e === 'junta') h = `<small>Ronda ${G.r} de ${G.total}</small><h2>¡Dibujen rápido!</h2><p>Ya acabaron ${G.pila.length} de ${G.dib.length}</p>`;
  else h = `<div class="gho ${e === 'voltea' ? 'nue' : ''}"><canvas id="gliz" width="900" height="990"></canvas>${e === 'mal' ? `<div class="gno">${G.dichos[G.v] ? `«${esc(G.dichos[G.v])}» no es` : 'Se acabó el tiempo'}</div>` : e === 'fin' ? `<div class="gsi ${G.fin === 'si' ? 'bi' : ''}"><small>Era</small><b>${esc(G.pal)}</b></div>` : ''}</div><h3>${G.autor() ? (e === 'voltea' ? `${n(G.ad)}, ¿qué dibujó ${n(G.autor())}?` : e === 'fin' ? (G.fin === 'si' ? `¡Le atinó con el dibujo de ${n(G.autor())}!` : 'Nadie gana puntos') : `Dibujo de ${n(G.autor())}`) : 'Nadie acabó su dibujo'}</h3>`;
  if (e !== 'fin' && !ve) h += `${G.loca ? '<div class="glo">¡Ronda loca! Dibujan a ciegas</div>' : ''}${G.doble ? '<div class="glo do">Última ronda: todo vale doble</div>' : ''}`; if (pinta($('.gla'), h) && ve && G.autor()) trazos($('#gliz'), G.tr[G.autor()]); pinta($('.gcr'), S.lim ? '<div id="reloj"></div>' : '');
  pinta($('.pju'), F.js.filter((i) => J(i)).map((i) => { const su = e === 'fin' && G.gan[i]; return `<div class="${i === G.ad ? 'bu' : ''}"><img src="${cara(J(i), su ? 'alegre' : 'neutral')}" alt=""><b>${n(i)}</b><strong>${F.pts[i]}</strong>${su ? `<u>+${su}</u>` : ''}${i === G.ad ? '<em>Adivina</em>' : e !== 'fin' && G.pila.includes(i) ? '<em>Listo</em>' : ''}</div>`; }).join(''));
}
/* ---------- carrera de laberinto ---------- */
let pis = null; const ICOP = { veloz: '26a1', salto: '1f998', cascara: '1f34c', hielo: '1f9ca', cambio: '1f504' };
function labePublico(F) { const c = F.car, b = { mo: 'laber', js: F.js, pts: F.pts, meta: 0, et: F.et, n: F.n, jk: F.jk, eqg: F.eqg || null, orden: F.orden }; return c ? { ...b, pr: Object.fromEntries(F.js.map((i) => { const q = c.q[i]; return [i, { p: q?.pod || null, l: q?.lug || 0, e: F.avi[i] || null, g: F.gan1?.[i] || 0 }]; })) } : b; }
/** Lo que manda el celular: joystick, correr y cuántas veces ha tocado Poder */
function laberDedo(d) { const F = S.F, c = F.car; if (!c || d.k !== F.jk || !c.q[d.id]) return; F.vis[d.id] = ahora(); if (F.et === 'corre') c.mueve(d.id, +d.x || 0, +d.y || 0, d.c); const a = F.toq[d.id] || 0; if (d.p > a) { F.toq[d.id] = +d.p; if (F.et === 'corre') c.usa(d.id); } }
async function juegaLaber(F, r) {
  pis ||= new Pista(); const fase = (et, s) => { F.et = et; F.lt = s; S.lim = s ? ahora() + s * 1000 * lento : 0; cambio(); }, tem = barajar(TEMAS); F.TOT = 3; F.avi = {}; let ne = 0;
  const avisa = (i, t, x) => { F.avi[i] = [++ne, t, x || null]; };
  for (F.n = 1; F.n <= F.TOT; F.n++) {
    if (!quedan(F).length) return null; const c = F.car = new Carrera(F.js.filter((i) => J(i)), new Mapa()); window.JGL = c; F.jk = Math.random().toString(36).slice(2, 7); F.toq = {}; F.vis = {}; F.gan1 = null; F.avi = {}; F.tema = tem[(F.n - 1) % 3]; pis.tic = null; pis.arma(c, c.js.map(J), F.tema); const pil = c.js.filter(esBot).map((i) => new PilotoL(c, i)); S.f = 'laber'; son.zas(); fase('lista', 0); await pausa(3000, r);
    for (F.cu = 3; F.cu > 0; F.cu--) { fase('cuenta', 0); son.tic(false); await pausa(850, r); }
    son.toca('silbato', .5); let res = 0, t1 = 0; pis.tic = (d) => { if (S.F !== F || F.et !== 'corre') return; res = Math.min(.5, res + d / lento); while (res >= 1 / 60) { res -= 1 / 60; for (const p of pil) p.paso(1 / 60); for (const i of c.js) if (!esBot(i) && ahora() - (F.vis[i] || 0) > 1500) c.mueve(i, 0, 0, 0); c.paso(1 / 60); } if (c.ev.length) labeSuena(F, c.ev.splice(0), avisa); };
    fase('corre', 0); const act = () => c.js.filter((i) => !faltan(i)), t0 = ahora(); await espera(() => { if (c.ll.length && !t1) { t1 = ahora(); F.lt = 15; S.lim = t1 + 15000 * lento; cambio(); } return act().every((i) => c.q[i].lug) || (t1 && ahora() - t1 > 15000 * lento) || ahora() - t0 > 120000 * lento || !quedan(F).length; }, 140000, r);
    pis.tic = null; son.toca('silbato', .5); F.gan1 = c.puntos(); F.ant = { ...F.pts }; for (const i in F.gan1) F.pts[i] += F.gan1[i]; for (const i of c.js) c.q[i].quieto = 1; fase('llego', 0); await pausa(1900, r); if (c.ll.length) son.fanfarria(); fase('puntos', 0); await pausa(F.n < F.TOT ? 6000 : 4200, r);
  }
  const u = F.car.ll, o = [...F.js].sort((a, b) => F.pts[b] - F.pts[a] || ((u.indexOf(a) + 1 || 99) - (u.indexOf(b) + 1 || 99))); F.rank = o; return o[0];
}
function labeSuena(F, ev, avisa) {
  let ca = false; for (const e of ev) { const n = J(e.i)?.n, x = J(e.x)?.n; ca = true;
    if (e.t === 'caja') { son.tono([[660, .07, 0], [990, .12, .07]], 'triangle', .16); pis.chispas(e.i, ['#ffd23a', '#ff4f9a', '#25b8ff']); } else if (e.t === 'veloz') son.tono([[300, .35, 0, 1200]], 'sawtooth', .07); else if (e.t === 'salto') son.tono([[320, .3, 0, 900]], 'triangle', .2); else if (e.t === 'cascara') son.tono([[500, .1, 0, 300]], 'triangle', .14);
    else if (e.t === 'helado') { avisa(e.i, 'hielo', x); son.tono([[1800, .1, 0], [1400, .1, .08], [2200, .25, .16]], 'sine', .16); pis.chispas(e.i, '#bff0ff', 16); F.voz = [`${x} congeló a ${n}`, ahora()]; } else if (e.t === 'resbala') { avisa(e.i, 'resbala', e.x === e.i ? null : x); son.tono([[900, .5, 0, 180]], 'triangle', .2); pis.chispas(e.i, '#ffe14a', 10); } else if (e.t === 'cambiado') { avisa(e.i, 'cambio', x); son.tono([[400, .2, 0, 900], [900, .2, .18, 400]], 'square', .09); for (const i of [e.i, e.x]) pis.chispas(i, ['#b06cff', '#ffffff'], 16); F.voz = [`${x} cambió de lugar con ${n}`, ahora()]; }
    else if (e.t === 'meta') { avisa(e.i, 'meta', e.x); if (e.x === 1) { son.bien(); son.toca('gol', .6); } else son.tono([[660, .1, 0], [880, .16, .1]], 'triangle', .22); pis.chispas(e.i, ['#ffc928', '#ff2f92', '#25e6d6', '#ffffff'], 26); }
  } if (ca) cambio();
}
const labeHtml = () => `<div class="lpi"></div><div class="lno">${S.F.js.map((i, k) => `<b id="ln${k}" style="--c:${COLP[k]}">${esc(J(i)?.n || '')}</b>`).join('')}</div><div class="lba"></div><div class="lre"></div><div class="lce"></div>`;
function labeViva() {
  const F = S.F, c = F.car, d = $('.lpi'); if (!d || !c || !pis) return; if (!pis.cv.isConnected) { d.append(pis.cv); pis.lis = 0; } const n = (i) => esc(J(i)?.n || '');
  pinta($('.lba'), `<h2>Carrera ${F.n}<small>de ${F.TOT}</small></h2><div class="lfi f${F.js.length}">${F.js.filter((i) => J(i)).map((i) => { const k = F.js.indexOf(i), q = c.q[i]; return `<div style="--c:${COLP[k]}"><img src="${cara(J(i), q?.hielo > 0 || q?.cae > 0 ? 'triste' : 'neutral')}" alt=""><b>${n(i)}</b><strong>${q?.lug ? `${q.lug}º` : F.pts[i]}</strong>${q?.pod ? `<i><img src="h/${ICOP[q.pod]}.webp" alt=""></i>` : ''}</div>`; }).join('')}</div>`);
  pinta($('.lre'), S.lim && F.et === 'corre' ? '<div id="reloj"></div>' : ''); let h = ''; if (F.et === 'lista') h = `<h2 class="gba">Carrera ${F.n}</h2>`; else if (F.et === 'cuenta') h = `<i hidden>${F.cu}</i><h2 class="lcu">${F.cu}</h2>`; else if (F.et === 'llego') h = `<h2 class="gba">${c.ll.length ? `¡Ganó ${n(c.ll[0])}!` : '¡Se acabó el tiempo!'}</h2>`;
  else if (F.et === 'puntos') { const o = [...F.js].filter((i) => J(i)).sort((a, b) => F.pts[b] - F.pts[a]); h = `<div class="lta"><h2>${F.n < F.TOT ? `Van ${F.n} de ${F.TOT} carreras` : 'Resultado final'}</h2><ol class="rta n${o.length}">${o.map((i, k) => `<li class="${k ? '' : 'pri'}" style="animation-delay:${k * .07}s"><em>${k + 1}</em><img src="${cara(J(i), F.gan1[i] ? 'alegre' : 'triste')}" alt=""><b>${n(i)}</b>${F.gan1[i] ? `<u>+${F.gan1[i]}</u>` : ''}<strong>${F.pts[i]}</strong></li>`).join('')}</ol></div>`; } else if (F.et === 'corre' && F.voz && ahora() - F.voz[1] < 2600) h = `<p class="lvo">${esc(F.voz[0])}</p>`; pinta($('.lce'), h);
  pis.luego = () => { if (S.F !== F || S.f !== 'laber') return; F.js.forEach((i, k) => { const e = $('#ln' + k), p = F.et === 'puntos' ? null : pis.lugar(i); if (!e) return; e.style.display = p ? '' : 'none'; if (p) e.style.transform = `translate(-50%,-100%) translate(${(p[0] * 1.6).toFixed(2)}rem,${(p[1] * .9).toFixed(2)}rem)`; }); if (F.voz && ahora() - F.voz[1] > 2600) { F.voz = null; dibuja(); } };
}
/* ---------- Rey de los Jueguitos ---------- */
const ponCuantos = (n) => { if (S.f === 'cuantos' && S.R?.op.includes(n)) { S.R.t = n; S.R.dob = dobles(n); son.listo(); } };
const ordenRey = () => Object.keys(S.R.pts).filter((i) => J(i)).sort((a, b) => S.R.pts[b] - S.R.pts[a]);
async function rey(l, r) {
  for (;;) {
    S.R = null; l = conBots(l, 'rey'); const rb = l.filter(esBot); const R = S.R = { t: 0, k: 0, id: null, us: [], pts: Object.fromEntries(l.map((i) => [i, 0])), g: [], x: false, d: 0, dob: [], rb: {}, cola: [], rob: null, op: [3, 5, delRey(gente(l).length, l.length).length].filter((x, i, a) => a.indexOf(x) === i && x <= delRey(gente(l).length, l.length).length) }; const pant = (f) => { S.F = null; S.m = null; S.g = null; S.f = f; S.lim = 0; S.listos = {}; cierraGarra(); E.quitar(); E.b.visible = false; E.limpiarConfeti(); E.oculto = true; cambio(); };
    pant('cuantos'); son.musica('menu'); await espera(() => R.t, 6e8, r); let mal = 0, w = null;
    while (!w) {
      l = vivos().filter((i) => on(J(i))); if (!l.length) return alMenu(); l = l.concat(rb).slice(0, MAX); for (const i of l) R.pts[i] ??= 0; let d = delRey(gente(l).length, l.length).filter((x) => !R.us.includes(x.id)); if (!d.length) { R.us = R.us.slice(-1); d = delRey(gente(l).length, l.length).filter((x) => !R.us.includes(x.id)); }
      const x = barajar(d)[0]; R.us.push(x.id); R.id = null; R.d = 0; son.musica('menu'); pant('sorteo'); for (let k = 0; k < 15; k++) { const y = JUEGOS[1 + k % (JUEGOS.length - 1)], e = $('#rul'); if (e) pinta(e, cuadroRey(y)); son.tic(false); await pausa(90 + k * 9, r); }
      R.id = x.id; son.bien(); cambio(); await pausa(2300, r); if (!R.x && R.dob.includes(R.k)) { R.d = 1; son.fanfarria(); cambio(); await pausa(3000, r); } const g = x.id === 'casa' ? await impostor(l, r) : x.id === 'abuela' ? await abuelas(l, r) : await fiesta(x.id, l, r); if (S.run !== r) return; if (!g) { if (++mal > 6) return alMenu(); continue; }
      R.k++; R.g = g.filter((i) => i in R.pts); for (const i of R.g) R.pts[i] += R.d ? 2 : 1; const o = ordenRey(), m = R.pts[o[0]], em = o.filter((i) => R.pts[i] === m); R.x = R.k >= R.t && em.length > 1; pedido = null; son.musica('menu'); if (R.k >= R.t && em.length === 1) { w = em[0]; break; } R.cola = []; R.rob = null; R.qui = 0; pant('tabla'); son.fanfarria(); let ti = ahora() + (R.x ? 6000 : Object.keys(R.pts).some((i) => robables(R, i).length) ? 20000 : 12000) * lento; for (const i of rb) if (Math.random() < .3) setTimeout(() => { const q = S.R === R && S.f === 'tabla' ? robables(R, i) : [], x = q.sort((a, b) => R.pts[b] - R.pts[a])[0]; if (x && roba(R, i, x)) { R.cola.push({ a: i, b: x }); cambio(); } }, (4000 + Math.random() * 4000) * lento);
      for (;;) { await espera(() => R.cola.length || pedido || ahora() > ti, 6e8, r); if (!R.cola.length) break; R.qui = 1; R.rob = R.cola.shift(); R.g = []; pedido = null; son.pum(); son.toca('uy', .7); cambio(); await pausa(3200, r); R.rob = null; cambio(); ti = Math.max(ti, ahora() + 9000 * lento); }
    }
    // Final con misterio: tercer lugar, segundo, redoble y el Rey
    const o = ordenRey(), c = J(w), n = Math.min(3, o.length), paso = (p) => { R.ver = p; cambio(); }; pant('rey'); R.ver = 0; E.oculto = false; E.letrero('¿Quién será?'); E.vitrina(o.slice(0, 3).map(J), 0); E.podio(n).forEach((p, k) => E.actores[k]?.g.position.set(...p)); E.actores.forEach((a, k) => { a.g.rotation.y = 0; a.g.visible = false; if (k) { a.clip('idle'); a.cara('neutral'); } });
    const sale = (k) => { const a = E.actores[k]; if (!a) return; a.g.visible = true; const y = a.g.position.y; E.tarea(.5, (u) => { a.g.position.y = y + Math.sin(Math.min(1, u) * Math.PI) * .9; }); if (k) a.cara('alegre'); }; E.camara([0, 2.9, 17.4], [.1, 3.05, 4.3], 0, 36); cambio(); son.latido(); await pausa(2600, r);
    if (n > 2) { sale(2); son.bien(); paso(3); await pausa(3600, r); } sale(1); son.bien(); paso(2); await pausa(3800, r);
    paso(9); son.musica(null); E.camara([0, 3, 14.2], [0, 3.25, 4.3], 3.4, 34); son.redoble(3.4); await pausa(3400, r); S.g = w; sale(0); E.letrero('El Rey'); E.humor = 1; E.lanzarConfeti({ x: 0, y: 0, z: 4 }, 1, ['#ffc928', ...pais(c.c).c, '#ffffff']); if (!esBot(w)) S.gano = w; son.fanfarria(); son.toca('gol', .8); paso(1); await pausa(4200, r); son.musica('menu'); E.camara([1.1, 3.1, 19.4], [1.6, 2.55, 4.3], 2, 36); E.lanzarConfeti({ x: 0, y: 0, z: 4 }, 1, ['#ffc928', ...pais(c.c).c, '#ffffff']); paso(4); await pausa(600, r);
    pedido = null; await espera(() => pedido, 6e8, r); son.boton(); if (pedido !== 'rev') return alMenu(); l = vivos().filter((i) => on(J(i))); if (!l.length) return alMenu();
  }
}
const cuadroRey = (x) => `<div class="rcu" style="background:${x.c}"><img src="${x.im}" alt=""><b>${x.n}</b></div>`;
function reyHtml() {
  const R = S.R, o = ordenRey(); if (S.f === 'cuantos') return `<div class="rfo"><img class="rco" src="h/1f451.webp" alt=""><h2>Rey de los Jueguitos</h2><p>¿Cuántos juegos van a jugar?</p><p class="rpo">Cada quien puede <b>robar</b> un juego ganado, una sola vez. Algunas rondas valen <b>doble</b></p><div class="rop">${R.op.map((n) => `<button data-a="cuantos" data-v="${n}"><b>${n}</b>${n === R.op.at(-1) && n > 5 ? 'Todos' : 'juegos'}</button>`).join('')}</div></div>`;
  if (S.f === 'sorteo') return `<div class="rfo"><h2>${R.x ? '¡Empate! Juego extra' : R.k + 1 >= R.t ? (R.t > 1 ? '¡Último juego!' : 'El juego es') : `Juego ${R.k + 1} de ${R.t}`}</h2><div id="rul" class="${R.id ? 'ya' : ''}">${R.id ? cuadroRey(juego(R.id)) : ''}</div>${R.d ? '<div class="rdo"><b>¡Ronda doble!</b><span>El que gane se lleva 2</span></div>' : ''}</div>`;
  if (S.f === 'tabla') { let p = 0, a = null; return `<div class="rfo ta"><h2>Tabla de posiciones</h2><p>${R.x ? 'Hay empate, viene un juego extra' : R.k >= R.t ? 'Se acabaron los juegos' : `Van ${R.k} de ${R.t} juegos`}</p><ol class="rta n${o.length} ${R.qui ? 'qui' : ''}">${o.map((i, k) => { if (R.pts[i] !== a) { p = k + 1; a = R.pts[i]; } const g = R.g.includes(i); return `<li class="${p === 1 && a ? 'pri' : ''}" style="animation-delay:${.08 * k}s"><em>${p}</em><img src="${cara(J(i), g ? 'alegre' : 'neutral')}" alt=""><b>${esc(J(i).n)}</b>${g ? `<u>+${R.d ? 2 : 1}</u>` : ''}<strong>${a}<small>${a === 1 ? 'juego' : 'juegos'}</small></strong></li>`; }).join('')}</ol>${R.k < R.t || R.x ? btn('seguir', 'Siguiente juego', 'oro rsi', 'seguir') : ''}${R.rob ? `<div class="rro"><div><img src="${cara(J(R.rob.a), 'alegre')}" alt=""><i>1</i><img src="${cara(J(R.rob.b), 'triste')}" alt=""></div><b>¡${esc(J(R.rob.a)?.n)} le robó un juego a ${esc(J(R.rob.b)?.n)}!</b></div>` : ''}</div>`; }
  const u = (n) => `${n} ${n === 1 ? 'juego ganado' : 'juegos ganados'}`, v = R.ver; if (!v) return '<h2 class="rmi">¿Quién será el Rey?</h2>'; if (v === 9) return '<h2 class="rmi tam">Y el Rey de los Jueguitos es…</h2>';
  if (v === 3 || v === 2) return `<div class="rlg" data-l="${v}"><small>${v === 3 ? '3er lugar' : '2do lugar'}</small><b>${esc(J(o[v - 1])?.n || '')}</b><em>${u(R.pts[o[v - 1]])}</em></div>`; if (v === 1) return `<div class="rlg rey"><small>Rey de los Jueguitos</small><b>${esc(J(S.g).n)}</b><em>${u(R.pts[S.g])}</em></div>`;
  return `<h2 class="ganador camp" style="--c:#ffc928">${esc(J(S.g).n)}<small>Rey de los Jueguitos</small></h2><ol class="lugares rlu">${o.map((i) => `<li><b>${esc(J(i).n)}</b><span>${R.pts[i]}</span></li>`).join('')}</ol><div class="bts">${btn('fin', 'Otra vez', 'oro', 'rev')}${btn('fin', 'Menú', '', 'menu')}</div>`;
}
/* ---------- ¡esquiva! ---------- */
let K = null, are = null; const TIRO = 2600, KO = { pastel: 'un pastel', tomate: 'un tomate', pelota: 'una pelota', sandia: 'una sandía', alto: 'el palo de arriba', bajo: 'el palo de abajo' };
/** Un compañero avienta un pastel desde su celular. v: columna y fila, de 0 a 2 */
function esqTira(i, v) { const F = S.F; if (F.et !== 'va' || !F.L || i === F.tu || !F.js.includes(i) || F.cd[i] > ahora() || ![0, 1, 2].includes(v?.c) || ![0, 1, 2].includes(v.f)) return; F.cd[i] = ahora() + TIRO * (F.js.length > 5 ? 1.5 : 1) * lento - 250; F.L.ataca(i, v.c, v.f, F.ctl); }
async function juegaEsquiva(F, r) {
  const fase = (et, s) => { F.et = et; F.lt = s; S.lim = s ? ahora() + s * 1000 * lento : 0; cambio(); }; Object.assign(F, { falt: [...F.js], tu: null, vida: VIDAS, cd: {}, L: null, ctl: quieto() }); S.f = 'esquiva'; K?.cierra(); const k = K = new Camara(); are ||= new Arena();
  try {
    fase('camara', 0); let ok = null; k.abre().then(() => { ok = 1; }, (e) => { console.warn(e); ok = e; }); await espera(() => ok, 90000, r); if (ok !== 1) { F.err = ok?.name === 'NotAllowedError' ? 'permiso' : ok?.name === 'NotFoundError' ? 'no hay' : 'falla'; fase('sincam', 0); await pausa(9000, r); return null; }
    while (F.falt.length) {
      F.falt = F.falt.filter((i) => J(i) && !J(i).fuera); if (!F.falt.length) break; Object.assign(F, { tu: null, vida: VIDAS, quien: null, L: null, msj: null }); if (F.falt.length === 1) F.quien = F.falt[0]; else { fase('quien', 0); son.zas(); await espera(() => F.quien && F.falt.includes(F.quien), 6e8, r); }
      F.tu = F.quien; F.falt = F.falt.filter((i) => i !== F.tu); son.listo(); fase('lugar', 0); let bien = 0, u = ahora(); await espera(() => { const n = ahora(), q = F.q; bien = q?.dentro && q.y0 > -.02 ? bien + n - u : 0; if (bien && q) { const m = F.med ||= { x: q.h[0], y: q.h[1], w: q.w }; m.x += (q.h[0] - m.x) * .1; m.y += (q.h[1] - m.y) * .1; m.w += (q.w - m.w) * .1; } else F.med = null; u = n; F.bien = Math.min(1, bien / 1800); return bien > 1800; }, 6e8, r);
      const L = F.L = new Lluvia(), riv = F.js.filter((i) => i !== F.tu && J(i)).map(J), po = PERSONAJES.filter((p) => ['conejo', 'panda', 'pato', 'tigre'].includes(p.id) && p.id !== J(F.tu).p && !riv.some((x) => x.p === p.id)); while (riv.length < 3 && po.length) { const p = po.pop(); riv.push({ id: 'x-' + p.id, p: p.id, c: PAISES[(riv.length * 3 + 2) % PAISES.length].id }); }
      window.JGE = F; F.ctl = quieto(); are.arma(J(F.tu), riv.slice(0, 7)); are.vive = (id) => L.l.some((o) => o.id === id); F.sinq = 0; F.cd = {}; F.pts[F.tu] ||= 0; const p0 = F.pts[F.tu]; let ac = 0;
      are.tic = (d) => { const c = F.ctl, q = F.q; if (F.robo) Object.assign(c, F.robo(L, c, d)); else if (q?.dentro) { F.sinq = 0; const o = control(q, F.med), a = 1 - Math.exp(-d * 20); for (const z of ['x', 'ag', 'sa', 'inc', 'cab']) c[z] += (o[z] - c[z]) * a; c.br = o.br; if (Math.abs(q.h[1] - F.med.y) < F.med.w * .16) F.med.y += (q.h[1] - F.med.y) * Math.min(1, d * .35); } else F.sinq += d; are.c = c; if (F.et !== 'va') return; const fu = F.sinq > .7; if (fu !== F.fuera) { F.fuera = fu; cambio(); } if (fu) return; ac = Math.min(.5, ac + d / lento); while (ac >= 1 / 60 && L.vida > 0) { ac -= 1 / 60; L.paso(1 / 60, c); } if (L.ev.length) esqSuena(F, L.ev.splice(0), p0); };
      fase('cuenta', 0); for (F.cu = 3; F.cu > 0; F.cu--) { cambio(); son.tic(false); await pausa(800, r); } son.toca('silbato', .4); F.fuera = false; fase('va', DURA); const fin = ahora(); let pau = 0, ul = fin; await espera(() => { const n = ahora(); if (F.fuera) { pau += n - ul; S.lim += n - ul; } ul = n; return L.vida <= 0 || n - fin - pau > DURA * 1000 * lento || !J(F.tu) || J(F.tu).fuera; }, 240000, r);
      F.salvo = L.vida > 0; are.out = .01; are.vive = () => false; fase('turno', 0); are.yo.cara(F.salvo ? 'alegre' : 'triste'); if (F.salvo) { son.fanfarria(); son.toca('gol', .5); } else son.toca('uy', .7); await pausa(5200, r); are.tic = null;
    }
    const o = mejor(F), max = F.pts[o[0]], g = o.filter((i) => F.pts[i] === max); if (o.length > 1 && g.length > 1) F.eqg = g; return o[0];
  } finally { k.cierra(); if (K === k) K = null; F.q = null; if (are) are.tic = null; }
}
function esqSuena(F, ev, p0) {
  let ca = false; for (const e of ev) { const o = e.o; if (e.t === 'lanza') { are.lanza(o); son.tono([[260, .22, 0, 620]], 'triangle', .1); } else if (e.t === 'libra') { F.pts[F.tu]++; ca = true; son.tono([[700 + Math.min(12, F.L.racha) * 45, .07, 0]], 'triangle', .13); }
    else { F.vida = F.L.vida; are.pega(o, e.g); son.pum(); if (F.vida) son.mal(); if (o.de && J(o.de)) F.pts[o.de] = (F.pts[o.de] || 0) + 5; F.msj = [++F.nm || (F.nm = 1), o.de && J(o.de) ? `¡${J(o.de).n} te atinó!` : `¡Te pegó ${KO[o.k]}!`, ahora()]; F.pego = o.de || null; ca = true; } } if (ca) cambio();
}
const espejoEsq = (c, X, w, H) => { c.save(); c.translate(X + w, 0); c.scale(-1, 1); c.drawImage(K.cuadro(), 0, 0, w, H); c.restore(); };
const nomE = (i) => esc(J(i)?.n || ''), enCam = (e) => ['camara', 'sincam', 'quien', 'lugar'].includes(e); const esqHtml = () => `<div class="lpi"></div><canvas id="ecam" width="1280" height="720"></canvas><div class="qca"></div><div class="qtx"></div><div class="lre"></div>`;
function esqViva() {
  const F = S.F, c = $('.qca'), t = $('.qtx'); if (!c) return; const e = F.et, ju = F.tu && !enCam(e), d = $('.lpi'); if (are && !are.cv.isConnected) { d.append(are.cv); are.lis = 0; } d.style.visibility = ju ? '' : 'hidden'; $('#ecam').classList.toggle('chi', !!ju); if (are && ju && e === 'va') are.yo?.cara(F.fuera ? 'triste' : 'enojado');
  pinta(c, ju ? `<div class="qju"><img src="${cara(J(F.tu), 'neutral')}" alt=""><b>${nomE(F.tu)}</b></div><div class="qvi">${Array.from({ length: VIDAS }, (_, i) => `<img class="${i < F.vida ? '' : 'no'}" src="h/${i < F.vida ? '2764' : '1f494'}.webp" alt="">`).join('')}</div><div class="qpu">${F.pts[F.tu]}</div>` : ''); pinta($('.lre'), e === 'va' ? '<div id="reloj"></div>' : '');
  pinta(t, e === 'camara' ? '<div class="qpa"><h2>Preparando la cámara</h2><p>Si la laptop pregunta, toca <b>Permitir</b>. El video no sale de la laptop.</p></div>' : e === 'sincam' ? `<div class="qpa"><h2>No se pudo usar la cámara</h2><p>${F.err === 'permiso' ? 'Falta el permiso. Toca el candado junto a la dirección, permite la cámara y recarga la página.' : F.err === 'no hay' ? 'Esta computadora no tiene cámara, o está apagada.' : 'Revisa que ningún otro programa la esté usando e intenta otra vez.'}</p></div>`
    : e === 'quien' ? `<h2 class="qar">¿Quién es este jugador?</h2><div class="qno">${F.falt.map((i) => `<button data-a="quien" data-v="${esc(i)}"><img src="${cara(J(i), 'alegre')}" alt=""><b>${nomE(i)}</b></button>`).join('')}</div>` : e === 'lugar' ? `<h2 class="qar">Turno de ${nomE(F.tu)}</h2><h2 class="qar ab">Párate derecho y que se vea desde tu cabeza hasta tu cadera</h2>` : e === 'cuenta' ? `<i hidden>${F.cu}</i><h2 class="lcu">${F.cu}</h2>`
    : e === 'va' ? (F.fuera ? '<h2 class="gba">¡Regresa a la cámara!</h2>' : F.msj && ahora() - F.msj[2] < 1500 ? `<i hidden>${F.msj[0]}</i><h2 class="qme ma">${esc(F.msj[1])}</h2>` : F.bar ? `<h2 class="qba">${F.bar === 'alto' ? '¡Agáchate!' : '¡Salta!'}</h2>` : '') : e === 'turno' ? `<h2 class="qar">${F.salvo ? `¡${nomE(F.tu)} aguantó todo!` : `¡Quedaste lleno, ${nomE(F.tu)}!`}</h2><h2 class="qar ab">${F.falt.length ? 'Pasa el siguiente jugador' : `${F.pts[F.tu]} ${F.pts[F.tu] === 1 ? 'punto' : 'puntos'}`}</h2>` : '');
}
/** Dibuja la cámara: en grande para acomodarse y chiquita en la esquina mientras juegas */
function pintaEsq(t) {
  requestAnimationFrame(pintaEsq); const F = S.F; if (S.f !== 'esquiva' || !F || !K) return; const m = $('#ecam'); if (!m) return;
  if (F.et === 'va' && F.L) { const b = F.L.l.find((o) => (o.k === 'alto' || o.k === 'bajo') && o.t > .3 && o.t < 1.02)?.k || null, ms = !!(F.msj && ahora() - F.msj[2] < 1500); if (b !== F.bar || ms !== F.ms) { F.bar = b; F.ms = ms; esqViva(); } }
  const c = m.getContext('2d'), W = 1280, H = 720; c.fillStyle = '#12063a'; c.fillRect(0, 0, W, H); const v = K.v; if (v.readyState < 2) return; const ar = K.ar, w = ar * H, X = (W - w) / 2; espejoEsq(c, X, w, H); F.q = cuerpo(K.puntos(), ar); F.X = X; const q = F.q;
  if (q && F.et !== 'camara') siluEsq(c, q, H, X, q.dentro ? '#5dff6e' : '#ffc928'); if (F.et === 'lugar') { c.fillStyle = '#ffffff55'; c.fillRect(W * .3, H - 46, W * .4, 20); c.fillStyle = '#5dff6e'; c.fillRect(W * .3, H - 46, W * .4 * (F.bien || 0), 20); }
}
function siluEsq(c, q, H, X, col, malas) { c.lineCap = 'round'; for (const [ex, f] of [[8, '#12063a55'], [0, null]]) for (const s of q.l) { const ma = malas?.includes(s); if (s.n === 'torso' && !ma) continue; c.strokeStyle = f || (ma ? '#ff1f4b' : col); c.globalAlpha = f ? .6 : ma ? .5 : .5; c.lineWidth = Math.max(5, (ma ? s.r * 2 : s.r * .5) * H) + ex; c.beginPath(); c.moveTo(X + s.a[0] * H, s.a[1] * H); c.lineTo(X + s.b[0] * H + .1, s.b[1] * H); c.stroke(); } c.globalAlpha = 1; }
requestAnimationFrame(pintaEsq);
/* ---------- infla el globo ---------- */
const GCOL = [['rosa', '#ff2f92'], ['aqua', '#12b8aa'], ['oro', '#f5a300'], ['vio', '#7a45e8']];
function globoPublico(F) { const G = F.G, b = { mo: 'globo', js: F.js, pts: F.pts, meta: 0, et: F.et, bots: F.bots, orden: F.orden, eqg: F.eqg || null }; return G ? { ...b, jk: F.jk, eq: G.eq.map((e, k) => ({ m: e.m, inf: G.infla(e), ata: G.amarra(e), n: e.n, ev: e.ev && [e.ev.t, e.ev.k], c: k })) } : b; }
function globoSale(ev) { if (!ev) return; if (ev.t === 'bien') son.bien(); else if (ev.t === 'pum') son.pum(); else son.chico(); const F = S.F; for (const e of F.G.eq) for (const i of e.m) F.pts[i] = e.n; cambio(); }
function globoToca(i, k) { const G = S.F.G, e = G.de(i), l = e?.l; const ev = G.toca(i, k); if (ev) globoSale(ev); else if (e && e.l !== l && ahora() - (S.F.ts || 0) > 70) { S.F.ts = ahora(); son.sopla(e.l / 100); } }
async function juegaGlobo(F, r) {
  F.bots = {}; const nb = Object.keys(S.jug).filter(esBot).length, ex = F.js.length > 2 && F.js.length % 2 ? robots(nb + 1).at(-1) : null; if (ex) F.bots[ex] = { n: J(ex).n, im: cara(J(ex), 'neutral') }; const G = F.G = new Globos(parejas(F.js, ex)); window.JGG = G; F.tap = {}; F.jk = Math.random().toString(36).slice(2, 7); S.f = 'globo'; F.lt = 60; const fase = (et, s) => { F.et = et; if (s) F.lt = s; S.lim = s ? ahora() + s * 1000 * lento : 0; cambio(); };
  fase('equipos', 0); await pausa(4200, r); fase('juega', 60); son.toca('silbato', .4); const par = G.eq.some((e) => e.m.length > 1), pi = new Map(), solo = (i) => i in F.bots || J(i)?.bot || faltan(i); let a = ahora(), cam = !par;
  const vuelta = () => { const n = ahora(), dt = Math.min(.3, (n - a) / 1000); a = n; G.paso(dt); if (!cam && S.lim && S.lim - n < 30000 * lento) { cam = true; G.cambia(); F.cam = 1; son.toca('silbato', .4); cambio(); setTimeout(() => { F.cam = 0; if (S.F === F) dibuja(); }, 2200); }
    for (const e of G.eq) { const q = pi.get(e) || { u: 0, k: -1 }; pi.set(e, q); if (q.k !== e.k) { q.k = e.k; q.v = e.min + 3 + Math.random() * (Math.random() < .12 ? 30 : 13); } if (solo(G.infla(e))) { q.u += dt * 6.3; while (q.u > 1) { q.u--; if (e.l < q.v || e.m.length > 1) globoToca(G.infla(e), 1); } } if (solo(G.amarra(e)) && e.l >= q.v) globoSale(G.ata(G.amarra(e))); } };
  await espera(() => { vuelta(); return !quedan(F).length; }, 60000, r);
  if (!G.gana() && quedan(F).length) { fase('empate', 0); F.et = 'juega'; F.emp = 1; cambio(); a = ahora(); await espera(() => { vuelta(); return G.gana(); }, 25000, r); }
  const w = G.gana() || G.orden().sort((x, y) => y.n - x.n || x.pum - y.pum)[0]; F.eqg = w.m; F.emp = 0; F.rank = [w, ...G.orden().filter((e) => e !== w)].flatMap((e) => e.m); son.toca('silbato', .5); fase('fin', 0); await pausa(2600, r); return w.m.find((i) => J(i));
}
const globoHtml = () => { const F = S.F, G = F.G, T = G.eq.length; return `<div class="feria"></div><div class="geq g${T}">${G.eq.map((e, k) => `<div class="gco" style="--c:${GCOL[k][1]}"><div class="gnu" id="gn${k}"></div><div class="gzo"><img class="gme" id="gm${k}" src="g/meta.webp" alt=""><img class="ggl" id="gg${k}" src="g/${GCOL[k][0]}.webp" alt=""><div class="gbo"></div><div class="gev" id="ge${k}"></div></div><div class="gju" id="gj${k}"></div></div>`).join('')}</div><div class="gti"></div><div class="gav"></div>`; };
function globoViva() {
  const F = S.F, G = F.G; if (!G || !$('.geq')) return; const nom = (m) => m.map((i) => esc(quien(i).n)).join(' y ');
  G.eq.forEach((e, k) => { const u = e.m.length > 1; pinta($('#gn' + k), `<span>${e.n}</span>`); pinta($('#gj' + k), e.m.map((i) => { const inf = G.infla(e) === i; return `<div class="${inf ? 'in' : 'am'}"><img src="${quien(i).im}" alt=""><b>${esc(quien(i).n)}</b><em>${u ? (inf ? 'Infla' : 'Amarra') : 'Infla y amarra'}</em></div>`; }).join('')); const v = e.ev; pinta($('#ge' + k), v ? `<i hidden>${v.k}</i>${v.t === 'bien' ? `<img class="sube" style="--k:${(.2 + .8 * v.l / 100).toFixed(2)}" src="g/${GCOL[k][0]}.webp" alt=""><strong class="bi">¡Bien!</strong>` : v.t === 'pum' ? `<div class="tru">${Array.from({ length: 12 }, (_, q) => `<u style="--a:${q * 30}deg"></u>`).join('')}</div><strong>¡PUM!</strong>` : '<strong class="chi">Muy chiquito</strong>'}` : ''); });
  pinta($('.gti'), S.lim ? '<div id="reloj"></div>' : ''); const w = F.eqg;
  pinta($('.gav'), F.et === 'equipos' ? `<div class="gfo"><h2>${G.eq[0].m.length > 1 ? '¡Estas son las parejas!' : '¡Uno contra otro!'}</h2><div>${G.eq.map((e, k) => `<p style="background:${GCOL[k][1]}">${e.m.map((i) => `<img src="${quien(i).im}" alt="">`).join('')}<b>${nom(e.m)}</b></p>`).join('')}</div></div>` : F.et === 'fin' ? `<h2 class="gba">¡Tiempo!</h2>` : F.emp ? '<h2 class="gba ch">Empate. El siguiente globo gana</h2>' : F.cam ? '<h2 class="gba">¡Cambien!</h2>' : '');
}
/** Mueve los globos en cada cuadro */
const gv = [0, 0, 0, 0]; function pintaGlobos(t) {
  requestAnimationFrame(pintaGlobos); if (S.f !== 'globo' || !S.F?.G) return; S.F.G.eq.forEach((e, k) => { const g = $('#gg' + k), m = $('#gm' + k); if (!g) return; gv[k] = e.l < gv[k] - 15 ? e.l : gv[k] + (e.l - gv[k]) * .35; const f = (l) => .2 + .8 * l / 100, s = Math.max(0, (gv[k] - e.max + 13) / 13), w = s > 0 ? s * Math.sin(t * .06) * 2.4 : Math.sin(t * .002 + k) * .8; g.style.transform = `scale(${f(gv[k]).toFixed(3)}) rotate(${w.toFixed(2)}deg)`; g.style.filter = s > 0 ? `saturate(${1 + s}) brightness(${1 + s * .18}) hue-rotate(${(-s * 14).toFixed(0)}deg)` : ''; g.style.opacity = e.esp > .15 ? 0 : 1; m.style.transform = `scale(${f(e.min).toFixed(3)})`; m.classList.toggle('ya', gv[k] >= e.min); });
}
requestAnimationFrame(pintaGlobos);
/* ---------- escondidas ---------- */
function esconPublico(F) {
  const X = F.X, b = { mo: 'escon', js: F.js, pts: F.pts, meta: F.meta, et: F.et, orden: F.orden }; if (!X) return b;
  return { ...b, n: X.r, bu: X.busca, esc: X.esc, ya: Object.keys(X.en), mio: X.en, ab: X.abiertos, q: X.quedan, ha: X.hallados, lug: F.lug, sal: F.et === 'fin' ? X.salvados : null };
}
async function juegaEscon(F, r) {
  const X = F.X = new Escondite(F.js, F.meta); F.pts = X.pts; window.JGX = X; const fase = (et, s) => { F.et = et; F.lt = s; S.lim = s ? ahora() + s * 1000 * lento : 0; cambio(); };
  for (;;) {
    const g = F.js.filter((i) => !faltan(i)); if (!quedan(F).length) return null; if (g.length < 2) return mejor(F)[0]; X.nueva(g); F.lug = null; F.ve = 0; F.pide = null; S.f = 'escon'; son.zas(); fase('lista', 0); await pausa(2600, r);
    son.listo(); fase('esconde', 20); for (const i of X.esc) if (J(i).bot) setTimeout(() => { const lb = Object.keys(LUGARES); if (S.F === F && F.et === 'esconde' && X.esconde(i, lb[Math.floor(Math.random() * lb.length)])) cambio(); }, (1200 + Math.random() * 3500) * lento); await espera(() => X.esc.every((i) => X.en[i] || faltan(i)), 20000, r); X.completa(); await pausa(500, r);
    while (!X.acabo()) {
      F.lug = null; F.ve = 0; F.pide = null; fase('busca', 20); if (J(X.busca)?.bot) setTimeout(() => { const q = X.libres(); if (S.F === F && F.et === 'busca') F.pide = q[Math.floor(Math.random() * q.length)]; }, (1800 + Math.random() * 1600) * lento); await espera(() => F.pide || faltan(X.busca), 20000, r); const lb = X.libres(), l = F.pide || lb[Math.floor(Math.random() * lb.length)];
      F.lug = l; son.zas(); fase('abre', 0); await pausa(700, r); for (let k = 0; k < 2; k++) { son.latido(); await pausa(750, r); }
      F.h = X.abre(l); F.ve = 1; if (F.h.length) { son.bien(); son.toca('gol', .35); } else son.tono([[300, .2, 0], [220, .35, .2]], 'triangle', .25); cambio(); await pausa(F.h.length ? 3000 : 2100, r);
    }
    X.cierra(); F.lug = null; F.ve = 0; if (X.salvados.length) son.fanfarria(); else son.toca('uy', .7); fase('fin', 0); await pausa(4800, r); const w = X.gana(); if (w) return w;
  }
}
/** Mueve el mapa para que un lugar quede en grande, sin enseñar las orillas */
const acerca = (l) => { const p = LUGARES[l], k = 2.35, x = Math.min(0, Math.max(160 - 160 * k, 80 - p.x * k)), y = Math.min(0, Math.max(90 - 90 * k, 44 - p.y * k)); return { k, x, y, px: x + p.x * k, py: y + p.y * k }; };
const esconHtml = () => `<div class="emar"><div class="emapa"></div></div><div class="epines"></div><div class="ecab"></div><div class="etxt"></div><div class="ehay"></div><div class="egen"></div>`;
function esconViva() {
  const F = S.F, X = F.X, m = $('.emapa'); if (!X || !m) return; const z = F.et === 'abre' ? acerca(F.lug) : null, n = (i) => esc(J(i)?.n || ''), bu = X.busca, fi = F.et === 'fin'; m.style.transform = z ? `translate(${z.x}rem,${z.y}rem) scale(${z.k})` : ''; $('.epines').classList.toggle('va', !!z);
  pinta($('.epines'), z ? '' : Object.entries(LUGARES).map(([l, p]) => { const a = X.abiertos.includes(l), q = fi ? X.salvados.filter((i) => X.en[i] === l) : [], h = X.hallados.filter((i) => X.en[i] === l); return `<div class="${a ? 'ab' : ''} ${q.length ? 'sa' : ''}" style="left:${p.x}rem;top:${p.y}rem">${q.length || (h.length && F.et !== 'lista') ? `<p>${(q.length ? q : h).map((i) => `<img src="${cara(J(i), q.length ? 'alegre' : 'triste')}" alt="">`).join('')}</p>` : ''}<b>${a ? ICO_X : ''}${p.n}</b></div>`; }).join(''));
  pinta($('.ecab'), `<div class="ern">Ronda ${X.r}</div>${['busca', 'abre'].includes(F.et) ? `<div class="eop">${Array.from({ length: X.quedan + X.abiertos.length }, (_, k) => `<img class="${k < X.quedan ? '' : 'no'}" src="h/1f50e.webp" alt="">`).join('')}</div>` : ''}${S.lim ? '<div id="reloj"></div>' : ''}`);
  let t = ''; if (F.et === 'esconde') t = `<h2>¡Escóndanse!</h2><p>Escojan su lugar en el celular. Busca <b>${n(bu)}</b></p>`; else if (F.et === 'busca') t = `<h2>¿Dónde buscas, ${n(bu)}?</h2><p>${X.quedan === 1 ? 'Te queda 1 oportunidad' : `Te quedan ${X.quedan} oportunidades`}</p>`; else if (fi) t = `<h2>${X.salvados.length ? `¡Se ${X.salvados.length === 1 ? 'salvó' : 'salvaron'} ${X.salvados.map(n).join(', ').replace(/, ([^,]*)$/, ' y $1')}!` : `¡${n(bu)} encontró a todos!`}</h2>`;
  pinta($('.etxt'), t);
  pinta($('.ehay'), F.et === 'lista' ? `<div class="ebu"><img src="${img(J(bu))}" alt=""><h2>Busca ${n(bu)}</h2></div>` : z ? (F.ve ? `<div class="eha" style="left:${Math.min(125, Math.max(35, z.px))}rem;top:${z.py}rem">${F.h.map((i) => `<div><img src="${img(J(i), 't')}" alt=""><b>${n(i)}</b></div>`).join('') || ''}</div><h2 class="${F.h.length ? 'bi' : ''}">${F.h.length ? '¡Te encontré!' : 'No hay nadie'}</h2>` : `<h2 class="pre">¿Hay alguien en ${LUGARES[F.lug].en}?</h2>`) : '');
  pinta($('.egen'), F.js.filter((i) => J(i)).map((i) => { const jug = i === bu || X.esc.includes(i), su = fi ? X.sumas[i] : 0, e = i === bu ? 'Busca' : F.et === 'esconde' ? (X.en[i] ? 'Listo' : '') : X.hallados.includes(i) ? 'Encontrado' : ''; return `<div class="${i === bu ? 'bu' : ''} ${jug ? '' : 'mu'} ${X.hallados.includes(i) ? 'ha' : ''}"><img src="${cara(J(i), X.hallados.includes(i) ? 'triste' : su ? 'alegre' : 'neutral')}" alt=""><b>${n(i)}</b><strong>${F.pts[i]}</strong>${su ? `<u>+${su}</u>` : ''}${e ? `<em>${e}</em>` : ''}</div>`; }).join(''));
}
const ICO_X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20" stroke="currentColor" stroke-width="5" fill="none"/></svg>';
/* ---------- impostor ---------- */
const hi = (i) => `h/${i}.webp`;
const quien = (i) => S.F.bots?.[i] || { n: J(i)?.n || '', im: cara(J(i), 'neutral') }, votantes = () => S.F.C.humanos().filter((i) => !faltan(i));
function casaPublico(F) {
  const C = F.C, b = { mo: 'casa', js: F.js, pts: {}, meta: 0, bots: F.bots, et: F.et }; if (!C) return b; const pr = {};
  const lib = !['pide', 'turno', 'revela'].includes(F.et); for (const i of C.gente) { const im = C.esImp(i), m = C.mision, dos = C.imps.length > 1; pr[i] = { rol: im ? 1 : 0, dos: dos ? 1 : 0, otro: im && C.conocen ? C.imps.filter((x) => x !== i) : null, mis: m?.i === i ? [m.t, m.x] : null, bl: lib ? C.blancos(i) : [], se: im ? C.semillas : 0, ol: C.olio[i] || null, q: C.quedan[i], bu: im && !C.conocen && dos ? (C.busco[i] || 0) : null, chat: im && C.conocen && dos ? C.chat.slice(-14) : null }; }
  return { ...b, r: C.r, vida: C.vida, viv: C.vivos, at: C.at || [], pide: C.pide, k: F.k, tu: F.tu, in: F.in, ini: F.ini ? 1 : 0, res: F.res ?? null, sale: C.sale || {}, sal: Object.keys(C.salta || {}), chicos: C.chicos ? 1 : 0, qui: Object.keys(C.quiere || {}), vot: Object.keys(C.voto || {}), pr, fin: F.et === 'final' ? { g: C.fin, imps: C.imps } : null };
}
function casaAccion(i, v) {
  const F = S.F, C = F.C; if (!C.gente.includes(i)) return; const vivo = C.vivos.includes(i);
  if (v.q === 'chat') { const t = String(v.t || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 70); if (t && C.esImp(i) && C.conocen && C.imps.length > 1) { C.chat.push({ i, t }); if (C.chat.length > 60) C.chat.shift(); avisa(); } return; }
  if (!vivo || v.r !== C.r) return;
  if (v.q === 'ini' && F.et === 'turno' && F.tu === i && v.k === F.k) { if (!F.ini) { F.ini = 1; son.listo(); cambio(); } }
  else if (v.q === 'res' && F.et === 'turno' && F.tu === i && v.k === F.k && F.dado === null) F.dado = !!v.ok;
  else if (v.q === 'salta' && F.et === 'habla') { C.salta[i] = 1; son.boton(); cambio(); }
  else if (v.q === 'sino' && F.et === 'quieren' && C.quiere[i] === undefined) { C.quiere[i] = v.x ? 1 : 0; son.boton(); cambio(); }
  else if (v.q === 'voto' && F.et === 'vota') { if (C.vota(i, v.x)) { son.boton(); cambio(); } }
  else if (v.q === 'oler') { if (C.oler(i)) avisa(); }
  else if (v.q === 'sem' && !['pide', 'turno', 'revela'].includes(F.et)) { if (C.siembra(i, v.x)) avisa(); }
  else if (v.q === 'busca') { C.busca(i, v.x); avisa(); }
}
const precargaCasa = () => Promise.all([precargaRetos(), ...Object.values(RETOS).map((x) => foto(hi(x.ico))), ...['asco', 'susto'].map((x) => foto(hi('h-' + x))), foto('h/cuarto.webp'), foto(hi('2764')), foto(hi('1f494'))]);
async function impostor(l, r) {
  for (;;) {
    const [g, bots] = mesaBots(l, 'casa');
    const F = S.F = { modo: 'casa', js: g, pts: {}, meta: 0, bots, et: '', msg: {}, mal: {}, tq: {}, cara: 'feliz' }; S.listos = {}; S.g = null; S.f = 'intro'; S.lim = ahora() + 30000 * lento; E.quitar(); E.b.visible = false; E.limpiarConfeti(); E.oculto = true; son.musica('casa'); son.gente(0); son.zas(); cambio();
    await espera(() => g.every((i) => S.listos[i] || !on(J(i)) || J(i).fuera), 30000, r); await Promise.race([precargaCasa(), pausa(9000, r)]); await pausa(300, r);
    const C = F.C = new Casa(g, Object.keys(bots)); window.JGC = C; S.f = 'casa'; F.et = 'papel'; S.lim = ahora() + 9000 * lento; F.lt = 9; cambio(); son.tono([[262, .3, 0], [311, .3, .3], [370, .6, .6]], 'triangle', .2); await pausa(9000, r);
    const falta = () => { for (const i of C.humanos()) if (faltan(i)) C.saca(i); return C.fin || !votantes().length; }, fase = (et, s) => { F.et = et; F.lt = s; S.lim = s ? ahora() + s * 1000 * lento : 0; cambio(); };
    while (!C.fin) {
      if (falta()) break; C.nueva(); Object.assign(F, { jui: null, nota: null, huele: null, v0: null, tu: null, k: null, res: null, cara: C.pide === 'dormir' ? 'neutral' : 'triste' }); son.zas(); fase('pide', 0); await pausa(3600, r);
      for (const [n, i] of C.at.entries()) {
        for (let k = 0; k < 2; k++) {
          if (falta()) break; if (!C.vivos.includes(i)) { C.sale[i] = 'bien'; break; } const bot = !C.gente.includes(i); Object.assign(F, { tu: i, in: k, ini: 0, res: null, dado: null, buf: [], k: `${C.r}.${n}.${k}` }); son.zas(); fase('turno', 0); await pausa(700, r);
          if (bot) await jugarBot(F, C, i, r); else { await espera(() => F.ini || faltan(i), 9000, r); if (!F.ini) { F.ini = 1; cambio(); } await espera(() => F.dado !== null || faltan(i), 36000, r); await pausa(250, r); }
          const ok = faltan2(i) ? true : !!F.dado; const u = F.buf.at(-1); if (u) F.buf.push([ahora(), { ...u[1], fin: ok }]); F.res = ok ? 1 : 0; F.v = 1; const otra = C.intento(i, ok); if (ok) son.bien(); else son.mal(); cambio(); await pausa(1900, r); if (!otra) break;
        }
        if (C.fin) break;
      }
      if (C.fin || falta()) break; const malos = C.resuelve(); F.tu = null; F.k = null; F.cara = C.dano ? 'triste' : 'feliz'; if (C.dano) son.latido(); else son.bien(); F.nota = C.dano ? `Perdieron el juego. El hámster pierde ${C.dano === 1 ? 'un corazón' : C.dano + ' corazones'}` : '¡Ganaron el juego!'; if (C.cumplio) F.nota += '. Alguien cumplió una misión secreta'; fase('revela', 0); await pausa(C.cumplio ? 3600 : 2700, r); if (C.fin) break; F.nota = null;
      fase('quieren', 12); await espera(() => votantes().every((i) => C.quiere[i] !== undefined) || falta(), 12000, r); if (C.fin) break; await pausa(400, r); const vv = votantes(); const sos = C.sospechan(); F.dis = sos === undefined ? C.discuten(vv) : !!sos;
      if (F.dis) {
        C.daMision(vv); if (g.length > 1) { fase('habla', 60); son.toca('silbato', .3); await espera(() => { const q = votantes(); return q.filter((i) => C.salta[i]).length > q.length / 2 || falta(); }, 60000, r); if (C.fin) break; } son.zas(); if (!sos) { fase('vota', 35); await espera(() => votantes().every((i) => C.voto[i] !== undefined) || falta(), 35000, r); } if (C.fin) break; await pausa(500, r);
        const de = votantes(), a = C.juicio(de, sos); F.votos = sos ? C.bots.filter((i) => i !== sos && (C.vivos.includes(i))).map((i) => [i, sos]) : de.map((i) => [i, C.voto[i] ?? null]); F.jui = a.map((x) => ({ ...x, v: 0 })); fase('juicio', 0); await pausa(2400, r);
        for (const x of F.jui) { x.v = 1; F.cara = x.imp ? 'feliz' : 'triste'; if (x.imp) { son.fanfarria(); son.toca('gol', .6); } else { son.mal(); son.latido(); } cambio(); await pausa(3000, r); }
        F.jui.listo = 1; F.nota = [!a.length && 'No acusaron a nadie', C.cumplio && 'Alguien cumplió una misión secreta'].filter(Boolean).join('. ') || null; if (C.cumplio) son.bien(); cambio(); if (F.nota) await pausa(2400, r); F.nota = null; if (C.fin) break;
      } else { fase('sigue', 0); await pausa(1500, r); }
      const h = C.cierra(); if (h) { F.huele = h; F.cara = 'asco'; son.apesta(); fase('huele', 0); await pausa(4200, r); }
    }
    if (!votantes().length && !C.fin) return S.R ? null : alMenu(); C.fin ||= 'cui'; premia(C.gente.filter((i) => C.esImp(i) === (C.fin === 'imp'))); F.cara = C.fin === 'cui' ? 'feliz' : 'triste'; F.et = 'final'; F.nota = null; S.f = 'final'; S.lim = 0; if (C.fin === 'cui') { son.fanfarria(); son.toca('gol', .7); } else { son.mal(); son.toca('uy', .8); } son.musica('menu'); cambio(); await pausa(1500, r);
    if (S.R) { await pausa(7000, r); return C.todos.filter((i) => C.esImp(i) === (C.fin === 'imp')); }
    pedido = null; await espera(() => pedido, 6e8, r); son.boton(); if (pedido !== 'rev') return alMenu(); l = vivos().filter((i) => on(J(i))); if (!l.length) return alMenu();
  }
}
const faltan2 = (i) => S.F.C.gente.includes(i) && faltan(i);
/** Un animal de relleno juega aquí mismo */
async function jugarBot(F, C, i, r) {
  await pausa(1300, r); const j = new Reto(C.pide, (C.r - 1) / (RONDAS - 1)), p = new Piloto(j, C.quiereBot(i)); F.ini = 1; cambio(); let a = ahora(); await espera(() => { const n = ahora(); let d = Math.min(1, (n - a) / 1000 / lento); a = n; for (; d > 0; d -= .016) { p.paso(Math.min(.016, d)); j.paso(Math.min(.016, d)); } F.buf = [[n, structuredClone(j.s)]]; return j.s.fin !== null; }, 40000, r); F.dado = j.s.fin === true;
}
/** Dibuja en la laptop lo que está haciendo quien tiene el turno */
function pintaReto(t) {
  requestAnimationFrame(pintaReto); const F = S.F; if (S.f !== 'casa' || F?.et !== 'turno') return; const c = $('#lreto'); if (!c) return; const w = Math.round(c.clientWidth * Math.min(2, devicePixelRatio || 1)); if (w && c.width !== w) { c.width = w; c.height = Math.round(w * 1.1); } const b = F.buf; if (!b?.length) return;
  const q = ahora() - 130; let k = b.length - 1; while (k > 0 && b[k][0] > q) k--; const A = b[k], B = b[k + 1]; dibujaReto(c.getContext('2d'), F.C.pide, B ? mezcla(A[1], B[1], Math.max(0, Math.min(1, (q - A[0]) / (B[0] - A[0] || 1)))) : A[1], t / 1000);
}
requestAnimationFrame(pintaReto);
function casaHtml() {
  const F = S.F, C = F.C, b = `<div class="cuarto"></div>`; if (!C) return b; if (F.et === 'final') return `${b}${finalCasa(F, C)}`;
  return `${b}<div class="hmo"></div><div class="hcab"><div class="hro"></div><div class="hvi"></div></div><div class="hpide"></div><div class="htur"></div><canvas id="lreto" width="600" height="660"></canvas><div class="htxt"></div><div class="hgen"></div>`;
}
const gorra = (i) => { const q = quien(i); return `<img src="${q.im}" alt=""><b>${esc(q.n)}</b>`; };
function finalCasa(F, C) {
  const h = C.hist.map((x) => `<li><em>${x.r}</em><img src="${hi(RETOS[x.p].ico)}" alt="">${x.q.map((q) => `<span class="${q.m ? 'ma' : ''}">${esc(quien(q.i).n)}</span>`).join('')}${x.a?.length ? x.a.map((a) => `<small class="${a.imp ? 'si' : ''}">Acusaron a ${esc(quien(a.x).n)}</small>`).join('') : ''}${x.s ? `<small>${esc(quien(x.s).n)} apestó</small>` : ''}</li>`).join('');
  return `<div class="hmo fin"><img src="${hi('h-' + (C.fin === 'cui' ? 'feliz' : 'triste'))}" alt=""></div><h2 class="ganador hfin">${C.fin === 'cui' ? '¡Salvaron al hámster!' : 'El hámster se escapó'}</h2><div class="hera"><span>${C.imps.length > 1 ? 'Los impostores eran' : 'El impostor era'}</span>${C.imps.map((i) => `<div>${gorra(i)}</div>`).join('')}</div><ol class="hhis">${h}</ol>${S.R ? '' : `<div class="bts">${btn('fin', 'Revancha', 'oro', 'rev')}${btn('fin', 'Menú', '', 'menu')}</div>`}`;
}
function casaViva() {
  const F = S.F, C = F.C, m = $('.hmo'); if (!C || !m || F.et === 'final') return; const vis = C.vida, tur = F.et === 'turno';
  document.body.classList.toggle('enreto', tur); pinta(m, `<img class="c-${F.cara}" src="${hi('h-' + F.cara)}" alt="">`); pinta($('.hro'), F.et === 'papel' ? '' : `Ronda ${C.r} <small>de ${RONDAS}</small>`); pinta($('.hvi'), Array.from({ length: VIDA }, (_, k) => `<img class="${k < vis ? '' : 'no'}" src="${hi(k < vis ? '2764' : '1f494')}" alt="">`).join(''));
  pinta($('.hpide'), F.et === 'pide' ? `<img src="${hi(RETOS[C.pide].ico)}" alt=""><b>${RETOS[C.pide].t}</b>` : '');
  pinta($('.htur'), tur ? `<h2>Turno de ${esc(quien(F.tu).n)}</h2><p>${RETOS[C.pide].n}</p>${F.res === null ? (F.in ? '<p class="ult">Último intento</p>' : '') : ''}` : '');
  const nom = (l) => l.map((i) => `<b>${esc(quien(i).n)}</b>`).join(', ').replace(/, ([^,]*)$/, ' y $1'); let t = ''; const w = F.jui?.filter((x) => x.v).at(-1);
  if (F.et === 'papel') t = '<h2>Mira tu celular en secreto</h2><p>Ahí dice si eres cuidador o impostor</p>'; else if (F.et === 'pide') t = `<h2>${RETOS[C.pide].n}</h2><p>Van uno por uno: ${nom(C.at)}</p>`; else if (tur) t = F.res === null ? (F.ini ? '' : `<p>${C.gente.includes(F.tu) ? 'Toca Empezar en tu celular' : 'Se prepara'}</p>`) : `<h2 class="${F.res ? 'bi' : 'ma'}">${F.res ? '¡Lo logró!' : F.in ? 'Falló otra vez' : 'Falló. Le queda un intento'}</h2>`; else if (F.et === 'revela') t = `<h2 class="${C.dano ? 'ma' : 'bi'}">${F.nota || ''}</h2>`; else if (F.et === 'quieren') t = `<h2>¿Quieren discutir?</h2><p>${C.ultimas?.malos.length ? `Fallaron dos veces: ${nom(C.ultimas.malos)}` : 'Voten sí o no en su celular'}</p>`;
  else if (F.et === 'habla') t = `<h2>¡Discutan!</h2><p>${C.ultimas?.malos.length ? `Fallaron dos veces: ${nom(C.ultimas.malos)}. ` : ''}Para votar ya, toquen Saltar</p>`; else if (F.et === 'vota') t = `<h2>¡Voten!</h2><p>${C.chicos ? 'Pueden acusar a alguien o a nadie' : '¿Quién es el impostor?'}</p>`; else if (F.et === 'juicio') t = F.nota ? `<h2>${F.nota}</h2>` : w ? `<h2 class="${w.imp ? 'bi' : 'ma'}">${esc(quien(w.x).n)} ${w.imp ? 'era impostor' : 'es inocente'}</h2>${w.imp ? '' : '<p>El hámster pierde un corazón</p>'}` : F.jui?.length ? `<h2>${C.chicos ? F.jui.map((x) => `${esc(quien(x.de).n)} acusa a ${esc(quien(x.x).n)}`).join('<br>') : `Acusan a ${esc(quien(F.jui[0].x).n)}`}</h2>` : '<h2>A ver los votos</h2>'; else if (F.et === 'sigue') t = '<h2>No quieren discutir</h2>'; else if (F.et === 'huele') t = `<h2 class="ma">¡${esc(quien(F.huele).n)} apesta!</h2><p>Tenía una semilla podrida en la mochila. Queda fuera</p>`;
  pinta($('.htxt'), t + (S.lim ? '<div id="reloj"></div>' : '')); const vt = Object.fromEntries((F.et === 'juicio' && F.votos) || []);
  pinta($('.hgen'), C.todos.map((i) => { const viv = C.vivos.includes(i), des = C.descubiertos.includes(i), at = viv && ['pide', 'turno', 'revela', 'quieren', 'habla', 'vota'].includes(F.et) && C.at?.includes(i), sa = at && F.et !== 'pide' && C.sale[i], li = viv && C.gente.includes(i) && ((F.et === 'habla' && C.salta[i]) || (F.et === 'quieren' && C.quiere[i] !== undefined) || (F.et === 'vota' && C.voto[i] !== undefined)), x = vt[i], n = F.et === 'juicio' ? F.votos.filter((q) => q[1] === i).length : 0; return `<div class="${viv ? '' : 'mu'} ${at ? 'at' : ''} ${tur && F.tu === i ? 'tu' : ''} ${sa === 'mal' ? 'fa' : ''} ${n ? 'co' : ''} ${F.huele === i ? 'ap' : ''}">${gorra(i)}${des ? '<em class="im">Impostor</em>' : !viv ? '<em>Fuera</em>' : li ? `<em class="li">${F.et === 'habla' ? 'Saltar' : 'Listo'}</em>` : sa ? `<em class="${sa === 'mal' ? 'im' : 'li'}">${sa === 'mal' ? 'Falló' : 'Lo logró'}</em>` : ''}${n ? `<strong>${n}</strong>` : ''}${x !== undefined && x !== null && !C.chicos ? `<small>${x === 'nadie' ? 'Nadie' : `Votó: ${esc(quien(x).n)}`}</small>` : ''}</div>`; }).join(''));
}
async function podio(F, w, r) {
  premia(F.eqg || [w]); const o = [w, ...(F.rank || mejor(F)).filter((i) => i !== w)].filter((i) => J(i)); F.orden = o; S.g = w; S.f = 'podio'; S.lim = 0; cierraGarra(); const c = J(w), t = o.slice(0, 3); E.letrero(`${pais(c.c).n} gana`); E.vitrina(t.map(J), 0); [[-1.1, 5.4], [-4, 4.2], [1.7, 4.2]].forEach(([x, z], i) => E.actores[i]?.g.position.set(x, 0, z)); E.actores.forEach((a, i) => { a.g.rotation.y = 0; if (i) { a.clip('idle'); a.cara('neutral'); } }); E.camara([-.8, 1.7, 13.6], [0, 1.9, 4.5], 0, 36); E.camara([.6, 2.1, 12.8], [0, 1.9, 4.5], 7, 36); E.humor = 1; E.lanzarConfeti({ x: 0, y: 0, z: 4 }, 1, [...pais(c.c).c, '#ffc928', '#ffffff']); son.fanfarria(); son.toca('gol', .6); son.musica('menu'); cambio(); await pausa(1200, r);
}
const tablero = (F) => `<div class="puntos p${F.js.length}">${F.js.map((i, k) => { const j = J(i), c = F.modo === 'garra' ? COLORES[k][1] : pais(j.c).c[0]; return `<div class="pt ${on(j) && !j.fuera ? '' : 'off'} ${F.gan?.i === i ? 'gana' : ''} ${F.mal[i] && F.et === 'juega' ? 'mal' : ''}" style="--c:${c}"><img src="${cara(j, F.gan?.i === i ? 'alegre' : 'neutral')}" alt=""><b>${esc(j.n)}</b><div>${Array.from({ length: F.meta }, (_, q) => `<i class="${q < F.pts[i] ? 'g' : ''}">${F.pre?.[i][q] ? `<img src="p/${F.pre[i][q]}-m.webp" alt="">` : ''}</i>`).join('')}</div></div>`; }).join('')}</div>`;
const REGLAS = { garra: ['Desliza el dedo para mover tu garra y toca Bajar.', 'Agarra solo peluches con el borde de tu color. Si no quedas bien al centro, se caen.', 'Gana el primero con 3.'], pista: ['Aquí sale una pista. En tu celular salen 12 animales.', 'Toca uno que cumpla la pista antes que los demás. Si fallas, esperas 2 segundos.', 'Gana el primero con 5.'], campana: ['En tu turno tiras una carta. Tapa la que tenías antes.', 'Si en la mesa se ven exactamente 5 de una fruta, toca la campana. El primero se lleva todo.', 'Si tocas y no había 5, das una carta a cada quien. Sin cartas quedas fuera.'], abuela: ['Todos son nietos y ayudan en la casa. Hagan sus tareas en el celular.', 'Uno es el travieso y hace travesuras a escondidas. Si ves una, ¡grítale a la abuela!', 'Voten a quién castigar. Ganan los nietos si acaban las tareas o descubren al travieso.'], bolas: ['Dos equipos dentro de bolas gigantes. Uno ataca 60 segundos, el otro defiende, y luego cambian.', 'Para meter puntos, entra justo al centro de un círculo. No puedes repetir el mismo dos veces seguidas.', 'Si defiendes, empújalos. Usa Embestir para pegar más fuerte y agarra las cajitas sorpresa.'], canasta: ['Dos equipos. Uno ataca 60 segundos, el otro defiende, y luego cambian.', 'Agarra una pelota en la orilla y llévala a un bote. El del centro vale 3 y los demás 1. En el círculo de las pelotas no te pueden taclear.', 'Si defiendes, embístelos para que la suelten. Si atacas, puedes pasarla a tu equipo.'], noche: ['Está oscuro y solo se ve lo que alumbran las linternas. Roba la bandera del otro equipo y llévala a tu base.', 'Avienta pintura. Al que le pegues suelta la bandera y regresa a su base.', 'Apaga tu linterna para que no te vean y guíate con el mapita de tu celular. Gana quien tenga más banderas en 3 minutos.'], luz: ['Uno es el semáforo y decide cuándo voltear. Los demás agitan su celular para correr.', 'En la roja no te muevas. Si te ven, regresas al principio.', 'En los charcos cuesta frenar y en las cajitas hay premios. Gana el primero que cruce.'], gorra: ['La gorra va pasando en la rueda. Cuando te toca, sale puesta en tu personaje.', 'Haz un retito rápido en tu celular y toca Pasar.', 'Truena por sorpresa. Si la traes tú, quedas fuera. Gana el último que quede.'], pollos: ['Acércate a un pollito y te sigue. Llévalo al corral de en medio.', 'Uno es el Espantapollos. Si te toca, tus pollitos salen corriendo.', 'Si meten a todos en 2 minutos, ganan los niños. Si no, gana el Espantapollos.'], torre: ['Entre todos arman una sola torre, por turnos.', 'En tu turno mueves el animal con tu celular y lo sueltas. Tienes 15 segundos.', 'Si se cae algún animal en tu turno, quedas fuera. Gana el último que quede.'], mano: ['A uno le sale una palabra en su celular y la dibuja en el aire, frente a la cámara.', 'Con la mano bien abierta pintas y con el dedo índice borras. Cierra la mano para moverte sin pintar.', 'Los demás escriben qué es. El que le atina gana 1 punto y el que dibujó también. Gana quien llegue a 5.'], gara: ['Uno adivina. A los demás les sale la misma palabra y la dibujan rapidísimo.', 'Los dibujos caen en la pizza en el orden en que acaban. Se voltean uno por uno y hay una oportunidad con cada uno.', 'Si le atina al primero gana 5 puntos, luego 4, 3… El dueño de ese dibujo gana 5.'], laber: ['Pon tu celular acostado: de un lado el joystick y del otro los botones.', 'Agarra las cajitas sorpresa. Cada una trae un poder.', 'Son 3 carreras. Mientras mejor lugar, más puntos.'], dibuja: ['A uno le sale una palabra secreta y tiene 15 segundos para dibujarla.', 'Los demás escriben qué es en su celular. El primero que le atina gana 1 punto.', 'El que dibujó también gana 1. Gana quien llegue a 6.'], esquiva: ['Ponte frente a la cámara: tu personaje copia tus movimientos.', 'Esquiva los pasteles. Agáchate con el palo de arriba y salta el de abajo.', 'Los demás avientan pasteles desde su celular. Si te atinan, ganan 5 puntos.'], globo: ['Tienen 1 minuto. El equipo que haga más globos gana.', 'Uno infla tocando muy rápido y el otro amarra. Luego cambian.', 'Amárrenlo cuando pase la rayita. Si se pasan, ¡truena!'], escon: ['Uno busca y los demás escogen dónde esconderse en su celular.', 'El que busca tiene pocas oportunidades y gana 1 punto por cada encontrado.', 'Si no te encuentran ganas 2 puntos. Gana quien llegue a 10.'], casa: ['Cuiden al hámster con un juego distinto en cada ronda. Van uno por uno.', 'Cada quien puede fallar una vez. Si falla dos, se pierde un corazón.', 'El impostor falla a propósito. ¡Descúbranlo!'] };
function fiestaHtml() {
  const F = S.F; if (S.f === 'intro') return `<h2 class="ganador intro">${NOMBRE[F.modo]}</h2><ol class="pasos">${REGLAS[F.modo].map((x) => `<li>${x}</li>`).join('')}</ol><div class="listos">${F.js.map((i, k) => `<div class="${S.listos[i] ? 'si' : ''}" style="--c:${F.modo === 'garra' ? COLORES[k][1] : pais(J(i).c).c[0]}"><img src="${cara(J(i), S.listos[i] ? 'alegre' : 'neutral')}" alt=""><b>${esc(J(i).n)}</b><span>${S.listos[i] ? 'Listo' : 'Toca Listo'}</span></div>`).join('')}</div>`;
  if (F.modo === 'abuela' && (S.f === 'abuela' || S.f === 'final')) return abuHtml();
  if (S.f === 'casa' || S.f === 'final') return casaHtml();
  if (S.f === 'luz') return luzHtml(); if (S.f === 'gorra') return gorraHtml(); if (S.f === 'pollos') return polloHtml(); if (S.f === 'noche') return nocheHtml(); if (S.f === 'glad') return gladHtml(); if (S.f === 'torre') return torreHtml(); if (S.f === 'mano') return manoHtml(); if (S.f === 'gara') return garaHtml(); if (S.f === 'laber') return labeHtml(); if (S.f === 'dibuja') return dibuHtml();
  if (S.f === 'esquiva') return esqHtml();
  if (S.f === 'globo') return globoHtml();
  if (S.f === 'escon') return esconHtml();
  if (S.f === 'campana') return mesaBase(F);
  if (S.f === 'garra') return tablero(F) + (S.lim ? '' : '<p class="reglas des">Empate. El siguiente peluche gana</p>');
  if (S.f === 'pista') { const g = F.gan; return `${tablero(F)}${F.et === 'lista' ? `<div class="ronda1">Ronda ${F.n}</div>` : F.et === 'juega' ? `<div id="reloj"></div><div class="pista"><span>${esc(F.txt)}</span></div><p class="reglas">Toca el animal en tu celular</p>` : `<div class="pista arriba"><span>${esc(F.txt)}</span></div><div class="retrato"><img src="p/${g ? g.a : F.si[0]}.webp" alt=""></div><div class="hallado"><b>${ANIMALES[g ? g.a : F.si[0]]}</b><span>${g ? `Punto para ${esc(J(g.i).n)}` : 'Se acabó el tiempo'}</span></div>`}`; }
  return `<h2 class="ganador" style="--c:${pais(J(S.g).c).c[0]}">${F.eqg?.length > 1 ? `¡Ganan ${F.eqg.map((i) => esc(quien(i).n)).join(' y ')}!` : `¡Gana ${esc(J(S.g).n)}!`}</h2><ol class="lugares">${F.orden.filter((i) => J(i)).map((i) => `<li><b>${esc(J(i).n)}</b><span>${F.pts[i]}</span></li>`).join('')}</ol>${S.R ? '' : `<div class="bts">${btn('fin', 'Revancha', 'oro', 'rev')}${btn('fin', 'Menú', '', 'menu')}</div>`}`;
}
function gran(t, c = '') { const e = $('#gran'); e.className = c; e.innerHTML = t ? `<span>${t}</span>` : ''; }

/* ---------- pantalla ---------- */
const ficha = (j, extra = '') => `<div class="ficha ${on(j) ? '' : 'off'} ${extra}" style="--c:${pais(j.c).c[0]};--d:${pais(j.c).c[1]}"><img src="${img(j)}" alt=""><b>${esc(j.n)}</b>${bandera(j.c)}${on(j) ? '' : '<small>Sin conexión</small>'}</div>`;
const tarja = (chica) => `<div class="qr ${chica ? 'chica' : ''}"><div class="qrc">${S.qr || ''}</div><div>${chica ? 'Escanea para entrar' : `<strong>Escanea para entrar</strong><span>o abre ${esc(enlace.replace(/^https?:\/\//, '').replace(/\/$/, ''))}<br>con el código <em>${S.cod}</em></span>`}</div></div>`;
function marcador(m) {
  const eq = (l) => { const j = J(m[l]), n = Math.max(m.tiros, m.r[l].length + (muerteSubita(m) ? 1 : 0)), ini = Math.max(0, Math.max(m.r.a.length, m.r.b.length) - m.tiros + (muerteSubita(m) ? 1 : 0)), p = []; for (let i = ini; i < ini + m.tiros; i++) { const x = m.r[l][i]; p.push(`<i class="${x === true ? 'g' : x === false ? 'x' : i === m.r[l].length && m.turno === l && S.f === 'turno' ? 'ya' : ''}">${x === true ? ICO.gol : x === false ? ICO.no : ''}</i>`); } return `<div class="eq ${l}" style="--c:${pais(j.c).c[0]}">${bandera(j.c)}<div><b>${esc(j.n)}</b><div class="tiros">${p.join('')}</div></div><strong>${goles(m, l)}</strong></div>`; };
  return `<div class="marca">${eq('a')}${eq('b')}</div>`;
}
function llave(T) {
  const n = T.rondas[0].length, act = siguiente(T), sl = (id, x, r, k) => { const j = id && J(id); return `<div class="lj ${x.g && x.g !== id ? 'pierde' : ''} ${x.g && x.g === id ? 'gana' : ''}" ${j ? `style="--c:${pais(j.c).c[0]}"` : ''}>${j ? `<img src="${img(j)}" alt=""><b>${esc(j.n)}</b>${bandera(j.c)}` : r === 0 && !id ? '<b class="vac">Pase directo</b>' : '<b class="vac">Por definir</b>'}</div>`; };
  return `<div class="llave n${n}">${T.rondas.map((R, r) => `<div class="ronda"><h3>${nombreRonda(T, r)}</h3><div class="duelos">${R.map((x, k) => `<div class="duelo ${act && act.r === r && act.k === k ? 'ya' : ''}">${sl(x.a, x, r, k)}${sl(x.b, x, r, k)}</div>`).join('')}</div></div>`).join('')}</div>`;
}
const btn = (a, t, c = '', v = '') => `<button data-a="${a}" data-v="${v}" class="bt ${c}">${t}</button>`;
function dibuja() {
  if (!empezado) return; document.body.dataset.f = S.f; const l = vivos(), m = S.m; let h = '';
  if (S.f === 'sala') {
    const jefe = J(anfitrion()), lt = l.length > 0;
    h = `<h1 class="logo">Jueguitos</h1><button data-a="jugar" data-v="torneo" class="lado iz ${lt ? '' : 'no'}">${ICO.copa}<span>Torneo de penales</span><small>${l.length > 2 ? `${l.length} jugadores` : 'Con bots'}</small></button><button data-a="abre" data-v="1" class="carta penales gran ${l.length ? '' : 'no'}"><img class="g1" src="g/aqua.webp" alt=""><img class="g2" src="p/buho-m.webp" alt=""><img class="g3" src="p/panda-m.webp" alt=""><img class="g4" src="p/campana.webp" alt=""><img src="i/portada.webp" alt=""><span>Juegos</span></button><button data-a="jugar" data-v="rey" class="lado de ${lt ? '' : 'no'}"><img src="h/1f451.webp" alt=""><span>Rey de los Jueguitos</span><small>Torneo de juegos</small></button><p class="aviso">${jefe ? `<b>${esc(jefe.n)}</b> ${S.gano === jefe.id ? 'ganó y escoge el siguiente juego' : 'elige el juego en su celular'}` : 'Esperando al primer jugador'}</p><div class="base">${tarja()}<div class="fichas">${Array.from({ length: MAX }, (_, i) => (l[i] ? ficha(J(l[i]), l[i] === anfitrion() ? 'jefe' : '') : '<div class="ficha vacia"></div>')).join('')}</div></div>`;
    if (S.mj) h += `<div class="mju"><h2>Juegos</h2><div id="nbo"></div><button data-a="abre" data-v="0" class="bt mre">Regresar</button><div class="cua">${JUEGOS.map((x, k) => `<button data-a="jugar" data-v="${x.id}" class="${l.length >= x.min ? '' : 'no'}" style="background:${x.c};animation-delay:${k * .03}s"><img src="${x.im}" alt=""><span>${x.n}</span></button>`).join('')}</div></div>`;
  } else if (S.F && ['intro', 'garra', 'pista', 'campana', 'casa', 'escon', 'globo', 'esquiva', 'dibuja', 'abuela', 'laber', 'gara', 'mano', 'torre', 'glad', 'noche', 'pollos', 'gorra', 'luz', 'final', 'podio'].includes(S.f)) h = fiestaHtml();
  else if (S.R && ['cuantos', 'sorteo', 'tabla', 'rey'].includes(S.f)) h = reyHtml();
  else if (S.f === 'llave') { const s = S.prox; h = `<h2 class="tit">${S.nr}</h2><p class="sub">Siguen <b>${esc(J(s.a).n)}</b> y <b>${esc(J(s.b).n)}</b></p>${llave(S.T)}${tarja(1)}`; }
  else if (S.f === 'versus') { const c = (x, k) => `<div class="vs ${k}" style="--c:${pais(J(x).c).c[0]}"><b>${esc(J(x).n)}</b><span>${bandera(J(x).c)}${pais(J(x).c).n}</span><em class="${S.listos[k] ? 'si' : ''}">${S.listos[k] ? 'Listo' : 'Toca Listo en tu celular'}</em></div>`; h = `${S.T ? `<h2 class="tit chico">${S.nr}</h2>` : ''}${c(m.a, 'a')}<div class="contra">VS</div>${c(m.b, 'b')}<p class="reglas">Uno elige dónde tira y el otro dónde se lanza. Si eligen el mismo lugar, es atajada.</p>`; }
  else if (['turno', 'tiro', 'res'].includes(S.f)) {
    const t = m.turno, tira = S.f === 'res' ? S.u.t : m[t], at = S.f === 'res' ? S.u.d : m[otro(t)], lt = lado(tira), la = otro(lt), pr = Object.values(S.pron), g = pr.filter(Boolean).length; h = marcador(m);
    if (S.f === 'turno') h += `<div id="reloj"></div><div class="papeles"><div class="tira ${S.sel[lt] ? 'si' : ''}"><small>Tira</small><b>${esc(J(tira).n)}</b><span>${S.sel[lt] ? 'Listo' : 'Eligiendo'}</span></div><div class="ataja ${S.sel[la] ? 'si' : ''}"><small>Ataja</small><b>${esc(J(at).n)}</b><span>${S.sel[la] ? 'Listo' : 'Eligiendo'}</span></div></div>${pr.length ? `<p class="pron">El público: <b>${g}</b> ${g === 1 ? 'dice' : 'dicen'} gol, <b>${pr.length - g}</b> ${pr.length - g === 1 ? 'dice' : 'dicen'} atajada</p>` : ''}`;
  } else if (S.f === 'fin') { const w = J(S.g), ps = J(m.a === S.g ? m.b : m.a), lw = lado(S.g); h = `<h2 class="ganador" style="--c:${pais(w.c).c[0]}">¡Gana ${esc(w.n)}!</h2><div class="res">${S.wo ? `${esc(ps.n)} se fue` : `${goles(m, lw)} a ${goles(m, otro(lw))}`}</div>${S.T ? '<p class="reglas">Pasa a la siguiente ronda</p>' : `<div class="bts">${btn('fin', 'Revancha', 'oro', 'rev')}${S.haySig ? btn('fin', `Sigue ${esc(J(S.cola.find((i) => i !== ps.id))?.n || 'la reta')}`, 'rosa', 'sig') : ''}${btn('fin', 'Menú', '', 'menu')}</div>${tarja(1)}`}`; }
  else if (S.f === 'campeon') { const w = J(S.g); h = `<h2 class="ganador camp" style="--c:${pais(w.c).c[0]}">${esc(w.n)}<small>Campeón del torneo</small></h2><div class="bts">${btn('fin', 'Otro torneo', 'oro', 'rev')}${btn('fin', 'Menú', '', 'menu')}</div>`; }
  pinta($('#ui'), h); if ($('#nbo')) pinta($('#nbo'), eligeBots(S.cfg.bots ?? -1)); if (S.f === 'campana') mesaViva(); if (S.f === 'casa') casaViva(); if (S.f === 'escon') esconViva(); if (S.f === 'globo') globoViva(); if (S.f === 'esquiva') esqViva(); if (S.f === 'dibuja') dibuViva(); if (S.f === 'laber') labeViva(); if (S.f === 'gara') garaViva(); if (S.f === 'mano') manoViva(); if (S.f === 'torre') torreViva(); if (S.f === 'glad') gladViva(); if (S.f === 'noche') nocheViva(); if (S.f === 'pollos') polloViva(); if (S.f === 'gorra') gorraViva(); if (S.f === 'luz') luzViva(); if (S.F?.modo === 'abuela' && S.f !== 'intro') abuViva(); pinta($('#panel'), panel ? panelCfg(S.cfg, { terminar: S.f !== 'sala' }) : ''); $('#panel').hidden = !panel; $('#red').hidden = abierto;
}
let sAnt = -1; function reloj() { const cr = $('.crono'); if (cr && S.F?.fin) { const q = Math.max(0, Math.ceil((S.F.fin - ahora()) / 1000)); pinta(cr, `${Math.floor(q / 60)}:${String(q % 60).padStart(2, '0')}`); } const e = $('#reloj'); if (!e || (S.f !== 'turno' && S.f !== 'pista' && S.f !== 'casa' && S.f !== 'escon' && S.f !== 'globo' && S.f !== 'dibuja' && S.f !== 'abuela' && S.f !== 'laber' && S.f !== 'gara' && S.f !== 'mano' && S.f !== 'torre' && S.f !== 'glad' && S.f !== 'noche' && S.f !== 'pollos' && S.f !== 'luz' && S.f !== 'esquiva')) { sAnt = -1; return; } const q = Math.max(0, S.lim - ahora()) / 1000 / lento, s = Math.ceil(q); if (s !== sAnt) { sAnt = s; e.innerHTML = `<b>${s}</b>`; e.className = s <= 3 ? 'urge' : ''; if (s <= 3 && s > 0) son.tic(s === 1); } e.style.setProperty('--q', q / (S.f === 'pista' ? 12 : S.f === 'casa' || S.f === 'escon' || S.f === 'globo' || S.f === 'dibuja' || S.f === 'abuela' || S.f === 'laber' || S.f === 'gara' || S.f === 'mano' || S.f === 'torre' || S.f === 'glad' || S.f === 'noche' || S.f === 'pollos' || S.f === 'luz' || S.f === 'esquiva' ? S.F.lt : S.cfg.seg)); }

/* ---------- arranque ---------- */
export async function tele() {
  document.body.className = 'tele'; gorritos(); document.body.innerHTML = `<canvas id="c"></canvas><canvas id="c2"></canvas><div id="velo"></div><main id="ui"></main><div id="burbujas"></div><div id="gran"></div><button id="eng" data-a="ajustes" aria-label="Ajustes">${ICO.engrane}</button><div id="red" hidden>Conectando con los celulares…</div><div id="panel" hidden></div><div id="ini"><h1 class="logo">Jueguitos</h1><button class="bt oro" data-a="empezar" disabled>Cargando <span id="pc">0</span> %</button><p>Con sonido y en pantalla completa</p></div>`;
  const rem = () => (document.documentElement.style.fontSize = Math.min(innerWidth / 160, innerHeight / 90) + 'px'); addEventListener('resize', rem); rem();
  const v = trae('jgt'); if (v?.cod) { Object.assign(S, { cod: v.cod, jug: v.jug, orden: v.orden, cfg: { ...CFG0, ...v.cfg }, instr: v.instr }); sinRobos(); for (const i of S.orden) if (J(i)?.fuera) delete S.jug[i]; S.orden = S.orden.filter((i) => J(i)); } else S.cod = nuevoCodigo();
  enlace = location.origin + location.pathname.replace(/index\.html$/, ''); const q = location.search; S.qr = await qrcode.toString(enlace + (/local/.test(q) ? q : '') + '#' + S.cod, { type: 'svg', margin: 1, errorCorrectionLevel: 'M', color: { dark: '#12063aff', light: '#ffffffff' } });
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const a = b.dataset.a, x = b.dataset.v; if (a === 'empezar') return empezar(); if (a === 'ajustes') panel = !panel; if (a === 'cerrar') panel = false; if (a === 'cfg') return ponCfg(b.dataset.k, lee(b.dataset.k, x)); if (a === 'jugar') return jugar(x); if (a === 'bots') return ponBots(x); if (a === 'fin' || a === 'seguir') pedido = x || a; if (a === 'cuantos') ponCuantos(+x); if (a === 'abre' && S.f === 'sala') { S.mj = +x; son.boton(); return cambio(); } if (a === 'quien' && S.f === 'esquiva' && S.F.et === 'quien') S.F.quien = x; if (a === 'menu') return alMenu(); son.boton(); dibuja(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel) { panel = false; dibuja(); } if (e.key === 'Enter' && !empezado) empezar(); });
  let tm; addEventListener('mousemove', () => { document.body.classList.remove('quieto'); clearTimeout(tm); tm = setTimeout(() => document.body.classList.add('quieto'), 3000); });
  red = await conectar(S.cod, 'tele', recibe, (o) => { abierto = o; avisa(); dibuja(); }); window.JGT = { S, get E() { return E; }, red, son };
  setInterval(() => { if (ahora() - ultimo > 1400) avisa(); }, 300); setInterval(reloj, 60);
  let huella = ''; setInterval(() => { const h = vivos().map((i) => on(J(i))).join(); if (h !== huella) { huella = h; cambio(); } if (S.f === 'sala') for (const i of vivos()) if (ahora() - J(i).visto > 90000) saca(i); }, 1000);
  try { await Promise.all([document.fonts.load('40px Anton'), document.fonts.load('italic 700 20px "Barlow Condensed"')]); await cargarElenco('elenco.pak?v=2', (p) => { const e = $('#pc'); if (e) e.textContent = Math.round(p * 95); }); E = new Estadio($('#c'), S.cfg.cal === 'auto' ? 'alta' : S.cfg.cal); } catch (e) { console.error(e); $('#ini').innerHTML = '<h1 class="logo">Jueguitos</h1><p>No se pudo abrir el estadio. Actualiza Chrome o prueba en otra computadora.</p>'; return; }
  E.camara([0, 4.2, 15], [0, 4.4, 0], 0, 46); E.b.visible = false; E.correr(); const b = $('#ini button'); b.disabled = false; b.textContent = 'Empezar'; b.focus();
  // Baja la calidad solo si de verdad ayuda (hay teles que van fijas a 30 cuadros)
  let baja = 0, prueba = null, fijo = false; setInterval(() => { const f = E.mediaFps(); if (S.cfg.cal !== 'auto' || document.hidden || !empezado || fijo) return; if (prueba) { if (prueba.salta-- > 0) return; if (f < prueba.f * 1.15 && prueba.f > 24) { E.calidad(prueba.q); fijo = true; } prueba = null; baja = 0; return; } if (f < 36) { if (++baja >= 2 && E.q !== 'baja') { prueba = { f, q: E.q, salta: 1 }; E.calidad(E.q === 'alta' ? 'media' : 'baja'); } } else baja = 0; }, 2500);
}
function empezar() { if (empezado || !E) return; empezado = true; son.vol(S.cfg.mus / 10, S.cfg.efe / 10); son.abrir(); son.boton(); if (!/local|ventana/.test(location.search)) document.documentElement.requestFullscreen?.().catch(() => {}); despierta(); $('#ini').remove(); limpiaSala(); precarga(0).then(() => precarga(1)); }
