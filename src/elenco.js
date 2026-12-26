import * as THREE from 'three';
import { gorro, paja, gorra } from './gorros.js'; import { dibujarKit } from './datos.js';
const SC = 8000; let D = null;
const T = { i16: Int16Array, u16: Uint16Array, u8: Uint8Array, i8: Int8Array, f32: Float32Array, u32: Uint32Array };
export async function cargarElenco(url, prog) {
  const r = await fetch(url), tot = +r.headers.get('content-length') || 1.42e6, rd = r.body.getReader(), pz = []; let n = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; pz.push(value); n += value.length; prog?.(Math.min(1, n / tot)); }
  const z = new Uint8Array(n); let o = 0; for (const p of pz) { z.set(p, o); o += p.length; }
  const k = new TextEncoder().encode('jueguitos'); for (let i = 0; i < 4096; i++) z[i] ^= k[i % 9];
  const buf = window.DecompressionStream ? await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : (await import('three/examples/jsm/libs/fflate.module.js')).gunzipSync(z).buffer;
  const len = new DataView(buf).getUint32(4, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, len))), b0 = 8 + len;
  const arr = ([of, c, t]) => new T[t](buf, b0 + of, c);
  // Blender (x,y,z) -> three (x,z,-y)
  const geo = (g) => {
    const p = arr(g.p), nr = arr(g.n), m = p.length / 3, P = new Float32Array(m * 3), N = new Float32Array(m * 3);
    for (let i = 0; i < m; i++) { const a = i * 3; P[a] = p[a] / SC; P[a + 1] = p[a + 2] / SC; P[a + 2] = -p[a + 1] / SC; N[a] = nr[a] / 127; N[a + 1] = nr[a + 2] / 127; N[a + 2] = -nr[a + 1] / 127; }
    const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(P, 3)); G.setAttribute('normal', new THREE.BufferAttribute(N, 3));
    G.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(arr(g.j)), 4)); G.setAttribute('skinWeight', new THREE.BufferAttribute(new Uint8Array(arr(g.w)), 4, true));
    if (g.c) { const c = arr(g.c), C = new Float32Array(c.length); for (let i = 0; i < c.length; i++) C[i] = (c[i] / 255) ** 2.2; G.setAttribute('color', new THREE.BufferAttribute(C, 3)); }
    if (g.u) G.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(arr(g.u)), 2));
    G.setIndex(new THREE.BufferAttribute(new Uint16Array(arr(g.i)), 1)); return G;
  };
  const chars = {}; for (const c in H.chars) { chars[c] = {}; for (const g in H.chars[c]) chars[c][g] = geo(H.chars[c][g]); }
  const sh = {}; for (const g in H.shared) sh[g] = geo(H.shared[g]);
  const clips = {}; for (const c in H.clips) clips[c] = { f: H.clips[c].f, loop: H.clips[c].loop, d: arr(H.clips[c].d) };
  const inv = H.bones.map((b) => new THREE.Matrix4().compose(new THREE.Vector3(b.p[0], b.p[2], -b.p[1]), new THREE.Quaternion(b.q[1], b.q[3], -b.q[2], b.q[0]), new THREE.Vector3(b.s, b.s, b.s)).invert());
  D = { chars, sh, clips, inv, nb: H.bones.length, idx: Object.fromEntries(H.bones.map((b, i) => [b.n, i])) }; return D;
}
const piel = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .62 }), cara = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .35 });
const guante = new THREE.MeshStandardMaterial({ color: '#f4fffc', roughness: .5 });
const CARAS = ['neutral', 'alegre', 'enojado', 'triste', 'guino'], CERRADA = { enojado: 1, triste: 1 };
const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), v = new THREE.Vector3();
const CAD = new THREE.Vector3(0, .66, 0);
export class Muneco {
  constructor(id, kit, num = '10', { guantes = false, puno = '#ff2f92', sombra = true, w = 0 } = {}) {
    this.g = new THREE.Group(); this.id = id; const nb = D.nb, huesos = Array.from({ length: nb }, () => new THREE.Bone()); huesos.forEach((b) => this.g.add(b));
    this.h = huesos; this.sk = new THREE.Skeleton(huesos, D.inv); this.huesos = D.idx; this.m = {};
    const add = (k, geo, mat) => { const m = new THREE.SkinnedMesh(geo, mat); m.bind(this.sk, new THREE.Matrix4()); m.frustumCulled = false; m.castShadow = sombra; m.receiveShadow = sombra && k !== 'kit'; this.g.add(m); this.m[k] = m; return m; };
    const C = D.chars[id]; for (const k in C) add(k, C[k], k === 'base' ? piel : cara);
    this.tex = new THREE.CanvasTexture(dibujarKit(kit, num)); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    this.km = new THREE.MeshStandardMaterial({ map: this.tex, roughness: .8 }); add('kit', D.sh.jersey, this.km);
    if (guantes) { add('gu', D.sh.glove, guante); this.pm = new THREE.MeshStandardMaterial({ color: puno, roughness: .6 }); add('pu', D.sh.cuff, this.pm); }
    this.viste(w); this.cara('neutral'); this.act = null; this.ant = null; this.mez = 1; this.clip('idle', { fade: 0 }); this.t0 = Math.random() * 5; this.paso(0);
  }
  /** Sentado con las piernas al frente: gira cada pierna entera desde la cadera */
  sienta() { const y = new THREE.Vector3(0, 1, 0), x = new THREE.Vector3(1, 0, 0); this.sen = Object.entries(D.idx).filter(([n]) => /^(thigh|leg|foot|toes)/.test(n)).map(([n, i]) => [i, new THREE.Quaternion().setFromAxisAngle(y, n.endsWith('.l') ? .3 : -.3).multiply(new THREE.Quaternion().setFromAxisAngle(x, -1.42))]); }
  /** Le pone lo que ha ganado. Va pegado al hueso de la cabeza */
  viste(w) { if (this.w === w) return; this.w = w; this.go?.removeFromParent(); const x = w === 'paja' ? paja(this.id) : w === 'gorra' ? gorra(this.id) : gorro(this.id, w); this.go = null; if (x) { const i = D.idx['c_head.x'], o = this.go = new THREE.Group(); o.add(x); o.matrixAutoUpdate = false; o.matrix.copy(D.inv[i]); this.h[i].add(o); } }
  cara(e) { this.exp = e; for (const c of CARAS) if (this.m[c]) this.m[c].visible = c === e; const s = !!this.m.shut; if (this.m.open) this.m.open.visible = !(s && CERRADA[e]); if (s) this.m.shut.visible = !!CERRADA[e]; }
  clip(n, { fade = .18, vel = 1, desde = 0 } = {}) { this.ant = this.act; this.act = { c: D.clips[n], n, t: desde, vel }; this.mez = fade ? 0 : 1; this.fade = fade || 1; }
  muestra(a, i, p, q) {
    const { c } = a; let f = a.t * 24; if (c.loop) f %= c.f; else f = Math.min(f, c.f - 1);
    const f0 = Math.floor(f), f1 = c.loop ? (f0 + 1) % c.f : Math.min(f0 + 1, c.f - 1), u = f - f0, w = D.nb * 8, A = f0 * w + i * 8, B = f1 * w + i * 8, d = c.d;
    const L = (k) => d[A + k] + (d[B + k] - d[A + k]) * u; p.set(L(0) / SC, L(2) / SC, -L(1) / SC);
    q.set(d[A + 4], d[A + 6], -d[A + 5], d[A + 3]).normalize(); q2.set(d[B + 4], d[B + 6], -d[B + 5], d[B + 3]).normalize(); q.slerp(q2, u); return L(7) / 8000;
  }
  paso(dt) {
    this.act.t += dt * this.act.vel; if (this.ant) this.ant.t += dt * this.ant.vel; if (this.mez < 1) this.mez = Math.min(1, this.mez + dt / this.fade); else this.ant = null;
    const e = this.mez * this.mez * (3 - 2 * this.mez);
    for (let i = 0; i < D.nb; i++) { const b = this.h[i]; let s = this.muestra(this.act, i, b.position, b.quaternion); if (this.ant) { const s0 = this.muestra(this.ant, i, v, q1); b.position.lerpVectors(v, b.position.clone(), e); b.quaternion.copy(q1.slerp(b.quaternion, e)); s = s0 + (s - s0) * e; } b.scale.setScalar(s); }
    if (this.sen) for (const [i, lado] of this.sen) { const b = this.h[i]; b.position.sub(CAD).applyQuaternion(lado).add(CAD); b.quaternion.premultiply(lado); }
    this.sk.boneTexture && (this.sk.boneTexture.needsUpdate = true);
  }
  /** centro entre las dos manos, en coordenadas del muñeco, al final del clip n (cuadro f) */
  manos(n, f) { const a = { c: D.clips[n], t: f / 24 }, p = new THREE.Vector3(), r = new THREE.Vector3(); for (const h of ['hand.l', 'hand.r']) { this.muestra(a, D.idx[h], p, q1); r.add(p); } return r.multiplyScalar(.5); }
  fin() { this.tex.dispose(); this.km.dispose(); this.pm?.dispose(); this.sk.dispose(); this.g.removeFromParent(); }
}
