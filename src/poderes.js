// Poderes del Rey de los Jueguitos. Reglas sin pantalla.
/** Qué juegos valen doble: uno al azar de cada 3 (en los que sobran, a veces) */
export function dobles(t, az = Math.random) { const d = []; for (let i = 0; i < t; i += 3) { const n = Math.min(3, t - i), k = Math.floor(az() * 3); if (k < n) d.push(i + k); } return d; }
/** A quién le puede robar i. Una vez por torneo y nunca con el torneo ya terminado */
export function robables(R, i) { return R.rb[i] || R.x || R.k >= R.t || !(i in R.pts) ? [] : Object.keys(R.pts).filter((x) => x !== i && R.pts[x] > 0); }
export function roba(R, i, x) { if (!robables(R, i).includes(x)) return false; R.pts[x]--; R.pts[i]++; R.rb[i] = 1; return true; }
