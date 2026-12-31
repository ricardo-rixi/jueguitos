// La casa de la abuela en el celular: caminar por los cuartos, hacer tareas y travesuras, y votar.
import { CUARTOS, TAREAS, TRAVESURAS, ESCALERA, ESC, CERCA, LADO, VEL } from './abuela.js';
import { esc, $, pinta, img, cara } from './util.js'; import { MA, EN, RUEDA, CARITAS } from './abuchat.js';
const T = (id) => TAREAS.find((t) => t.id === id), Q = (id) => TRAVESURAS.find((t) => t.id === id), lim = (v, a, b) => Math.max(a, Math.min(b, v)), ic = (c, x = '') => `<img src="h/${c}.webp" alt="" draggable="false" ${x}>`;
/** De la posición en el cuarto (x, z) a la pantalla: [izquierda %, abajo %, tamaño] */
const lugar = (x, z) => [50 + (x - .5) * (76 + 6 * z), 11 - 7.500 * z, 1 + .1 * z];
/** Mancha en el piso, siempre igual para la misma travesura */
export const mancha = (q) => { let s = q.id.length * 7 + q.x * 100; const r = () => (s = (s * 16807 + 11) % 2147483647) / 2147483647; let h = ''; for (let i = 0; i < 16; i++) { const a = r() * 6.28, d = r() * 40; h += `<ellipse cx="${(60 + Math.cos(a) * d * 1.25).toFixed(1)}" cy="${(22 + Math.sin(a) * d * .36).toFixed(1)}" rx="${(4 + r() * 13).toFixed(1)}" ry="${(2 + r() * 4.500).toFixed(1)}"/>`; } return `<svg viewBox="0 0 120 44"><g fill="${q.t}" stroke="#0003" stroke-width="1">${h}</g></svg>`; };

/* ---------- minijuegos: cada uno recibe la caja, el lector de dedos y qué hacer al terminar ---------- */
const MINI = {
  /** Frotar hasta que quede limpio */
  talla(c, t, fin) {
    const f = { tina: '#bfeef2', platos: '#ffffff', ventana: '#9fdcff' }[t.id], co = { tina: '#7a8a4a', platos: '#b0682c', ventana: '#8d8071' }[t.id], m = Array.from({ length: 9 }, (_, i) => ({ x: .16 + (i % 3) * .34 + Math.random() * .06, y: .2 + Math.floor(i / 3) * .3 + Math.random() * .06, v: 1 }));
    c.innerHTML = `<div class="mta ${t.id}" style="background:${f}">${m.map((q) => `<i style="left:${q.x * 100}%;top:${q.y * 100}%;background:${co}"></i>`).join('')}${ic('1f9fd', 'class="esp"')}</div><p>Talla con el dedo</p>`; const e = c.querySelector('.esp'), l = c.querySelectorAll('i'); let a = null;
    return { baja(p) { a = p; this.mueve(p); }, mueve(p) { if (!a) return; e.style.left = p.x * 100 + '%'; e.style.top = p.y * 100 + '%'; const d = Math.hypot(p.x - a.x, (p.y - a.y) * .6); a = p; m.forEach((q, i) => { if (q.v > 0 && Math.hypot(p.x - q.x, (p.y - q.y) * .6) < .15) { q.v = Math.max(0, q.v - d * 1.7); l[i].style.opacity = q.v; } }); if (m.every((q) => q.v <= .02)) fin(); }, sube() { a = null; } };
  },
  /** Doblar: desliza para el lado de la flecha */
  dobla(c, t, fin) {
    const R = ['1f455', '1f456', '1f457', '1f9e6'], F = ['←', '→', '↑', '↓']; let k = 0, n = 0, d = 0, a = null; const pon = () => { d = Math.floor(Math.random() * 4); c.innerHTML = `<div class="mdo"><div class="pila">${R.slice(0, k).map((x) => ic(x)).join('')}</div>${ic(R[k], `class="pr n${n}"`)}<b class="f${d}">${F[d]}</b></div><p>Desliza hacia la flecha para doblar</p>`; }; pon();
    return { baja(p) { a = p; }, mueve(p) { if (!a) return; const x = p.x - a.x, y = (p.y - a.y) * .6; if (Math.hypot(x, y) < .13) return; const q = Math.abs(x) > Math.abs(y) ? (x < 0 ? 0 : 1) : y < 0 ? 2 : 3; a = null; if (q !== d) return this.mal(); this.bien(); if (++n > 1) { n = 0; if (++k >= R.length) return fin(); } pon(); }, sube() { a = null; } };
  },
  /** Regar: deja el dedo hasta lo verde, sin pasarte */
  riega(c, t, fin) {
    const v = [0, 0, 0, 0], ok = [0, 0, 0, 0]; let k = -1; c.innerHTML = `<div class="mri">${v.map(() => `<div>${ic('1fab4')}<span><i></i></span></div>`).join('')}</div><p>Deja el dedo en la planta y suelta en lo verde</p>`; const l = c.querySelectorAll('.mri>div'), ve = (i) => l[i].style.setProperty('--v', v[i]);
    return { baja(p) { const i = Math.min(3, Math.floor(p.x * 4)); if (!ok[i]) k = i; }, paso(dt) { if (k < 0) return; v[k] += dt * .55; l[k].classList.add('agua'); if (v[k] > 1.04) { v[k] = 0; l[k].classList.remove('agua'); ve(k); k = -1; return this.mal(); } ve(k); }, sube() { if (k < 0) return; l[k].classList.remove('agua'); if (v[k] >= .7) { ok[k] = 1; l[k].classList.add('ok'); this.bien(); if (ok.every(Boolean)) fin(); } k = -1; } };
  },
  /** Hornear: saca la charola justo cuando la aguja está en lo verde */
  horno(c, t, fin) {
    let n = 0, x = 0, v = .55, g = .55, es = 0; c.innerHTML = `<div class="mho"><div class="cha">${[0, 1, 2].map(() => ic('1f36a')).join('')}</div><div class="bar"><u></u><i></i></div></div><p>Toca cuando la rayita esté en lo verde</p>`; const u = c.querySelector('u'), i = c.querySelector('.bar i'), l = c.querySelectorAll('.cha img'), pon = () => { g = .3 + Math.random() * .5; u.style.left = g * 100 + '%'; }; pon();
    return { baja() { if (es > 0) return; if (x >= g - .01 && x <= g + .19) { l[n].className = 'ok'; n++; this.bien(); if (n > 2) return fin(); v = .55 + n * .17; pon(); x = 0; } else { es = .7; this.mal(); } }, paso(dt) { if (es > 0) { es -= dt; return; } x += v * dt; if (x > 1) x = 0; i.style.left = x * 100 + '%'; } };
  },
  /** Llevar cada cosa a su sombra */
  lleva(c, t, fin) {
    const L = { mesa: ['1f374', '1f963', '1f95b', '1f964', '1f944'], libros: ['1f4d5', '1f4d7', '1f4d8', '1f4d9'], juguetes: ['1f9f8', '26bd', '1f9f1', '1f697'] }[t.id], n = L.length, o = L.map((_, i) => i).sort(() => Math.random() - .5), q = L.map((s, i) => ({ s, x: (i + .5) / n, y: .78, dx: (o[i] + .5) / n, ok: 0 })); let k = -1;
    c.innerHTML = `<div class="mll ${t.id}">${q.map((e) => ic(e.s, `class="som" style="left:${e.dx * 100}%;top:27%"`)).join('')}${q.map((e) => ic(e.s, `class="cos" style="left:${e.x * 100}%;top:78%"`)).join('')}</div><p>Arrastra cada cosa a su lugar</p>`; const l = c.querySelectorAll('.cos'), pon = (i) => { l[i].style.left = q[i].x * 100 + '%'; l[i].style.top = q[i].y * 100 + '%'; };
    return { baja(p) { let m = .14; k = -1; q.forEach((e, i) => { const d = Math.hypot(p.x - e.x, (p.y - e.y) * .6); if (!e.ok && d < m) { m = d; k = i; } }); if (k >= 0) l[k].classList.add('alz'); }, mueve(p) { if (k < 0) return; q[k].x = p.x; q[k].y = p.y; pon(k); }, sube() { if (k < 0) return; const e = q[k]; l[k].classList.remove('alz'); if (Math.hypot(e.x - e.dx, (e.y - .27) * .6) < .12) { e.x = e.dx; e.y = .27; e.ok = 1; this.bien(); } else { e.x = (k + .5) / n; e.y = .78; } pon(k); k = -1; if (q.every((z) => z.ok)) fin(); } };
  },
  /** Tender la cama: sube cada cobija hasta arriba */
  cama(c, t, fin) {
    const N = ['la sábana', 'la cobija', 'la colcha'], C = ['#ffffff', '#ffd23a', '#3f9bf0']; let k = 0, y = .9, a = null; c.innerHTML = `<div class="mca"><div class="alm"></div>${C.map((x) => `<div class="cob" style="background:${x}"></div>`).join('')}</div><p></p>`; const l = c.querySelectorAll('.cob'), tx = c.querySelector('p'), pon = () => { l.forEach((e, i) => { e.style.top = (i < k ? 24 + i * 7 : i === k ? y * 100 : 104) + '%'; }); tx.textContent = k < 3 ? `Sube ${N[k]} hasta la almohada` : ''; }; pon();
    return { baja(p) { a = p.y - y; }, mueve(p) { if (a === null) return; y = lim(p.y - a, .22, .9); if (y <= .26 + k * .07) { k++; y = .9; a = null; this.bien(); pon(); if (k > 2) return fin(); } pon(); }, sube() { a = null; } };
  },
  /** Enrollar el estambre dando vueltas con el dedo */
  enrolla(c, t, fin) {
    let g = 0, a = null; c.innerHTML = `<div class="men"><svg viewBox="0 0 100 60"><path d="M50 30Q80 58 100 52" fill="none" stroke="#ff4f8a" stroke-width="2"/></svg>${ic('1f9f6')}<span><i></i></span></div><p>Da vueltas con el dedo alrededor de la bola</p>`; const b = c.querySelector('.men img'), i = c.querySelector('.men i');
    return { baja(p) { a = Math.atan2((p.y - .46) * .6, p.x - .5); }, mueve(p) { if (a === null) return; const q = Math.atan2((p.y - .46) * .6, p.x - .5); let d = q - a; if (d > Math.PI) d -= 6.2832; if (d < -Math.PI) d += 6.2832; a = q; g += Math.min(.6, Math.abs(d)); const v = Math.min(1, g / (6.2832 * 6)); b.style.transform = `translate(-50%,-50%) rotate(${g}rad) scale(${.45 + v * .75})`; i.style.width = v * 100 + '%'; if (v >= 1) fin(); }, sube() { a = null; } };
  },
};

export function casaCel(D) {
  const { PAD, parado, manda, manda1, yo, btn, mensaje, vibra, ahora } = D, st = () => D.st(), F = () => st()?.F, me = { c: 3, x: .5, z: .5, d: 1, m: 0 }, otros = {}; let ro = -1, up = 0, hold = 0, mini = null, mid = '', dedo = null, ut = 0, ue = '', aviso = '', hasta = 0, jn = 0, dado = {}, ps = 0, invT = 0, invL = 0, chN = 0, manA = 0, lib = 0, libT = 0, rolV = 0, cua = -1, mov = 0, acaba = null, toco = '', nh = 0, tc = 0;
  const P = () => F()?.pr?.[yo.id] || {}, vivo = () => F()?.viv.includes(yo.id), he = () => { const p = P(); return new Set([...(p.he || []), ...Object.keys(dado)]); }, juega = () => st()?.f === 'abuela' && F()?.et === 'juega', nom = (i) => esc(D.J(i)?.n || '');
  const di = (t, ms = 2600) => { aviso = t; hasta = ahora() + ms; }, sitio = () => ({ c: me.c, x: +me.x.toFixed(3), z: +me.z.toFixed(2) }), cierra = () => { mini = null; mid = ''; dedo = null; const c = $('#cmi'); if (c) { c.className = ''; c.innerHTML = ''; c._h = ''; } };
  /** Llega el estado de la laptop */
  function msg(d) {
    const f = d.F, p = f.pr?.[yo.id]; PAD.k = ''; if (f.ro !== ro) { ro = f.ro; const q = f.ini?.[yo.id]; if (q) { me.c = 3; me.x = q[0]; me.z = q[1]; } hold = 0; for (const i in otros) delete otros[i]; if (ro <= 1) dado = {}; cierra(); }
    for (const id in dado) if (p?.he?.includes(id) || ahora() - dado[id] > 6000) delete dado[id]; if (p) { lib = p.lib || 0; libT = ahora(); invL = p.invs || 0; invT = ahora(); }
    const nn = f.hec?.length || 0; if (nn > nh && f.et === 'juega') { if (p?.rol !== 'travieso') { di('¡ALGUIEN HIZO UNA TRAVESURA!', 3500); vibra([120, 60, 120]); } } nh = nn;
    if (f.et !== 'juega' && mini) cierra(); if (f.jn && f.jn.n !== jn) { jn = f.jn.n; vibra([200, 80, 200]); } if (!f.jn) jn = 0; if (f.et === 'papel' && rolV !== f.k) { rolV = f.k; vibra([60, 60, 60]); }
  }
  /** Mensaje rápido con la posición de todos */
  function pos(d) { const f = F(); if (f?.mo !== 'abuela' || d.k !== f.k) return; const t = ahora(); for (const i in d.a) { if (i === yo.id) { const o = (otros.yo ||= {}); o.man = d.a[i][6]; if (o.man && !manA && P().rol !== 'travieso') { di(`¡Alguien te embarró de ${MA[TRAVESURAS[o.man - 1].id]}!`, 4000); vibra([200, 80, 200, 80, 200]); } manA = o.man; continue; } const [c, x, z, q, m, a, man] = d.a[i], o = (otros[i] ||= { c, x: x / 100, z: z / 10 }); if (o.c !== c) { o.x = x / 100; o.z = z / 10; } Object.assign(o, { c, tx: x / 100, tz: z / 10, d: q, m, a, man, t }); } for (const i in otros) if (i !== 'yo' && !d.a[i]) delete otros[i]; }
  /** Lo que se puede hacer donde está parado */
  function cerca() {
    const f = F(), v = vivo(); const de = (q, r = CERCA) => q.c === me.c && Math.abs(q.x - me.x) < r, r = {}; if (ESC.includes(me.c) && Math.abs(me.x - ESCALERA) < .075) r.esc = me.c < LADO ? 'Subir' : 'Bajar'; if (!v) return r; const h = he();
    r.pis = f.pis.map(Q).find((q) => de(q, .11)); r.ta = TAREAS.find((t) => P().ta?.includes(t.id) && !h.has(t.id) && de(t)); if (P().rol === 'travieso') r.mala = TRAVESURAS.find((q) => !f.hec.includes(q.id) && de(q, .1)); return r;
  }
  const invi = () => Math.max(0, invL - (ahora() - invT) / 1000), junto = () => { let b = null, m = .14; for (const i in otros) { const o = otros[i]; if (i === 'yo' || o.c !== me.c || !F()?.viv.includes(i)) continue; const d = Math.abs((o.tx ?? o.x) - me.x); if (d < m) { m = d; b = i; } } return b; };
  /** Botón de embarrar: le pasa la mancha al que está junto */
  function embarra() { const x = junto(); if (!juega() || mini || !P().emb || !x) return; manda('abu', { q: 'emb', id: x, ...sitio() }); vibra([60, 40, 120]); di(`¡Embarraste a ${D.J(x)?.n}!`); }
  function esconde() { if (!juega() || !P().inv || !vivo() || P().rol !== 'travieso') return; manda('abu', { q: 'inv', id: '1', ...sitio() }); vibra([40, 40, 40, 40, 40]); di('¡Nadie te ve por 15 segundos!'); }
  const espera = () => Math.max(0, lib - (ahora() - libT) / 1000);
  function accion() {
    if (!juega() || mini) return; const r = cerca(); if (r.pis) { manda('abu', { q: 'grita', id: r.pis.id, ...sitio() }); vibra([80, 40, 80]); return di('¡Abuelaaa!'); }
    if (r.ta) { me.m = 0; const t = r.ta, c = $('#cmi'); mid = t.id; c.className = 'ab'; c.innerHTML = `<h2>${t.n}</h2><button class="cx" aria-label="Cerrar">×</button><div class="mar"></div>`; const a = c.querySelector('.mar'), fin = () => { if (!mini) return; mini = null; a.classList.add('ya'); vibra([50, 40, 50, 40, 160]); dado[t.id] = ahora(); manda('abu', { q: 'tarea', id: t.id, ...sitio() }); setTimeout(() => { if (mid === t.id) cierra(); }, 750); }; acaba = fin; mini = MINI[t.j](a, t, fin); mini.bien = () => vibra(35); mini.mal = () => { vibra(180); a.classList.remove('uy'); void a.offsetWidth; a.classList.add('uy'); }; return; }
    if (r.esc) { me.c = me.c === ESC[0] ? ESC[1] : ESC[0]; me.x = ESCALERA; vibra(30); envia(true); }
  }
  const envia = (ya) => { if (!vivo() || !juega()) return; const t = ahora(), a = mini ? 1 : hold > 0 ? 1 : 0, m = `${me.c},${me.x.toFixed(2)},${me.z.toFixed(1)},${me.d},${me.m},${a}`; if (!ya && (t - ut < 110 || (m === ue && t - ut < 900))) return; ut = t; ue = m; manda1({ t: 'x', id: yo.id, k: F().k, ...sitio(), d: me.d, m: me.m, a }); };
  /* dedos dentro del minijuego (la pantalla puede estar girada) */
  const loc = (e) => { const b = $('#cmi .mar>div')?.getBoundingClientRect(); if (!b) return null; return parado() ? { x: (e.clientY - b.top) / b.height, y: (b.right - e.clientX) / b.width } : { x: (e.clientX - b.left) / b.width, y: (e.clientY - b.top) / b.height }; };
  addEventListener('pointerdown', (e) => { if (!$('#cmi.ab')) return; if (e.target.closest?.('.cx')) { e.preventDefault(); return cierra(); } if (!mini || dedo !== null) return; const p = loc(e); if (!p) return; e.preventDefault(); dedo = e.pointerId; mini.baja?.(p); }, { passive: false });
  addEventListener('pointermove', (e) => { if (e.pointerId === dedo && mini) { const p = loc(e); if (p) mini.mueve?.(p); } });
  addEventListener('pointerdown', (e) => { if (e.target.closest?.('#piv')) { e.preventDefault(); esconde(); } }, { passive: false });
  for (const k of ['pointerup', 'pointercancel']) addEventListener(k, (e) => { if (e.pointerId === dedo) { dedo = null; mini?.sube?.(); } });
  /* ---------- pantallas ---------- */
  function vista(yoj) {
    const f = F(), s = st(), p = P(), jefe = s.h === yo.id, tra = p.rol === 'travieso'; if (s.f === 'intro') return mensaje('La casa de la abuela', 'Pon tu celular acostado, como control. No se lo enseñes a nadie', 'h/1f475.webp') + `<footer>${btn('listo', 'Listo', 'oro ' + (s.ls.includes(yo.id) ? 'no' : ''))}</footer>`;
    if (s.f === 'final') { const g = tra === (f.fin?.g === 'travieso'); return mensaje(g ? '¡Ganaste!' : 'Perdiste', `El travieso era ${nom(f.fin?.tra)}`, img(yoj, g ? 'f' : 't'), g ? 'bien' : 'mal') + (jefe && !s.R ? `<footer>${btn('fin', 'Revancha', 'oro', 'rev')}${btn('fin', 'Menú', '', 'menu')}</footer>` : D.caras()); }
    if (f.et === 'papel') return `<div id="pad" class="cju ${tra ? 'tr' : 'ni'}"><div class="cpa"><img src="${tra ? 'h/1f608.webp' : 'h/1f9f9.webp'}" alt="" onerror="this.src='h/1f475.webp'"><div><h1>${tra ? 'Eres el travieso' : 'Eres un buen nieto'}</h1><p>${tra ? 'Haz travesuras sin que te vean. Te sale la lista en tu celular' : 'Haz tus tareas y descubre quién es el travieso'}</p></div></div></div>`;
    if (['junta', 'votan', 'juicio'].includes(f.et) && f.jn) {
      const q = f.jn, v = vivo(), h = Q(q.id); if (f.et === 'junta') return `<section class="cha"><div class="chh"><h1>¿Quién fue?</h1><strong id="hseg"></strong><div id="chb"></div></div><p class="chq">${q.i === yo.id ? 'Tú viste' : `${nom(q.i)} vio`} que ${h.m}</p><div id="chl"></div>${v ? `<div id="chr"><button type="button" data-ru="frases">Ruedita</button><button type="button" data-ru="caras"><img src="${cara(yoj, 'alegre')}" alt="">Caritas</button></div><form id="chf"><input id="cht" maxlength="90" autocomplete="off" enterkeyhint="send" placeholder="Escribe quién crees que fue" aria-label="Escribe un mensaje"><button class="bt oro">Mandar</button></form><div id="rue"></div>` : '<p class="chq">Estás castigado. Solo puedes leer</p>'}</section>`; const ya = q.vot.includes(yo.id) || D.pend().some((x) => x.k === 'abu' && x.v.q === 'voto'), sal = q.sal.includes(yo.id) || D.pend().some((x) => x.k === 'abu' && x.v.q === 'salta'); let c;
      if (f.et === 'juicio') c = '<div class="cce"><h1>Mira la laptop</h1></div>'; else if (!v) c = '<div class="cce"><h1>Estás castigado</h1><p>Nada más puedes mirar</p></div>';
      
      else c = ya ? '<div class="cce"><h1>Listo</h1><p>Mira la laptop</p></div>' : `<h2>¿A quién castiga la abuela? <strong id="hseg"></strong></h2><div class="cvo">${f.viv.filter((i) => i !== yo.id).map((i) => `<button data-a="avo" data-v="${esc(i)}"><img src="${cara(D.J(i), 'neutral')}" alt=""><span>${nom(i)}</span></button>`).join('')}<button data-a="avo" data-v="nadie"><i>?</i><span>Nadie</span></button></div>`;
      return `<div id="pad" class="cju">${c}</div>`;
    }
    return `<div id="pad" class="cas ${tra ? 'tr' : ''}"><div id="ces"><img id="cfo" alt=""><div id="cpi"></div><div id="cma"></div><div id="cgt"></div></div><div id="pjo"><div id="pba"><div id="ppa"></div></div></div><div id="cta"></div><div id="cnm"></div><div id="cav"></div><button id="pco"><span>Travesura</span><i></i></button><button id="ppo"><span></span></button>${tra ? '<button id="pps"><span></span></button><button id="piv"><img src="h/1f47b.webp" alt=""><span></span></button>' : ''}<div id="cmi"></div></div>`;
  }
  /** La plática: se llena sin borrar lo que estás escribiendo */
  function plati() {
    const l = $('#chl'), f = F(); if (!l || !f?.jn) return; const q = f.jn, ch = q.ch || [], sal = q.sal.includes(yo.id) || D.pend().some((x) => x.k === 'abu' && x.v.q === 'salta'), mio = D.pend().filter((x) => x.k === 'abu' && (x.v.q === 'dice' || x.v.q === 'cara')).map((x) => (x.v.q === 'cara' ? [yo.id, '', x.v.x] : [yo.id, x.v.x])), h = [...ch, ...mio].map(([i, x, e]) => e && CARITAS[e] ? `<div class="cta ${i === yo.id ? 'mi' : ''}"><img src="${cara(D.J(i), CARITAS[e][0])}" alt=""><p><b>${nom(i)}</b>${CARITAS[e][1]}</p></div>` : `<div class="${i === yo.id ? 'mi' : ''}"><img src="${cara(D.J(i), 'neutral')}" alt=""><p><b>${nom(i)}</b>${esc(x)}</p></div>`).join('') || '<em>Aquí van a platicar. Los bots te contestan</em>';
    const ab = l.scrollHeight - l.scrollTop - l.clientHeight < 70; if (pinta(l, h) !== false && (ab || !chN)) l.scrollTop = l.scrollHeight; chN = ch.length; rueda(); if (vivo()) pinta($('#chb'), btn('asa', sal ? 'Esperando' : 'Votar', sal ? 'no' : 'oro'));
  }
  const dice = (x) => { x = String(x || '').trim().slice(0, 90); if (!x || F()?.et !== 'junta' || !vivo()) return; manda('abu', { q: 'dice', n: F().jn.n, x }); vibra(20); setTimeout(() => { const l = $('#chl'); plati(); if (l) l.scrollTop = l.scrollHeight; }, 0); };
  /* ---------- la ruedita: tipo de frase, frase, quién y en qué cuarto ---------- */
  let R = null, Rj = 0; const hueco = (t) => t.match(/\{([pqc])\}/)?.[1], bon = (t) => t.replace(/^\{p\}/, 'Alguien').replace('{q}', 'otro').replace(' {c}', ' en…').replace(/ \{p\}/, '…');
  function opciones() {
    if (R.caras) return Object.entries(CARITAS).map(([k, [e, d, n]]) => ({ v: k, im: cara(D.J(yo.id), e), t: n })); if (R.g === null) return RUEDA.map((g, v) => ({ v, t: g.n, c: g.c })); const g = RUEDA[R.g]; if (!R.t) return g.l.map((t, v) => ({ v, t: bon(t) }));
    return hueco(R.t) === 'c' ? CUARTOS.map((c, v) => ({ v, t: c.n })) : F().viv.filter((i) => i !== yo.id && i !== R.p).map((i) => ({ v: i, t: D.J(i)?.n || '', im: cara(D.J(i), 'neutral') }));
  }
  function rueda() {
    const e = $('#rue'); if (!e) { R = null; return; } if (F().jn.n !== Rj) { Rj = F().jn.n; R = null; } if (!R) { e.className = ''; pinta(e, ''); return; } e.className = R.caras ? 'ab gr' : 'ab'; const l = opciones(), n = l.length, g = R.g === null ? null : RUEDA[R.g], P2 = (a, r) => `${(100 + Math.sin(a) * r).toFixed(2)} ${(100 - Math.cos(a) * r).toFixed(2)}`, A = Math.PI * 2 / n, of = n === 4 ? 0 : -A / 2;
    const ti = R.caras ? 'Manda una carita' : g === null ? '¿Qué quieres decir?' : !R.t ? g.n : bon(R.t);
    pinta(e, `<h2>${esc(ti)}</h2><div class="rus"><svg viewBox="0 0 200 200">${l.map((o, k) => { const a = of + k * A, b = a + A, c = o.c || (g ? (k % 2 ? g.d : g.c) : k % 2 ? '#6a2fc0' : '#8a3ffc'); return n === 1 ? `<circle cx="100" cy="100" r="64" fill="none" stroke="${c}" stroke-width="68" data-rk="0"/>` : `<path d="M${P2(a, 30)}L${P2(a, 98)}A98 98 0 ${A > Math.PI ? 1 : 0} 1 ${P2(b, 98)}L${P2(b, 30)}A30 30 0 ${A > Math.PI ? 1 : 0} 0 ${P2(a, 30)}Z" fill="${c}" stroke="#fff" stroke-width="1.6" data-rk="${k}"/>`; }).join('')}</svg>${l.map((o, k) => { const a = of + (k + .5) * A; return `<span class="n${n > 6 ? 8 : n > 4 ? 6 : 4}" style="left:${(50 + Math.sin(a) * 32.5).toFixed(2)}%;top:${(50 - Math.cos(a) * 32.5).toFixed(2)}%">${o.im ? `<img src="${o.im}" alt="">` : ''}${esc(o.t)}</span>`; }).join('')}<button type="button" data-ra="1">${R.caras || g === null ? 'Cerrar' : 'Atrás'}</button></div>`);
  }
  function gira(k) {
    const o = opciones()[k]; if (!o) return; vibra(18); if (R.caras) { R = null; manda('abu', { q: 'cara', n: F().jn.n, x: o.v }); baja(); return; } if (R.g === null) R.g = o.v; else if (!R.t) { R.t = RUEDA[R.g].l[o.v]; } else { const h = hueco(R.t); R.t = R.t.replace(`{${h}}`, h === 'c' ? EN[o.v] : o.t); if (h === 'p') R.p = o.v; } if (R.t && !hueco(R.t)) { const t = R.t; R = null; dice(t); } rueda();
  }
  const baja = () => { setTimeout(() => { const l = $('#chl'); plati(); if (l) l.scrollTop = l.scrollHeight; }, 0); };
  addEventListener('click', (e) => { if (F()?.et !== 'junta') return; const b = e.target.closest?.('[data-ru],[data-rk],[data-ra]'); if (!b) return; const d = b.dataset; if (d.ru) { $('#cht')?.blur(); R = { caras: d.ru === 'caras', g: null, t: '', p: null }; vibra(18); } else if (d.ra) { if (R.caras || R.g === null) R = null; else if (R.t) { R.t = ''; R.p = null; } else R.g = null; } else if (d.rk !== undefined) return gira(+d.rk); rueda(); });
  addEventListener('submit', (e) => { if (e.target.id !== 'chf') return; e.preventDefault(); const t = $('#cht'); dice(t.value); t.value = ''; });
  const alto = () => { const v = window.visualViewport; if (v) { document.documentElement.style.setProperty('--vv', v.height + 'px'); document.documentElement.style.setProperty('--vt', v.offsetTop + 'px'); const l = $('#chl'); if (l) l.scrollTop = l.scrollHeight; } }; window.visualViewport?.addEventListener('resize', alto); window.visualViewport?.addEventListener('scroll', alto); alto();
  /** Un cuadro de la animación */
  function paso(t) {
    requestAnimationFrame(paso); const dt = Math.min(.08, (t - up) / 1000); up = t; const pad = $('#pad.cas'), f = F(); if (!pad || !f || f.mo !== 'abuela') { if (mini) cierra(); return; }
    if (PAD.s !== ps) { if (PAD.s > ps) embarra(); ps = PAD.s; } if (PAD.p !== mov) { if (PAD.p > mov) accion(); mov = PAD.p; } mini?.paso?.(dt); const quieto = mini || hold > 0 || !juega(), an = quieto ? 0 : Math.hypot(PAD.x, PAD.y); me.m = an > .15 ? 1 : 0;
    if (me.m) { if (Math.abs(PAD.x) > .12) { me.x += PAD.x * VEL * dt; me.d = PAD.x < 0 ? -1 : 1; } me.z = lim(me.z + PAD.y * 1.4 * dt, 0, 1); const l = me.c % LADO; if (me.x < 0) { if (l) { me.c--; me.x = .995; } else me.x = 0; } if (me.x > 1) { if (l < LADO - 1) { me.c++; me.x = .005; } else me.x = 1; } } envia();
    const r = juega() ? cerca() : {}, h = he(), W = pad.clientWidth, H = pad.clientHeight, w = Math.max(W, H * 16 / 9), hh = w * 9 / 16, e = $('#ces'), sx = lugar(me.x, me.z)[0] / 100 * w; e.style.width = w + 'px'; e.style.height = hh + 'px'; e.style.transform = `translateX(${-lim(sx - W / 2, 0, w - W)}px)`;
    if (cua !== me.c || !$('#cfo').getAttribute('src')) { cua = me.c; $('#cfo').src = `c/casa-${CUARTOS[me.c].id}.webp`; }
    /* travesuras hechas, marcas de lo que falta y personajes */
    pinta($('#cpi'), TRAVESURAS.filter((q) => q.c === me.c && f.hec.includes(q.id)).map((q) => { const [x, y] = lugar(q.x, .1); return `<div style="left:${x}%;bottom:${y - 2.5}%">${mancha(q)}</div>`; }).join(''));
    const m = [], l = me.c % LADO, ta = vivo() ? (P().ta || []) : []; for (const id of ta) { const q = T(id); if (q.c === me.c && !h.has(id)) m.push([q.x, 'ta', '!']); } if (vivo() && P().rol === 'travieso') for (const q of TRAVESURAS) if (q.c === me.c && !f.hec.includes(q.id)) m.push([q.x, 'ma', '!']); if (ESC.includes(me.c)) m.push([ESCALERA, 'es', me.c < LADO ? '↑' : '↓']); pinta($('#cma'), m.map(([x, c, s]) => `<b class="${c}" style="left:${lugar(x, 0)[0]}%">${s}</b>`).join(''));
    const g = $('#cgt'), lista = [{ i: yo.id, ...me, a: mini || hold > 0 ? 1 : 0, man: otros.yo?.man, yo: 1, fan: !vivo() || invi() > 0 }]; for (const i in otros) { if (i === 'yo') continue; const o = otros[i], q = o.tx - o.x, z = o.tz - o.z; o.x += lim(q, -dt * VEL * 1.5, dt * VEL * 1.5) || 0; o.z += z * Math.min(1, dt * 6) || 0; if (o.c === me.c) lista.push({ i, ...o, m: o.m || Math.abs(q) > .015 }); }
    const vi = new Set(); for (const o of lista) { vi.add(o.i); let n = [...g.children].find((x) => x.dataset.i === o.i); if (!n) { const j = D.J(o.i); if (!j) continue; n = document.createElement('div'); n.dataset.i = o.i; n.innerHTML = `<div class="cue"><img src="${img(j)}" alt=""><u></u></div><b>${esc(j.n)}</b>`; g.append(n); } const [x, y, s] = lugar(o.x, o.z); n.className = `${o.m ? 'anda' : ''} ${o.a ? 'ocu' : ''} ${o.yo ? 'yo' : ''} ${o.fan ? 'fan' : ''}`; n.style.cssText = `left:${x.toFixed(2)}%;bottom:${y.toFixed(2)}%;z-index:${Math.round(o.z * 50) + 1};--s:${s.toFixed(3)};--d:${o.d || 1}`; const u = n.querySelector('u'); u.style.background = o.man ? TRAVESURAS[o.man - 1]?.t : ''; u.hidden = !o.man; } for (const n of [...g.children]) if (!vi.has(n.dataset.i)) n.remove();
    /* botones y textos */
    const tr = P().rol === 'travieso' && vivo(), es = espera(), c = $('#pco'), a = $('#ppo'), pu = tr && r.mala && es <= 0 && !mini; if (pu && (PAD.c || (PAD.tc || 0) !== tc)) toco = r.mala.id; tc = PAD.tc || 0; if (!pu || toco !== r.mala.id) toco = ''; if (toco) { hold += dt; if (hold >= 2) { hold = 0; PAD.c = 0; toco = ''; lib = 15; libT = ahora(); manda('abu', { q: 'mala', id: r.mala.id, ...sitio() }); vibra([60, 40, 60, 40, 200]); di('¡Travesura hecha! Corre'); } } else hold = 0;
    c.hidden = !tr; c.classList.toggle('no', !pu); c.style.setProperty('--n', pu ? hold / 2 : tr ? 1 - Math.min(1, es / 16) : 0); pinta(c.firstElementChild, es > 0 ? `Espera ${Math.ceil(es)}` : toco ? 'Haciendo…' : pu ? r.mala.n : 'Travesura'); const tx = r.pis ? '¡Abuelaaa!' : r.ta ? r.ta.b : r.esc || ''; a.className = r.pis ? 'gri tomable' : r.ta || r.esc ? 'tomable' : 'no'; pinta(a.firstElementChild, r.pis || r.ta || r.esc ? tx : '');
    const em = $('#pps'), pi = $('#piv'); if (em) { em.hidden = pi.hidden = !tr; const x = tr && P().emb && !mini ? junto() : null; em.classList.toggle('no', !x); pinta(em.firstElementChild, x ? `Embarrar a ${nom(x)}` : 'Embarrar'); const iv = invi(); pi.classList.toggle('no', !P().inv && iv <= 0); pinta(pi.lastElementChild, iv > 0 ? `${Math.ceil(iv)}` : P().inv ? 'Invisible' : 'Usado'); }
    pinta($('#cta'), !vivo() ? '<h3>Estás castigado</h3><p>Puedes pasear y mirar</p>' : tr ? `<h3>Tus travesuras</h3>${TRAVESURAS.map((q) => `<p class="${f.hec.includes(q.id) ? 'ya' : q.c === me.c ? 'aqui' : ''}">${q.n}<em>${CUARTOS[q.c].n}</em></p>`).join('')}` : `<h3>Tus tareas</h3>${ta.map((id) => `<p class="${h.has(id) ? 'ya' : T(id).c === me.c ? 'aqui' : ''}">${T(id).n}<em>${CUARTOS[T(id).c].n}</em></p>`).join('')}`);
    pinta($('#cnm'), `${l ? `<span>‹ ${CUARTOS[me.c - 1].n}</span>` : '<span></span>'}<b>${CUARTOS[me.c].n}</b>${l < 3 ? `<span>${CUARTOS[me.c + 1].n} ›</span>` : '<span></span>'}`); pinta($('#cav'), ahora() < hasta ? `<b>${esc(aviso)}</b>` : '');
  }
  requestAnimationFrame(paso);
  const boton = (a, v) => { if (a === 'asa' && F()?.et === 'junta') manda('abu', { q: 'salta', n: F().jn.n }); if (a === 'avo' && F()?.et === 'votan') manda('abu', { q: 'voto', n: F().jn.n, x: v }); vibra(25); };
  return { msg, pos, vista, plati, dice, embarra, esconde, junto, boton, me, cerca, accion, get mini() { return mini; }, termina: () => acaba?.(), ta: () => (P().ta || []).filter((x) => !he().has(x)).map(T), espera, rol: () => P().rol };
}
export const precargaCasa = () => { for (const c of CUARTOS) new Image().src = `c/casa-${c.id}.webp`; };
