import { Casa, TAREAS, TRAVESURAS } from './src/abuela.js';
const mal = (m) => { throw new Error('abuela: ' + m); };
// Partidas enteras con puros bots, para ver que terminen y que esté parejo
const res = {}; for (let n = 3; n <= 8; n++) {
  let g = 0, t = 0, j = 0, tarde = 0; const N = 300; for (let k = 0; k < N; k++) {
    const l = [...'abcdefgh'].slice(0, n), C = new Casa([], l); let s = 0; while (!C.fin && s < 420) { C.paso(.1); s += .1; if (C.junta) { j++; C.juicio(); C.sigue(); } } if (!C.fin) { tarde++; C.tarde(); } g += C.fin === 'nietos'; t += s;
    if (C.hechas.length + C.extra > C.meta + 1) mal('barra pasada'); if (new Set(C.hechas).size !== C.hechas.length) mal('travesura repetida');
  } res[n] = `${n}: nietos ${Math.round(g / N * 100)}% ${Math.round(t / N)}s juntas ${(j / N).toFixed(1)} tarde ${tarde}`;
}
console.log(Object.values(res).join(' | '));
// Reglas
{ const C = new Casa(['a', 'b', 'c', 'd']); if (C.ta[C.tra].length) mal('el travieso trae tareas'); const b = C.todos.filter((i) => i !== C.tra), i = b[0], id = C.ta[i][0], q = TAREAS.find((t) => t.id === id), ir = (i, q) => C.mueve(i, q.c, q.x, .5, 1, 0, 0);
  ir(i, { c: (q.c + 1) % 8, x: .5 }); if (C.limpia(i, id)) mal('tarea desde lejos'); ir(i, q); if (!C.limpia(i, id) || C.limpia(i, id)) mal('tarea'); if (C.bien() !== 1) mal('cuenta');
  const s = TRAVESURAS[1]; ir(C.tra, s); if (C.ensucia(C.tra, s.id)) mal('sin esperar'); C.libre = 0; ir(i, s); if (C.ensucia(i, s.id)) mal('nieto bueno ensucia'); if (!C.ensucia(C.tra, s.id)) mal('no pudo ensuciar'); C.libre = 0; if (C.ensucia(C.tra, s.id)) mal('repite');
  if (!C.grita(i, s.id)) mal('grita'); if (C.grita(b[1], s.id) || C.mueve(i, 0, .5, .5, 1, 0, 0)) mal('se mueve en la junta'); if (C.vota(i, i)) mal('voto propio'); C.vota(i, b[1]); if (C.vota(i, 'nadie')) mal('doble voto'); C.vota(b[1], 'nadie'); C.vota(b[2], b[1]); C.vota(C.tra, 'nadie'); if (C.juicio().x) mal('empate castiga'); C.sigue(); if (C.fin) mal('acaba de más'); if (C.pistas().length) mal('pista vuelve a salir');
  C.libre = 0; const z = TRAVESURAS[2]; ir(C.tra, z); C.ensucia(C.tra, z.id); ir(i, z); C.grita(i, z.id); for (const x of C.vivos) C.vota(x, x === b[1] ? 'nadie' : b[1]); const J = C.juicio(); if (J.x !== b[1] || J.ok || C.mal() !== 3) mal('castigo equivocado'); C.sigue(); if (C.vive(b[1]) || C.fin) mal('sigue jugando');
  C.libre = 0; const y = TRAVESURAS[3]; ir(C.tra, y); C.ensucia(C.tra, y.id); ir(i, y); C.grita(i, y.id); for (const x of C.vivos) C.vota(x, x === C.tra ? i : C.tra); C.juicio(); C.sigue(); if (C.fin !== 'nietos' || C.ganan().includes(C.tra) || C.ganan().length !== 3) mal('atrapado'); }
{ const C = new Casa(['a', 'b', 'c', 'd', 'e']), t0 = C.total, b = C.todos.find((i) => i !== C.tra); C.saca(b); if (C.total >= t0 || C.fin) mal('se va uno'); C.saca(C.tra); if (C.fin !== 'nietos') mal('se va el travieso'); }
console.log('abuela ok');
