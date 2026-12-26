// Gorra caliente: como la papa caliente. La gorra va pasando al siguiente de la rueda y truena por sorpresa.
export const MIN = 1.6;
export class Gorra {
  constructor(js) { this.rue = [...js]; this.viv = [...js]; this.sal = []; this.ev = []; this.h = 0; this.trae = null; this.on = false; this.ult = null; }
  /** Empieza una ronda. La trae el que sigue del que salió */
  empieza(dur) { this.t = 0; this.des = 0; this.ct = .6; this.dur = dur ?? 8 + this.viv.length * .9 + Math.random() * 8; this.trae = this.ult ? this.sig(this.ult) : this.viv[Math.floor(Math.random() * this.viv.length)]; this.h++; this.on = true; }
  sig(i) { const n = this.rue.length, a = this.rue.indexOf(i); for (let k = 1; k <= n; k++) { const j = this.rue[(a + k) % n]; if (this.viv.includes(j)) return j; } return i; }
  pasa(i, h) { if (!this.on || i !== this.trae || h !== this.h || this.des < .35 || this.viv.length < 2) return false; const x = this.sig(i); this.trae = x; this.h++; this.des = 0; this.ev.push({ t: 'pasa', i, x }); return true; }
  paso(dt) {
    if (!this.on) return; this.t += dt; this.des += dt; if ((this.ct -= dt) <= 0) { this.ct = Math.max(.14, .85 * (1 - this.t / this.dur)); this.ev.push({ t: 'tic', q: Math.min(1, this.t / this.dur) }); }
    if (this.t >= this.dur && (this.des >= MIN || (this.t > this.dur + 5 && this.des > .8))) { const i = this.trae; this.on = false; this.trae = null; this.ult = i; this.viv.splice(this.viv.indexOf(i), 1); this.sal.push(i); this.ev.push({ t: 'bum', i }); }
  }
  /** Lugares: el último que quedó va primero */
  get rank() { return [...this.viv, ...[...this.sal].reverse()]; }
}
