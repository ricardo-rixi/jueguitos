import { PERSONAJES, PAISES, ZONAS, bandera, pais } from './datos.js';
import { ANIMALES } from './animales.js';
import { COLORES } from './garra.js';
import { corrige, limpia } from './dibujos.js';
import { trazos, COLORES_D } from './lienzo.js';
import { JUEGOS, juego } from './juegos.js';
import { LUGARES } from './escondidas.js';
import { MISIONES, RONDAS } from './impostor.js';
import { INGR } from './garabato.js';
import { casaCel, precargaCasa } from './abuelam.js';
import { RETOS, Reto, Piloto, dibujaReto, precargaRetos, W, H } from './retos.js';
import { conectar, limpiarCodigo } from './red.js';
import { panelCfg, lee, CFG0 } from './ajustes.js';
import { esc, $, pinta, img, cara, eligeBots, COSAS, gorritos, nombre, despierta, ICO } from './util.js';
const K = 'jgt-yo' + (new URLSearchParams(location.search).get('yo') || ''), lee1 = () => { try { return JSON.parse(localStorage.getItem(K)); } catch { return null; } };
const yo = { id: '', n: '', p: 'leon', c: '', vib: true, ...(lee1() || {}) }; if (!yo.id) yo.id = Math.random().toString(36).slice(2, 12) + Date.now().toString(36).slice(-4);
const guarda = () => { try { localStorage.setItem(K, JSON.stringify(yo)); } catch {} };
let red = null, st = null, visto = 0, dentro = false, edita = true, vuelve = false, cod = '', panel = false, conf = null, lim = 0, sel = null, env = '', tn = '', n = 0, pend = [], antes = '', borr = null, prn = '';
const ahora = () => Date.now(), J = (i) => st?.js.find((x) => x.i === i), mio = () => J(yo.id), vibra = (p) => { if (yo.vib) try { navigator.vibrate?.(p); } catch {} };
n = Math.floor(ahora() / 100) % 1e10;
const saludo = () => { if (red && dentro) red.enviar({ t: 'h', id: yo.id, n: yo.n, p: yo.p, c: yo.c, n0: base, vuelve: vuelve ? 1 : 0 }); }; const base = n;
function manda(k, v) { const a = { t: 'a', id: yo.id, n: ++n, k, v }; pend.push(a); red?.enviar(a); }
function recibe(d) {
  if (d?.t === 'p' && d.a) { if (st?.F?.mo === 'noche') { if (d.k === st.F.jk) nPos = d; return; } return ABU.pos(d); }
  if (!d || d.v !== 1) return; const f0 = st?.f, t0 = st?.tn; st = d; visto = ahora(); const ack = d.ack[yo.id] || 0; pend = pend.filter((a) => a.n > ack); lim = d.q ? ahora() + d.q : 0;
  if (d.tn !== t0 || d.f !== f0) { if (d.f === 'turno' && d.tn !== tn) { tn = d.tn; sel = null; env = ''; prn = ''; if (ladoMio()) vibra(60); } if (d.f === 'res' && f0 !== 'res' && ladoMio()) vibra(gano() ? [70, 50, 70, 50, 160] : 350); if (d.f === 'fin' && f0 !== 'fin' && ladoMio()) vibra(d.g === yo.id ? [100, 60, 100, 60, 300] : 500); if (d.f !== 'sala') conf = null; }
  if (auto) { auto = false; if (mio() && yo.n) { dentro = true; edita = false; despierta(); saludo(); } }
  if (dentro && edita && d.f !== 'sala' && mio()) edita = false;
  { const w = mio()?.w | 0; if (w > wA && wA >= 0) { regalo = Math.min(6, w); clearTimeout(tReg); tReg = setTimeout(() => { regalo = 0; dibuja(); }, 4200); vibra([50, 40, 50, 40, 160]); if (w > 6) regalo = 0; } wA = mio() ? w : -1; }
  if (d.F) fiestaMsg(d);
  if (dentro && !edita) { const m = mio(); if (m) { vuelve = false; if (m.c !== yo.c && st.f === 'sala') { yo.c = m.c; guarda(); } entrado = true; } else if (entrado && d.sac?.includes(yo.id)) { entrado = false; dentro = false; edita = true; fuera = true; } }
  dibuja();
}
let gx = .5, gt = 0, gm = 0, gAviso = '', gHasta = 0, eN = 0, eT = 0, eBlo = 0, eMal = [], eYa = 0, eOps = [], cargadas = false, cN = -1, cE = '', cT = 0, cToco = 0, gBien = ''; const enF = () => (st?.F ? st.F.js.indexOf(yo.id) : -1);
let wA = -1, regalo = 0, tReg = 0;
let entrado = false, fuera = false, auto = true;
const ladoMio = () => (st?.m ? (st.m.a === yo.id ? 'a' : st.m.b === yo.id ? 'b' : null) : null), gano = () => (st.u?.gol ? st.u.t === yo.id : st.u?.d === yo.id);

/* ---------- pantallas ---------- */
const btn = (a, t, c = '', v = '') => `<button data-a="${a}" data-v="${esc(v)}" class="bt ${c}">${t}</button>`;
const mensaje = (t, s, im, c = '') => `<section class="msj ${c}">${im ? `<img src="${im}" alt="">` : ''}<h1>${t}</h1>${s ? `<p>${s}</p>` : ''}</section>`;
const caras = () => `<div class="caras">${['alegre', 'guino', 'enojado', 'triste'].map((e) => `<button data-a="cara" data-v="${e}" aria-label="Mandar cara ${e}"><img src="${cara(mio() || yo, e)}" alt=""></button>`).join('')}</div>`;
function perfil() {
  const u = $('#ui'); if (u._h !== 'perfil') { u._h = 'perfil'; u.innerHTML = `<section class="perfil"><h1>¿Quién juega?</h1><p id="fuera"></p><div id="yo"></div><label>Tu nombre<input id="nom" maxlength="10" autocomplete="off" autocapitalize="words" enterkeyhint="done" value="${esc(yo.n)}"></label><h2>Personaje</h2><div id="gp" class="gp"></div><h2>País</h2><div id="gc" class="gc"></div></section><footer><button class="bt oro" data-a="entrar">Entrar</button></footer>`; }
  const oc = new Set((st?.js || []).filter((j) => j.i !== yo.id).map((j) => j.c)); if (!yo.c || oc.has(yo.c)) { const libre = PAISES.find((x) => !oc.has(x.id)); if (libre) yo.c = libre.id; }
  $('#fuera').textContent = fuera ? 'Saliste de la partida. Puedes volver a entrar.' : (st && st.js.length >= 8 && !mio() ? 'La sala está llena. Son 8 como máximo.' : '');
  pinta($('#yo'), `<img src="${img({ ...yo, w: mio()?.w })}" alt="">`); pinta($('#gp'), PERSONAJES.map((x) => `<button data-a="pers" data-v="${x.id}" class="${x.id === yo.p ? 'si' : ''}" aria-pressed="${x.id === yo.p}"><img src="${cara(x.id, x.id === yo.p ? 'alegre' : 'neutral')}" alt=""><span>${x.n}</span></button>`).join(''));
  pinta($('#gc'), PAISES.map((x) => `<button data-a="pais" data-v="${x.id}" class="${x.id === yo.c ? 'si' : ''}" ${oc.has(x.id) ? 'disabled' : ''}>${bandera(x.id)}<span>${x.n}</span></button>`).join(''));
}
function zonas(tira) {
  const k = env === tn; return `<section class="tiro ${tira ? 'dis' : 'ata'}"><div class="cab"><h1>${tira ? 'Dispara' : 'Ataja'}</h1><strong id="seg"></strong></div><div class="tiempo"><i id="barra"></i></div><div class="arco">${ZONAS.map((z, i) => `<button data-a="zona" data-v="${i}" aria-label="${z}" class="${sel === i ? 'si' : ''}" ${k ? 'disabled' : ''}>${sel === i ? (tira ? ICO.mira : ICO.guante) : ''}</button>`).join('')}</div><div class="linea"></div><p>${k ? 'Listo. Mira la laptop' : sel === null ? (tira ? 'Toca dónde quieres tirar' : 'Toca dónde te lanzas') : ZONAS[sel]}</p>${btn('ok', k ? 'Listo' : 'Confirmar', 'oro ' + (sel === null || k ? 'no' : ''))}</section>`;
}
function espectador() {
  const m = st.m, a = J(m.a), b = J(m.b), t = J(m[m.t]), pos = st.cola.indexOf(yo.id); let q = st.T ? turnoTorneo() : pos === 0 ? 'Sigues tú' : pos > 0 ? `Faltan ${pos} para tu turno` : 'Entras en la próxima';
  const pr = st.f === 'turno' ? (prn === st.tn || st.pr.includes(yo.id) ? '<p class="chico">Ya votaste</p>' : `<p class="chico">¿Qué hará ${esc(t?.n)}?</p><div class="dos">${btn('pron', 'Gol', 'rosa', 1)}${btn('pron', 'Atajada', 'aqua', 0)}</div>`) : '';
  return `<section class="msj esp"><h1>${esc(a?.n)} ${m.ga}<br>${esc(b?.n)} ${m.gb}</h1><p>${q}</p>${pr}${caras()}</section>`;
}
function turnoTorneo() { const R = st.T.r; if (R.some((r) => r.some((x) => x[2] && x[2] !== yo.id && (x[0] === yo.id || x[1] === yo.id)))) return 'Quedaste fuera. Anima a los demás'; for (const r of R) for (const x of r) if (!x[2] && (x[0] === yo.id || x[1] === yo.id)) { const o = J(x[0] === yo.id ? x[1] : x[0]); return o ? `Tu rival es ${esc(o.n)}` : 'Esperas a tu rival'; } return R.flat().some((x) => x[0] === yo.id || x[1] === yo.id) ? '' : 'Entras en el próximo torneo'; }
function vista() {
  const f = st.f, l = ladoMio(), jefe = st.h === yo.id, m = st.m, me = mio(), h = J(st.h);
  if (f === 'sala') {
    if (!jefe) return mensaje('Estás dentro', `${esc(h?.n)} está eligiendo el juego`, img(me)) + caras() + `<footer>${btn('editar', 'Cambiar personaje')}</footer>`;
    const v = st.js.filter((j) => j.o).length; const nb = pend.filter((x) => x.k === 'bots').at(-1)?.v ?? st.cfg?.bots ?? -1, ab = pend.filter((x) => x.k === 'abre').at(-1)?.v ?? st.mj; if (ab) return `<section class="elige"><h1>Juegos</h1>${eligeBots(nb)}<div class="cua2">${JUEGOS.map((x) => `<button data-a="jugar" data-v="${x.id}" class="${v < x.min ? 'no' : ''}" ${v < x.min ? 'disabled' : ''} style="background:${x.c}"><img src="${x.im}" alt=""><span>${x.n}</span></button>`).join('')}</div></section><footer>${btn('abre', 'Regresar', '', 0)}</footer>`;
    return `<section class="elige"><h1>¿Qué jugamos?</h1><button data-a="abre" data-v="1" class="gjg"><img class="g1" src="g/aqua.webp" alt=""><img class="g2" src="p/buho-m.webp" alt=""><img class="g3" src="p/panda-m.webp" alt=""><img class="g0" src="i/portada.webp" alt=""><span>Juegos</span></button><div class="dto"><button data-a="jugar" data-v="torneo" class="">${ICO.copa}<span>Torneo de penales<small>${v < 3 ? 'Con bots' : `Eliminatoria de ${v}`}</small></span></button><button data-a="jugar" data-v="rey" class="re"><img src="h/1f451.webp" alt=""><span>Rey de los Jueguitos<small>Torneo de juegos</small></span></button></div>${eligeBots(nb)}</section>${caras()}<footer>${btn('editar', 'Cambiar personaje')}</footer>`;
  }
  if (st.R && ['cuantos', 'sorteo', 'tabla', 'rey'].includes(f)) return reyVista(me, f, jefe);
  if (f === 'llave') return mensaje(esc(st.T.n), turnoTorneo(), img(me)) + (jefe ? `<footer>${btn('seguir', 'Continuar', 'oro')}</footer>` : caras());
  if (f === 'versus' && l) { const o = J(l === 'a' ? m.b : m.a), k = st.ls.includes(l); return mensaje(`Contra ${esc(o?.n)}`, k ? 'Mira la laptop' : 'Son ' + m.ti + ' tiros cada uno. Elige un lugar de la portería y confirma. Al portero le toca adivinar.', img(me)) + `<footer>${btn('listo', 'Listo', 'oro ' + (k ? 'no' : ''))}</footer>`; }
  if (f === 'turno' && l) return zonas(m.t === l);
  if (f === 'tiro' && l) return mensaje('Mira la laptop', '', null, 'mira');
  if (f === 'res' && l) { const g = gano(), t = st.u.t === yo.id; return mensaje(t ? (g ? '¡Gol!' : 'Te la atajó') : g ? '¡Atajada!' : 'Te metieron gol', `${l === 'a' ? m.ga : m.gb} a ${l === 'a' ? m.gb : m.ga}`, img(me, g ? 'f' : 't'), g ? 'bien' : 'mal'); }
  if (f === 'fin' && l) { const g = st.g === yo.id; return mensaje(g ? '¡Ganaste!' : 'Perdiste', `${l === 'a' ? m.ga : m.gb} a ${l === 'a' ? m.gb : m.ga}${st.T ? (g ? '. Pasas de ronda' : '. Anima a los demás') : ''}`, img(me, g ? 'f' : 't'), g ? 'bien' : 'mal') + (st.T ? caras() : `<footer>${btn('fin', 'Revancha', 'oro', 'rev')}<div class="dos">${st.cola.some((i) => i !== m.a && i !== m.b) ? btn('fin', 'Siguiente', 'rosa', 'sig') : ''}${btn('fin', 'Menú', '', 'menu')}</div></footer>`); }
  if (f === 'campeon') { const g = st.g === yo.id, w = J(st.g); return mensaje(g ? '¡Campeón!' : `Ganó ${esc(w?.n)}`, g ? 'Ganaste el torneo' : 'Terminó el torneo', img(me, g ? 'f' : 't'), g ? 'bien' : '') + (jefe || g ? `<footer>${btn('fin', 'Otro torneo', 'oro', 'rev')}${btn('fin', 'Menú', '', 'menu')}</footer>` : caras()); }
  if (f === 'fin') { const w = J(st.g); return mensaje(`Ganó ${esc(w?.n)}`, st.T ? turnoTorneo() : st.cola[0] === yo.id ? 'Sigues tú' : '', img(me)) + caras() + (jefe && !st.T ? `<footer><div class="dos">${btn('fin', 'Siguiente', 'oro', 'sig')}${btn('fin', 'Menú', '', 'menu')}</div></footer>` : ''); }
  if (st.F) return fiestaVista(me);
  return m ? espectador() : mensaje('Mira la laptop', '', img(me));
}
function fiestaMsg(d) {
  if (d.F.mo === 'casa') return casaMsg(d); if (d.F.mo === 'escon') return esconMsg(d); if (d.F.mo === 'globo') return globoMsg(d); if (d.F.mo === 'esquiva') { libre = false; return; } if (d.F.mo === 'dibuja' || d.F.mo === 'mano') return dibuMsg(d); if (d.F.mo === 'laber') return labeMsg(d); if (d.F.mo === 'glad') return gladMsg(d); if (d.F.mo === 'noche') return nocheMsg(d); if (d.F.mo === 'pollos') return polloMsg(d); if (d.F.mo === 'gorra') return gorraMsg(d); if (d.F.mo === 'luz') return luzMsg(d); if (d.F.mo === 'cuad') return cuadMsg(d); if (d.F.mo === 'paint') return paintMsg(d); if (d.F.mo === 'gara') return garaMsg(d); if (d.F.mo === 'torre') { libre = false; if (d.f === 'torre' && d.F.tn !== toN) { toN = d.F.tn; gx = .5; gd = 0; if (d.F.tu === yo.id) vibra([60, 50, 60]); } return; } if (d.F.mo === 'abuela') { libre = false; if (d.f === 'intro') precargaCasa(); return ABU.msg(d); } libre = false; const F = d.F, k = F.js.indexOf(yo.id); if (!cargadas) { cargadas = true; if (F.meta === 5) for (const a in ANIMALES) new Image().src = `p/${a}-m.webp`; } if (k < 0) return;
  if (d.f === 'intro') { gx = (k + .5) / F.js.length; gm = 0; cN = -1; gHasta = 0; gAviso = ''; eN = 0; }
  const m = F.msg?.[yo.id]; if (d.f === 'garra' && m && m.n !== gm) { gm = m.n; gAviso = { punto: '¡Lo tienes!', cae: 'Se te cayó', nada: 'No agarraste nada', ajeno: 'Ese no es de tu color' }[m.t]; gHasta = ahora() + 2200; vibra(m.t === 'punto' ? [60, 40, 60, 40, 140] : 120); }
  if (d.f === 'campana') {
    if (m && m.n !== gm) { gm = m.n; const u = (v) => `${v} ${v === 1 ? 'carta' : 'cartas'}`; gAviso = { gano: `¡Te llevas ${u(m.v)}!`, otro: `${m.v} se llevó todo`, mal: `Tocaste mal. Pagas ${u(m.v)}`, regalo: `${m.v} te dio una carta`, fuera: '' }[m.t]; gBien = m.t === 'gano' ? 'ok' : m.t === 'mal' ? 'na' : ''; gHasta = ahora() + 2600; if (m.t !== 'regalo') vibra(m.t === 'gano' ? [60, 40, 60, 40, 200] : m.t === 'mal' ? 400 : 90); }
    if (F.n !== cN || F.et !== cE) { if (F.n !== cN) cT = performance.now(); if (F.et === 'juega' && F.tu === yo.id && (F.n !== cN || cE !== 'juega')) vibra(50); cN = F.n; cE = F.et; cToco = 0; }
  }
  if (d.f === 'pista' && F.et === 'juega' && F.n !== eN) { eN = F.n; eT = performance.now(); eBlo = 0; eMal = []; eYa = 0; eOps = [...F.ops].sort(() => Math.random() - .5); vibra(40); }
  if (d.f === 'pista' && F.et === 'ya' && F.gan?.i === yo.id && eYa !== -F.n) { eYa = -F.n; vibra([60, 40, 160]); }
}
/* ---------- dibuja y adivina ---------- */
let dt = [], dc = COLORES_D[0], dk = 0, dv = 0, dOn = false, dEnv = 0, dProp = null, dMis = [], dE = '';
function dibuMsg(d) {
  const F = d.F; libre = false; if (!F.r) { dk = 0; return; } if (F.r !== dk) { dk = F.r; dt = []; dv = 0; dOn = false; dProp = null; dMis = []; dc = COLORES_D[0]; } const e = F.et + F.r; if (e !== dE && (d.f === 'dibuja' || d.f === 'mano')) { dE = e; if (F.et === 'dibuja') vibra(F.dib === yo.id ? [70, 50, 70] : 45); if (F.et === 'adivina' && F.dib === yo.id) { dOn = false; manda('dib', { k: dk, t: dt }); } if (F.et === 'fin' && (F.gano === yo.id || (F.gano && F.dib === yo.id))) vibra([60, 40, 60, 40, 200]); }
}
const mandaTrazo = () => { if (st?.f !== 'dibuja') return; const i = dt.length - 1, t = dt[i]; if (!t) red?.enviar({ t: 'x', id: yo.id, k: dk, n: 0, i: 0, p: [] }); else { const f = Math.max(0, dv - 8); red?.enviar({ t: 'x', id: yo.id, k: dk, n: dt.length, i, c: t[0], w: t[1], f, p: t[2].slice(f, f + 800) }); dv = Math.min(t[2].length, f + 800); } dEnv = ahora(); };
setInterval(() => { if (st?.f === 'dibuja' && st.F?.dib === yo.id && dt.length && (dt.at(-1)[2].length !== dv)) mandaTrazo(); }, 85);
const pintaMio = () => { const c = $('#mpiz'); if (!c) return; const w = Math.round(c.clientWidth * Math.min(2, devicePixelRatio || 1)); if (w && c.width !== w) { c.width = w; c.height = Math.round(w * 1.1); } if (st?.F?.mo === 'gara' && st.F.loca) pintaCiego(c); else trazos(c, dt); };
function lapiz(e, f) {
  const c = $('#mpiz'); if (!c || st?.F?.et !== 'dibuja') { dOn = false; return; } const b = c.getBoundingClientRect(), x = Math.round(Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)) * 1000), y = Math.round(Math.max(0, Math.min(1, (e.clientY - b.top) / b.height)) * 1100);
  if (f === 'abajo') { if (dt.length >= 200) return; dOn = true; if (dt.length && dt.at(-1)[2].length !== dv) mandaTrazo(); dt.push([dc, 16, [x, y]]); dv = 0; } else if (dOn) { const p = dt.at(-1)[2], n = p.length; if (Math.hypot(x - p[n - 2], y - p[n - 1]) >= 5 && n < 2900) p.push(x, y); if (f === 'arriba') { dOn = false; if (st.F.mo === 'gara' && st.F.loca) setTimeout(pintaMio, 250); } } pintaMio();
}
function dibuVista(me) {
  const F = st.F, f = st.f; if (f === 'intro') return mensaje('Dibuja y adivina', 'Uno dibuja 15 segundos y los demás escriben qué es. No vale escribir letras', 'h/1f3a8.webp') + `<footer>${btn('listo', 'Listo', 'oro ' + (st.ls.includes(yo.id) ? 'no' : ''))}</footer>`;
  const soy = F.dib === yo.id, D = esc(J(F.dib)?.n || ''), pal = F.pr?.[yo.id];
  if (F.et === 'fin') { const g = F.gano === yo.id, u = F.gano && soy; return mensaje(g || u ? '¡Punto para ti!' : F.gano ? `${esc(J(F.gano)?.n)} le atinó` : 'Nadie le atinó', `Era ${esc(F.pal)}. Llevas ${F.pts[yo.id] ?? 0} de ${F.meta}`, img(me, g || u ? 'f' : 't')) + caras(); }
  if (soy) { if (F.et === 'adivina') return mensaje('Se acabó tu tiempo', 'A ver si le atinan', img(me)); if (F.et === 'lista') return `<section class="msj pmi"><p>Tienes que dibujar</p><h1 class="${pal?.length > 11 ? 'lar' : ''}">${esc(pal)}</h1><p>¡Prepárate!</p></section>`; return `<section class="hmn pdi"><div class="hct"><h1>${esc(pal)}</h1><strong id="hseg"></strong></div><canvas id="mpiz" width="700" height="770"></canvas><div class="pco">${COLORES_D.map((c) => `<button data-a="dcol" data-v="${c}" style="background:${c}" aria-label="Color"></button>`).join('')}<button data-a="dun" class="pbo" aria-label="Deshacer">${FLE}</button></div></section>`; }
  if (!F.ad?.includes(yo.id)) return mensaje('Mira la laptop', 'Entras en la próxima ronda', img(me)) + caras(); if (F.et === 'lista') return mensaje(`Dibuja ${D}`, 'Prepárate para adivinar', cara(J(F.dib), 'neutral'));
  return `<section class="hmn pad"><div class="hct"><h1>¿Qué es?</h1><strong id="hseg"></strong></div><form id="pfor"><input id="ptxt" maxlength="30" autocomplete="off" autocorrect="off" spellcheck="false" autocapitalize="none" enterkeyhint="send" placeholder="Escribe qué es" aria-label="Escribe qué es"><button class="bt oro">Mandar</button></form><div id="ppr"></div><div id="pmi"></div></section>`;
}
/** Lo que cambia mientras se escribe, sin tocar el cuadro de texto */
function dibuViva() {
  if (st?.f !== 'dibuja' && st?.f !== 'gara' && st?.f !== 'mano') return; pintaMio(); for (const b of document.querySelectorAll('.pco [data-a=dcol]')) b.classList.toggle('si', b.dataset.v === dc); const p = $('#ppr'); if (!p) return; const no = st.F.nop?.[yo.id] || 0;
  pinta(p, dProp ? `<p>¿La palabra es: <b>${esc(dProp[1])}</b>?</p><div class="dos">${btn('dpr', 'Sí', 'rosa', 1)}${btn('dpr', 'No', 'aqua', 0)}</div>` : ''); pinta($('#pmi'), dMis.map((t, i) => `<p class="${i < no ? 'no' : ''}">${esc(t)}<span>${i < no ? 'No es' : '…'}</span></p>`).reverse().join(''));
}
function adivina(t) { dMis.push(t); if (dMis.length > 40) dMis.shift(); manda('adi', { r: dk, t }); vibra(20); dibuViva(); }
function intenta(t) { t = t.trim().slice(0, 30); if (!t || !limpia(t)) return; const c = corrige(t); if (c && limpia(c) !== limpia(t)) { dProp = [t, c]; dibuViva(); } else adivina(t); }
/* ---------- bolas locas y canasta brava ---------- */
const PODG = { gigante: ['Gigante', '1f388'], veloz: ['Súper velocidad', '26a1'], hielo: ['Congelar', '1f9ca'], temblor: ['Temblor', '1f4a5'] }, COLG = { rojo: '#ff3347', azul: '#2f8bff' }; let gEm = 0, gTi = 0, gImp = 0;
function gladMsg(d) {
  const F = d.F, P = F.pr?.[yo.id]; libre = false; if (F.jk && F.jk !== PAD.k) { PAD.k = F.jk; PAD.p = PAD.i = PAD.s = 0; gTi = 0; gImp = 0; lEv = P?.e?.[0] || 0; lTx = ''; lPo = null; } if (!P) return; if (P.p && P.p !== lPo) vibra([40, 30, 40]); lPo = P.p;
  if (P.e && P.e[0] !== lEv) { lEv = P.e[0]; const [, t, x] = P.e; lTx = t === 'hielo' ? `¡${x} te congeló!` : t === 'tacle' ? `¡${x} te tacleó!` : t === 'bota' ? '¡No te quedes en el círculo!' : t === 'punto' ? `¡+${x}!` : ''; lHa = ahora() + 2200; vibra(t === 'punto' ? [60, 40, 60, 40, 200] : 240); }
}
function gladVista(me) {
  const F = st.F, f = st.f, e = miEq(), c = COLG[e?.c] || '#ff2f92', bo = F.v === 'bolas'; if (f === 'intro') return mensaje(bo ? 'Bolas locas' : 'Canasta brava', 'Pon tu celular acostado, como control', bo ? 'h/1f535.webp' : 'h/1f3c0.webp') + `<footer>${btn('listo', 'Listo', 'oro ' + (st.ls.includes(yo.id) ? 'no' : ''))}</footer>`;
  if (!e) return mensaje('Mira la laptop', 'Entras en la próxima partida', img(me)); if (F.et === 'equipos') return `<div id="pad" class="gca" style="--c:${c}"><div><img src="${img(me)}" alt=""><h1>Eres de los ${e.c === 'rojo' ? 'Rojos' : 'Azules'}</h1></div></div>`;
  return `<div id="pad" class="gpa" style="--c:${c}"><div id="pjo"><div id="pba"><div id="ppa"></div></div></div><div id="pme"></div><button id="pco"><span>Embestir</span><i></i></button><button id="ppo"></button>${!bo && e.m.length > 1 && F.eq[F.at] === e ? '<button id="pps"><span>Pasar</span></button>' : ''}</div>`;
}
function gladViva() {
  const F = st.F, P = F.pr?.[yo.id]; if (!P || !$('#ppo')) return; const p = PODG[P.p], me = mio(), at = F.eq[F.at] === miEq(); pinta($('#ppo'), p ? `<img src="h/${p[1]}.webp" alt=""><span>${p[0]}</span>` : '<span>Poder</span>'); $('#ppo').classList.toggle('no', !p); $('#pps')?.classList.toggle('no', !P.b); if (PAD.i > gImp) { if (ahora() > gTi && F.et === 'corre') gTi = ahora() + 3000; gImp = PAD.i; } const q = Math.max(0, Math.min(1, 1 - (gTi - ahora()) / 3000)); $('#pco').style.setProperty('--n', q.toFixed(2)); $('#pco').classList.toggle('no', q < 1);
  const di = F.et !== 'corre' ? (at ? 'Te toca atacar' : 'Te toca defender') : at ? (F.v === 'bolas' ? '¡Entra a un círculo!' : P.b ? '¡Llévala a un bote!' : '¡Ve por una pelota!') : F.v === 'bolas' ? '¡Empújalos!' : '¡Embístelos!'; pinta($('#pme'), `<img src="${cara(me, 'neutral')}" alt=""><b>${ahora() < lHa ? esc(lTx) : di}</b>`);
}
/* ---------- banderas de noche ---------- */
const PODN = { escudo: ['Escudo', '1f6e1'], rafaga: ['Metralleta', '1f3a8'], veloz: ['Súper velocidad', '26a1'], bengala: ['Bengala', '1f386'] }; let nPos = null;
function nocheMsg(d) {
  const F = d.F, P = F.pr?.[yo.id]; libre = false; if (F.jk && F.jk !== PAD.k) { PAD.k = F.jk; PAD.p = PAD.i = PAD.s = 0; nPos = null; lEv = P?.e?.[0] || 0; lTx = ''; lPo = null; } if (!P) return; if (P.p && P.p !== lPo) vibra([40, 30, 40]); lPo = P.p;
  if (P.e && P.e[0] !== lEv) { lEv = P.e[0]; const [, t, x] = P.e; lTx = t === 'pintado' ? `¡${x} te pintó!` : t === 'pintaste' ? `¡Pintaste a ${x}!` : t === 'roba' ? '¡Corre a tu base!' : t === 'punto' ? '¡Bandera!' : ''; lHa = ahora() + 2200; vibra(t === 'pintado' ? 300 : t === 'punto' ? [60, 40, 60, 40, 200] : [50, 30, 50]); }
}
function nocheVista(me) {
  const F = st.F, f = st.f, e = miEq(), c = COLG[e?.c] || '#ff2f92'; if (f === 'intro') return mensaje('Banderas de noche', 'Pon tu celular acostado, como control', 'h/1f526.webp') + `<footer>${btn('listo', 'Listo', 'oro ' + (st.ls.includes(yo.id) ? 'no' : ''))}</footer>`;
  if (!e) return mensaje('Mira la laptop', 'Entras en la próxima partida', img(me)); if (F.et === 'equipos') return `<div id="pad" class="gca" style="--c:${c}"><div><img src="${img(me)}" alt=""><h1>Eres de los ${e.c === 'rojo' ? 'Rojos' : 'Azules'}</h1></div></div>`;
  return `<div id="pad" class="npa" style="--c:${c}"><div id="pjo"><div id="pba"><div id="ppa"></div></div></div><div id="pme"></div><canvas id="nmp" width="520" height="290"></canvas><button id="pco"><span>Disparar</span><i></i></button><button id="ppo"></button><button id="pps"></button></div>`;
}
/** Mapita: paredes, bases, banderas, tu equipo y tú. Los del otro equipo no salen */
function nocheViva() {
  const F = st.F, P = F.pr?.[yo.id], cv = $('#nmp'); if (!P || !cv) return; const p = PODN[P.p], me = mio(), e = miEq(), a = nPos?.a?.[yo.id]; pinta($('#ppo'), p ? `<img src="h/${p[1]}.webp" alt=""><span>${p[0]}</span>` : '<span>Poder</span>'); $('#ppo').classList.toggle('no', !p); pinta($('#pps'), `<img src="h/1f526.webp" alt=""><span>${P.l ? 'Apagar' : 'Prender'}</span>`); $('#pps').classList.toggle('ap', !P.l); $('#pco').style.setProperty('--n', ((a?.[3] ?? 6) / 6).toFixed(2)); $('#pco').classList.toggle('no', a?.[3] === 0);
  pinta($('#pme'), `<img src="${cara(me, P.f ? 'triste' : 'neutral')}" alt=""><b>${ahora() < lHa ? esc(lTx) : F.et !== 'corre' ? 'Prepárate' : P.f ? 'Regresando a tu base' : P.b ? '¡Llévala a tu base!' : P.l ? '¡Roba la bandera!' : 'Nadie te ve'}</b>`);
  const x = cv.getContext('2d'), K = 14.4, X = (v) => 260 + v * K, Y = (v) => 145 + v * K; x.fillStyle = '#0c0730'; x.fillRect(0, 0, 520, 290); x.fillStyle = '#5a5f8c'; for (const [u, v, w, h] of F.par || []) x.fillRect(X(u - w), Y(v - h), w * 2 * K, h * 2 * K); const co = ['#ff3347', '#2f8bff']; [[-15.9, 0], [15.9, 0]].forEach(([u, v], s) => { x.strokeStyle = co[s]; x.lineWidth = 5; x.beginPath(); x.arc(X(u), Y(v), 26, 0, 7); x.stroke(); }); (nPos?.b || []).forEach(([u, v], s) => { x.fillStyle = co[s]; x.fillRect(X(u / 10) - 2, Y(v / 10) - 20, 4, 24); x.beginPath(); x.moveTo(X(u / 10) + 2, Y(v / 10) - 20); x.lineTo(X(u / 10) + 22, Y(v / 10) - 12); x.lineTo(X(u / 10) + 2, Y(v / 10) - 4); x.fill(); });
  for (const i of e?.m || []) { const q = nPos?.a?.[i]; if (!q || F.pr[i]?.f) continue; const u = X(q[0] / 10), v = Y(q[1] / 10); if (i === yo.id) { const b = q[2] / 100; x.fillStyle = P.l ? '#fff3b080' : '#ffffff30'; x.beginPath(); x.moveTo(u, v); x.arc(u, v, 62, b - .47, b + .47); x.fill(); x.fillStyle = '#ffffff'; x.beginPath(); x.arc(u, v, 13, 0, 7); x.fill(); x.fillStyle = COLG[e.c]; x.beginPath(); x.arc(u, v, 8, 0, 7); x.fill(); } else { x.fillStyle = COLG[e.c]; x.beginPath(); x.arc(u, v, 8, 0, 7); x.fill(); } }
}
/* ---------- pollitos al corral ---------- */
function polloMsg(d) { const F = d.F, P = F.pr?.[yo.id]; libre = false; if (F.jk && F.jk !== PAD.k) { PAD.k = F.jk; lEv = P?.e?.[0] || 0; lTx = ''; } if (P?.e && P.e[0] !== lEv) { lEv = P.e[0]; const t = P.e[1]; if (t === 'espanta' || t === 'bu') { lTx = t === 'bu' ? '¡Bu!' : '¡Se fueron!'; lHa = ahora() + 1600; } vibra(t === 'espanta' ? 300 : t === 'mete' ? [50, 30, 80] : 40); } }
function polloVista(me) {
  const F = st.F, P = F.pr?.[yo.id], e = F.esp === yo.id; if (st.f === 'intro') return mensaje('Pollitos al corral', 'Solo mueve tu dedo para caminar', 'h/1f425.webp') + `<footer>${btn('listo', 'Listo', 'oro ' + (st.ls.includes(yo.id) ? 'no' : ''))}</footer>`; if (!P) return mensaje('Mira la laptop', 'Entras en la próxima partida', img(me));
  if (F.et === 'quien') return `<div id="pad" class="sol sqi" style="--c:${P.c}"><img src="${cara(me, 'alegre')}" alt=""><h1>${e ? '¡Eres el Espantapollos!' : '¡Junta pollitos!'}</h1><p>${e ? 'Toca a los niños para espantar sus pollitos' : 'Llévalos al corral y que no te toquen'}</p></div>`;
  return `<div id="pad" class="sol" style="--c:${P.c}"><div id="pjo"><div id="pba"><div id="ppa"></div></div></div><div id="pso"></div></div>`;
}
function polloViva() { const F = st.F, P = F.pr?.[yo.id], b = $('#pso'); if (!P || !b) return; const e = F.esp === yo.id, me = mio(), av = ahora() < lHa && lTx, fi = F.et === 'gana', g = fi && (F.gan === 1) === e; pinta(b, `<img src="${cara(me, fi ? (g ? 'alegre' : 'triste') : av && !e ? 'triste' : 'neutral')}" alt=""><b>${fi ? (g ? '¡Ganaste!' : '¡Casi!') : av ? lTx : e ? '¡Espántalos!' : P.n ? '¡Al corral!' : '¡Junta pollitos!'}</b><span>${e ? '' : '<img src="h/1f425.webp" alt="">'.repeat(P.n)}</span>`); }
/* ---------- gorra caliente ---------- */
let gR = null, gOk = false, gH = -1, gYa = -1, gMal = 0; const PG = ['leon', 'zorro', 'lobo', 'toro', 'gato', 'elefante', 'conejo', 'panda', 'pato', 'tigre'], NG = { leon: 'el león', zorro: 'el zorro', lobo: 'el lobo', toro: 'el toro', gato: 'el gato', elefante: 'el elefante', conejo: 'el conejo', panda: 'el panda', pato: 'el pato', tigre: 'el tigre' };
const FIG = { 'la estrella': '<path d="M50 6l13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 38l31-4z"/>', 'el círculo': '<circle cx="50" cy="50" r="42"/>', 'el cuadrado': '<rect x="11" y="11" width="78" height="78"/>', 'el triángulo': '<path d="M50 8l45 80H5z"/>', 'el corazón': '<path d="M50 90C10 60 4 42 8 28 14 8 40 8 50 28 60 8 86 8 92 28c4 14-2 32-42 62z"/>' }, COG = { rojo: '#f0283c', azul: '#2f7bff', verde: '#22a34a', amarillo: '#ffd21f', rosa: '#ff6fb8', café: '#7a4a24' };
/** Un retito de un solo toque: pregunta, 4 opciones y cuál es la buena */
function hazReto() {
  const me = (l) => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; }, b = Math.floor(Math.random() * 4); let t; do t = Math.floor(Math.random() * 6); while (t === gR?.t); const ca = (p) => `<img src="${cara(p, 'neutral')}" alt="">`;
  if (t === 0) { const c = me(Object.keys(COG)).slice(0, 4); return { t, b, q: `Toca el ${c[b]}`, o: c.map((k) => `<i style="background:${COG[k]}"></i>`) }; } if (t === 1) { const c = me(PG).slice(0, 4); return { t, b, q: `Toca ${NG[c[b]]}`, o: c.map(ca) }; } if (t === 2) { const [x, y] = me(PG); return { t, b, q: 'Toca el diferente', o: [0, 1, 2, 3].map((k) => ca(k === b ? y : x)) }; } if (t === 3) { const c = me(Object.keys(FIG)).slice(0, 4); return { t, b, q: `Toca ${c[b]}`, o: c.map((k) => `<svg viewBox="0 0 100 100">${FIG[k]}</svg>`) }; }
  if (t === 4) { const l = me([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4), m = Math.max(...l); return { t, b: l.indexOf(m), q: 'Toca el número más grande', o: l.map((k) => `<b>${k}</b>`) }; } const l = me([1, 2, 3, 4, 5]).slice(0, 4); return { t, b, q: '¿Cuántos pollitos hay?', x: '<img src="h/1f425.webp" alt="">'.repeat(l[b]), o: l.map((k) => `<b>${k}</b>`) };
}
function gorraMsg(d) { libre = false; const F = d.F; if (F.et !== 'juega') { gOk = false; if (F.et === 'bum' && F.bu === yo.id && gH !== 'bum') { gH = 'bum'; vibra([400, 80, 400]); } return; } if (F.tr === yo.id && F.h !== gH) { gH = F.h; gOk = false; gMal = 0; gR = hazReto(); vibra([80, 40, 80]); } }
function gorraVista(me) {
  const F = st.F, f = st.f, n = (i) => esc(J(i)?.n || ''), fo = (w) => `<img class="gme" src="i/g${w}-${me.p}.webp" alt="">`; if (f === 'intro') return mensaje('Gorra caliente', 'Haz el retito y toca Pasar antes de que truene', 'h/1f9e2.webp') + `<footer>${btn('listo', 'Listo', 'oro ' + (st.ls.includes(yo.id) ? 'no' : ''))}</footer>`; if (!F.js.includes(yo.id) || !F.viv) return mensaje('Mira la laptop', 'Entras en la próxima partida', img(me));
  if (F.et === 'gana') return F.gan === yo.id ? `<section class="gor bi"><h1>¡Ganaste!</h1>${fo(0)}</section>` : `<section class="gor"><h1>¡Ganó ${n(F.gan)}!</h1>${fo(0)}</section>`; if (F.bu === yo.id) return `<section class="gor pu"><h1>¡Pum!</h1>${fo(1)}<p>Quedaste fuera</p></section>`; if (!F.viv.includes(yo.id)) return mensaje('Estás fuera', F.tr ? `La trae ${n(F.tr)}` : 'Mira la laptop', img(me, 't')) + caras();
  if (F.et === 'juega' && F.tr === yo.id && gYa !== F.h && gR) return `<section class="gor tr">${fo(1)}<h1>${gOk ? '¡Pásala ya!' : gR.q}</h1>${gR.x ? `<div class="gcu">${gR.x}</div>` : ''}<div class="gop ${gOk ? 'ok' : ''} ${ahora() < gMal ? 'ma' : ''}">${gR.o.map((o, k) => `<button data-a="goo" data-v="${k}" class="${gOk && k === gR.b ? 'si' : ''}">${o}</button>`).join('')}</div><button data-a="gopa" class="gpas ${gOk ? '' : 'no'}">Pasar</button></section>`;
  return `<section class="gor"><h1>${F.et === 'bum' ? `¡${n(F.bu)} queda fuera!` : F.et !== 'juega' ? 'Prepárate' : gYa === F.h ? '¡La pasaste!' : F.sg === yo.id ? '¡Sigues tú!' : `La trae ${n(F.tr)}`}</h1>${fo(0)}</section>`;
}
function gorraToca(a, v) { const F = st?.F; if (F?.mo !== 'gorra' || F.et !== 'juega' || F.tr !== yo.id || gYa === F.h || !gR) return; if (a === 'gopa') { if (!gOk) return; gYa = F.h; manda('gopa', { h: F.h }); vibra(50); return dibuja(); } if (gOk || ahora() < gMal) return; if (+v === gR.b) { gOk = true; vibra(30); } else { gMal = ahora() + 700; vibra(200); setTimeout(() => { if (gH === st?.F?.h && !gOk) { gR = hazReto(); dibuja(); } }, 720); } dibuja(); }
/* ---------- luz roja, luz verde: agitar el celular ---------- */
const PODLU = { veloz: ['Velocidad', '26a1'], empuja: ['Empujar', '1f94a'], brinca: ['Súper brinco', '1f998'] }, SAC = { e: 0, t: 0, vio: 0, toca: 0, ign: 0, g: [0, 0, 0], on: false, no: false };
/** Junta qué tan fuerte se mueve el celular. La gravedad se quita */
function sacude(ev) {
  const t = performance.now(), dt = Math.min(.2, (t - SAC.t) / 1000); SAC.t = t; let a = ev.acceleration, m; if (a && a.x !== null && a.x !== undefined) m = Math.hypot(a.x, a.y, a.z); else { a = ev.accelerationIncludingGravity; if (!a || a.x === null || a.x === undefined) return; const v = [a.x, a.y, a.z], k = Math.min(1, dt * 4); if (!SAC.vio) SAC.g = v; SAC.g = SAC.g.map((q, i) => q + (v[i] - q) * k); m = Math.hypot(...v.map((q, i) => q - SAC.g[i])); } SAC.vio = t; SAC.e = Math.max(m, SAC.e * Math.exp(-dt / .13));
}
function pideSensor() { if (!SAC.on) { SAC.on = true; addEventListener('devicemotion', sacude); } try { const D = window.DeviceMotionEvent; if (D?.requestPermission && !SAC.vio) D.requestPermission().then((r) => { SAC.no = r !== 'granted'; }).catch(() => { SAC.no = true; }); } catch { SAC.no = true; } }
addEventListener('click', (e) => { if (st?.F?.mo === 'luz' && e.target.closest?.('[data-a=listo]')) pideSensor(); });
addEventListener('pointerdown', (e) => { if (st?.F?.mo !== 'luz') return; if (e.target.closest?.('#lta')) { e.preventDefault(); if (performance.now() - SAC.vio > 1500 || !SAC.vio) { SAC.toca = performance.now(); vibra(10); } } if (e.target.closest?.('#pad.luc #ppo')) SAC.ign = performance.now() + 260; }, { passive: false });
addEventListener('click', (e) => { if (e.target.closest?.('#lta')) pideSensor(); });
setInterval(() => { if (!$('#pad.luc')) { if (st?.F?.mo === 'luz') PAD.x = 0; return; } const t = performance.now(), v = t - SAC.t > 250 ? 0 : SAC.e, x = t < SAC.ign ? 0 : Math.max(v < 2.4 ? 0 : Math.max(.3, Math.min(1, (v - 1) / 10)), t - SAC.toca < 330 ? .72 : 0), a = PAD.x; PAD.x = x; if (a > 0 && x === 0) padManda(true); const b = $('#lba'); if (b) b.style.transform = `scaleX(${x.toFixed(2)})`; }, 40);
function luzMsg(d) { const F = d.F, P = F.pr?.[yo.id]; libre = false; if (F.jk && F.jk !== PAD.k) { PAD.k = F.jk; PAD.p = PAD.i = 0; lEv = P?.e?.[0] || 0; lTx = ''; } if (P?.e && P.e[0] !== lEv) { lEv = P.e[0]; const t = P.e[1]; lTx = { visto: '¡Te vieron!', empuja: '¡Te empujaron!', auto: '¡Te salvó el hielo!', llega: '¡Cruzaste!', caja: '¡Cajita!' }[t] || ''; lHa = ahora() + 1700; vibra(t === 'visto' ? 350 : t === 'llega' ? [60, 40, 60, 40, 200] : t === 'caja' ? 30 : 120); } }
function luzVista(me) {
  const F = st.F, P = F.pr?.[yo.id], e = F.sem === yo.id; if (st.f === 'intro') return mensaje('Luz roja, luz verde', 'Agita tu celular para correr y déjalo quieto en la roja. Si te pide permiso, dile que sí', 'h/1f6a6.webp') + `<footer>${btn('listo', 'Listo', 'oro ' + (st.ls.includes(yo.id) ? 'no' : ''))}</footer>`; if (!P) return mensaje('Mira la laptop', 'Entras en la próxima partida', img(me));
  if (F.et === 'quien') return `<div id="pad" class="sol sqi" style="--c:${P.c}"><img src="${cara(me, e ? 'enojado' : 'alegre')}" alt=""><h1>${e ? '¡Eres el semáforo!' : '¡Te toca correr!'}</h1><p>${e ? 'Toca el botón para voltear y cachar a los que se muevan' : 'Agita tu celular para correr. Cuando voltee, ¡quieto!'}</p></div>`;
  return e ? `<div id="pad" class="sol lus" style="--c:${P.c}"><h1 id="lst"></h1><button id="pco"><span></span><i></i></button></div>` : `<div id="pad" class="sol luc" style="--c:${P.c}"><div id="pso"></div><div id="lbo"><i id="lba"></i></div><button id="ppo"></button><button id="lta"></button></div>`;
}
let luzA = '', luzT = 0;
function luzViva() {
  const F = st.F, P = F.pr?.[yo.id]; if (!P) return; const me = mio(), fi = F.et === 'gana', g = fi && F.gan === yo.id; if (F.luz !== luzA) { luzA = F.luz; luzT = ahora(); }
  if ($('#pad.lus')) { const q = (ahora() - luzT) / 1000, si = F.et === 'corre' && ((F.luz === 'verde' && q > .8) || (F.luz === 'roja' && q > .8)); pinta($('#lst'), fi ? (g ? '¡Ganaste!' : '¡Se te pasaron!') : F.et !== 'corre' ? 'Prepárate' : F.luz === 'roja' ? '¡Los estás viendo!' : F.luz === 'amarilla' ? 'Volteando…' : 'Estás de espaldas'); const b = $('#pco'); pinta(b.firstElementChild, F.luz === 'roja' ? 'Dar la espalda' : '¡Voltear!'); b.classList.toggle('no', !si); b.classList.toggle('ro', F.luz === 'roja'); return; }
  const b = $('#pso'); if (!b) return; const av = ahora() < lHa && lTx, p = PODLU[P.p], sen = performance.now() - SAC.vio < 1500 && SAC.vio; pinta(b, `<img src="${cara(me, fi ? (g ? 'alegre' : 'triste') : av && lTx === '¡Te vieron!' ? 'triste' : P.m ? 'alegre' : 'neutral')}" alt=""><b>${fi ? (g ? '¡Ganaste!' : '¡Casi!') : P.m ? '¡Cruzaste!' : av ? lTx : F.et === 'corre' ? '¡Mira la laptop!' : 'Prepárate'}</b><span>${P.a ? '<img src="h/1f9ca.webp" alt=""><em>Auto congelar</em>' : ''}</span>`); pinta($('#ppo'), p ? `<img src="h/${p[1]}.webp" alt=""><span>${p[0]}</span>` : '<span>Premio</span>'); $('#ppo').classList.toggle('no', !p); const l = $('#lta'); l.classList.toggle('mini', !!sen); pinta(l, sen ? '¡Agita tu celular!' : 'Toca rápido aquí para correr');
}
/* ---------- votación y cuadritos locos ---------- */
function votaVista(F) { const v = F.vo?.[yo.id] || D_voto(); return `<section class="vtc"><h1>${F.vg ? (F.vg === 'solo' ? '¡Cada quien por su lado!' : '¡En equipos!') : '¿Cómo jugamos?'}</h1>${F.vg ? '' : [['solo', 'Cada quien por su lado'], ['equi', 'Dos equipos']].map(([k, t]) => `<button data-a="cvo" data-v="${k}" class="bt ${v === k ? 'si' : ''}">${t}</button>`).join('')}<p>${F.vg ? 'Mira la laptop' : v ? 'Esperando a los demás' : 'Vota. Gana lo que escojan más'}</p></section>`; }
let vMio = null, vJk = ''; const D_voto = () => (vMio && st?.F?.et === 'vota' ? vMio : null);
function cuadMsg(d) { const F = d.F, P = F.pr?.[yo.id]; libre = false; if (F.et !== 'vota') vMio = null; if (F.jk && F.jk !== PAD.k) { PAD.k = F.jk; PAD.p = PAD.i = 0; lEv = P?.e?.[0] || 0; lTx = ''; } if (P?.e && P.e[0] !== lEv) { lEv = P.e[0]; const t = P.e[1]; lTx = { cae: '¡Te caíste!', bomba: '¡Bomba de pintura!', linea: '¡Línea completa!', veloz: '¡Súper velocidad!', congela: '¡Los congelaste!', hielo: '¡Te congelaron!' }[t] || ''; lHa = ahora() + 1800; if (lTx) vibra(t === 'cae' || t === 'hielo' ? 300 : [50, 30, 80]); } }
function cuadVista(me) {
  const F = st.F, P = F.pr?.[yo.id]; if (st.f === 'intro') return mensaje('Cuadritos locos', 'Mueve tu dedo para caminar y pintar', 'h/1f7e6.webp') + `<footer>${btn('listo', 'Listo', 'oro ' + (st.ls.includes(yo.id) ? 'no' : ''))}</footer>`; if (!F.js.includes(yo.id)) return mensaje('Mira la laptop', 'Entras en la próxima partida', img(me)); if (F.et === 'vota' || F.et === 'voto') return votaVista(F);
  if (F.et === 'equipos') { const e = miEq(); return `<div id="pad" class="sol sqi" style="--c:${COLG[e?.c] || '#8a3ffc'}"><img src="${cara(me, 'alegre')}" alt=""><h1>Eres de los ${e?.c === 'rojo' ? 'Rojos' : 'Azules'}</h1></div>`; } if (!P) return mensaje('Mira la laptop', 'Ya casi', img(me));
  return `<div id="pad" class="sol" style="--c:${P.c}"><div id="pjo"><div id="pba"><div id="ppa"></div></div></div><div id="pso"></div></div>`;
}
function cuadViva() { const F = st.F, P = F.pr?.[yo.id], b = $('#pso'); if (!P || !b) return; const me = mio(), av = ahora() < lHa && lTx, fi = F.et === 'gana', g = fi && F.gan?.includes(yo.id), ma = lTx === '¡Te caíste!' || lTx === '¡Te congelaron!'; pinta(b, `<img src="${cara(me, fi ? (g ? 'alegre' : 'triste') : av ? (ma ? 'triste' : 'alegre') : 'neutral')}" alt=""><b>${fi ? (g ? '¡Ganaste!' : '¡Casi!') : av ? lTx : F.et === 'corre' ? `${P.n} cuadritos` : 'Prepárate'}</b><span>${F.et === 'corre' && !av ? `<em>${F.eq ? 'Tu equipo va' : 'Vas'} en lugar ${P.l}</em>` : ''}</span>`); }
/* ---------- paintball rebotón ---------- */
const PODP = { triple: ['Tiro triple', '1f52b'], escudo: ['Escudo', '1f6e1'], veloz: ['Velocidad', '26a1'], gigante: ['Bola gigante', '1f52e'] };
function paintMsg(d) { const F = d.F, P = F.pr?.[yo.id]; libre = false; if (F.et !== 'vota') vMio = null; if (F.jk && F.jk !== PAD.k) { PAD.k = F.jk; PAD.p = PAD.i = 0; lEv = P?.e?.[0] || 0; lTx = ''; } if (P?.e && P.e[0] !== lEv) { lEv = P.e[0]; const [, t, x] = P.e; lTx = t === 'dano' ? `¡${x} te pegó!` : t === 'fuera' ? `¡${x} te pintó!` : t === 'pega' ? `¡Le diste a ${x}!` : t === 'vida' ? '¡Una vida más!' : t === 'escudazo' ? '¡Te salvó el escudo!' : PODP[t] ? `¡${PODP[t][0]}!` : ''; lHa = ahora() + 1700; vibra(t === 'dano' ? 300 : t === 'fuera' ? [300, 80, 300] : [40, 30, 60]); } }
function paintVista(me) {
  const F = st.F, P = F.pr?.[yo.id]; if (st.f === 'intro') return mensaje('Paintball rebotón', 'Pon tu celular acostado, como control', 'h/1f52b.webp') + `<footer>${btn('listo', 'Listo', 'oro ' + (st.ls.includes(yo.id) ? 'no' : ''))}</footer>`; if (!F.js.includes(yo.id)) return mensaje('Mira la laptop', 'Entras en la próxima partida', img(me)); if (F.et === 'vota' || F.et === 'voto') return votaVista(F);
  if (F.et === 'equipos') { const e = miEq(); return `<div id="pad" class="gca" style="--c:${COLG[e?.c] || '#8a3ffc'}"><div><img src="${img(me)}" alt=""><h1>Eres de los ${e?.c === 'rojo' ? 'Rojos' : 'Azules'}</h1></div></div>`; } if (!P) return mensaje('Mira la laptop', 'Ya casi', img(me)); if (F.et === 'gana') return mensaje(F.gan?.includes(yo.id) ? '¡Ganaste!' : '¡Casi!', 'Mira la laptop', img(me, F.gan?.includes(yo.id) ? 'f' : 't')); if (!P.v) return mensaje('Quedaste fuera', `Quedan ${F.qu}`, img(me, 't'));
  return `<div id="pad" class="npa ppb" style="--c:${P.c}"><div id="pjo"><div id="pba"><div id="ppa"></div></div></div><div id="pme"></div><div id="pvi"></div><button id="pco"><span>Disparar</span><i></i></button></div>`;
}
function paintViva() { const F = st.F, P = F.pr?.[yo.id], b = $('#pvi'); if (!P || !b) return; const me = mio(); pinta($('#pme'), `<img src="${cara(me, ahora() < lHa && /te peg/.test(lTx) ? 'triste' : 'neutral')}" alt=""><b>${ahora() < lHa && lTx ? esc(lTx) : F.et !== 'corre' ? 'Prepárate' : `Quedan ${F.qu}`}</b>`); pinta(b, `<div>${'<img src="h/2764.webp" alt="">'.repeat(P.v)}</div><p>${P.p.map((k) => `<img src="h/${PODP[k][1]}.webp" alt="">${PODP[k][0]}`).join(' ')}</p>`); }
/* ---------- torre de animales ---------- */
let toN = 0;
function torreVista(me) {
  const F = st.F, f = st.f, n = (i) => esc(J(i)?.n || ''); if (f === 'intro') return mensaje('Torre de animales', 'Pon tu animal sin que se caiga nada. Gana el último que quede', 'h/1f992.webp') + `<footer>${btn('listo', 'Listo', 'oro ' + (st.ls.includes(yo.id) ? 'no' : ''))}</footer>`;
  if (!F.tu) return mensaje('Mira la laptop', '', img(me)); if (!F.js.includes(yo.id)) return mensaje('Mira la laptop', 'Entras en la próxima partida', img(me)); if (F.et === 'fuera' && F.sale === yo.id) return mensaje('¡Se cayó!', 'Quedaste fuera', img(me, 't'), 'mal'); if (!F.viv.includes(yo.id)) return mensaje('Estás fuera', `Le toca a ${n(F.tu)}`, img(me, 't')) + caras();
  if (F.tu !== yo.id || F.et === 'fuera') return mensaje(F.et === 'fuera' ? `¡${n(F.sale)} queda fuera!` : `Le toca a ${n(F.tu)}`, 'Mira la laptop', img(me)) + caras(); if (F.et !== 'apunta' || pend.some((p) => p.k === 'baja')) return mensaje('¡Que no se caiga!', 'Mira la laptop', img(me));
  return `<section class="cgarra" style="--c:var(--oro)"><div class="cab"><h1>Te toca</h1><strong id="hseg"></strong></div><p>Mueve tu animal y suéltalo con cuidado</p><div id="riel"><button data-d="-1" aria-label="Izquierda">${FLE}<span>Izquierda</span></button><button data-d="1" aria-label="Derecha">${FLE}<span>Derecha</span></button></div><button id="bajar" data-a="bajar" class="bt oro">Soltar</button></section>`;
}
/* ---------- dibuja con la mano ---------- */
let mCol = '', mR = 0;
function manoVista(me) {
  const F = st.F, f = st.f, pal = F.pr?.[yo.id]; if (f === 'intro') return mensaje('Dibuja con la mano', 'Dibujas en el aire frente a la laptop y los demás escriben qué es', 'h/270b.webp') + `<footer>${btn('listo', 'Listo', 'oro ' + (st.ls.includes(yo.id) ? 'no' : ''))}</footer>`;
  if (!F.r) return mensaje('Mira la laptop', F.et === 'sincam' ? 'No se pudo usar la cámara' : 'Se está preparando la cámara', img(me)); if (F.r !== mR) { mR = F.r; mCol = ''; } if (F.dib !== yo.id || F.et === 'fin') return dibuVista(me);
  if (F.et === 'lista') return `<section class="msj pmi"><p>Tienes que dibujar</p><h1 class="${pal?.length > 11 ? 'lar' : ''}">${esc(pal)}</h1><p>No lo digas. Párate frente a la laptop y enseña la mano abierta</p></section>`;
  const c = pend.filter((x) => x.k === 'col').at(-1)?.v || F.col || mCol; return `<section class="hmn mco"><div class="hct"><h1>${esc(pal)}</h1><strong id="hseg"></strong></div><p>Escoge tu color</p><div class="mcl">${COLORES_D.map((x) => `<button data-a="mcol" data-v="${x}" class="${x === c ? 'si' : ''}" style="background:${x}" aria-label="Color"></button>`).join('')}</div><div class="may"><div><img src="h/270b.webp" alt="">Pinta</div><div><img src="h/261d.webp" alt="">Borra</div><div><img src="h/270a.webp" alt="">Se mueve</div></div></section>`;
}
/* ---------- garabato exprés ---------- */
let gaR = 0, gaL = false, gaV = -2;
function garaMsg(d) { const F = d.F; libre = false; if (!F.r) { gaR = 0; return; } if (F.r !== gaR) { gaR = F.r; dk = -F.r; dt = []; dv = 0; dOn = false; dc = COLORES_D[0]; gaL = false; gaV = -2; } if (F.et === 'junta' && !gaL && dt.length && F.dib.includes(yo.id) && !F.pila.includes(yo.id)) entregaG(); if (F.et === 'voltea' && F.v !== gaV) { gaV = F.v; if (F.ad === yo.id) vibra(60); } }
function entregaG() { if (gaL || !dt.length) return; gaL = true; dOn = false; manda('gar', { q: 'listo', r: gaR, t: dt }); vibra([40, 30, 80]); }
function garaVista(me) {
  const F = st.F, f = st.f, soy = F.ad === yo.id, P = F.pr?.[yo.id], n = (i) => esc(J(i)?.n || ''); if (f === 'intro') return mensaje('Garabato exprés', 'Uno adivina y los demás dibujan lo mismo lo más rápido que puedan', 'h/1f355.webp') + `<footer>${btn('listo', 'Listo', 'oro ' + (st.ls.includes(yo.id) ? 'no' : ''))}</footer>`;
  if (F.et === 'fin') { const g = F.fin?.g?.[yo.id] || 0; return mensaje(g ? `+${g} ${g === 1 ? 'punto' : 'puntos'}` : 'Sin puntos', `Era ${esc(F.fin?.p)}. Llevas ${F.pts[yo.id] || 0}`, img(me, g ? 'f' : 't')) + caras(); }
  if (soy) { if (F.et === 'voltea') return `<section class="hmn pad"><div class="hct"><h1>¿Qué es?</h1><strong id="hseg"></strong></div><p>Mira la laptop. Tienes una oportunidad con este dibujo</p><form id="gfor" data-v="${F.v}"><input id="gtxt" maxlength="30" autocomplete="off" autocorrect="off" spellcheck="false" autocapitalize="none" enterkeyhint="send" placeholder="Escribe qué es" aria-label="Escribe qué es"><button class="bt oro">Mandar</button></form></section>`; return F.et === 'mal' ? mensaje('No era eso', 'Sigue el otro dibujo', img(me, 't'), 'mal') : mensaje('Te toca adivinar', F.et === 'carta' ? 'No veas los celulares de los demás' : 'Están dibujando. Prepárate', img(me)); }
  if (!F.dib?.includes(yo.id)) return mensaje('Mira la laptop', 'Entras en la próxima ronda', img(me)) + caras();
  if (F.et === 'carta' && P) return `<section class="hmn gct"><div class="hct"><h1>${P.k < 0 ? '¿Cuál tocará?' : '¡Dibuja esto!'}</h1></div><div class="gcl">${P.ca.map((p, k) => `<div class="${P.k < 0 ? '' : k === P.k ? 'si' : 'gris'}"><img src="h/${INGR[k][0]}.webp" alt=""><span>${esc(p)}</span></div>`).join('')}</div>${F.loca ? '<p class="gav">¡Ronda loca! Vas a dibujar a ciegas</p>' : ''}</section>`;
  if (F.et === 'dibuja' && P && !gaL && !F.pila.includes(yo.id)) return `<section class="hmn pdi ${F.loca ? 'loc' : ''}"><div class="hct"><h1>${esc(P.ca[P.k])}</h1><strong id="hseg"></strong></div><canvas id="mpiz" width="700" height="770"></canvas><div class="pco">${COLORES_D.map((c) => `<button data-a="dcol" data-v="${c}" style="background:${c}" aria-label="Color"></button>`).join('')}<button data-a="dun" class="pbo" aria-label="Deshacer">${FLE}</button></div>${btn('gli', '¡Ya acabé!', 'oro')}</section>`;
  const l = F.pila.indexOf(yo.id); if (F.et === 'dibuja' || F.et === 'junta') return mensaje(l >= 0 ? `Lugar ${l + 1}` : gaL ? 'Enviando…' : 'Se acabó el tiempo', 'Mira la laptop', img(me)); return mensaje(F.au === yo.id ? '¡Es tu dibujo!' : 'Mira la laptop', F.et === 'mal' ? `${n(F.ad)} no le atinó` : `${n(F.ad)} está adivinando. ¡No digas nada!`, img(me));
}
/** Ronda loca: la hoja sale negra y solo se ve el pedacito de línea que vas dejando */
function pintaCiego(c) { const x = c.getContext('2d'), k = c.width / 1000; x.setTransform(k, 0, 0, k, 0, 0); x.fillStyle = '#0b0618'; x.fillRect(0, 0, 1000, 1100); const t = dt.at(-1), p = t?.[2]; if (!p || !dOn) return; const q = p.slice(-16); x.lineCap = x.lineJoin = 'round'; x.strokeStyle = x.fillStyle = t[0] === COLORES_D[0] ? '#ffffff' : t[0]; x.lineWidth = t[1]; x.beginPath(); x.moveTo(q[0], q[1]); for (let i = 2; i < q.length; i += 2) x.lineTo(q[i], q[i + 1]); if (q.length < 3) x.lineTo(q[0] + 1, q[1]); x.stroke(); }
/* ---------- control acostado: joystick y botones ---------- */
/** El control se dibuja acostado aunque el celular tenga bloqueado el giro */
const PAD = { i: 0, s: 0, x: 0, y: 0, c: 0, p: 0, k: '', id: null, ox: 0, oy: 0, bc: null, ue: '', ut: 0, can: 1, sin: false }, parado = () => innerHeight > innerWidth, girado = () => parado() && !$('#pad.sol'), local = (dx, dy) => (girado() ? [dy, -dx] : [dx, dy]);
const padAbierto = () => !!$('#pad'); function padManda(ya) { if (!PAD.k || !red) return; const m = [PAD.x.toFixed(2), PAD.y.toFixed(2), PAD.c, PAD.p, PAD.i, PAD.s].join(), t = ahora(); if (!ya && (t - PAD.ut < 70 || (m === PAD.ue && t - PAD.ut < 300))) return; PAD.ue = m; PAD.ut = t; red.enviar({ t: 'x', id: yo.id, k: PAD.k, x: +PAD.x.toFixed(2), y: +PAD.y.toFixed(2), c: PAD.c, p: PAD.p, i: PAD.i, s: PAD.s }); }
setInterval(() => { if (padAbierto()) padManda(); }, 40);
function padSuelta() { PAD.x = PAD.y = 0; PAD.id = null; const j = $('#pjo'); if (j) { j.classList.remove('tom'); j.style.removeProperty('--ox'); j.style.removeProperty('--oy'); } $('#ppa')?.style.removeProperty('transform'); padManda(true); }
addEventListener('pointerdown', (e) => {
  if (!padAbierto()) return; const a = e.target.closest?.('#pjo,#ppo,#pco,#pps'); if (!a) return; e.preventDefault(); if (a.id === 'pjo') { if (PAD.id !== null) return; PAD.id = e.pointerId; PAD.ox = e.clientX; PAD.oy = e.clientY; const b = a.getBoundingClientRect(), v = girado() ? [e.clientY - b.top, b.right - e.clientX] : [e.clientX - b.left, e.clientY - b.top]; a.style.setProperty('--ox', v[0] + 'px'); a.style.setProperty('--oy', v[1] + 'px'); a.classList.add('tom'); }
  if (a.id === 'pps') { PAD.s++; vibra(30); a.classList.add('tom'); setTimeout(() => a.classList.remove('tom'), 160); padManda(true); }
  if (a.id === 'pco') { PAD.i++; PAD.bc = e.pointerId; PAD.c = 1; PAD.tc = (PAD.tc || 0) + 1; a.classList.add('tom'); padManda(true); } if (a.id === 'ppo') { PAD.p++; vibra(30); a.classList.add('tom'); setTimeout(() => a.classList.remove('tom'), 160); padManda(true); }
}, { passive: false });
addEventListener('pointermove', (e) => { if (e.pointerId !== PAD.id) return; let [x, y] = local(e.clientX - PAD.ox, e.clientY - PAD.oy); const R = 58, d = Math.hypot(x, y); if (d > R) { x *= R / d; y *= R / d; } PAD.x = x / R; PAD.y = y / R; const p = $('#ppa'); if (p) p.style.transform = `translate(${x}px,${y}px)`; });
for (const k of ['pointerup', 'pointercancel']) addEventListener(k, (e) => { if (e.pointerId === PAD.id) padSuelta(); if (e.pointerId === PAD.bc) { PAD.bc = null; PAD.c = 0; $('#pco')?.classList.remove('tom'); padManda(true); } });
addEventListener('touchmove', (e) => { if (padAbierto()) e.preventDefault(); }, { passive: false }); addEventListener('contextmenu', (e) => { if (padAbierto()) e.preventDefault(); });
/* ---------- la casa de la abuela ---------- */
const ABU = casaCel({ PAD, parado, manda, manda1: (d) => red?.enviar(d), yo, st: () => st, J, btn, mensaje, vibra, ahora, caras, pend: () => pend }); window.JGA = ABU;
/* ---------- carrera de laberinto ---------- */
const PODL = { veloz: ['Súper velocidad', '26a1'], salto: ['Saltar pared', '1f998'], cascara: ['Cáscara', '1f34c'], hielo: ['Congelar', '1f9ca'], cambio: ['Cambiar lugar', '1f504'] }, COLPM = ['#ff2f92', '#25c6ff', '#ffc928', '#8a5cf0', '#ff7a1f', '#35d06a', '#f4f4ff', '#e8303a']; let lEv = 0, lTx = '', lHa = 0, lPo = null;
function labeMsg(d) { const F = d.F, P = F.pr?.[yo.id]; libre = false; if (F.jk && F.jk !== PAD.k) { PAD.k = F.jk; PAD.p = 0; PAD.can = 1; PAD.sin = false; lEv = 0; lTx = ''; lPo = null; } if (!P) return; if (P.p && P.p !== lPo) vibra([40, 30, 40]); lPo = P.p; if (P.e && P.e[0] !== lEv) { lEv = P.e[0]; const [, t, x] = P.e; lTx = t === 'hielo' ? `¡${x} te congeló!` : t === 'resbala' ? (x ? `Te resbalaste con la cáscara de ${x}` : '¡Te resbalaste con tu cáscara!') : t === 'cambio' ? `¡${x} cambió de lugar contigo!` : t === 'meta' ? `¡Llegaste en lugar ${x}!` : ''; lHa = ahora() + 2600; vibra(t === 'meta' ? [60, 40, 60, 40, 220] : 260); } }
function labeVista(me) {
  const F = st.F, f = st.f, P = F.pr?.[yo.id], k = F.js.indexOf(yo.id); if (f === 'intro') return mensaje('Carrera de laberinto', 'Pon tu celular acostado, como control', 'h/1f3c1.webp') + `<footer>${btn('listo', 'Listo', 'oro ' + (st.ls.includes(yo.id) ? 'no' : ''))}</footer>`;
  if (!P || F.et === 'puntos') { const g = P?.g; return mensaje(g ? `+${g} ${g === 1 ? 'punto' : 'puntos'}` : 'Mira la laptop', `Llevas ${F.pts[yo.id] || 0}`, img(me, g ? 'f' : 'a')); }
  return `<div id="pad" style="--c:${COLPM[k] || '#ff2f92'}"><div id="pjo"><div id="pba"><div id="ppa"></div></div></div><div id="pme"></div><button id="pco"><span>Correr</span><i></i></button><button id="ppo"></button></div>`;
}
function padViva() { document.body.classList.toggle('conpad', padAbierto()); if (!padAbierto()) { if (PAD.id !== null || PAD.c) { PAD.c = 0; PAD.bc = null; padSuelta(); } return; } if (st?.F?.mo === 'glad') return gladViva(); if (st?.F?.mo === 'noche') return nocheViva(); if (st?.F?.mo === 'pollos') return polloViva(); if (st?.F?.mo === 'luz') return luzViva(); if (st?.F?.mo === 'cuad') return cuadViva(); if (st?.F?.mo === 'paint') return paintViva(); if (st?.F?.mo !== 'laber') return; const F = st.F, P = F.pr?.[yo.id] || {}, me = mio(), p = P.p && PODL[P.p]; pinta($('#ppo'), p ? `<img src="h/${p[1]}.webp" alt=""><span>${p[0]}</span>` : '<span>Poder</span>'); $('#ppo').classList.toggle('no', !p); pinta($('#pme'), `<img src="${cara(me, 'neutral')}" alt=""><b>${ahora() < lHa ? esc(lTx) : P.l ? `Lugar ${P.l}` : F.et === 'corre' ? '¡Corre a la meta!' : `Eres ${esc(me?.n)}`}</b>`); }
setInterval(() => { if (!padAbierto()) return padViva(); const an = Math.hypot(PAD.x, PAD.y) > .18, dt = .1; if (PAD.c && an && !PAD.sin && st?.F?.et === 'corre') { PAD.can -= dt / 2.6; if (PAD.can <= 0) { PAD.can = 0; PAD.sin = true; } } else { PAD.can = Math.min(1, PAD.can + dt / 4.5); if (PAD.sin && PAD.can > .35) PAD.sin = false; } const b = $('#pco'); if (b && st?.F?.mo === 'laber') { b.style.setProperty('--n', PAD.can.toFixed(2)); b.classList.toggle('no', PAD.sin); } padViva(); }, 100);
/* ---------- Rey de los Jueguitos ---------- */
let robo = false;
function reyVista(me, f, jefe) {
  if (f !== 'tabla') robo = false;
  const R = st.R, p = R.pts[yo.id] ?? 0, lug = 1 + Object.values(R.pts).filter((x) => x > p).length, u = (n) => `${n} ${n === 1 ? 'juego' : 'juegos'}`;
  if (f === 'cuantos') return jefe ? `<section class="msj"><img src="h/1f451.webp" alt=""><h1>¿Cuántos juegos?</h1></section><footer>${R.op.map((n, i) => btn('cuantos', n === R.op.at(-1) && n > 5 ? `Todos (${n})` : u(n), ['oro', 'rosa', 'aqua'][i], n)).join('')}</footer>` : mensaje('Rey de los Jueguitos', `${esc(J(st.h)?.n)} está escogiendo cuántos juegos`, 'h/1f451.webp') + caras();
  if (f === 'sorteo' && R.d) return mensaje('¡Ronda doble!', 'El que gane se lleva 2', 'h/1f451.webp');
  if (f === 'sorteo') { const x = R.id && juego(R.id); return x ? mensaje(x.n, 'Prepárate', x.im) : mensaje('¿Qué juego sigue?', 'Mira la laptop', 'h/1f451.webp'); }
  if (f === 'tabla') { const g = R.g.includes(yo.id), mas = R.k < R.t || R.x, q = pend.some((x) => x.k === 'robo') ? [] : R.q?.[yo.id] || []; if (!q.length) robo = false;
    if (robo) return `<section class="hmn"><div class="hct"><h1>¿A quién le robas?</h1></div><p>Le quitas un juego ganado. Solo lo puedes hacer una vez</p><div class="hvo">${q.map((i) => `<button data-a="robo" data-v="${esc(i)}"><img src="${cara(J(i), 'neutral')}" alt=""><span>${esc(J(i)?.n)}<small>Tiene ${R.pts[i]}</small></span></button>`).join('')}</div>${btn('robar', 'Mejor no', '', 0)}</section>`;
    return mensaje(g ? '¡Ganaste este juego!' : `Vas en lugar ${lug}`, `Llevas ${u(p)} ${p === 1 ? 'ganado' : 'ganados'}`, img(me, g ? 'f' : 'a')) + (q.length || (jefe && mas) ? `<footer>${q.length ? btn('robar', 'Robar un juego', 'rosa', 1) : ''}${jefe && mas ? btn('seguir', 'Siguiente juego', 'oro') : ''}</footer>` : caras()); }
  const v = R.ver, or = Object.keys(R.pts).sort((a, b) => R.pts[b] - R.pts[a]).indexOf(yo.id) + 1; if (![1, 4].includes(v)) return v === 9 ? mensaje('Redoble de tambores', 'Mira la laptop', 'h/1f451.webp') : v && or === v ? mensaje(v === 3 ? '¡3er lugar!' : '¡2do lugar!', `Ganaste ${u(p)}`, img(me, 'f'), 'bien') : mensaje('¿Quién será el Rey?', 'Mira la laptop', 'h/1f451.webp');
  const g = st.g === yo.id; return mensaje(g ? '¡Eres el Rey!' : `Ganó ${esc(J(st.g)?.n)}`, g ? 'Rey de los Jueguitos' : `Quedaste en lugar ${lug}`, g ? img(me, 'f') : img(me, 't'), g ? 'bien' : '') + (v === 4 && (jefe || g) ? `<footer>${btn('fin', 'Otra vez', 'oro', 'rev')}${btn('fin', 'Menú', '', 'menu')}</footer>` : caras());
}
/* ---------- ¡esquiva! ---------- */
let eCd = 0; function esqVista(me) {
  const F = st.F, f = st.f; if (f === 'intro') return mensaje('¡Esquiva!', 'Uno se pone frente a la laptop y los demás le avientan pasteles', 'h/1f967.webp') + `<footer>${btn('listo', 'Listo', 'oro ' + (st.ls.includes(yo.id) ? 'no' : ''))}</footer>`;
  if (F.et === 'camara') return mensaje('Preparando la cámara', 'Si la laptop pregunta, toca Permitir', 'h/1f967.webp'); if (F.et === 'sincam') return mensaje('No se pudo usar la cámara', 'Mira la laptop', img(me, 't'));
  if (F.et === 'quien') { const p = pend.find((x) => x.k === 'quien'); return `<section class="hmn"><div class="hct"><h1>¿Quién está frente a la cámara?</h1></div><div class="hvo">${F.falt.map((i) => `<button data-a="quien" data-v="${esc(i)}" class="${p ? (p.v === i ? 'hna' : 'gris') : ''}"><img src="${cara(J(i), 'alegre')}" alt=""><span>${esc(J(i)?.n)}</span></button>`).join('')}</div></section>`; }
  const n = esc(J(F.tu)?.n || ''); if (F.tu === yo.id) return mensaje('Es tu turno', 'Deja el celular y mira la laptop', img(me)); if (F.et === 'va' || F.et === 'cuenta') { const c = ahora() < eCd || F.et === 'cuenta'; return `<section class="hmn eti"><div class="hct"><h1>¡Aviéntale a ${n}!</h1></div><p>${F.et === 'cuenta' ? 'Prepárate…' : c ? 'Sacando otro pastel…' : 'Toca dónde le vas a pegar'}</p><div class="epz ${c ? 'no' : ''}"><img src="${img(J(F.tu))}" alt="">${[0, 1, 2].map((f) => [0, 1, 2].map((c2) => `<button data-a="tira2" data-v="${c2}${f}" ${c ? 'disabled' : ''} aria-label="${['Arriba', 'En medio', 'Abajo'][f]} ${['izquierda', 'centro', 'derecha'][c2]}"></button>`).join('')).join('')}</div><strong class="epu">${F.pts[yo.id] || 0} puntos</strong></section>`; } return mensaje(`Turno de ${n}`, `Lleva ${F.pts[F.tu] || 0}`, cara(J(F.tu), 'neutral')) + caras();
}
/* ---------- infla el globo ---------- */
let gk = '', gToc = 0, gMan = 0, gRol = '', gEv = -1, gAv = '', gAvh = 0; const miEq = () => st?.F?.eq?.find((e) => e.m.includes(yo.id));
function globoMsg(d) {
  const F = d.F; libre = false; if (F.jk && F.jk !== gk) { gk = F.jk; gToc = gMan = 0; gRol = ''; gEv = -1; } const e = miEq(); if (!e || d.f !== 'globo') return; const rol = (e.inf === yo.id ? 'i' : '') + (e.ata === yo.id ? 'a' : ''); if (F.et === 'juega' && rol !== gRol) { if (gRol) vibra([90, 50, 90]); gRol = rol; }
  if (e.ev && e.ev[1] !== gEv) { gEv = e.ev[1]; gAv = e.ev[0]; gAvh = ahora() + 900; vibra(gAv === 'bien' ? [40, 40, 90] : gAv === 'pum' ? 300 : 120); setTimeout(dibuja, 930); }
}
const inflaMas = () => { gToc++; vibra(12); const b = $('#inflar'); if (b) { b.classList.remove('gp1'); void b.offsetWidth; b.classList.add('gp1'); } };
setInterval(() => { if (gToc !== gMan && st?.f === 'globo') { gMan = gToc; red?.enviar({ t: 'x', id: yo.id, g: gToc, k: gk }); } }, 90);
function globoVista(me) {
  const F = st.F, f = st.f; if (f === 'intro') return mensaje('Infla el globo', 'Uno infla y el otro amarra. Que no quede chiquito y que no truene', 'g/rosa.webp') + `<footer>${btn('listo', 'Listo', 'oro ' + (st.ls.includes(yo.id) ? 'no' : ''))}</footer>`;
  const e = miEq(); if (!e) return mensaje('Mira la laptop', '', img(me)); const ot = e.m.find((i) => i !== yo.id), n = ot && esc(F.bots?.[ot]?.n || J(ot)?.n), col = ['rosa', 'aqua', 'oro', 'vio'][e.c], inf = e.inf === yo.id, ata = e.ata === yo.id;
  if (F.et === 'equipos') return mensaje(n ? `Tu pareja es ${n}` : 'Uno contra otro', n ? (inf ? 'Tú empiezas inflando' : 'Tú empiezas amarrando') : 'Tú inflas y tú amarras', `g/${col}.webp`); if (F.et === 'fin') return mensaje('¡Tiempo!', `Hicieron ${e.n} ${e.n === 1 ? 'globo' : 'globos'}`, `g/${col}.webp`);
  const av = ahora() < gAvh ? gAv : ''; return `<section class="glm e-${col}"><div class="hct"><h1>${av === 'bien' ? '¡Bien!' : av === 'pum' ? '¡Tronó!' : av === 'chico' ? 'Muy chiquito' : inf && ata ? 'Infla y amarra' : inf ? '¡Infla!' : 'Tú amarras'}</h1><strong>${e.n}</strong></div>${inf ? `<button id="inflar" aria-label="Inflar"><img src="g/${col}.webp" alt="" draggable="false"><span>Toca muy rápido</span></button>` : '<p>Mira la laptop. Amarra cuando el globo pase la rayita</p>'}${ata ? `<button id="amarrar" class="${inf ? '' : 'gra'}">¡Amarrar!</button>` : ''}</section>`;
}
/* ---------- escondidas ---------- */
let xE = '', xCar = false; const mandoE = (n, k) => pend.find((x) => x.k === 'esc' && x.v.n === n && x.v.k === k)?.v.l;
function esconMsg(d) {
  const F = d.F; libre = false; if (!xCar) { xCar = true; for (const l in LUGARES) new Image().src = `m/${l}.webp`; }
  const e = F.et + F.n + (F.et === 'busca' ? F.ab.length : ''); if (d.f !== 'escon' || e === xE) return; xE = e; if (F.et === 'esconde' && F.esc.includes(yo.id)) vibra(50); if (F.et === 'busca' && F.bu === yo.id) vibra([50, 60, 50]); if (F.et === 'fin' && F.sal?.includes(yo.id)) vibra([60, 40, 60, 40, 200]);
}
function esconVista(me) {
  const F = st.F, f = st.f; if (f === 'intro') return mensaje('Escondidas', 'Escoge dónde esconderte y no enseñes tu celular', 'h/1f50e.webp') + `<footer>${btn('listo', 'Listo', 'oro ' + (st.ls.includes(yo.id) ? 'no' : ''))}</footer>`;
  const soy = F.bu === yo.id, B = esc(J(F.bu)?.n), en = F.mio?.[yo.id] || (F.et === 'esconde' ? mandoE(F.n, -1) : null), fotos = (l, a, s) => `<div class="mlu">${Object.entries(LUGARES).map(([k, p]) => `<button data-a="${a}" data-v="${k}" class="${s === k ? 'si' : s || l.includes(k) ? 'gris' : ''}" ${s || l.includes(k) ? 'disabled' : ''}><img src="m/${k}.webp" alt=""><span>${p.n}</span></button>`).join('')}</div>`, tit = (t, s) => `<div class="hct"><h1>${t}</h1><strong id="hseg"></strong></div><p>${s}</p>`;
  if (F.et === 'lista') return soy ? mensaje('Tú buscas', 'Espera a que se escondan', img(me)) : mensaje(`Busca ${B}`, 'Prepárate para esconderte', img(me));
  if (!soy && !F.esc.includes(yo.id)) return mensaje('Mira la laptop', 'Entras en la próxima ronda', img(me)) + caras();
  if (F.et === 'esconde') return soy ? mensaje('Tú buscas', 'Se están escondiendo. No veas sus celulares', img(me)) : `<section class="hmn">${tit(en ? 'Escondido' : '¿Dónde te escondes?', en ? `Estás en ${LUGARES[en].en}` : 'Toca un lugar')}${fotos([], 'metete', en)}</section>`;
  if (F.et === 'busca' && soy) { const k = mandoE(F.n, F.ab.length); return `<section class="hmn">${tit('¿Dónde buscas?', F.q === 1 ? 'Te queda 1 oportunidad' : `Te quedan ${F.q} oportunidades`)}${fotos(F.ab, 'abre', k)}</section>`; }
  if (F.et === 'fin') { const s = F.sal.includes(yo.id); return soy ? mensaje(F.ha.length ? `Encontraste a ${F.ha.length}` : 'No encontraste a nadie', `Llevas ${F.pts[yo.id]} de ${F.meta}`, img(me, F.ha.length ? 'f' : 't')) : mensaje(s ? '¡Te salvaste!' : 'Te encontraron', `${s ? '2 puntos más. ' : ''}Llevas ${F.pts[yo.id]} de ${F.meta}`, img(me, s ? 'f' : 't')) + caras(); }
  if (soy) return mensaje('Mira la laptop', '', img(me)); const ha = F.ha.includes(yo.id); return mensaje(ha ? 'Te encontraron' : 'Sigues escondido', ha ? 'Anima a los demás' : `Estás en ${LUGARES[en]?.en || ''}`, ha ? img(me, 't') : `m/${en}.webp`, ha ? '' : 'mesc') + caras();
}
/* ---------- impostor ---------- */
let libre = false, hEt = '', hCar = false, hLeidos = 0, seguro = '', rt = null, hechos = '';
const qn = (i) => esc(st.F.bots?.[i]?.n || J(i)?.n || ''), qi = (i) => st.F.bots?.[i]?.im || cara(J(i), 'neutral'), mando = (q) => pend.find((x) => x.k === 'cas' && x.v.q === q)?.v, lista = (l) => l.map(qn).join(', ').replace(/, ([^,]*)$/, ' y $1');
function casaMsg(d) {
  const F = d.F; if (!hCar) { hCar = true; precargaRetos(); } if (d.f === 'intro') { hLeidos = 0; libre = false; hEt = ''; seguro = ''; rt = null; hechos = ''; }
  const e = F.et + F.r + (F.k || ''); if (d.f === 'casa' && e !== hEt) { hEt = e; seguro = ''; if (['quieren', 'habla', 'vota'].includes(F.et) || (F.et === 'turno' && F.tu === yo.id)) vibra(45); } if (d.f === 'final') libre = false; if (libre) hLeidos = F.pr?.[yo.id]?.chat?.length || 0;
  if (rt && rt.k !== F.k) rt = null; if (d.f === 'casa' && F.et === 'turno' && F.tu === yo.id && F.ini && F.res === null && !rt && hechos !== F.k) empieza();
}
/** El juego corre aquí, en el celular, y la laptop recibe cómo va */
function empieza() {
  const F = st.F; if (F?.et !== 'turno' || F.tu !== yo.id || rt?.k === F.k || hechos === F.k) return; rt = { k: F.k, j: new Reto(F.pide, (F.r - 1) / (RONDAS - 1)), a: performance.now(), e: 0 }; hechos = F.k; manda('cas', { q: 'ini', r: F.r, k: F.k }); vibra(30); libre = false; dibuja(); requestAnimationFrame(cuadro);
}
function cuadro(t) {
  const q = rt; if (!q) return; requestAnimationFrame(cuadro); let dt = Math.min(.25, Math.max(0, (t - q.a) / 1000)); q.a = t; for (; dt > 0; dt -= .016) { q.auto?.paso(Math.min(.016, dt)); q.j.paso(Math.min(.016, dt)); }
  const s = q.j.s, c = $('#reto'), fin = s.fin !== null; if (c) { const w = Math.round(c.clientWidth * Math.min(2, devicePixelRatio || 1)); if (w && c.width !== w) { c.width = w; c.height = Math.round(w * H / W); } dibujaReto(c.getContext('2d'), q.j.id, s, t / 1000); }
  if (t - q.e > 90 && !q.ya) { q.e = t; red?.enviar({ t: 'x', id: yo.id, k: q.k, s: JSON.parse(JSON.stringify(s, (_, v) => (typeof v === 'number' ? Math.round(v * 100) / 100 : v))) }); }
  if (fin && !q.ya) { q.ya = 1; manda('cas', { q: 'res', r: st.F.r, k: q.k, ok: s.fin ? 1 : 0 }); vibra(s.fin ? [50, 40, 120] : 260); dibuja(); }
}
function dedo(e, f) { const c = $('#reto'); if (!c || !rt) return; const b = c.getBoundingClientRect(); rt.j[f]((e.clientX - b.left) / b.width * W, (e.clientY - b.top) / b.height * H); }
function casaVista(me) {
  const F = st.F, f = st.f, jefe = st.h === yo.id, P = F.pr?.[yo.id] || {};
  if (f === 'intro') return mensaje('Impostor', 'Cuiden al hámster. El impostor falla a propósito. No enseñes tu celular', 'h/h-feliz.webp') + `<footer>${btn('listo', 'Listo', 'oro ' + (st.ls.includes(yo.id) ? 'no' : ''))}</footer>`;
  if (f === 'final') { const g = P.rol ? F.fin?.g === 'imp' : F.fin?.g === 'cui'; return mensaje(g ? '¡Ganaste!' : 'Perdiste', F.fin?.g === 'cui' ? 'Salvaron al hámster' : 'El hámster se escapó', img(me, g ? 'f' : 't'), g ? 'bien' : 'mal') + (jefe && !st.R ? `<footer>${btn('fin', 'Revancha', 'oro', 'rev')}${btn('fin', 'Menú', '', 'menu')}</footer>` : caras()); }
  if (F.et === 'papel') return mensaje(P.rol ? 'Eres impostor' : 'Eres cuidador', P.rol ? `${P.otro?.length ? `El otro es ${lista(P.otro)}. ` : P.dos ? 'Hay otro, encuéntralo. ' : ''}Falla los juegos sin que se note que es a propósito` : 'Gana los juegos y descubre al impostor', P.rol ? 'h/1f608.webp' : 'h/h-feliz.webp');
  if (!F.viv.includes(yo.id)) return mensaje('Quedaste fuera', 'Anima a los demás', 'h/1f47b.webp') + caras();
  const lib = P.chat ? `<footer class="hlib">${btn('libreta', `Chat secreto${P.chat.length > hLeidos ? '<i></i>' : ''}`, '')}</footer>` : '', seg = '<strong id="hseg"></strong>', R = RETOS[F.pide];
  if (F.et === 'turno' && F.tu === yo.id) {
    if (rt && F.res === null) return `<section class="hmn hju"><p>${R.c}</p><canvas id="reto" width="600" height="660"></canvas></section>`;
    if (F.res !== null || hechos === F.k) { const ok = F.res === null ? null : F.res; return ok === null ? mensaje('Mira la laptop', '') : mensaje(ok ? '¡Lo lograste!' : F.in ? 'Fallaste' : 'Casi', ok ? '' : F.in ? 'Se pierde un corazón' : 'Te queda un intento', `h/h-${ok ? 'feliz' : 'triste'}.webp`); }
    return mensaje(F.in ? 'Último intento' : 'Es tu turno', R.c, `h/${R.ico}.webp`) + `<footer>${btn('empieza', 'Empezar', 'oro late')}</footer>`;
  }
  if (F.et === 'pide') return mensaje(R.n, F.at.includes(yo.id) ? 'Te toca jugar. Espera tu turno' : `Juegan ${lista(F.at)}`, `h/${R.ico}.webp`) + lib;
  if (F.et === 'turno') return mensaje(`Turno de ${qn(F.tu)}`, F.at.includes(yo.id) && !F.sale[yo.id] ? 'Luego vas tú' : 'Mira la laptop', qi(F.tu)) + lib;
  const sem = P.bl?.length ? `<div class="hex"><p>Esconder semilla apestosa. Te quedan ${P.se}</p><div>${P.bl.map((x) => btn('sem', seguro === 's' + x ? '¿Seguro?' : qn(x), '', x)).join('')}</div></div>` : '', ol = P.ol ? `<p class="hol">${P.ol === 'si' ? '¡Había una semilla! Te salvaste' : 'Tu mochila estaba limpia'}</p>` : btn('oler', seguro === 'o' ? '¿Seguro? Solo una vez' : 'Oler mi mochila', 'hmoc ' + (mando('oler') ? 'no' : ''));
  const bus = P.bu === 0 && !mando('busca') ? `<div class="hex hbu"><p>¿Quién crees que es el otro impostor?</p><div>${F.viv.filter((i) => i !== yo.id).map((i) => btn('busca', qn(i), '', i)).join('')}</div></div>` : P.bu ? `<p class="hol">No es ${qn(P.bu)}. Intenta en la otra ronda</p>` : '';
  const mis = P.mis ? `<div class="hmi"><b>Misión secreta</b>${MISIONES[P.mis[0]].replace('{x}', P.mis[1] ? qn(P.mis[1]) : '')}<small>${P.rol ? 'Premio: la siguiente vez que falles dos veces se van 2 corazones' : 'Premio: el hámster recupera un corazón'}</small></div>` : '';
  if (F.et === 'quieren') { const s = F.qui.includes(yo.id) || mando('sino'); return `<section class="hmn"><div class="hct"><h1>${s ? 'Listo' : '¿Quieres discutir?'}</h1>${seg}</div>${s ? '<p>Faltan los demás</p>' : `<div class="dos hsn">${btn('sino', 'Sí', 'rosa', 1)}${btn('sino', 'No', 'aqua', 0)}</div>`}${sem}${ol}</section>${lib}`; }
  if (F.et === 'habla') { const s = F.sal.includes(yo.id) || mando('salta'); return `<section class="hmn"><div class="hct"><h1>¡Discutan!</h1>${seg}</div>${mis}${btn('salta', s ? 'Esperando a los demás' : 'Saltar y votar ya', 'rosa ' + (s ? 'no' : ''))}${sem}${bus}${ol}</section>${lib}`; }
  if (F.et === 'vota') {
    const s = F.vot.includes(yo.id) || mando('voto'), no = F.chicos && !P.q, l = F.viv.filter((i) => i !== yo.id);
    return `<section class="hmn"><div class="hct"><h1>${s ? 'Ya votaste' : F.chicos ? '¿A quién acusas?' : '¿Quién es?'}</h1>${seg}</div>${mis}${s ? '<p>Faltan los demás</p>' : `${F.chicos ? `<p>${no ? 'Ya no te quedan acusaciones' : `Te quedan ${P.q}`}</p>` : ''}<div class="hvo">${no ? '' : l.map((i) => `<button data-a="hvoto" data-v="${esc(i)}"><img src="${qi(i)}" alt=""><span>${qn(i)}</span></button>`).join('')}<button data-a="hvoto" data-v="nadie" class="hna">Nadie</button></div>`}${sem}${ol}</section>${lib}`;
  }
  return `<section class="msj"><img src="h/h-neutral.webp" alt=""><h1>Mira la laptop</h1></section>${lib}`;
}
/** Chat de los dos impostores que se conocen. Nadie más lo ve */
function libreta() {
  const c = $('#libreta'), P = st?.F?.pr?.[yo.id], ve = libre && st.f === 'casa' && dentro && !edita && P?.chat && st.F.et !== 'papel'; c.hidden = !ve; if (!ve) return;
  const F = st.F, ot = F.viv.filter((i) => i !== yo.id && !P.otro?.includes(i)); if (!c._h) { c._h = 1; c.innerHTML = `<div class="hct"><h1>Chat secreto</h1><button class="bt oro" data-a="libreta">Cerrar</button></div><p id="lrol"></p><div id="lmsg"></div><div id="lrap"></div><form id="lfor"><input id="ltxt" maxlength="70" autocomplete="off" enterkeyhint="send" placeholder="Escribe aquí" aria-label="Escribe aquí"><button class="bt oro">Mandar</button></form>`; }
  pinta($('#lrol'), `Solo lo leen tú y ${lista(P.otro)}`); const m = $('#lmsg'), h = P.chat.map((x) => `<p class="${x.i === yo.id ? 'mio' : ''}">${esc(x.t)}</p>`).join(''); if (m._t !== h) { m._t = h; m.innerHTML = h; m.scrollTop = 1e6; }
  const a = ot[F.r % Math.max(1, ot.length)], b = ot[(F.r + 2) % Math.max(1, ot.length)]; pinta($('#lrap'), (a ? [`Échale la culpa a ${qn(a)}`, 'Tú falla el juego', 'Disimula esta ronda', `Vota por ${qn(b)}`] : []).map((t) => `<button data-a="rapido">${t}</button>`).join(''));
}
function escribe(t) { t = t.trim().slice(0, 70); if (t && st.F?.pr?.[yo.id]?.chat) manda('cas', { q: 'chat', t }); }
function fiestaVista(me) {
  const F = st.F, k = enF(), f = st.f, jefe = st.h === yo.id, col = k >= 0 ? COLORES[k] : null;
  if (k < 0) return mensaje('Mira la laptop', 'Entras en la próxima', img(me)) + caras();
  if (F.mo === 'casa') return casaVista(me); if (F.mo === 'escon' && f !== 'podio') return esconVista(me); if (F.mo === 'globo' && f !== 'podio') return globoVista(me); if (F.mo === 'esquiva' && f !== 'podio') return esqVista(me); if (F.mo === 'dibuja' && f !== 'podio') return dibuVista(me); if (F.mo === 'mano' && f !== 'podio') return manoVista(me); if (F.mo === 'torre' && f !== 'podio') return torreVista(me); if (F.mo === 'laber' && f !== 'podio') return labeVista(me); if (F.mo === 'glad' && f !== 'podio') return gladVista(me); if (F.mo === 'noche' && f !== 'podio') return nocheVista(me); if (F.mo === 'pollos' && f !== 'podio') return polloVista(me); if (F.mo === 'gorra' && f !== 'podio') return gorraVista(me); if (F.mo === 'luz' && f !== 'podio') return luzVista(me); if (F.mo === 'cuad' && f !== 'podio') return cuadVista(me); if (F.mo === 'paint' && f !== 'podio') return paintVista(me); if (F.mo === 'abuela') return ABU.vista(me); if (F.mo === 'gara' && f !== 'podio') return garaVista(me);
  if (f === 'intro') { const l = st.ls.includes(yo.id); return (F.mo === 'campana' ? mensaje('Campanazo', 'Mira la mesa en la laptop. Si hay exactamente 5 de una fruta, toca la campana', 'p/campana.webp') : F.mo === 'garra' ? `<section class="msj"><div class="micolor" style="background:${col[1]}"></div><h1>Tu color es ${col[0].toLowerCase()}</h1><p>Agarra 3 peluches con ese borde</p></section>` : mensaje('Encuentra el personaje', 'Lee la pista en la laptop y toca aquí el animal correcto', img(me))) + `<footer>${btn('listo', 'Listo', 'oro ' + (l ? 'no' : ''))}</footer>`; }
  if (f === 'garra') return `<section class="cgarra" style="--c:${col[1]}"><div class="cab"><h1>${col[0]}</h1><strong id="gpt"></strong></div><p id="gav"></p><div id="riel"><button data-d="-1" aria-label="Izquierda">${FLE}<span>Izquierda</span></button><button data-d="1" aria-label="Derecha">${FLE}<span>Derecha</span></button></div><button id="bajar" data-a="bajar" class="bt oro">Bajar</button></section>`;
  if (f === 'campana') { const v = F.vi?.includes(yo.id), t = v && F.tu === yo.id && F.et === 'juega', av = ahora() < gHasta && gAviso; if (!v) return mensaje('Quedaste fuera', av || 'Anima a los demás', img(me, 't')) + caras();
    return `<section class="ccam"><p class="${av ? gBien : ''}">${av || (t ? 'Te toca tirar' : `Tira ${esc(J(F.tu)?.n)}`)}</p><button id="campana" class="${F.et !== 'juega' || cToco ? 'esp' : ''}" aria-label="Tocar la campana"><img src="p/campana.webp" alt="" draggable="false"></button><div class="qued"><strong>${F.mz?.[yo.id] ?? 0}</strong> ${F.mz?.[yo.id] === 1 ? 'carta' : 'cartas'}</div>${btn('tira', 'Tirar carta', 'oro ' + (t && !pend.some((x) => x.k === 'tira') ? 'late' : 'no'))}</section>`; }
  if (f === 'pista') { if (F.et === 'lista') return mensaje(`Ronda ${F.n}`, `Llevas ${F.pts[yo.id]} de ${F.meta}`); const ya = F.et === 'ya', g = F.gan; return `<section class="cpista"><p class="${ya ? (g?.i === yo.id ? 'ok' : 'na') : ''}">${ya ? (g?.i === yo.id ? '¡Punto para ti!' : g ? `Ganó ${esc(J(g.i)?.n)}` : 'Se acabó el tiempo') : eBlo > ahora() ? 'Fallaste. Espera' : eYa > 0 ? 'Enviado' : 'Toca el correcto'}</p><div class="doce ${!ya && eBlo > ahora() ? 'esp' : ''}">${eOps.map((a) => `<button data-a="toca" data-v="${a}" class="${eMal.includes(a) ? 'x' : ''} ${ya && F.si.includes(a) ? 'si' : ''} ${ya && !F.si.includes(a) ? 'gris' : ''}" aria-label="${ANIMALES[a]}"><img src="p/${a}-m.webp" alt="" draggable="false"><span>${ANIMALES[a]}</span></button>`).join('')}</div></section>`; }
  const g = F.eqg ? F.eqg.includes(yo.id) : st.g === yo.id, lug = F.eq ? 1 + new Set(F.eq.filter((e) => e.n > (miEq()?.n ?? 0)).map((e) => e.c)).size + (g ? 0 : +(F.eq.find((e) => e.m.includes(F.eqg[0])).n === miEq()?.n)) : (F.orden || []).indexOf(yo.id) + 1; return mensaje(g ? '¡Ganaste!' : 'Perdiste', g ? '' : `Quedaste en lugar ${lug}`, img(me, g ? 'f' : 't'), g ? 'bien' : 'mal') + (jefe && !st.R ? `<footer>${btn('fin', 'Revancha', 'oro', 'rev')}${btn('fin', 'Menú', '', 'menu')}</footer>` : caras());
}
function garraViva() { const r = $('#riel'); if (!r || st?.f !== 'garra' || !st.F) return; const k = enF(), lib = st.F.lib?.[k] && !pend.some((p) => p.k === 'baja'); $('#gpt').textContent = `${st.F.pts[yo.id]} de ${st.F.meta}`; $('#bajar').classList.toggle('no', !lib); const t = $('#gav'); t.textContent = ahora() < gHasta ? gAviso : lib ? 'Ponte justo encima y baja' : 'Agarrando…'; }
const FLE = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M62 14 26 50l36 36" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/></svg>';
let gd = 0, ga = 0;
/** Mientras se deja apretado un botón, la garra avanza hacia ese lado */
function mueveGarra() { const n = ahora(), dt = Math.min(.1, (n - ga) / 1000); ga = n; if (!gd || (st?.f !== 'garra' && st?.f !== 'torre')) return; const x = Math.min(1, Math.max(0, gx + gd * dt * .62)); if (x === gx) return; gx = x; if (n - gt > 95) { gt = n; red?.enviar({ t: 'x', id: yo.id, x: +gx.toFixed(4) }); } }
setInterval(mueveGarra, 25);
function paraGarra() { if (!gd) return; gd = 0; for (const b of document.querySelectorAll('#riel .ap')) b.classList.remove('ap'); red?.enviar({ t: 'x', id: yo.id, x: +gx.toFixed(4) }); }
function dibuja() {
  pinta($('#reg'), regalo && mio() ? `<div><img src="${cara({ ...mio(), w: regalo }, 'alegre')}" alt=""><h1>¡Te ganaste ${COSAS[regalo]}!</h1></div>` : '');
  const u = $('#ui'), hay = st && ahora() - visto < 7000; $('#red').hidden = !cod || hay; $('#red').textContent = st ? 'Se perdió la laptop. Buscándola…' : 'Buscando la laptop…';
  if (!cod) { pinta(u, `<section class="msj"><h1 class="logo">Jueguitos</h1><p>Escribe el código que sale en la laptop</p><input id="cod" maxlength="6" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" inputmode="text" aria-label="Código"></section><footer>${btn('cod', 'Entrar', 'oro')}</footer>`); return; }
  const jefe = st?.h === yo.id && dentro && !edita; $('#eng').hidden = !dentro || edita || !st; $('#panel').hidden = !panel;
  if (panel && st) { const o = st.js.filter((j) => j.i !== yo.id && j.i !== 'bot'); pinta($('#panel'), jefe ? panelCfg(st.cfg, { vib: yo.vib, terminar: st.f !== 'sala', jugadores: o.length ? `<div class="sacar"><h3>Jugadores</h3>${o.map((j) => `<div class="fila"><span>${esc(j.n)}</span><div class="ops"><button data-a="sacar" data-v="${esc(j.i)}">${conf === j.i ? '¿Seguro?' : 'Sacar'}</button></div></div>`).join('')}</div>` : '' }) : `<div class="panel"><h2>Ajustes</h2><div class="fila"><span>Vibración</span><div class="ops"><button data-a="vib" class="${yo.vib ? 'si' : ''}">${yo.vib ? 'Sí' : 'No'}</button></div></div><div class="pie"><button data-a="salir" class="peligro">${conf === 'salir' ? '¿Seguro?' : 'Salir del juego'}</button><button data-a="cerrar" class="oro">Listo</button></div></div>`); }
  if (!st || !mio() || edita) $('#libreta').hidden = true;
  if (edita) { document.body.dataset.f = 'perfil'; return perfil(); }
  if (!st || !mio()) { document.body.dataset.f = 'espera'; pinta(u, mensaje('Entrando…', st && st.js.length >= 8 ? 'La sala está llena' : '', img(yo))); return; }
  const l = ladoMio(); document.body.dataset.f = st.f; document.body.dataset.r = st.f === 'turno' && l ? (st.m.t === l ? 'dis' : 'ata') : st.f === 'res' && l ? (gano() ? 'bien' : 'mal') : st.f === 'fin' && l ? (st.g === yo.id ? 'bien' : 'mal') : (st.f === 'campeon' || st.f === 'rey') && st.g === yo.id ? 'bien' : st.f === 'final' && enF() >= 0 ? ((st.F.mo === 'abuela' ? (st.F.pr?.[yo.id]?.rol === 'travieso' ? 'travieso' : 'nietos') : st.F.pr?.[yo.id]?.rol ? 'imp' : 'cui') === st.F.fin?.g ? 'bien' : 'mal') : st.f === 'podio' && enF() >= 0 ? ((st.F.eqg ? st.F.eqg.includes(yo.id) : st.g === yo.id) ? 'bien' : 'mal') : '';
  pinta(u, vista()); dibuViva(); if (st.F?.mo === 'abuela') ABU.plati(); libreta(); reloj(); garraViva();
}
function reloj() { const hs = $('#hseg'); if (hs) hs.textContent = lim ? Math.ceil(Math.max(0, lim - ahora()) / 1000) : ''; const s = $('#seg'); if (!s || !st) return; const q = Math.max(0, lim - ahora()); s.textContent = String(Math.ceil(q / 1000)).padStart(2, '0'); $('#barra').style.width = Math.min(100, q / st.seg / 10) + '%'; if (q <= 0 && st.f === 'turno' && lim && sel !== null && env !== tn) confirma(); }
function confirma() { if (sel === null || env === tn || !ladoMio()) return; env = tn; manda('zona', { tn, z: sel }); vibra(40); dibuja(); }
function toque(a, v, b) {
  if (a === 'cod') { const c = limpiarCodigo($('#cod').value); if (c.length === 6) { location.hash = c; } return; }
  if (a === 'pers') { yo.p = v; dibuja(); } if (a === 'pais') { yo.c = v; dibuja(); }
  if (a === 'entrar') { yo.n = nombre($('#nom').value); if (!yo.n) { $('#nom').focus(); $('#nom').classList.add('falta'); return; } $('#nom').blur(); guarda(); edita = false; vuelve = !dentro; dentro = true; fuera = false; despierta(); saludo(); dibuja(); scrollTo(0, 0); }
  if (a === 'editar') { edita = true; dibuja(); }
  if (a === 'zona' && env !== tn) { sel = +v; vibra(15); dibuja(); } if (a === 'ok') confirma();
  if (a === 'listo' || a === 'seguir') manda(a); if (a === 'jugar' || a === 'fin' || a === 'cuantos') manda(a, v); if (a === 'bots' && !b.disabled) { manda('bots', +v); vibra(15); dibuja(); } if (a === 'abre') { manda('abre', +v); dibuja(); scrollTo(0, 0); }
  if (a === 'cvo') { vMio = v; manda('cvo', v); vibra(20); return dibuja(); }
  if (a === 'goo' || a === 'gopa') return gorraToca(a, v);
  if (a === 'bajar' && st?.f === 'torre' && !b.classList.contains('no')) { paraGarra(); manda('baja', { x: +gx.toFixed(4), n: toN }); vibra(40); dibuja(); }
  else if (a === 'bajar' && !b.classList.contains('no')) { paraGarra(); manda('baja', { x: +gx.toFixed(4) }); vibra(40); garraViva(); }
  if (a === 'toca') elige(v);
  if (a === 'tira' && !b.classList.contains('no')) { manda('tira', { n: st.F.n }); vibra(25); dibuja(); }
  if (['sino', 'hvoto', 'sem', 'oler', 'busca', 'salta'].includes(a) && st?.F?.mo === 'casa' && !b.classList.contains('no')) {
    if ((a === 'sem' || a === 'oler')) { const k = a === 'oler' ? 'o' : 's' + v; if (seguro !== k) { seguro = k; dibuja(); return; } seguro = ''; }
    const q = { hvoto: 'voto' }[a] || a; if (!mando(q)) manda('cas', { q, r: st.F.r, x: a === 'sino' ? +v : v }); vibra(25); dibuja();
  }
  if ((a === 'metete' || a === 'abre') && st?.F?.mo === 'escon') { const F = st.F, k = a === 'metete' ? -1 : F.ab.length; if (!mandoE(F.n, k)) manda('esc', { n: F.n, l: v, k }); vibra(30); dibuja(); }
  if (a === 'tira2' && ahora() >= eCd) { eCd = ahora() + 2600 * ((st.F.js.length > 5) ? 1.5 : 1); manda('tira2', { c: +v[0], f: +v[1] }); vibra([30, 20, 60]); dibuja(); setTimeout(dibuja, eCd - ahora() + 20); }
  if (a === 'quien' && !pend.some((x) => x.k === 'quien')) { manda('quien', v); vibra(30); dibuja(); }
  if (a === 'mcol' && st?.F?.mo === 'mano') { mCol = v; manda('col', v); vibra(20); dibuja(); }
  if (a === 'gli' && st?.F?.mo === 'gara') { entregaG(); dibuja(); }
  if (a === 'dcol') { dc = v; dibuViva(); } if (a === 'dun') { dt.pop(); dv = dt.at(-1)?.[2].length || 0; const t = dt.at(-1); red?.enviar({ t: 'x', id: yo.id, k: dk, n: dt.length, i: Math.max(0, dt.length - 1), c: t?.[0], w: t?.[1], f: 0, p: t ? t[2].slice(0, 800) : [] }); pintaMio(); vibra(15); }
  if (a === 'dpr' && dProp) { const [t, c] = dProp; dProp = null; adivina(+v ? c : t); const x = $('#ptxt'); if (x) { x.value = ''; x.focus(); } }
  if ((a === 'asa' || a === 'avo') && st?.F?.mo === 'abuela' && !b.classList.contains('no')) { ABU.boton(a, v); dibuja(); }
  if (a === 'robar') { robo = !!+v; dibuja(); scrollTo(0, 0); } if (a === 'robo' && robo) { robo = false; manda('robo', v); vibra([40, 40, 120]); dibuja(); }
  if (a === 'empieza') empieza();
  if (a === 'libreta') { libre = !libre; if (libre) hLeidos = st.F?.pr?.[yo.id]?.chat?.length || 0; else $('#ltxt')?.blur(); dibuja(); } if (a === 'rapido') escribe(b.textContent);
  if (a === 'pron') { prn = st.tn; manda('pron', { tn: st.tn, g: +v }); dibuja(); }
  if (a === 'cara') { red?.enviar({ t: 'r', id: yo.id, e: v }); vibra(10); b.classList.remove('salta'); void b.offsetWidth; b.classList.add('salta'); }
  if (a === 'ajustes') { panel = !panel; conf = null; dibuja(); } if (a === 'cerrar') { panel = false; dibuja(); } if (a === 'vib') { yo.vib = !yo.vib; guarda(); vibra(40); dibuja(); }
  if (a === 'cfg') { const k = b.dataset.k, x = lee(k, v); st.cfg[k] = x; manda('cfg', { k, v: x }); dibuja(); } if (a === 'menu') { manda('menu'); panel = false; dibuja(); }
  if (a === 'sacar') { if (conf === v) { manda('sacar', v); conf = null; } else conf = v; dibuja(); }
  if (a === 'salir') { if (conf === 'salir') { manda('salir'); panel = false; conf = null; } else conf = 'salir'; dibuja(); }
}
function elige(a) {
  const F = st?.F; if (!F || F.et !== 'juega' || eBlo > ahora() || eYa > 0 || eMal.includes(a) || eN !== F.n) return;
  if (F.si.includes(a)) { eYa = 1; manda('toca', { n: F.n, a, ms: Math.round(performance.now() - eT) }); vibra(40); } else { eMal.push(a); eBlo = ahora() + 2000; manda('mal', { n: F.n }); vibra(200); setTimeout(dibuja, 2030); }
  dibuja();
}
export async function movil() {
  document.body.className = 'movil'; gorritos(); document.body.innerHTML = `<main id="ui"></main><button id="eng" data-a="ajustes" aria-label="Ajustes" hidden>${ICO.engrane}</button><div id="red" hidden></div><div id="reg"></div><div id="libreta" hidden></div><div id="panel" hidden></div>`; document.addEventListener('submit', (e) => { e.preventDefault(); if (e.target.id === 'pfor') { const x = $('#ptxt'), v = x.value; x.value = ''; intenta(v); return; } if (e.target.id === 'gfor') { const v = $('#gtxt').value.trim(); if (limpia(v)) { manda('gar', { q: 'di', r: gaR, v: +e.target.dataset.v, t: v.slice(0, 30) }); $('#gtxt').blur(); e.target.classList.add('no'); vibra(30); } return; } const t = $('#ltxt'); if (t) { escribe(t.value); t.value = ''; } });
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) toque(b.dataset.a, b.dataset.v, b); }); document.addEventListener('input', (e) => { if (e.target.id === 'nom') { yo.n = e.target.value; e.target.classList.remove('falta'); } if (e.target.id === 'cod') e.target.value = limpiarCodigo(e.target.value); });
  let ag = false, dd = null, dl = null; addEventListener('pointerdown', (e) => { if (e.target.id === 'mpiz' && !dOn) { e.preventDefault(); dl = e.pointerId; lapiz(e, 'abajo'); return; } if (e.target.closest?.('#inflar')) { e.preventDefault(); inflaMas(); return; } if (e.target.closest?.('#amarrar')) { e.preventDefault(); manda('glo', { jk: gk }); vibra(40); return; } if (e.target.id === 'reto' && dd === null) { dd = e.pointerId; e.preventDefault(); dedo(e, 'abajo'); } else if (e.target.id === 'reto' && rt?.j.id === 'rueda') dedo(e, 'abajo'); const ti = e.target.closest?.('[data-a=tira]'); if (ti) toque('tira', '', ti); if (e.target.closest?.('#campana') && st?.F?.et === 'juega' && !cToco) { cToco = 1; manda('campana', { n: st.F.n, ms: Math.round(performance.now() - cT) }); vibra(60); dibuja(); setTimeout(() => { cToco = 0; dibuja(); }, 1600); } const gb = e.target.closest?.('#riel [data-d]'); if (gb) { e.preventDefault(); ag = true; gd = +gb.dataset.d; ga = ahora(); gb.classList.add('ap'); vibra(10); } }); addEventListener('pointermove', (e) => { if (dOn && e.pointerId === dl) { for (const q of e.getCoalescedEvents?.() || [e]) lapiz(q, 'mueve'); return; } if (e.pointerId === dd) dedo(e, 'mueve');  }); for (const x of ['pointerup', 'pointercancel']) addEventListener(x, (e) => { if (dOn && e.pointerId === dl) lapiz(e, 'arriba'); if (ag) { ag = false; paraGarra(); } if (e.pointerId === dd) { dd = null; dedo(e, 'arriba'); } });
  addEventListener('hashchange', () => { if (limpiarCodigo(location.hash) !== cod) location.reload(); }); if (location.hash) cod = limpiarCodigo(location.hash.slice(1)); if (cod.length !== 6) cod = '';
  dibuja(); if (!cod) return; red = await conectar(cod, 'movil', recibe, (o) => { if (o) { red?.enviar({ t: 'v', id: yo.id }); setTimeout(() => { red?.enviar({ t: 'v', id: yo.id }); saludo(); }, 250); } }); window.JGM = { PAD, yo, piloto(ok) { if (rt && !rt.auto) rt.auto = new Piloto(rt.j, ok); return !!rt; }, get st() { return st; }, red };
  setInterval(saludo, 2500); setInterval(() => { if (pend.length) red.enviar(pend[0]); }, 600); setInterval(reloj, 100); setInterval(dibuja, 1000); document.addEventListener('visibilitychange', () => { if (!document.hidden) saludo(); });
}
