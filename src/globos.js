// Infla el globo. Reglas sin pantalla, para poder probarlas.
const az = (a, b) => a + Math.random() * (b - a), rev = (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/** Con 2 personas es uno contra otro; con más, parejas al azar y un animal si falta alguien */
export const parejas = (js, animal) => { const l = rev(js); if (l.length <= 2) return l.map((i) => [i]); if (l.length % 2) l.push(animal); const p = []; for (let i = 0; i < l.length; i += 2) p.push([l[i], l[i + 1]]); return p; };
export class Globos {
  constructor(eq) { this.eq = eq.map((m) => ({ m, inf: 0, n: 0, pum: 0, chi: 0, esp: 0, ev: null, k: 0 })); this.eq.forEach((e) => this.nuevo(e)); }
  nuevo(e) { e.l = 0; e.quieto = 0; e.min = az(50, 72); e.max = Math.min(99, e.min + az(19, 27)); }
  de(i) { return this.eq.find((e) => e.m.includes(i)); }
  infla(e) { return e.m[e.inf % e.m.length]; }
  amarra(e) { return e.m[(e.inf + 1) % e.m.length]; }
  /** Suma toques de quien infla. Truena si se pasa */
  toca(i, k) { const e = this.de(i); if (!e || this.infla(e) !== i || e.esp > 0 || !(k > 0)) return null; e.quieto = 0; e.l += Math.min(k, 12) * 2.5; if (e.l > e.max) { e.pum++; return this.sale(e, 'pum'); } return null; }
  ata(i) { const e = this.de(i); if (!e || this.amarra(e) !== i || e.esp > 0 || e.l < 10) return null; if (e.l < e.min) { e.chi++; return this.sale(e, 'chico'); } e.n++; return this.sale(e, 'bien'); }
  sale(e, t) { e.ev = { t, l: Math.min(e.l, 100), k: ++e.k }; e.esp = t === 'bien' ? .55 : .9; this.nuevo(e); return e.ev; }
  paso(dt) { for (const e of this.eq) { if (e.esp > 0) { e.esp -= dt; continue; } e.quieto += dt; if (e.quieto > .45) e.l = Math.max(0, e.l - 7 * dt); } }
  cambia() { for (const e of this.eq) if (e.m.length > 1) e.inf++; }
  orden() { return [...this.eq].sort((a, b) => b.n - a.n); }
  gana() { const o = this.orden(); return o.length < 2 || o[0].n > o[1].n ? o[0] : null; }
}
