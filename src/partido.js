// Reglas de la tanda y del torneo (sin pantalla, para poder probarlas)
export function nuevoPartido(a, b, tiros) { return { a, b, tiros, r: { a: [], b: [] }, turno: 'a' }; }
export const goles = (m, l) => m.r[l].filter(Boolean).length;
export function anotar(m, gol) { m.r[m.turno].push(!!gol); m.turno = m.turno === 'a' ? 'b' : 'a'; return ganador(m); }
export function ganador(m) {
  const ga = goles(m, 'a'), gb = goles(m, 'b'), na = m.r.a.length, nb = m.r.b.length;
  if (na <= m.tiros && nb <= m.tiros) {
    if (ga > gb + (m.tiros - nb)) return 'a';
    if (gb > ga + (m.tiros - na)) return 'b';
    return null;
  }
  return na === nb && ga !== gb ? (ga > gb ? 'a' : 'b') : null;
}
export const muerteSubita = (m) => m.r.a.length >= m.tiros && m.r.b.length >= m.tiros;
export function barajar(l, azar = Math.random) { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
export function nuevoTorneo(ids, azar) {
  const l = barajar(ids, azar); let t = 2; while (t < l.length) t *= 2;
  const pases = t - l.length, r0 = []; let i = 0;
  for (let p = 0; p < t / 2; p++) r0.push(p < pases ? { a: l[i++], b: null, g: null } : { a: l[i++], b: l[i++], g: null });
  // reparte los pases directos para que no caigan juntos
  const con = r0.filter((x) => x.b), sin = r0.filter((x) => !x.b), mix = []; while (con.length || sin.length) { if (sin.length) mix.push(sin.pop()); if (con.length) mix.push(con.pop()); }
  const rondas = [mix]; while (rondas.at(-1).length > 1) rondas.push(Array.from({ length: rondas.at(-1).length / 2 }, () => ({ a: null, b: null, g: null })));
  const T = { rondas }; mix.forEach((x, k) => { if (!x.b) avanzar(T, 0, k, x.a); }); return T;
}
export function avanzar(T, r, k, id) { T.rondas[r][k].g = id; const s = T.rondas[r + 1]; if (s) s[k >> 1][k % 2 ? 'b' : 'a'] = id; }
export function siguiente(T) { for (let r = 0; r < T.rondas.length; r++) for (let k = 0; k < T.rondas[r].length; k++) { const x = T.rondas[r][k]; if (!x.g && x.a && x.b) return { r, k, a: x.a, b: x.b }; } return null; }
export const nombreRonda = (T, r) => ['Final', 'Semifinal', 'Cuartos de final'][T.rondas.length - 1 - r] || 'Ronda';
