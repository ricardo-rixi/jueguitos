// Cámara de la laptop y detector de cuerpo (MediaPipe Pose). Todo corre aquí: el video no sale de la laptop.
let pose = null, cargando = null; const guion = (u) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = () => no(new Error('No cargó ' + u)); document.head.append(s); });
export class Camara {
  constructor() { this.v = document.createElement('video'); this.v.muted = true; this.v.playsInline = true; this.lm = null; this.t = 0; this.on = false; this.ms = 0; this.im = document.createElement('canvas'); this.hay = false; }
  get ar() { return this.v.videoWidth ? this.v.videoWidth / this.v.videoHeight : 16 / 9; }
  /** Pide permiso y prepara el detector. Falla con .name NotAllowedError, NotFoundError… */
  async abre() {
    if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(new Error('sin cámara'), { name: 'NotFoundError' });
    this.s = await navigator.mediaDevices.getUserMedia({ audio: false, video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' } }); if (this.fin) { this.cierra(); return; } this.v.srcObject = this.s; await this.v.play(); this.on = true;
    if (!pose) { cargando ||= (async () => { const b = new URL('v/', document.baseURI).href; if (!window.Pose) await guion(b + 'pose.js'); const p = new window.Pose({ locateFile: (f) => b + f }); p.setOptions({ modelComplexity: 1, smoothLandmarks: true, minDetectionConfidence: .55, minTrackingConfidence: .5 }); await p.initialize(); return p; })(); try { pose = await cargando; } catch (e) { cargando = null; throw e; } }
    pose.reset?.(); pose.onResults((r) => { this.lm = r.poseLandmarks || null; this.t = performance.now(); const w = r.image?.width, h = r.image?.height; if (w && this.on) { if (this.im.width !== w || this.im.height !== h) { this.im.width = w; this.im.height = h; } this.im.getContext('2d').drawImage(r.image, 0, 0); this.hay = true; } }); this.gira();
  }
  async gira() { let n = 0, baja = false; while (this.on) { if (this.v.readyState >= 2) { const a = performance.now(); try { await pose.send({ image: this.v }); } catch (e) { console.warn(e); await new Promise((r) => setTimeout(r, 400)); } this.ms += (performance.now() - a - this.ms) * .15; if (!baja && ++n > 40 && this.ms > 130) { baja = true; pose.setOptions({ modelComplexity: 0 }); } } await new Promise((r) => setTimeout(r, 16)); } }
  /** La misma imagen que se analizó, para que las líneas queden pegadas al cuerpo */
  cuadro() { return this.hay ? this.im : this.v; }
  /** Puntos del cuerpo, solo si son recientes */
  puntos() { return performance.now() - this.t < 900 ? this.lm : null; }
  cierra() { this.on = false; this.fin = true; this.s?.getTracks().forEach((t) => t.stop()); this.v.srcObject = null; this.lm = null; }
}
