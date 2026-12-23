// Garra de peluches: física y dibujo en la pantalla grande (espacio de 1600 x 900)
import { ANIMALES } from './animales.js';
export const COLORES = [['Rosa', '#ff3d9a'], ['Aqua', '#25e6d6'], ['Amarillo', '#ffd034'], ['Morado', '#9a6bff'], ['Verde', '#5fe04a'], ['Naranja', '#ff8230'], ['Azul', '#3f8dff'], ['Blanco', '#ffffff']];
const X0 = 120, X1 = 1480, RIEL = 222, PISO = 838, W = 1600, H = 900, T = Object.keys(ANIMALES), az = (a, b) => a + Math.random() * (b - a), lim = (x, a, b) => Math.min(b, Math.max(a, x));
export class Garra {
  constructor(cv, n, avisa) {
    this.cv = cv; this.g = cv.getContext('2d'); this.n = n; this.avisa = avisa; this.t = 0; this.pel = []; this.chis = []; this.R = n <= 2 ? 72 : n <= 4 ? 66 : n <= 6 ? 57 : 51; this.cada = n <= 2 ? 6 : n <= 4 ? 4 : 3; this.spr = {}; this.vivo = true; this.pts = Array(n).fill(0); this.sinPaso = 0;
    this.garras = Array.from({ length: n }, (_, k) => ({ k, x: X0 + (k + .5) / n * (X1 - X0), tx: X0 + (k + .5) / n * (X1 - X0), L: 46, v: 0, a: 0, va: 0, st: 'libre', ab: 1, pl: null, cae: 0, t: 0 }));
    for (let i = 0; i < this.cada; i++) for (let k = 0; k < n; k++) this.nuevo(k, az(-500, 650));
    for (let i = 0; i < 260; i++) this.fisica(1 / 60); this.tam(); this._r = () => this.tam(); addEventListener('resize', this._r);
    let ant = performance.now(); const f = (x) => { if (!this.vivo) return; requestAnimationFrame(f); this.adelanta(Math.min(.1, (x - ant) / 1000)); ant = x; this.dibuja(); }; requestAnimationFrame(f);
    this.iv = setInterval(() => { const x = performance.now(); if (x - ant > 200) { this.adelanta(Math.min(1.2, (x - ant) / 1000)); ant = x; } }, 100);
  }
  fin() { this.vivo = false; clearInterval(this.iv); removeEventListener('resize', this._r); }
  nuevo(k, y = -120) { const r = this.R * az(.95, 1.06); this.pel.push({ k, id: T[Math.floor(Math.random() * T.length)], r, x: az(X0 + r, X1 - r), y, vx: az(-40, 40), vy: 0, a: az(-.6, .6), va: 0, gr: null }); }
  mueve(k, u) { const g = this.garras[k]; if (g) g.tx = X0 + 36 + lim(u, 0, 1) * (X1 - X0 - 72); }
  baja(k) { const g = this.garras[k]; if (g?.st === 'libre') { g.st = 'apunta'; g.t = 0; return true; } }
  libre(k) { return this.garras[k]?.st === 'libre'; }
  adelanta(dt) { const m = Math.max(1, Math.ceil(dt / .009)); for (let i = 0; i < m; i++) { this.t += dt / m; this.paso(dt / m); this.fisica(dt / m); } }
  punta(g) { return [g.x + Math.sin(g.a) * g.L, RIEL + Math.cos(g.a) * g.L]; }
  paso(h) {
    const R = this.R; for (const g of this.garras) {
      const v0 = g.v; if (g.st === 'libre' || g.st === 'apunta') { const d = g.tx - g.x, q = lim(d * 9, -820, 820); g.v += (q - g.v) * Math.min(1, h * 14); g.x += g.v * h; } else g.v *= Math.exp(-h * 12);
      const ac = (g.v - v0) / h; g.va += (-g.a * 46 - g.va * 5.2 - ac * .010) * h; g.a = lim(g.a + g.va * h, -.5, .5); g.t += h; const [px, py] = this.punta(g);
      if (g.st === 'apunta') { if ((Math.abs(g.tx - g.x) < 2 && Math.abs(g.a) < .03) || g.t > .9) { g.st = 'baja'; g.x = Math.abs(g.tx - g.x) < 12 ? g.tx : g.x; this.avisa('baja', g.k); } }
      else if (g.st === 'baja') {
        g.L += 470 * h; let o = null; for (const p of this.pel) if (!p.gr && Math.abs(p.x - px) < p.r * .66 && p.y > RIEL + 60 && (!o || p.y < o.y)) o = p;
        const fondo = PISO - R * .85; if ((o && py + R * .92 >= o.y) || py + R * .92 >= fondo + 20) { g.pl = o && py + R * .92 >= o.y - 4 ? o : null; g.st = 'cierra'; g.t = 0; this.avisa('cierra', g.k); }
      } else if (g.st === 'cierra') {
        g.ab = Math.max(0, 1 - g.t / .24); if (g.t > .3) {
          const p = g.pl && !g.pl.gr && Math.hypot(g.pl.x - px, g.pl.y - (py + R * .92)) < R * 1.1 ? g.pl : null; g.pl = p; g.st = 'sube'; g.t = 0; g.cae = 0; if (p) { const e = Math.abs(p.x - px) / p.r; g.ex = p.x - px; g.ey = p.y - py; p.gr = g; if (p.k !== g.k) { g.cae = az(.35, .55); g.por = 'ajeno'; } else if (e > .27) { g.cae = az(.35, 1.0); g.por = 'cae'; } } else this.avisa('nada', g.k);
        }
      } else if (g.st === 'sube') {
        g.L = Math.max(46, g.L - 400 * h); if (g.cae && g.pl) { g.a += Math.sin(g.t * 46) * .0016; if (g.t > g.cae) this.suelta(g); }
        if (g.L <= 46) { if (g.pl) { g.st = 'premio'; g.t = 0; } else { g.st = 'libre'; } }
      } else if (g.st === 'premio' && g.t > .22) { const p = g.pl; this.pel.splice(this.pel.indexOf(p), 1); g.pl = null; g.st = 'libre'; this.pts[g.k]++; this.brillo(p.x, p.y, g.k); this.avisa('punto', g.k, p.id); if (this.pel.filter((q) => q.k === g.k).length < this.cada) this.nuevo(g.k); }
      if (!g.pl && g.st !== 'cierra') g.ab = Math.min(1, g.ab + h * 5);
      if (g.pl && g.pl.gr === g) { const [x, y] = this.punta(g), p = g.pl; g.ex *= Math.exp(-h * 5); g.ey += (R * .92 - g.ey) * Math.min(1, h * 8); p.vx = (x + g.ex - p.x) / h; p.vy = (y + g.ey - p.y) / h; p.x = x + g.ex; p.y = y + g.ey; p.a += (g.a - p.a) * Math.min(1, h * 6); p.va = 0; }
    }
    this.sinPaso += h; if (this.sinPaso > 5) { this.sinPaso = 0; for (let k = 0; k < this.n; k++) if (!this.alcance(k).length && this.pel.length < this.n * this.cada + 5) this.nuevo(k); }
    for (const c of this.chis) { c.vy += 900 * h; c.x += c.vx * h; c.y += c.vy * h; c.t += h; } this.chis = this.chis.filter((c) => c.t < 1.1);
  }
  /** peluches propios que nadie tapa */
  alcance(k) { return this.pel.filter((p) => p.k === k && !p.gr && p.y > RIEL + 100 && !this.pel.some((q) => q !== p && !q.gr && q.y < p.y && Math.abs(q.x - p.x) < q.r * .62)); }
  suelta(g) { const p = g.pl; p.gr = null; p.vx = lim(p.vx, -120, 120); p.vy = 40; p.va = az(-3, 3); g.pl = null; g.cae = 0; g.ab = .5; this.avisa(g.por, g.k); }
  fisica(h) {
    const L = this.pel; for (const p of L) if (!p.gr) { p.vy += 1500 * h; p.vx *= Math.exp(-h * .6); p.x += p.vx * h; p.y += p.vy * h; p.va += (-Math.sin(p.a) * 7 - p.va * 2.6) * h; p.a += p.va * h; }
    for (let it = 0; it < 3; it++) {
      for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const p = L[i], q = L[j]; if (p.gr || q.gr) continue; const dx = q.x - p.x, dy = q.y - p.y, m = p.r + q.r, d2 = dx * dx + dy * dy; if (d2 >= m * m || !d2) continue; const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, c = (m - d) * .42; p.x -= nx * c; p.y -= ny * c; q.x += nx * c; q.y += ny * c; const rv = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny; if (rv < 0) { const f = -rv * .56; p.vx -= nx * f; p.vy -= ny * f; q.vx += nx * f; q.vy += ny * f; } const tv = -(q.vx - p.vx) * ny + (q.vy - p.vy) * nx; const ft = tv * .06; p.vx += -ny * ft; p.vy += nx * ft; q.vx -= -ny * ft; q.vy -= nx * ft; p.va += tv * .0006; q.va += tv * .0006; }
      for (const p of L) { if (p.gr) continue; if (p.x < X0 + p.r) { p.x = X0 + p.r; if (p.vx < 0) p.vx *= -.3; } if (p.x > X1 - p.r) { p.x = X1 - p.r; if (p.vx > 0) p.vx *= -.3; } if (p.y > PISO - p.r) { p.y = PISO - p.r; if (p.vy > 60) p.vy *= -.24; else if (p.vy > 0) p.vy = 0; p.vx *= .985; } }
    }
  }
  brillo(x, y, k) { for (let i = 0; i < 34; i++) { const a = az(0, 6.28), v = az(140, 620); this.chis.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 200, t: 0, c: i % 3 ? COLORES[k][1] : '#fff', s: az(6, 14) }); } }
  /* ---- dibujo ---- */
  tam() { const d = Math.min(devicePixelRatio || 1, 1.5), w = innerWidth, h = innerHeight; this.cv.width = w * d; this.cv.height = h * d; const e = Math.min(w / W, h / H) * d; this.m = [e, (w * d - W * e) / 2, (h * d - H * e) / 2]; this.fondo(); }
  sprite(id, k) {
    const c = id + k; if (this.spr[c]) return this.spr[c]; const s = this.spr[c] = document.createElement('canvas'), D = 256; s.width = s.height = D; const i = new Image(); i.src = `p/${id}-m.webp`; i.onload = () => {
      const m = 15, q = document.createElement('canvas'); q.width = q.height = D; const a = q.getContext('2d'); a.drawImage(i, m, m, D - 2 * m, D - 2 * m); a.globalCompositeOperation = 'source-in'; a.fillStyle = COLORES[k][1]; a.fillRect(0, 0, D, D); const g = s.getContext('2d'); for (let j = 0; j < 28; j++) g.drawImage(q, Math.cos(j / 28 * 6.283) * 11, Math.sin(j / 28 * 6.283) * 11); g.drawImage(i, m, m, D - 2 * m, D - 2 * m);
    }; return s;
  }
  fondo() {
    const f = this.bg = document.createElement('canvas'), [e, ox, oy] = this.m; f.width = this.cv.width; f.height = this.cv.height; const g = f.getContext('2d'); let l = g.createRadialGradient(f.width / 2, f.height * .45, 20, f.width / 2, f.height * .5, f.width * .65); l.addColorStop(0, '#3f1a96'); l.addColorStop(.6, '#1b0b50'); l.addColorStop(1, '#0c0329'); g.fillStyle = l; g.fillRect(0, 0, f.width, f.height); g.setTransform(e, 0, 0, e, ox, oy);
    // interior de la máquina
    g.fillStyle = '#ff2f92'; g.shadowColor = '#ff2f92'; g.shadowBlur = 50 * e; g.fillRect(X0 - 34, 172, X1 - X0 + 68, 716); g.shadowBlur = 0; l = g.createLinearGradient(0, 200, 0, 850); l.addColorStop(0, '#0b3f6e'); l.addColorStop(.5, '#0e6f84'); l.addColorStop(1, '#0a3a5c'); g.fillStyle = l; g.fillRect(X0, 196, X1 - X0, PISO - 196 + 8);
    g.save(); g.beginPath(); g.rect(X0, 196, X1 - X0, PISO - 188); g.clip(); g.fillStyle = 'rgba(255,255,255,.045)'; for (let x = -400; x < 1700; x += 150) { g.beginPath(); g.moveTo(x, 850); g.lineTo(x + 75, 850); g.lineTo(x + 345, 190); g.lineTo(x + 270, 190); g.fill(); }
    for (const x of [360, 800, 1240]) { l = g.createRadialGradient(x, 190, 10, x, 260, 520); l.addColorStop(0, 'rgba(190,255,250,.34)'); l.addColorStop(1, 'rgba(120,240,255,0)'); g.fillStyle = l; g.fillRect(X0, 190, X1 - X0, 660); } l = g.createLinearGradient(0, 700, 0, 850); l.addColorStop(0, 'rgba(5,10,40,0)'); l.addColorStop(1, 'rgba(5,10,40,.55)'); g.fillStyle = l; g.fillRect(X0, 700, X1 - X0, 150); g.restore();
    l = g.createLinearGradient(0, 196, 0, 214); l.addColorStop(0, '#dfe8ff'); l.addColorStop(1, '#7d88b8'); g.fillStyle = l; g.fillRect(X0, 200, X1 - X0, 14); g.fillStyle = '#c21a6c'; g.fillRect(X0 - 34, 846, X1 - X0 + 68, 42); g.fillStyle = '#ff6fb4'; g.fillRect(X0 - 34, 846, X1 - X0 + 68, 5);
  }
  garra(g, c) {
    const [x, y] = this.punta(g), R = this.R; c.strokeStyle = '#d9e2ff'; c.lineWidth = 5; c.beginPath(); c.moveTo(g.x, RIEL - 8); c.lineTo(x, y - 20); c.stroke(); c.fillStyle = COLORES[g.k][1]; c.fillRect(g.x - 34, RIEL - 26, 68, 24); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(g.x - 34, RIEL - 8, 68, 6);
    c.save(); c.translate(x, y); c.rotate(-g.a); const ab = .30 + g.ab * .52; for (const s of [-1, 1]) { c.save(); c.scale(s, 1); c.rotate(-ab + .28); c.strokeStyle = '#5b6796'; c.lineWidth = 17; c.lineJoin = c.lineCap = 'round'; const d = () => { c.beginPath(); c.moveTo(8, -4); c.lineTo(R * .98, R * .55); c.lineTo(R * .92, R * 1.22); c.lineTo(R * .52, R * 1.55); c.stroke(); }; d(); c.strokeStyle = '#eaf0ff'; c.lineWidth = 9; d(); c.restore(); }
    c.fillStyle = COLORES[g.k][1]; c.beginPath(); c.arc(0, -6, 25, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.arc(-7, -14, 7, 0, 7); c.fill(); c.restore();
  }
  dibuja() {
    const c = this.g, [e, ox, oy] = this.m; c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(this.bg, 0, 0); c.setTransform(e, 0, 0, e, ox, oy); c.save(); c.beginPath(); c.rect(X0, 196, X1 - X0, PISO - 190); c.clip();
    for (const p of this.pel) if (!p.gr) this.pinta(c, p); for (const g of this.garras) { c.globalAlpha = .16; c.strokeStyle = COLORES[g.k][1]; c.lineWidth = 3; c.setLineDash([10, 14]); if (g.st === 'libre' || g.st === 'apunta') { c.beginPath(); c.moveTo(g.x, RIEL + 90); c.lineTo(g.x, PISO); c.stroke(); } c.setLineDash([]); c.globalAlpha = 1; }
    for (const p of this.pel) if (p.gr) this.pinta(c, p); for (const g of this.garras) this.garra(g, c);
    c.fillStyle = 'rgba(255,255,255,.06)'; c.beginPath(); c.moveTo(1180, 190); c.lineTo(1330, 190); c.lineTo(1060, 850); c.lineTo(910, 850); c.fill(); c.beginPath(); c.moveTo(1360, 190); c.lineTo(1395, 190); c.lineTo(1125, 850); c.lineTo(1090, 850); c.fill(); c.restore();
    const L = 26, F = Math.floor(this.t * 5); for (let i = 0; i < L; i++) for (const y of [184, 868]) { const on = (i + F + (y > 500 ? 1 : 0)) % 3 === 0; c.fillStyle = on ? '#fff6c8' : '#8e1450'; c.beginPath(); c.arc(X0 + (i + .5) * (X1 - X0) / L, y, 6.5, 0, 7); c.fill(); }
    for (const k of this.chis) { c.globalAlpha = 1 - k.t / 1.1; c.fillStyle = k.c; c.fillRect(k.x, k.y, k.s, k.s); } c.globalAlpha = 1;
  }
  pinta(c, p) { const s = p.r * 2.5; c.save(); c.translate(p.x, p.y); c.rotate(p.a); c.drawImage(this.sprite(p.id, p.k), -s / 2, -s / 2, s, s); c.restore(); }
}
