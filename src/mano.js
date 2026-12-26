// Cámara de la laptop con detector de mano (MediaPipe Hands). El video no sale de la laptop.
import { gesto, Elige, AW, AH } from './aire.js';
let manos = null, cargando = null; const guion = (u) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = () => no(new Error('No cargó ' + u)); document.head.append(s); });
async function carga() {
  const b = new URL('mano/', document.baseURI).href; if (!window.Hands) await guion(b + 'hands.js'); const h = new window.Hands({ locateFile: (f) => b + f }); h.setOptions({ maxNumHands: 2, modelComplexity: 1, minDetectionConfidence: .6, minTrackingConfidence: .5 }); await h.initialize(); manos = h;
}
export class Mano {
  constructor() { this.v = document.createElement('video'); this.v.muted = true; this.v.playsInline = true; this.on = false; this.lm = null; this.ms = 0; this.ve = null; this.el = new Elige(); }
  async abre() {
    if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(new Error('sin cámara'), { name: 'NotFoundError' }); this.s = await navigator.mediaDevices.getUserMedia({ audio: false, video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' } }); if (this.fin) { this.cierra(); return; } this.v.srcObject = this.s; await this.v.play(); this.on = true;
    if (!manos) { cargando ||= carga(); try { await cargando; } catch (e) { cargando = null; throw e; } } if (this.fin) return; manos.onResults((r) => { if (this.on) { const t = performance.now() / 1000; const q = this.el.de((r.multiHandLandmarks || []).map((m, i) => gesto(m, r.multiHandWorldLandmarks?.[i], AW / AH, this.an)), t); this.an = q?.g; this.ve?.(q, t); }; }); this.gira();
  }
  /** La cámara puede no ser 16:9: se recorta al centro antes de analizarla para que todo cuadre con la hoja */
  toma() { const v = this.v, W = v.videoWidth, H = v.videoHeight, c = this.im ||= document.createElement('canvas'); if (c.width !== 960) { c.width = 960; c.height = 540; } const a = Math.min(W, H * 16 / 9), b = a * 9 / 16; c.getContext('2d').drawImage(v, (W - a) / 2, (H - b) / 2, a, b, 0, 0, 960, 540); return c; }
  async gira() { let n = 0, baja = false; while (this.on) { if (this.v.readyState >= 2) { const a = performance.now(); try { const im = this.toma(); await manos.send({ image: im }); this.ok = true; } catch (e) { console.warn(e); await new Promise((r) => setTimeout(r, 400)); } this.ms += (performance.now() - a - this.ms) * .12; if (!baja && ++n > 50 && this.ms > 110) { baja = true; manos.setOptions({ modelComplexity: 0 }); } else n += baja ? 1 : 0; } await new Promise((r) => setTimeout(r, 8)); } }
  /** Pinta la cámara como espejo, con un blanco encima al 50 % para que resalte el dibujo */
  pinta(c, W, H) {
    c.fillStyle = '#f3f4fb'; c.fillRect(0, 0, W, H); const v = this.v; if (v.readyState < 2 || !v.videoWidth) return; const a = Math.min(v.videoWidth, v.videoHeight * 16 / 9), b = a * 9 / 16; c.save(); c.translate(W, 0); c.scale(-1, 1); c.drawImage(v, (v.videoWidth - a) / 2, (v.videoHeight - b) / 2, a, b, 0, 0, W, H); c.restore(); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(0, 0, W, H);
  }
  cierra() { this.on = false; this.fin = true; this.s?.getTracks().forEach((t) => t.stop()); this.v.srcObject = null; }
}
export function trazosAire(c, tr, W) { const k = W / AW; c.save(); c.scale(k, k); c.lineCap = c.lineJoin = 'round'; for (const pa of [0, 1]) for (const [col, w, p] of tr) { if (p.length < 2) continue; c.strokeStyle = pa ? col : '#ffffff'; c.lineWidth = pa ? w : w + 9; c.beginPath(); c.moveTo(p[0], p[1]); if (p.length < 5) c.lineTo(p[0] + .1, p[1]); for (let i = 2; i < p.length - 2; i += 2) c.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[i + 2]) / 2, (p[i + 1] + p[i + 3]) / 2); c.lineTo(p[p.length - 2], p[p.length - 1]); c.stroke(); } c.restore(); }
