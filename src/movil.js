import { PERSONAJES, PAISES, ZONAS, bandera, pais } from './datos.js';
import { ANIMALES } from './animales.js';
import { COLORES } from './garra.js';
import { conectar, limpiarCodigo } from './red.js';
import { panelCfg, lee, CFG0 } from './ajustes.js';
import { esc, $, pinta, img, cara, nombre, despierta, ICO } from './util.js';
const K = 'jgt-yo' + (new URLSearchParams(location.search).get('yo') || ''), lee1 = () => { try { return JSON.parse(localStorage.getItem(K)); } catch { return null; } };
const yo = { id: '', n: '', p: 'leon', c: '', vib: true, ...(lee1() || {}) }; if (!yo.id) yo.id = Math.random().toString(36).slice(2, 12) + Date.now().toString(36).slice(-4);
const guarda = () => { try { localStorage.setItem(K, JSON.stringify(yo)); } catch {} };
let red = null, st = null, visto = 0, dentro = false, edita = true, vuelve = false, cod = '', panel = false, conf = null, lim = 0, sel = null, env = '', tn = '', n = 0, pend = [], antes = '', borr = null, prn = '';
const ahora = () => Date.now(), J = (i) => st?.js.find((x) => x.i === i), mio = () => J(yo.id), vibra = (p) => { if (yo.vib) try { navigator.vibrate?.(p); } catch {} };
n = Math.floor(ahora() / 100) % 1e10;
const saludo = () => { if (red && dentro) red.enviar({ t: 'h', id: yo.id, n: yo.n, p: yo.p, c: yo.c, n0: base, vuelve: vuelve ? 1 : 0 }); }; const base = n;
function manda(k, v) { const a = { t: 'a', id: yo.id, n: ++n, k, v }; pend.push(a); red?.enviar(a); }
function recibe(d) {
  if (!d || d.v !== 1) return; const f0 = st?.f, t0 = st?.tn; st = d; visto = ahora(); const ack = d.ack[yo.id] || 0; pend = pend.filter((a) => a.n > ack); lim = d.q ? ahora() + d.q : 0;
  if (d.tn !== t0 || d.f !== f0) { if (d.f === 'turno' && d.tn !== tn) { tn = d.tn; sel = null; env = ''; prn = ''; if (ladoMio()) vibra(60); } if (d.f === 'res' && f0 !== 'res' && ladoMio()) vibra(gano() ? [70, 50, 70, 50, 160] : 350); if (d.f === 'fin' && f0 !== 'fin' && ladoMio()) vibra(d.g === yo.id ? [100, 60, 100, 60, 300] : 500); if (d.f !== 'sala') conf = null; }
  if (auto) { auto = false; if (mio() && yo.n) { dentro = true; edita = false; despierta(); saludo(); } }
  if (dentro && edita && d.f !== 'sala' && mio()) edita = false;
  if (d.F) fiestaMsg(d);
  if (dentro && !edita) { const m = mio(); if (m) { vuelve = false; if (m.c !== yo.c && st.f === 'sala') { yo.c = m.c; guarda(); } entrado = true; } else if (entrado && d.sac?.includes(yo.id)) { entrado = false; dentro = false; edita = true; fuera = true; } }
  dibuja();
}
let gx = .5, gt = 0, gm = 0, gAviso = '', gHasta = 0, eN = 0, eT = 0, eBlo = 0, eMal = [], eYa = 0, eOps = [], cargadas = false, cN = -1, cE = '', cT = 0, cToco = 0, gBien = ''; const enF = () => (st?.F ? st.F.js.indexOf(yo.id) : -1);
let entrado = false, fuera = false, auto = true;
const ladoMio = () => (st?.m ? (st.m.a === yo.id ? 'a' : st.m.b === yo.id ? 'b' : null) : null), gano = () => (st.u?.gol ? st.u.t === yo.id : st.u?.d === yo.id);

/* ---------- pantallas ---------- */
const btn = (a, t, c = '', v = '') => `<button data-a="${a}" data-v="${esc(v)}" class="bt ${c}">${t}</button>`;
const mensaje = (t, s, im, c = '') => `<section class="msj ${c}">${im ? `<img src="${im}" alt="">` : ''}<h1>${t}</h1>${s ? `<p>${s}</p>` : ''}</section>`;
const caras = () => `<div class="caras">${['alegre', 'guino', 'enojado', 'triste'].map((e) => `<button data-a="cara" data-v="${e}" aria-label="Mandar cara ${e}"><img src="${cara(yo.p, e)}" alt=""></button>`).join('')}</div>`;
function perfil() {
  const u = $('#ui'); if (u._h !== 'perfil') { u._h = 'perfil'; u.innerHTML = `<section class="perfil"><h1>¿Quién juega?</h1><p id="fuera"></p><div id="yo"></div><label>Tu nombre<input id="nom" maxlength="10" autocomplete="off" autocapitalize="words" enterkeyhint="done" value="${esc(yo.n)}"></label><h2>Personaje</h2><div id="gp" class="gp"></div><h2>País</h2><div id="gc" class="gc"></div></section><footer><button class="bt oro" data-a="entrar">Entrar</button></footer>`; }
  const oc = new Set((st?.js || []).filter((j) => j.i !== yo.id).map((j) => j.c)); if (!yo.c || oc.has(yo.c)) { const libre = PAISES.find((x) => !oc.has(x.id)); if (libre) yo.c = libre.id; }
  $('#fuera').textContent = fuera ? 'Saliste de la partida. Puedes volver a entrar.' : (st && st.js.length >= 8 && !mio() ? 'La sala está llena. Son 8 como máximo.' : '');
  pinta($('#yo'), `<img src="${img(yo)}" alt="">`); pinta($('#gp'), PERSONAJES.map((x) => `<button data-a="pers" data-v="${x.id}" class="${x.id === yo.p ? 'si' : ''}" aria-pressed="${x.id === yo.p}"><img src="${cara(x.id, x.id === yo.p ? 'alegre' : 'neutral')}" alt=""><span>${x.n}</span></button>`).join(''));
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
    const v = st.js.filter((j) => j.o).length; return `<section class="elige"><h1>Elige el juego</h1><button data-a="jugar" data-v="penales" class="jg pen"><img src="i/portada.webp" alt=""><span>Penales<small>${v === 1 ? 'Contra Robo, mientras llega alguien' : v === 2 ? 'Uno contra uno' : 'El que gana se queda'}</small></span></button><button data-a="jugar" data-v="torneo" class="jg tor ${v < 3 ? 'no' : ''}" ${v < 3 ? 'disabled' : ''}>${ICO.copa}<span>Torneo<small>${v < 3 ? 'Desde 3 jugadores' : `Eliminatoria de ${v}`}</small></span></button><button data-a="jugar" data-v="garra" class="jg gar"><img src="p/panda-m.webp" alt=""><span>Garra de peluches<small>De 1 a 8, todos a la vez</small></span></button><button data-a="jugar" data-v="pista" class="jg pis"><img src="p/buho-m.webp" alt=""><span>Encuentra el personaje<small>De 1 a 8, todos a la vez</small></span></button><button data-a="jugar" data-v="campana" class="jg cpz"><img src="p/campana.webp" alt=""><span>Campanazo<small>Cartas, de 1 a 8</small></span></button></section>${caras()}<footer>${btn('editar', 'Cambiar personaje')}</footer>`;
  }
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
  const F = d.F, k = F.js.indexOf(yo.id); if (!cargadas) { cargadas = true; if (F.meta === 5) for (const a in ANIMALES) new Image().src = `p/${a}-m.webp`; } if (k < 0) return;
  if (d.f === 'intro') { gx = (k + .5) / F.js.length; gm = 0; cN = -1; gHasta = 0; gAviso = ''; eN = 0; }
  const m = F.msg?.[yo.id]; if (d.f === 'garra' && m && m.n !== gm) { gm = m.n; gAviso = { punto: '¡Lo tienes!', cae: 'Se te cayó', nada: 'No agarraste nada', ajeno: 'Ese no es de tu color' }[m.t]; gHasta = ahora() + 2200; vibra(m.t === 'punto' ? [60, 40, 60, 40, 140] : 120); }
  if (d.f === 'campana') {
    if (m && m.n !== gm) { gm = m.n; const u = (v) => `${v} ${v === 1 ? 'carta' : 'cartas'}`; gAviso = { gano: `¡Te llevas ${u(m.v)}!`, otro: `${m.v} se llevó todo`, mal: `Tocaste mal. Pagas ${u(m.v)}`, regalo: `${m.v} te dio una carta`, fuera: '' }[m.t]; gBien = m.t === 'gano' ? 'ok' : m.t === 'mal' ? 'na' : ''; gHasta = ahora() + 2600; if (m.t !== 'regalo') vibra(m.t === 'gano' ? [60, 40, 60, 40, 200] : m.t === 'mal' ? 400 : 90); }
    if (F.n !== cN || F.et !== cE) { if (F.n !== cN) cT = performance.now(); if (F.et === 'juega' && F.tu === yo.id && (F.n !== cN || cE !== 'juega')) vibra(50); cN = F.n; cE = F.et; cToco = 0; }
  }
  if (d.f === 'pista' && F.et === 'juega' && F.n !== eN) { eN = F.n; eT = performance.now(); eBlo = 0; eMal = []; eYa = 0; eOps = [...F.ops].sort(() => Math.random() - .5); vibra(40); }
  if (d.f === 'pista' && F.et === 'ya' && F.gan?.i === yo.id && eYa !== -F.n) { eYa = -F.n; vibra([60, 40, 160]); }
}
function fiestaVista(me) {
  const F = st.F, k = enF(), f = st.f, jefe = st.h === yo.id, col = k >= 0 ? COLORES[k] : null;
  if (k < 0) return mensaje('Mira la laptop', 'Entras en la próxima', img(me)) + caras();
  if (f === 'intro') { const l = st.ls.includes(yo.id); return (F.mo === 'campana' ? mensaje('Campanazo', 'Mira la mesa en la laptop. Si hay exactamente 5 de una fruta, toca la campana', 'p/campana.webp') : F.mo === 'garra' ? `<section class="msj"><div class="micolor" style="background:${col[1]}"></div><h1>Tu color es ${col[0].toLowerCase()}</h1><p>Agarra 3 peluches con ese borde</p></section>` : mensaje('Encuentra el personaje', 'Lee la pista en la laptop y toca aquí el animal correcto', img(me))) + `<footer>${btn('listo', 'Listo', 'oro ' + (l ? 'no' : ''))}</footer>`; }
  if (f === 'garra') return `<section class="cgarra" style="--c:${col[1]}"><div class="cab"><h1>${col[0]}</h1><strong id="gpt"></strong></div><p id="gav"></p><div id="riel"><div class="guia"></div><div id="gar">${ICO.garra}</div><span>Desliza el dedo</span></div><button id="bajar" data-a="bajar" class="bt oro">Bajar</button></section>`;
  if (f === 'campana') { const v = F.vi?.includes(yo.id), t = v && F.tu === yo.id && F.et === 'juega', av = ahora() < gHasta && gAviso; if (!v) return mensaje('Quedaste fuera', av || 'Anima a los demás', img(me, 't')) + caras();
    return `<section class="ccam"><p class="${av ? gBien : ''}">${av || (t ? 'Te toca tirar' : `Tira ${esc(J(F.tu)?.n)}`)}</p><button id="campana" class="${F.et !== 'juega' || cToco ? 'esp' : ''}" aria-label="Tocar la campana"><img src="p/campana.webp" alt="" draggable="false"></button><div class="qued"><strong>${F.mz?.[yo.id] ?? 0}</strong> ${F.mz?.[yo.id] === 1 ? 'carta' : 'cartas'}</div>${btn('tira', 'Tirar carta', 'oro ' + (t && !pend.some((x) => x.k === 'tira') ? 'late' : 'no'))}</section>`; }
  if (f === 'pista') { if (F.et === 'lista') return mensaje(`Ronda ${F.n}`, `Llevas ${F.pts[yo.id]} de ${F.meta}`); const ya = F.et === 'ya', g = F.gan; return `<section class="cpista"><p class="${ya ? (g?.i === yo.id ? 'ok' : 'na') : ''}">${ya ? (g?.i === yo.id ? '¡Punto para ti!' : g ? `Ganó ${esc(J(g.i)?.n)}` : 'Se acabó el tiempo') : eBlo > ahora() ? 'Fallaste. Espera' : eYa > 0 ? 'Enviado' : 'Toca el correcto'}</p><div class="doce ${!ya && eBlo > ahora() ? 'esp' : ''}">${eOps.map((a) => `<button data-a="toca" data-v="${a}" class="${eMal.includes(a) ? 'x' : ''} ${ya && F.si.includes(a) ? 'si' : ''} ${ya && !F.si.includes(a) ? 'gris' : ''}" aria-label="${ANIMALES[a]}"><img src="p/${a}-m.webp" alt="" draggable="false"><span>${ANIMALES[a]}</span></button>`).join('')}</div></section>`; }
  const g = st.g === yo.id, lug = (F.orden || []).indexOf(yo.id) + 1; return mensaje(g ? '¡Ganaste!' : 'Perdiste', g ? '' : `Quedaste en lugar ${lug}`, img(me, g ? 'f' : 't'), g ? 'bien' : 'mal') + (jefe ? `<footer>${btn('fin', 'Revancha', 'oro', 'rev')}${btn('fin', 'Menú', '', 'menu')}</footer>` : caras());
}
function garraViva() { const r = $('#riel'); if (!r || !st?.F) return; const k = enF(), lib = st.F.lib?.[k] && !pend.some((p) => p.k === 'baja'); $('#gar').style.left = `calc(26px + ${gx} * (100% - 52px))`; $('#gpt').textContent = `${st.F.pts[yo.id]} de ${st.F.meta}`; $('#bajar').classList.toggle('no', !lib); const t = $('#gav'); t.textContent = ahora() < gHasta ? gAviso : lib ? 'Ponte justo encima y baja' : 'Agarrando…'; }
function desliza(e) { const r = $('#riel'); if (!r) return; const b = r.getBoundingClientRect(); gx = Math.min(1, Math.max(0, (e.clientX - b.left - 26) / (b.width - 52))); garraViva(); const n = ahora(); clearTimeout(desliza.t); const va = () => { gt = ahora(); red?.enviar({ t: 'x', id: yo.id, x: +gx.toFixed(4) }); }; if (n - gt > 130) va(); else desliza.t = setTimeout(va, 135 - (n - gt)); }
function dibuja() {
  const u = $('#ui'), hay = st && ahora() - visto < 7000; $('#red').hidden = !cod || hay; $('#red').textContent = st ? 'Se perdió la laptop. Buscándola…' : 'Buscando la laptop…';
  if (!cod) { pinta(u, `<section class="msj"><h1 class="logo">Jueguitos</h1><p>Escribe el código que sale en la laptop</p><input id="cod" maxlength="6" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" inputmode="text" aria-label="Código"></section><footer>${btn('cod', 'Entrar', 'oro')}</footer>`); return; }
  const jefe = st?.h === yo.id && dentro && !edita; $('#eng').hidden = !dentro || edita || !st; $('#panel').hidden = !panel;
  if (panel && st) { const o = st.js.filter((j) => j.i !== yo.id && j.i !== 'bot'); pinta($('#panel'), jefe ? panelCfg(st.cfg, { vib: yo.vib, terminar: st.f !== 'sala', jugadores: o.length ? `<div class="sacar"><h3>Jugadores</h3>${o.map((j) => `<div class="fila"><span>${esc(j.n)}</span><div class="ops"><button data-a="sacar" data-v="${esc(j.i)}">${conf === j.i ? '¿Seguro?' : 'Sacar'}</button></div></div>`).join('')}</div>` : '' }) : `<div class="panel"><h2>Ajustes</h2><div class="fila"><span>Vibración</span><div class="ops"><button data-a="vib" class="${yo.vib ? 'si' : ''}">${yo.vib ? 'Sí' : 'No'}</button></div></div><div class="pie"><button data-a="salir" class="peligro">${conf === 'salir' ? '¿Seguro?' : 'Salir del juego'}</button><button data-a="cerrar" class="oro">Listo</button></div></div>`); }
  if (edita) { document.body.dataset.f = 'perfil'; return perfil(); }
  if (!st || !mio()) { document.body.dataset.f = 'espera'; pinta(u, mensaje('Entrando…', st && st.js.length >= 8 ? 'La sala está llena' : '', img(yo))); return; }
  const l = ladoMio(); document.body.dataset.f = st.f; document.body.dataset.r = st.f === 'turno' && l ? (st.m.t === l ? 'dis' : 'ata') : st.f === 'res' && l ? (gano() ? 'bien' : 'mal') : st.f === 'fin' && l ? (st.g === yo.id ? 'bien' : 'mal') : st.f === 'campeon' && st.g === yo.id ? 'bien' : st.f === 'podio' && enF() >= 0 ? (st.g === yo.id ? 'bien' : 'mal') : '';
  pinta(u, vista()); reloj(); garraViva();
}
function reloj() { const s = $('#seg'); if (!s || !st) return; const q = Math.max(0, lim - ahora()); s.textContent = String(Math.ceil(q / 1000)).padStart(2, '0'); $('#barra').style.width = Math.min(100, q / st.seg / 10) + '%'; if (q <= 0 && st.f === 'turno' && lim && sel !== null && env !== tn) confirma(); }
function confirma() { if (sel === null || env === tn || !ladoMio()) return; env = tn; manda('zona', { tn, z: sel }); vibra(40); dibuja(); }
function toque(a, v, b) {
  if (a === 'cod') { const c = limpiarCodigo($('#cod').value); if (c.length === 6) { location.hash = c; } return; }
  if (a === 'pers') { yo.p = v; dibuja(); } if (a === 'pais') { yo.c = v; dibuja(); }
  if (a === 'entrar') { yo.n = nombre($('#nom').value); if (!yo.n) { $('#nom').focus(); $('#nom').classList.add('falta'); return; } $('#nom').blur(); guarda(); edita = false; vuelve = !dentro; dentro = true; fuera = false; despierta(); saludo(); dibuja(); scrollTo(0, 0); }
  if (a === 'editar') { edita = true; dibuja(); }
  if (a === 'zona' && env !== tn) { sel = +v; vibra(15); dibuja(); } if (a === 'ok') confirma();
  if (a === 'listo' || a === 'seguir') manda(a); if (a === 'jugar' || a === 'fin') manda(a, v);
  if (a === 'bajar' && !b.classList.contains('no')) { clearTimeout(desliza.t); manda('baja', { x: +gx.toFixed(4) }); vibra(40); garraViva(); }
  if (a === 'toca') elige(v);
  if (a === 'tira' && !b.classList.contains('no')) { manda('tira', { n: st.F.n }); vibra(25); dibuja(); }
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
  document.body.className = 'movil'; document.body.innerHTML = `<main id="ui"></main><button id="eng" data-a="ajustes" aria-label="Ajustes" hidden>${ICO.engrane}</button><div id="red" hidden></div><div id="panel" hidden></div>`;
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) toque(b.dataset.a, b.dataset.v, b); }); document.addEventListener('input', (e) => { if (e.target.id === 'nom') { yo.n = e.target.value; e.target.classList.remove('falta'); } if (e.target.id === 'cod') e.target.value = limpiarCodigo(e.target.value); });
  let ag = false; addEventListener('pointerdown', (e) => { const ti = e.target.closest?.('[data-a=tira]'); if (ti) toque('tira', '', ti); if (e.target.closest?.('#campana') && st?.F?.et === 'juega' && !cToco) { cToco = 1; manda('campana', { n: st.F.n, ms: Math.round(performance.now() - cT) }); vibra(60); dibuja(); setTimeout(() => { cToco = 0; dibuja(); }, 1600); } if (e.target.closest?.('#riel')) { ag = true; desliza(e); } }); addEventListener('pointermove', (e) => { if (ag) desliza(e); }); for (const x of ['pointerup', 'pointercancel']) addEventListener(x, () => { ag = false; });
  addEventListener('hashchange', () => { if (limpiarCodigo(location.hash) !== cod) location.reload(); }); if (location.hash) cod = limpiarCodigo(location.hash.slice(1)); if (cod.length !== 6) cod = '';
  dibuja(); if (!cod) return; red = await conectar(cod, 'movil', recibe, (o) => { if (o) { red?.enviar({ t: 'v', id: yo.id }); setTimeout(() => { red?.enviar({ t: 'v', id: yo.id }); saludo(); }, 250); } }); window.JGM = { yo, get st() { return st; }, red };
  setInterval(saludo, 2500); setInterval(() => { if (pend.length) red.enviar(pend[0]); }, 600); setInterval(reloj, 100); setInterval(dibuja, 1000); document.addEventListener('visibilitychange', () => { if (!document.hidden) saludo(); });
}
