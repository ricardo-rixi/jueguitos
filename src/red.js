// Conexión tele <-> celulares. Mismos servidores públicos del juego de béisbol, con mensajes cifrados.
const BROKERS = [['wss://broker.emqx.io:8084/mqtt'], ['wss://public.cloud.shiftr.io', 'public', 'public'], ['wss://broker.hivemq.com:8884/mqtt']];
const te = new TextEncoder(), td = new TextDecoder();
const cat = (l) => { const o = new Uint8Array(l.reduce((n, x) => n + x.length, 0)); let p = 0; for (const x of l) { o.set(x, p); p += x.length; } return o; };
const s16 = (n) => new Uint8Array([n >> 8 & 255, n & 255]), ms = (s) => { const b = te.encode(s); return cat([s16(b.length), b]); };
const pkt = (t, b) => { const l = []; let n = b.length; do { let d = n % 128; n = Math.floor(n / 128); if (n) d |= 128; l.push(d); } while (n); return cat([new Uint8Array([t]), new Uint8Array(l), b]); };
class Mqtt {
  constructor([url, user, pass], topic, onMsg, onSt) { Object.assign(this, { url, user, pass, topic, onMsg, onSt, ok: false, fin: false, buf: new Uint8Array(0), esp: 1000 }); this.abrir(); }
  abrir() {
    if (this.fin) return; let ws; try { ws = new WebSocket(this.url, 'mqtt'); } catch { return this.otra(); }
    this.ws = ws; ws.binaryType = 'arraybuffer'; this.buf = new Uint8Array(0);
    const to = setTimeout(() => { if (!this.ok) try { ws.close(); } catch {} }, 9000);
    ws.onopen = () => { let f = 2; const p = [ms('jgt' + Math.random().toString(36).slice(2, 14))]; if (this.user) { f |= 192; p.push(ms(this.user), ms(this.pass)); } this.raw(pkt(16, cat([ms('MQTT'), new Uint8Array([4, f]), s16(30), ...p]))); };
    ws.onmessage = (e) => { const d = new Uint8Array(e.data); this.buf = this.buf.length ? cat([this.buf, d]) : d; this.leer(); };
    ws.onclose = () => { clearTimeout(to); clearInterval(this.ping); if (this.ok) { this.ok = false; this.onSt(); } this.otra(); };
  }
  otra() { if (this.fin) return; clearTimeout(this.rt); this.rt = setTimeout(() => this.abrir(), this.esp); this.esp = Math.min(8000, this.esp * 1.6); }
  raw(b) { try { if (this.ws?.readyState === 1) this.ws.send(b); } catch {} }
  leer() {
    let b = this.buf;
    while (b.length >= 2) {
      let mul = 1, len = 0, i = 1, d; do { if (i >= b.length) { this.buf = b; return; } d = b[i++]; len += (d & 127) * mul; mul *= 128; } while (d & 128);
      if (b.length < i + len) break; const t = b[0] >> 4, fl = b[0] & 15, c = b.slice(i, i + len); b = b.slice(i + len);
      if (t === 2) { if (c[1] === 0) { this.esp = 1000; this.raw(pkt(130, cat([s16(1), ms(this.topic), new Uint8Array([0])]))); clearInterval(this.ping); this.ping = setInterval(() => this.raw(new Uint8Array([192, 0])), 15000); } else this.ws.close(); }
      else if (t === 9) { this.ok = true; this.onSt(); }
      else if (t === 3) { const tl = c[0] << 8 | c[1]; let p = 2 + tl; if (fl >> 1 & 3) p += 2; this.onMsg(c.slice(p)); }
    }
    this.buf = b;
  }
  enviar(topic, p) { if (this.ok) this.raw(pkt(48, cat([ms(topic), p]))); }
  cerrar() { this.fin = true; clearInterval(this.ping); clearTimeout(this.rt); try { this.ws.close(); } catch {} }
}
export function nuevoCodigo() { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', r = crypto.getRandomValues(new Uint8Array(6)); return [...r].map((x) => A[x % 32]).join(''); }
export const limpiarCodigo = (s) => String(s || '').toUpperCase().replace(/[^A-Z2-9]/g, '').slice(0, 6);
/** rol: 'tele' | 'movil' */
export async function conectar(codigo, rol, onMsg, onEstado) {
  const local = new URLSearchParams(location.search).has('local');
  const yo = Math.random().toString(36).slice(2, 10); let n = 0; const vistos = new Set(), cola = [];
  const nuevo = (k) => { if (vistos.has(k)) return false; vistos.add(k); cola.push(k); if (cola.length > 400) vistos.delete(cola.shift()); return true; };
  if (local) {
    const bc = new BroadcastChannel('jgt-' + codigo); bc.onmessage = (e) => { const m = JSON.parse(e.data); if (m.r !== rol) onMsg(m.d); };
    setTimeout(() => onEstado(true), 0); return { enviar: (d) => bc.postMessage(JSON.stringify({ r: rol, d })), cerrar: () => bc.close(), diag: () => 'local' };
  }
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', te.encode('jueguitos/sala/' + codigo)));
  const llave = await crypto.subtle.importKey('raw', await crypto.subtle.digest('SHA-256', te.encode('jueguitos/llave/' + codigo)), 'AES-GCM', false, ['encrypt', 'decrypt']);
  const sala = 'jueguitos/v1/' + [...h.slice(0, 10)].map((x) => x.toString(16).padStart(2, '0')).join(''), oir = sala + (rol === 'tele' ? '/m' : '/t'), decir = sala + (rol === 'tele' ? '/t' : '/m');
  let antes = null; const est = () => { const o = cs.some((c) => c.ok); if (o !== antes) { antes = o; onEstado(o); } };
  const llega = async (b) => { try { if (b.length < 28) return; const p = JSON.parse(td.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, llave, b.slice(12)))); if (nuevo(p.i)) onMsg(p.d); } catch {} };
  const cs = []; BROKERS.forEach((b) => cs.push(new Mqtt(b, oir, llega, () => est())));
  return {
    enviar: async (d) => { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, llave, te.encode(JSON.stringify({ i: yo + ++n, d })))), p = cat([iv, c]); cs.forEach((x) => x.enviar(decir, p)); },
    cerrar: () => cs.forEach((c) => c.cerrar()), diag: () => cs.map((c) => (c.ok ? '●' : '○')).join(''),
  };
}
