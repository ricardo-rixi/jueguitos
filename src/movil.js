import { PERSONAJES, PAISES, ZONAS, bandera, pais } from './datos.js';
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
  if (dentro && !edita) { const m = mio(); if (m) { vuelve = false; if (m.c !== yo.c && st.f === 'sala') { yo.c = m.c; guarda(); } entrado = true; } else if (entrado) { entrado = false; dentro = false; edita = true; fuera = true; } }
  dibuja();
}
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
    const v = st.js.filter((j) => j.o).length; return `<section class="elige"><h1>Elige el juego</h1><button data-a="jugar" data-v="penales" class="jg pen"><img src="i/portada.webp" alt=""><span>Penales<small>${v === 1 ? 'Contra Robo, mientras llega alguien' : v === 2 ? 'Uno contra uno' : 'El que gana se queda'}</small></span></button><button data-a="jugar" data-v="torneo" class="jg tor ${v < 3 ? 'no' : ''}" ${v < 3 ? 'disabled' : ''}>${ICO.copa}<span>Torneo<small>${v < 3 ? 'Desde 3 jugadores' : `Eliminatoria de ${v}`}</small></span></button><div class="prt"><div>${ICO.garra}<span>Garra de peluches<small>Muy pronto</small></span></div><div>${ICO.lupa}<span>Encuentra el personaje<small>Muy pronto</small></span></div></div></section>${caras()}<footer>${btn('editar', 'Cambiar personaje')}</footer>`;
  }
  if (f === 'llave') return mensaje(esc(st.T.n), turnoTorneo(), img(me)) + (jefe ? `<footer>${btn('seguir', 'Continuar', 'oro')}</footer>` : caras());
  if (f === 'versus' && l) { const o = J(l === 'a' ? m.b : m.a), k = st.ls.includes(l); return mensaje(`Contra ${esc(o?.n)}`, k ? 'Mira la laptop' : 'Son ' + m.ti + ' tiros cada uno. Elige un lugar de la portería y confirma. Al portero le toca adivinar.', img(me)) + `<footer>${btn('listo', 'Listo', 'oro ' + (k ? 'no' : ''))}</footer>`; }
  if (f === 'turno' && l) return zonas(m.t === l);
  if (f === 'tiro' && l) return mensaje('Mira la laptop', '', null, 'mira');
  if (f === 'res' && l) { const g = gano(), t = st.u.t === yo.id; return mensaje(t ? (g ? '¡Gol!' : 'Te la atajó') : g ? '¡Atajada!' : 'Te metieron gol', `${l === 'a' ? m.ga : m.gb} a ${l === 'a' ? m.gb : m.ga}`, img(me, g ? 'f' : 't'), g ? 'bien' : 'mal'); }
  if (f === 'fin' && l) { const g = st.g === yo.id; return mensaje(g ? '¡Ganaste!' : 'Perdiste', `${l === 'a' ? m.ga : m.gb} a ${l === 'a' ? m.gb : m.ga}${st.T ? (g ? '. Pasas de ronda' : '. Anima a los demás') : ''}`, img(me, g ? 'f' : 't'), g ? 'bien' : 'mal') + (st.T ? caras() : `<footer>${btn('fin', 'Revancha', 'oro', 'rev')}<div class="dos">${st.cola.some((i) => i !== m.a && i !== m.b) ? btn('fin', 'Siguiente', 'rosa', 'sig') : ''}${btn('fin', 'Menú', '', 'menu')}</div></footer>`); }
  if (f === 'campeon') { const g = st.g === yo.id, w = J(st.g); return mensaje(g ? '¡Campeón!' : `Ganó ${esc(w?.n)}`, g ? 'Ganaste el torneo' : 'Terminó el torneo', img(me, g ? 'f' : 't'), g ? 'bien' : '') + (jefe || g ? `<footer>${btn('fin', 'Otro torneo', 'oro', 'rev')}${btn('fin', 'Menú', '', 'menu')}</footer>` : caras()); }
  if (f === 'fin') { const w = J(st.g); return mensaje(`Ganó ${esc(w?.n)}`, st.T ? turnoTorneo() : st.cola[0] === yo.id ? 'Sigues tú' : '', img(me)) + caras() + (jefe && !st.T ? `<footer><div class="dos">${btn('fin', 'Siguiente', 'oro', 'sig')}${btn('fin', 'Menú', '', 'menu')}</div></footer>` : ''); }
  return m ? espectador() : mensaje('Mira la laptop', '', img(me));
}
function dibuja() {
  const u = $('#ui'), hay = st && ahora() - visto < 7000; $('#red').hidden = !cod || hay; $('#red').textContent = st ? 'Se perdió la laptop. Buscándola…' : 'Buscando la laptop…';
  if (!cod) { pinta(u, `<section class="msj"><h1 class="logo">Jueguitos</h1><p>Escribe el código que sale en la laptop</p><input id="cod" maxlength="6" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" inputmode="text" aria-label="Código"></section><footer>${btn('cod', 'Entrar', 'oro')}</footer>`); return; }
  const jefe = st?.h === yo.id && dentro && !edita; $('#eng').hidden = !dentro || edita || !st; $('#panel').hidden = !panel;
  if (panel && st) { const o = st.js.filter((j) => j.i !== yo.id && j.i !== 'bot'); pinta($('#panel'), jefe ? panelCfg(st.cfg, { vib: yo.vib, terminar: st.f !== 'sala', jugadores: o.length ? `<div class="sacar"><h3>Jugadores</h3>${o.map((j) => `<div class="fila"><span>${esc(j.n)}</span><div class="ops"><button data-a="sacar" data-v="${esc(j.i)}">${conf === j.i ? '¿Seguro?' : 'Sacar'}</button></div></div>`).join('')}</div>` : '' }) : `<div class="panel"><h2>Ajustes</h2><div class="fila"><span>Vibración</span><div class="ops"><button data-a="vib" class="${yo.vib ? 'si' : ''}">${yo.vib ? 'Sí' : 'No'}</button></div></div><div class="pie"><button data-a="salir" class="peligro">${conf === 'salir' ? '¿Seguro?' : 'Salir del juego'}</button><button data-a="cerrar" class="oro">Listo</button></div></div>`); }
  if (edita) { document.body.dataset.f = 'perfil'; return perfil(); }
  if (!st || !mio()) { document.body.dataset.f = 'espera'; pinta(u, mensaje('Entrando…', st && st.js.length >= 8 ? 'La sala está llena' : '', img(yo))); return; }
  const l = ladoMio(); document.body.dataset.f = st.f; document.body.dataset.r = st.f === 'turno' && l ? (st.m.t === l ? 'dis' : 'ata') : st.f === 'res' && l ? (gano() ? 'bien' : 'mal') : st.f === 'fin' && l ? (st.g === yo.id ? 'bien' : 'mal') : st.f === 'campeon' && st.g === yo.id ? 'bien' : '';
  pinta(u, vista()); reloj();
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
  if (a === 'pron') { prn = st.tn; manda('pron', { tn: st.tn, g: +v }); dibuja(); }
  if (a === 'cara') { red?.enviar({ t: 'r', id: yo.id, e: v }); vibra(10); b.classList.remove('salta'); void b.offsetWidth; b.classList.add('salta'); }
  if (a === 'ajustes') { panel = !panel; conf = null; dibuja(); } if (a === 'cerrar') { panel = false; dibuja(); } if (a === 'vib') { yo.vib = !yo.vib; guarda(); vibra(40); dibuja(); }
  if (a === 'cfg') { const k = b.dataset.k, x = lee(k, v); st.cfg[k] = x; manda('cfg', { k, v: x }); dibuja(); } if (a === 'menu') { manda('menu'); panel = false; dibuja(); }
  if (a === 'sacar') { if (conf === v) { manda('sacar', v); conf = null; } else conf = v; dibuja(); }
  if (a === 'salir') { if (conf === 'salir') { manda('salir'); panel = false; conf = null; } else conf = 'salir'; dibuja(); }
}
export async function movil() {
  document.body.className = 'movil'; document.body.innerHTML = `<main id="ui"></main><button id="eng" data-a="ajustes" aria-label="Ajustes" hidden>${ICO.engrane}</button><div id="red" hidden></div><div id="panel" hidden></div>`;
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) toque(b.dataset.a, b.dataset.v, b); }); document.addEventListener('input', (e) => { if (e.target.id === 'nom') { yo.n = e.target.value; e.target.classList.remove('falta'); } if (e.target.id === 'cod') e.target.value = limpiarCodigo(e.target.value); });
  addEventListener('hashchange', () => { if (limpiarCodigo(location.hash) !== cod) location.reload(); }); if (location.hash) cod = limpiarCodigo(location.hash.slice(1)); if (cod.length !== 6) cod = '';
  dibuja(); if (!cod) return; red = await conectar(cod, 'movil', recibe, (o) => { if (o) { red?.enviar({ t: 'v', id: yo.id }); setTimeout(() => { red?.enviar({ t: 'v', id: yo.id }); saludo(); }, 250); } }); window.JGM = { yo, get st() { return st; }, red };
  setInterval(saludo, 2500); setInterval(() => { if (pend.length) red.enviar(pend[0]); }, 600); setInterval(reloj, 100); setInterval(dibuja, 1000); document.addEventListener('visibilitychange', () => { if (!document.hidden) saludo(); });
}
