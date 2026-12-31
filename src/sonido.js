// Música y efectos. Los archivos se cargan al empezar; los sonidos cortos de botones se generan aquí.
export class Sonido {
  constructor() { this.b = {}; this.vm = .6; this.ve = .8; this.pide = null; this.act = null; }
  async abrir() {
    if (this.c) { this.c.resume?.(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; this.c = new C(); this.c.resume?.();
    const n = () => { const g = this.c.createGain(); g.connect(this.c.destination); return g; }; this.gm = n(); this.ge = n(); this.vol(this.vm, this.ve);
    this.pub = this.c.createGain(); this.pub.gain.value = 0; this.pub.connect(this.ge);
    const carga = async (k) => { try { this.b[k] = await this.c.decodeAudioData(await (await fetch(`s/${k}.mp3`)).arrayBuffer()); } catch {} };
    await Promise.all(['silbato', 'patada', 'gol', 'uy'].map(carga)); await carga('menu'); this.musica(this.pide, true); await carga('publico'); if (this.b.publico) { const s = this.c.createBufferSource(); s.buffer = this.b.publico; s.loop = true; s.connect(this.pub); s.start(); } await carga('partido'); this.musica(this.pide, true); await carga('garra'); await carga('pista'); this.musica(this.pide, true); await carga('campana'); this.musica(this.pide, true); await carga('casa'); this.musica(this.pide, true); await carga('escon'); this.musica(this.pide, true); await carga('globo'); this.musica(this.pide, true); await carga('esquiva'); this.musica(this.pide, true); await carga('dibuja'); this.musica(this.pide, true); await carga('galleta'); this.musica(this.pide, true); await carga('laber'); this.musica(this.pide, true); await carga('gara'); this.musica(this.pide, true); await carga('mano'); this.musica(this.pide, true); await carga('torre'); this.musica(this.pide, true); for (const x of ['bolas', 'canasta', 'noche', 'pollos', 'gorra', 'luz', 'cuad', 'paint', 'monst', 'osc', 'beng', 'bolit', 'carr', 'barco', 'cuyes', 'pose', 'cuerda', 'cuento', 'uvas', 'nave', 'lava', 'duo']) { await carga(x); this.musica(this.pide, true); }
  }
  vol(m, e) { this.vm = m; this.ve = e; if (this.c) { const t = this.c.currentTime; this.gm.gain.setTargetAtTime(m * 1.05, t, .05); this.ge.gain.setTargetAtTime(e * e * 1.2, t, .05); } }
  musica(k) {
    this.pide = k; if (!this.c || !this.b[k] || this.act?.k === k) return; const t = this.c.currentTime; if (this.act) { const a = this.act; a.g.gain.setTargetAtTime(0, t, .35); a.s.stop(t + 2); }
    const s = this.c.createBufferSource(), g = this.c.createGain(); s.buffer = this.b[k]; s.loop = true; g.gain.value = 0; g.gain.setTargetAtTime(k === 'partido' ? .7 : .8, t, .5); s.connect(g).connect(this.gm); s.start(); this.act = { k, s, g };
  }
  gente(v) { if (this.c) this.pub.gain.setTargetAtTime(v, this.c.currentTime, .4); }
  toca(k, v = 1) { if (!this.c || !this.b[k]) return; const s = this.c.createBufferSource(), g = this.c.createGain(); s.buffer = this.b[k]; g.gain.value = v; s.connect(g).connect(this.ge); s.start(); }
  tono(l, tipo = 'square', v = .12) { if (!this.c) return; const t0 = this.c.currentTime; for (const [f, d, t, f2] of l) { const o = this.c.createOscillator(), g = this.c.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t0 + t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + t + d); g.gain.setValueAtTime(0, t0 + t); g.gain.linearRampToValueAtTime(v, t0 + t + .008); g.gain.exponentialRampToValueAtTime(.0005, t0 + t + d); o.connect(g).connect(this.ge); o.start(t0 + t); o.stop(t0 + t + d + .02); } }
  entra() { this.tono([[523, .1, 0], [784, .16, .09]], 'triangle', .3); }
  boton() { this.tono([[420, .09, 0, 760]], 'triangle', .28); }
  tic(u) { this.tono([[u ? 1180 : 880, .06, 0]], 'square', .07); }
  listo() { this.tono([[660, .07, 0], [990, .12, .06]], 'triangle', .26); }
  zas() { if (!this.c) return; const n = this.c.sampleRate * .35, b = this.c.createBuffer(1, n, this.c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1); const s = this.c.createBufferSource(), f = this.c.createBiquadFilter(), g = this.c.createGain(), t = this.c.currentTime; s.buffer = b; f.type = 'bandpass'; f.Q.value = 1.4; f.frequency.setValueAtTime(400, t); f.frequency.exponentialRampToValueAtTime(3200, t + .22); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.3, t + .1); g.gain.exponentialRampToValueAtTime(.001, t + .34); s.connect(f).connect(g).connect(this.ge); s.start(); }
  bien() { this.tono([[784, .1, 0], [988, .1, .09], [1319, .26, .18]], 'triangle', .28); }
  mal() { this.tono([[330, .16, 0, 250], [262, .16, .16, 200], [196, .5, .32, 110]], 'sawtooth', .14); }
  apesta() { this.tono([[95, .18, 0, 70], [88, .2, .16, 60], [80, .55, .34, 45]], 'sawtooth', .3); }
  sopla(u) { this.tono([[260 + 420 * u, .06, 0, 330 + 520 * u]], 'triangle', .16); }
  pum() { if (!this.c) return; const n = this.c.sampleRate * .3, b = this.c.createBuffer(1, n, this.c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / n * 9); const s = this.c.createBufferSource(), g = this.c.createGain(); s.buffer = b; g.gain.value = .8; s.connect(g).connect(this.ge); s.start(); this.tono([[180, .18, 0, 50]], 'sine', .5); }
  chico() { this.tono([[620, .4, 0, 210], [500, .3, .3, 120]], 'sawtooth', .1); }
  /** Redoble de tambores de `s` segundos que termina en platillo */
  redoble(s) { if (!this.c) return; const R = this.c.sampleRate, n = Math.floor(R * (s + 1.6)), b = this.c.createBuffer(1, n, R), d = b.getChannelData(0); let t = 0; while (t < s) { const f = t / s, v = .22 + .6 * f * f, i0 = Math.floor(t * R), l = Math.floor(R * .07); for (let i = 0; i < l && i0 + i < n; i++) d[i0 + i] += ((Math.random() * 2 - 1) * .75 + Math.sin(i / R * 6.283 * 185) * .5) * Math.exp(-i / l * 6) * v * (.8 + Math.random() * .4); t += .062 - .02 * f; } for (let i = Math.floor(s * R); i < n; i++) { const u = (i - s * R) / R; d[i] += (Math.random() * 2 - 1) * Math.exp(-u * 3.2) * .55 + Math.sin(u * 6.283 * 62) * Math.exp(-u * 9) * .9; } const q = this.c.createBufferSource(), g = this.c.createGain(); q.buffer = b; g.gain.value = .75; q.connect(g).connect(this.ge); q.start(); }
  gallo() { this.tono([[520, .12, 0, 700], [700, .12, .13, 620], [640, .5, .27, 980], [980, .4, .75, 420]], 'sawtooth', .1); }
  grillo() { for (let k = 0; k < 3; k++) this.tono([[4200, .03, k * .55], [4200, .03, k * .55 + .06], [4200, .03, k * .55 + .12]], 'sine', .05); }
  foto() { this.tono([[2400, .03, 0], [1500, .05, .05], [900, .05, .1]], 'square', .16); }
  latido() { this.tono([[90, .12, 0, 60], [80, .16, .2, 50]], 'sine', .5); }
  campana() { this.tono([[1568, 1.5, 0], [2350, 1.1, 0], [3951, .5, 0], [1568, 1.2, .16]], 'sine', .34); }
  carta() { this.tono([[900, .05, 0, 260]], 'triangle', .22); }
  fanfarria() { this.tono([[523, .16, 0], [523, .1, .17], [523, .1, .28], [659, .2, .4], [784, .2, .6], [1047, .7, .82], [784, .7, .82], [659, .7, .82]], 'sawtooth', .13); }
}
