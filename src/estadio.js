import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Muneco } from './elenco.js';
import { pais, kitPortero } from './datos.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), rnd = (a, b) => a + Math.random() * (b - a), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const suave = (x) => { x = clamp(x); return x * x * (3 - 2 * x); }, sal = (x) => 1 - (1 - clamp(x)) ** 3;
export const GW = 3.5, GH = 3.7, FONDO = 1.9, R = .24, PENAL = V(0, R, 7.2), ESC = .86;
// 6 zonas vistas desde la tele: 0-2 arriba, 3-5 abajo, de izquierda a derecha
export const META = [[-2.55, 2.85], [0, 3.05], [2.55, 2.85], [-2.6, .5], [0, .42], [2.6, .5]].map(([x, y]) => V(x, y, 0));
const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
const tex = (c, o = {}) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; Object.assign(t, o); return t; };
export class Estadio {
  constructor(canvas, calidad = 'alta') {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.r.toneMapping = THREE.NeutralToneMapping; this.r.toneMappingExposure = 1.0;
    const s = this.s = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(40, 16 / 9, .1, 200); this.cam.position.set(1.4, 2.1, 14); this.mira = V(0, 1.8, 0);
    this.t = 0; this.anim = 0; this.actores = []; this.tareas = new Set(); this.fps = []; this.humor = .15; this.camObj = null; this.sac = 0;
    const pm = new THREE.PMREMGenerator(this.r); s.environment = pm.fromScene(new RoomEnvironment(), .04).texture; s.environmentIntensity = .26;
    s.background = tex(cv(8, 256, (g, w, h) => { const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, '#050114'); l.addColorStop(.55, '#170a45'); l.addColorStop(1, '#3a1478'); g.fillStyle = l; g.fillRect(0, 0, w, h); })); s.fog = new THREE.Fog('#1b0b4e', 26, 62);
    this.luces(); this.cancha(); this.gradas(); this.porteria(); this.balon(); this.confeti(); this.armarPost(); this.calidad(calidad);
    addEventListener('resize', () => this.tam()); this.tam();
  }
  luces() {
    const s = this.s; s.add(new THREE.HemisphereLight('#93a2ff', '#1a4a44', .55));
    const k = this.key = new THREE.DirectionalLight('#fff4e2', 2.5); k.position.set(-7, 13, 12); k.target.position.set(0, 0, 3); k.castShadow = true; k.shadow.mapSize.set(2048, 2048); k.shadow.bias = -.0004; k.shadow.normalBias = .03; k.shadow.radius = 5;
    Object.assign(k.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 }); s.add(k, k.target);
    for (const [c, x, z, i] of [['#4ad8ff', -9, -7, 1.5], ['#ff4fae', 9, -6, 1.5]]) { const l = new THREE.DirectionalLight(c, i); l.position.set(x, 7, z); s.add(l); }
  }
  cancha() {
    const c = cv(1024, 1024, (g, w, h) => { for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#0c4a3d' : '#0f5c49'; g.fillRect(0, i * h / 16, w, h / 16 + 1); } for (let i = 0; i < 26000; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? '0,40,30' : '160,255,200'},.05)`; g.fillRect(Math.random() * w, Math.random() * h, 2, 5); } });
    const t = tex(c, { wrapS: 1000, wrapT: 1000, anisotropy: 8 }); t.repeat.set(3, 3); const p = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshStandardMaterial({ map: t, roughness: .95 })); p.rotation.x = -Math.PI / 2; p.position.z = 10; p.receiveShadow = true; this.s.add(p);
    const m = new THREE.MeshStandardMaterial({ color: '#b9c9d6', roughness: .9 }), L = (x, z, w, d) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); q.rotation.x = -Math.PI / 2; q.position.set(x, .012, z); q.receiveShadow = true; this.s.add(q); };
    L(0, 0, 44, .12); L(0, 4.2, 14.12, .12); L(-7, 2.1, .12, 4.2); L(7, 2.1, .12, 4.2); L(0, 12.5, 30, .12); L(-15, 6.25, .12, 12.5); L(15, 6.25, .12, 12.5);
    const d = new THREE.Mesh(new THREE.CircleGeometry(.17, 24), m); d.rotation.x = -Math.PI / 2; d.position.set(0, .014, PENAL.z); this.s.add(d);
  }
  gradas() {
    const s = this.s, FIL = 9, r0 = 23, dr = 1.12, y0 = 1.7, dy = .98, span = 2.25, cz = 12, mats = ['#170a3d', '#211052'].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: .9 }));
    const pos = (r, a) => [(r0 + r * dr) * Math.sin(a), y0 + r * dy, cz - (r0 + r * dr) * Math.cos(a)];
    for (let r = 0; r < FIL; r++) { const P = [], I = [], N = 64, R1 = r0 + r * dr - .55, R2 = R1 + dr + .03, y = y0 + r * dy; for (let i = 0; i <= N; i++) { const a = (i / N - .5) * span, S = Math.sin(a), C = Math.cos(a); P.push(R1 * S, r ? y - dy : 0, cz - R1 * C, R1 * S, y, cz - R1 * C, R2 * S, y, cz - R2 * C); } for (let i = 0; i < N; i++) { const k = i * 3; I.push(k, k + 3, k + 4, k, k + 4, k + 1, k + 1, k + 4, k + 5, k + 1, k + 5, k + 2); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); const m = new THREE.Mesh(g, mats[r % 2]); m.material.side = THREE.DoubleSide; s.add(m); }
    const L = []; for (let r = 0; r < FIL; r++) { const n = Math.floor((r0 + r * dr) * span / .82); for (let i = 0; i < n; i++) if (Math.random() < .93) L.push(pos(r, ((i + .5 * (r % 2) + rnd(-.12, .12)) / n - .5) * span)); }
    const orden = L.sort(() => Math.random() - .5), n = this.nPub = orden.length, bg = new THREE.SphereGeometry(.38, 10, 7), hg = new THREE.SphereGeometry(.3, 10, 7), ag = new THREE.CapsuleGeometry(.09, .34, 2, 6); bg.scale(1, 1.2, 1);
    const fase = new Float32Array(n), M = new THREE.Matrix4(), col = new THREE.Color(), CB = ['#ff3d9a', '#7a3df0', '#2ad8d0', '#ffd640', '#e9e4ff', '#ff7a3c', '#4e6bf0'], CH = ['#f6c453', '#8a5a3c', '#f2a48c', '#b9b4c9', '#ffe3c2', '#e07a3a'];
    this.uP = { t: { value: 0 }, e: { value: .15 } }; const salto = (m) => { m.onBeforeCompile = (sh) => { sh.uniforms.uT = this.uP.t; sh.uniforms.uE = this.uP.e; sh.vertexShader = 'attribute float fase;uniform float uT;uniform float uE;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n float q=abs(sin(uT*(3.2+uE*3.)+fase*6.283));transformed.y+=q*(.05+uE*.62)*(.5+.5*fract(fase*7.3));'); }; return m; };
    const mk = (g, colores, dyy, dx = 0) => { const gg = g.clone(); gg.setAttribute('fase', new THREE.InstancedBufferAttribute(fase, 1)); const im = new THREE.InstancedMesh(gg, salto(new THREE.MeshStandardMaterial({ roughness: .85 })), n); orden.forEach((p, i) => { fase[i] = fase[i] || Math.random(); M.makeTranslation(p[0] + dx, p[1] + dyy, p[2]); im.setMatrixAt(i, M); im.setColorAt(i, col.set(colores[Math.floor(fase[i] * 997) % colores.length])); }); im.material.color.setScalar(.36); im.material.envMapIntensity = .5; im.frustumCulled = false; s.add(im); return im; };
    this.pub = [mk(bg, CB, .36), mk(hg, CH, .98), mk(ag, CH, 1.2, -.36), mk(ag, CH, 1.2, .36)];
    // destellos de celulares
    const nf = 260, fp = new Float32Array(nf * 3), ff = new Float32Array(nf); for (let i = 0; i < nf; i++) { const p = L[Math.floor(Math.random() * L.length)]; fp.set([p[0] * .985, p[1] + rnd(.9, 1.5), p[2] + .3], i * 3); ff[i] = Math.random(); }
    const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(fp, 3)); fg.setAttribute('fase', new THREE.BufferAttribute(ff, 1));
    s.add(new THREE.Points(fg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: this.uP.t, e: this.uP.e }, vertexShader: 'attribute float fase;uniform float t;uniform float e;varying float a;void main(){float k=fract(t*(.16+fase*.2)+fase*13.);a=smoothstep(.0,.02,k)*(1.-smoothstep(.02,.10+e*.1,k));vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=a*260./-m.z;}', fragmentShader: 'varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.97,.9)*a*smoothstep(.5,.0,d)*1.6,1.);}' })));
    // reflectores
    const foco = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 2.5, 2.3), fog: false }), dk = new THREE.MeshStandardMaterial({ color: '#1a0d44' }), halo = tex(cv(128, 128, (g) => { const l = g.createRadialGradient(64, 64, 2, 64, 64, 64); l.addColorStop(0, 'rgba(225,225,255,.75)'); l.addColorStop(.3, 'rgba(150,150,255,.22)'); l.addColorStop(1, 'rgba(90,80,255,0)'); g.fillStyle = l; g.fillRect(0, 0, 128, 128); }));
    for (const [x, y, z] of [[-19, 13.8, -10], [-7, 14.4, -19], [7, 14.4, -19], [19, 13.8, -10]]) { const G = new THREE.Group(); G.position.set(x, y, z); G.lookAt(0, 2, 8); const b = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.5, .4), dk); G.add(b); const e = new THREE.SphereGeometry(.4, 14, 10); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const l = new THREE.Mesh(e, foco); l.position.set(-1.6 + i * 1.07, -.55 + j * 1.1, .25); l.scale.z = .4; G.add(l); } const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); h.scale.set(15, 11, 1); h.position.z = 1.2; G.add(h); s.add(G); const p = new THREE.Mesh(new THREE.CylinderGeometry(.22, .3, y, 10), dk); p.position.set(x, y / 2 - 1, z - .4); s.add(p); }
    // vallas LED
    this.led = cv(2048, 64, () => {}); this.ledT = tex(this.led, { wrapS: 1000 }); this.ledT.repeat.set(1.6, 1); this.letrero('Jueguitos');
    const lm = new THREE.MeshBasicMaterial({ map: this.ledT, toneMapped: false }); lm.color.setScalar(.92); const va = (w, x, z, ry, rep) => { const t = this.ledT.clone(); t.repeat.set(rep, 1); const m = new THREE.Mesh(new THREE.BoxGeometry(w, 1, .16), [dk, dk, dk, dk, new THREE.MeshBasicMaterial({ map: t, color: '#b5b0c8' }), dk]); m.position.set(x, .5, z); m.rotation.y = ry; s.add(m); (this.ledM ||= []).push(t); };
    va(30, 0, -5.6, 0, 1); va(16, -20.7, -.6, .72, .53); va(16, 20.7, -.6, -.72, .53);
  }
  letrero(lt, c1 = '#ff2f92', c2 = '#25e6d6') { const g = this.led.getContext('2d'), P = [['#12063a', '#ffffff'], [c1, '#ffffff'], ['#12063a', c2], [c2, '#12063a']]; g.font = '400 46px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; lt = [].concat(lt); for (let i = 0; i < 8; i++) { const txt = lt[i % lt.length]; g.fillStyle = P[i % 4][0]; g.fillRect(i * 256, 0, 257, 64); g.fillStyle = P[i % 4][1]; g.fillText(txt, i * 256 + 128, 35, 236); } this.ledT.needsUpdate = true; this.ledM?.forEach((t) => (t.needsUpdate = true)); }
  porteria() {
    const s = this.s, m = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .3 }), rod = (a, b, r) => { const d = b.clone().sub(a), q = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 16), m); q.position.copy(a).addScaledVector(d, .5); q.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); q.castShadow = true; s.add(q); };
    const x = GW + .1, h = GH + .1; rod(V(-x, 0, 0), V(-x, h, 0), .1); rod(V(x, 0, 0), V(x, h, 0), .1); rod(V(-x - .1, h, 0), V(x + .1, h, 0), .1);
    for (const e of [-x, x]) { rod(V(e, h, 0), V(e, h, -.9), .045); rod(V(e, h, -.9), V(e, 0, -FONDO), .045); }
    const c = cv(64, 64, (g) => { g.clearRect(0, 0, 64, 64); g.strokeStyle = '#fff'; g.lineWidth = 7; g.strokeRect(0, 0, 64, 64); }), t = tex(c, { wrapS: 1000, wrapT: 1000, anisotropy: 8 }); const mat = (u, w) => { const k = t.clone(); k.repeat.set(u, w); return new THREE.MeshBasicMaterial({ map: k, transparent: true, side: THREE.DoubleSide, depthWrite: false, color: '#c9cdf5', opacity: .85 }); };
    const G = new THREE.PlaneGeometry(2 * x, 1, 28, 14), P = G.attributes.position; for (let i = 0; i < P.count; i++) { const v = P.getY(i) + .5; P.setXYZ(i, P.getX(i), v * h, -FONDO + (FONDO - .9) * v); } this.red = new THREE.Mesh(G, mat(26, 14)); this.red0 = P.array.slice(); s.add(this.red);
    const q = new THREE.PlaneGeometry(2 * x, .9); const te = new THREE.Mesh(q, mat(26, 3.4)); te.rotation.x = -Math.PI / 2; te.position.set(0, h, -.45); s.add(te);
    for (const e of [-x, x]) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([e, 0, 0, e, 0, -FONDO, e, h, -.9, e, h, 0], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, .47, 1, 0, 1], 2)); g.setIndex([0, 1, 2, 0, 2, 3]); s.add(new THREE.Mesh(g, mat(7, 14))); }
    this.golpe = null;
  }
  balon() {
    const P = (1 + 5 ** .5) / 2, I = []; for (const s of [1, -1]) for (const t of [P, -P]) I.push([0, s, t], [s, t, 0], [t, 0, s]); const L = Math.hypot(1, P); I.forEach((v) => v.forEach((x, i) => (v[i] = x / L)));
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], ve = I.map((a, i) => I.map((b, j) => [dot(a, b), j]).filter(([d, j]) => j !== i && d > .4).map((x) => x[1]));
    const ej = I.map((a, i) => { const b = I[ve[i][0]], d = dot(a, b); let e = b.map((x, k) => x - a[k] * d); const l = Math.hypot(...e); e = e.map((x) => x / l); return [e, [a[1] * e[2] - a[2] * e[1], a[2] * e[0] - a[0] * e[2], a[0] * e[1] - a[1] * e[0]]]; });
    const W = 512, H = 256, c = cv(W, H, (g) => { const D = g.createImageData(W, H), k = Math.PI / 5; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const th = (y + .5) / H * Math.PI, ph = (x + .5) / W * 2 * Math.PI, v = [-Math.cos(ph) * Math.sin(th), Math.cos(th), Math.sin(ph) * Math.sin(th)]; let m = 0, md = -2; I.forEach((a, i) => { const d = dot(a, v); if (d > md) { md = d; m = i; } }); const an = Math.acos(Math.min(1, md)), az = Math.atan2(dot(ej[m][1], v), dot(ej[m][0], v)), r = .36 * Math.cos(k) / Math.cos((((az % (2 * k)) + 2 * k) % (2 * k)) - k); let o = [246, 246, 250]; if (an < r) o = [24, 20, 48]; else for (const j of ve[m]) { const b = I[j], a = I[m], n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], l = Math.hypot(...n); if (Math.abs(dot(n, v)) / l < .016 && dot(b, v) > .35) { o = [90, 90, 120]; break; } } D.data.set([...o, 255], (y * W + x) * 4); } g.putImageData(D, 0, 0); });
    const b = this.b = new THREE.Mesh(new THREE.SphereGeometry(R, 32, 20), new THREE.MeshStandardMaterial({ map: tex(c), roughness: .35 })); b.castShadow = true; b.position.copy(PENAL); this.s.add(b); this.bv = V(0, 0, 0); this.fis = false;
    const n = 14; this.est = []; const em = new THREE.MeshBasicMaterial({ color: '#8ff6ec', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }); for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(R * .9 * (1 - i / n), 10, 8), em.clone()); m.material.opacity = 0; this.s.add(m); this.est.push(m); } this.hist = [];
  }
  confeti() { const n = 420, g = new THREE.PlaneGeometry(.13, .2), m = this.cf = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .5, emissive: '#444444' }), n), c = new THREE.Color(); this.cp = Array.from({ length: n }, (_, i) => { m.setColorAt(i, c.set(['#ff3d9a', '#25e6d6', '#ffd640', '#ffffff', '#7a3df0'][i % 5])); return { p: V(0, -5, 0), v: V(0, 0, 0), r: rnd(0, 6), w: rnd(-7, 7), viva: false }; }); m.frustumCulled = false; this.s.add(m); const M = new THREE.Matrix4().makeTranslation(0, -9, 0); for (let i = 0; i < n; i++) m.setMatrixAt(i, M); }
  lanzarConfeti(o = V(0, 0, 3), a = 1, cols) { const c = new THREE.Color(); let k = 420 * a; this.cp.forEach((p, i) => { if (k-- <= 0) return; const l = i % 2 ? -1 : 1; p.p.set(o.x + l * rnd(4, 5.5), rnd(0, .5), o.z + rnd(-1, 1)); p.v.set(-l * rnd(1.5, 6), rnd(8, 14), rnd(-2.5, 2.5)); p.viva = true; if (cols) this.cf.setColorAt(i, c.set(cols[i % cols.length])); }); if (cols) this.cf.instanceColor.needsUpdate = true; }
  armarPost() { this.comp = new EffectComposer(this.r); this.comp.addPass(new RenderPass(this.s, this.cam)); this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .38, .5, .95); this.comp.addPass(this.bloom); this.comp.addPass(new OutputPass()); }
  calidad(q) { this.q = q; const f = { alta: 1, media: .65, baja: .35 }[q]; this.pub?.forEach((m, i) => { m.count = Math.floor(this.nPub * f); m.visible = i < 2 || q !== 'baja'; }); this.r.shadowMap.enabled = q !== 'baja'; this.key.castShadow = q !== 'baja'; this.s.traverse((o) => { if (o.material) [].concat(o.material).forEach((m) => (m.needsUpdate = true)); }); this.tam(); }
  tam() { const c = this.r.domElement, w = c.clientWidth || innerWidth, h = c.clientHeight || innerHeight, d = Math.min(devicePixelRatio || 1, { alta: 1.5, media: 1, baja: .7 }[this.q] || 1); this.r.setPixelRatio(d); this.r.setSize(w, h, false); this.comp?.setPixelRatio(d); this.comp?.setSize(w, h); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  // --- actores
  poner(tirador, portero) {
    this.quitar(); this.idK = tirador.c; const pt = pais(tirador.c), pg = pais(portero.c);
    this.k = new Muneco(tirador.p, pt, '10', { w: tirador.w }); this.p = new Muneco(portero.p, kitPortero(pg, pt), '1', { w: portero.w, guantes: true, puno: pg.c[0] === '#f5f7fa' || pg.c[0] === '#f7f8fb' ? pg.c[1] : pg.c[0] });
    for (const m of [this.k, this.p]) { m.g.scale.setScalar(ESC); this.s.add(m.g); this.actores.push(m); }
    this.reinicio();
  }
  vitrina(lista, gana) { this.quitar(); lista.forEach((j, i) => { const m = new Muneco(j.p, pais(j.c), '10', { w: j.w }); m.g.scale.setScalar(ESC); m.jid = j.id; const n = lista.length, x = (i - (n - 1) / 2) * Math.min(3.1, 11 / n); m.g.position.set(x, 0, gana === undefined ? 4.5 + Math.abs(x) * .1 : 5); m.g.rotation.y = -x * .07; if (gana === undefined) { m.clip(i % 2 ? 'idle' : 'menu', { desde: i * .4 }); m.cara(['alegre', 'guino', 'neutral'][i % 3]); } else { m.clip(i === gana ? 'fest' : 'triste'); m.cara(i === gana ? 'alegre' : 'triste'); } this.s.add(m.g); this.actores.push(m); }); this.b.visible = false; }
  /** Podio de tres escalones. Devuelve dónde se para cada lugar: [primero, segundo, tercero] */
  podio(n = 3) {
    const L = [[0, 1.75, '#ffc928', '#12063a', 1], [-2.95, 1.15, '#e4e6f5', '#35187a', 2], [2.95, .7, '#ff8a3c', '#12063a', 3]], z = 4.2;
    if (!this.pod) { this.pod = new THREE.Group(); for (const [x, h, c, t, k] of L) { const cj = document.createElement('canvas'); cj.width = 512; cj.height = Math.round(512 * h / 2.85); const g = cj.getContext('2d'); g.fillStyle = c; g.fillRect(0, 0, 512, cj.height); g.fillStyle = '#ffffff55'; g.fillRect(0, 0, 512, 14); g.fillStyle = t; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${Math.round(cj.height * .82)}px Anton`; g.fillText(k, 256, cj.height * .55); const tx = new THREE.CanvasTexture(cj); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; const li = new THREE.MeshStandardMaterial({ color: c, roughness: .45 }), fr = new THREE.MeshStandardMaterial({ map: tx, roughness: .45 }), m = new THREE.Mesh(new THREE.BoxGeometry(2.9, h, 2.3), [li, li, li, li, fr, li]); m.position.set(x, h / 2, z); m.castShadow = m.receiveShadow = true; m.userData.k = k; this.pod.add(m); } this.s.add(this.pod); }
    this.pod.visible = true; this.pod.children.forEach((m) => { m.visible = m.userData.k <= n; }); return L.map(([x, h]) => [x, h, z + .1]);
  }
  quitar() { if (this.pod) this.pod.visible = false; this.tareas.clear(); this.fis = false; this.vel = 1; this.est.forEach((m) => (m.material.opacity = 0)); if (this.tro) this.tro.visible = false; this.actores.forEach((m) => m.fin()); this.actores = []; this.k = this.p = null; }
  reinicio() {
    this.tareas.clear(); this.fis = false; this.b.visible = true; this.b.position.copy(PENAL); this.b.scale.setScalar(1); this.golpe = null; this.hist = []; this.est.forEach((m) => (m.material.opacity = 0));
    if (!this.k) return; this.k.g.position.set(-1.0, 0, PENAL.z + 2.1); this.k.g.rotation.set(0, Math.PI - .42, 0); this.k.clip('idle'); this.k.cara('neutral'); this.p.g.position.set(0, 0, .35); this.p.g.rotation.set(0, 0, 0); this.p.clip('gk'); this.p.cara('enojado');
  }
  camara(p, m, seg = 0, fov) { const c = { p0: this.cam.position.clone(), m0: this.mira.clone(), f0: this.cam.fov, p: V(...p), m: V(...m), f: fov || this.cam.fov, t: 0, d: seg }; if (!seg) { this.cam.position.copy(c.p); this.mira.copy(c.m); this.cam.fov = c.f; this.cam.updateProjectionMatrix(); this.camObj = null; } else this.camObj = c; }
  tarea(d, f) { return new Promise((ok) => { const o = { t: 0, d, f, ok }; this.tareas.add(o); f(0); }); }
  espera(s) { return this.tarea(s, () => {}); }
  /** Anima un penal. zt, zp: 0..5. Devuelve al terminar el vuelo (gol o atajada). avisos: patada, contacto */
  async tirar(zt, zp, avisa = {}, lento = false) {
    const gol = zt !== zp, k = this.k, p = this.p, b = this.b, X = .30;
    this.camara([3.5, 2.7, 15.4], [.15, 1.55, 0], 1.0, 32);
    // carrera
    k.clip('run', { vel: 1.25 }); k.cara('enojado'); const a = k.g.position.clone(), z = V(X, 0, PENAL.z + .62); await this.tarea(.72, (u) => { k.g.position.lerpVectors(a, z, u); k.g.rotation.y = Math.PI - .42 * (1 - u) - .12; });
    k.clip('kick', { fade: .06, vel: 1.15 }); const T0 = 7 / 24 / 1.15; await this.espera(T0); avisa.patada?.(); this.sac = .12;
    // el tiro
    const fin = META[zt].clone().add(V(rnd(-.12, .12), rnd(-.08, .08), 0)); if (!gol) { fin.x *= .84; fin.z = zp === 4 ? .95 : 1.12; } const ini = PENAL.clone(), dur = .62, ctl = ini.clone().lerp(fin, .5).add(V((fin.x ? Math.sign(fin.x) : rnd(-1, 1)) * .8, fin.y > 1.5 ? .9 : .25, 0));
    this.lance(zp, gol ? null : fin, dur); fin.x < 0 ? this.camara([2.9, 2.2, 6.0], [fin.x * .3, 1.75, 0], .5, 52) : this.camara([2.7 + fin.x * .1, 2.2, 7.0], [fin.x * .42, 1.75, 0], .6, 46);
    const eje = V(-1, rnd(-.6, .6), 0).normalize(); await this.tarea(dur, (u) => { if (lento) this.vel = u > .3 && u < 1 ? .3 : 1; const e = u * (1.18 - .18 * u), w = 1 - e; b.position.set(0, 0, 0).addScaledVector(ini, w * w).addScaledVector(ctl, 2 * w * e).addScaledVector(fin, e * e); b.rotateOnWorldAxis(eje, .32); this.rastro(); });
    this.vel = 1; avisa.contacto?.(gol); this.fis = true;
    if (gol) { this.bv.set(fin.x * .5, fin.y > 1.5 ? 1 : .8, -15); this.enRed = false; this.sac = .22; } else { const c = zp % 3 === 1; this.bv.set(c ? rnd(-1.4, 1.4) : Math.sign(fin.x) * rnd(2.5, 4), rnd(2.4, 4), rnd(4.5, 6.5)); this.sac = .2; }
    this.humor = 1; await this.espera(.55); return gol;
  }
  lance(z, meta, dur) {
    const p = this.p, col = z % 3 - 1, alto = z < 3, t0 = dur * .12, base = p.g.position.clone(); const m = (meta || META[z]).clone(); m.z = 0; if (!meta) m.x *= .84;
    if (!col) { const c = alto ? 'salto' : 'bajo', f = alto ? 11 : 9; p.clip(c, { fade: .08, vel: f / 24 / (dur * .95) }); const h = p.manos(c, f).multiplyScalar(ESC); this.tarea(1.5, (u) => { const t = u * 1.5, k = sal((t - t0) / (dur - t0)), cae = clamp((t - dur) / .45); p.g.position.x = base.x + (m.x - h.x) * k; p.g.position.y = Math.max(0, (m.y - .1 - h.y) * k * (alto ? 1 : 0)) * (1 - cae * cae); }); return; }
    p.clip('vuelo', { fade: .08, vel: 10 / 24 / (dur * .8) }); const rol = -col * (alto ? .95 : 1.42), h = p.manos('vuelo', 12).multiplyScalar(ESC), c = Math.cos(rol), s = Math.sin(rol), hx = h.x * c - h.y * s, hy = h.x * s + h.y * c, dx = m.x - hx, dy = Math.max(-.05, m.y - hy);
    this.tarea(1.9, (u) => { const t = u * 1.9, k = sal((t - t0) / (dur - t0)), cae = clamp((t - dur) / .42), q = cae * cae; p.g.position.x = base.x + dx * k + col * .35 * sal(cae); p.g.position.y = dy * k * (1 - q) + .42 * q * ESC + (alto ? 0 : .22 * Math.sin(Math.PI * clamp((t - t0) / (dur - t0)))); p.g.rotation.z = rol * suave((t - t0 * .5) / (dur * .75)) + (-col * 1.5 - rol) * q; });
  }
  rastro() { this.hist.unshift(this.b.position.clone()); this.hist.length = Math.min(this.hist.length, 28); this.est.forEach((m, i) => { const h = this.hist[Math.min(i * 1 + 1, this.hist.length - 1)]; if (h) m.position.copy(h); m.material.opacity = .3 * (1 - i / this.est.length); }); }
  /** reacciones después del tiro */
  async reaccion(gol) {
    const [g, p] = gol ? [this.k, this.p] : [this.p, this.k]; g.cara('alegre'); p.cara('triste');
    if (gol) { g.g.rotation.y = .35; g.clip('fest', { fade: .15, vel: 1.1 }); const o = g.g.position; this.lanzarConfeti(V(o.x, 0, o.z), .8, [...pais(this.idK).c.slice(0, 3), '#ffffff', '#ffd640']); this.camara([o.x + 1.5, 1.5, o.z + 5.0], [o.x + .1, 1.55, o.z], .55, 42); await this.espera(.35); this.p.clip('triste', { fade: .5 }); this.levanta(this.p); }
    else { p.clip('triste', { fade: .35 }); p.g.rotation.y = Math.PI * .72; await this.levanta(g, .45); g.clip('fest', { fade: .2, vel: 1.1 }); this.lanzarConfeti(V(g.g.position.x * .5, 0, 1.2), .45, ['#25e6d6', '#ffffff', '#ffd640']); this.camara([g.g.position.x * .8 + 1.3, 1.6, 6.4], [g.g.position.x, 1.6, .4], .55, 40); }
  }
  levanta(m, d = .6) { const y = m.g.position.y, r = m.g.rotation.z; for (const t of [...this.tareas]) if (t.d > 1.4) this.tareas.delete(t); return this.tarea(d, (u) => { const e = suave(u); m.g.position.y = y * (1 - e); m.g.rotation.z = r * (1 - e); }); }
  paso(dt) {
    this.t += dt; this.uP.t.value = this.t; this.humor += (.15 - this.humor) * dt * .35; this.uP.e.value += (this.humor - this.uP.e.value) * Math.min(1, dt * 6); this.ledM.forEach((t) => (t.offset.x = this.t * .03));
    for (const o of [...this.tareas]) { o.t += dt; const u = clamp(o.t / o.d); o.f(u); if (u >= 1) { this.tareas.delete(o); o.ok(); } }
    this.actores.forEach((m) => m.paso(dt)); if (this.tro?.visible) this.tro.rotation.y += dt * .9;
    if (this.fis) this.fisica(dt); if (this.golpe) this.ondaRed(dt);
    const c = this.camObj; if (c) { c.t += dt; const e = suave(c.t / c.d); this.cam.position.lerpVectors(c.p0, c.p, e); this.mira.lerpVectors(c.m0, c.m, e); this.cam.fov = c.f0 + (c.f - c.f0) * e; this.cam.updateProjectionMatrix(); if (e >= 1) this.camObj = null; }
    this.sac *= Math.exp(-dt * 7); this.cam.lookAt(this.mira.x + Math.sin(this.t * .6) * .03 + rnd(-1, 1) * this.sac * .3, this.mira.y + Math.cos(this.t * .5) * .03 + rnd(-1, 1) * this.sac * .3, this.mira.z);
    this.pasoConfeti(dt); this.est.forEach((m) => { if (this.fis) m.material.opacity *= Math.exp(-dt * 6); });
  }
  fisica(dt) {
    const b = this.b, v = this.bv, n = 3; for (let i = 0; i < n; i++) { const h = dt / n; v.y -= 11 * h; b.position.addScaledVector(v, h);
      if (b.position.y < R) { b.position.y = R; if (v.y < 0) v.y *= -.52; if (Math.abs(v.y) < .5) v.y = 0; v.x *= .93; v.z *= .93; }
      const zr = -FONDO + (FONDO - .9) * clamp(b.position.y / GH) + R * .6; if (b.position.z < zr && b.position.z > -FONDO - 1 && Math.abs(b.position.x) < GW + .1 && v.z < 0) { if (!this.golpe) { this.golpe = { x: b.position.x, y: b.position.y, t: 0, f: Math.min(1, -v.z / 12) }; } b.position.z = Math.max(b.position.z, zr - .38 * this.golpe.f); v.z *= -.07; v.x *= .3; v.y *= .3; }
      if (b.position.z < 0 && Math.abs(b.position.x) > GW - R) { b.position.x = Math.sign(b.position.x) * (GW - R); v.x *= -.3; } }
    b.rotateOnWorldAxis(V(1, 0, 0), v.z * dt / R * .7); b.rotateOnWorldAxis(V(0, 0, 1), -v.x * dt / R * .7);
  }
  ondaRed(dt) { const g = this.golpe; g.t += dt; const P = this.red.geometry.attributes.position, o = this.red0, a = g.f * .75 * Math.exp(-g.t * 2.6) * Math.cos(g.t * 9); for (let i = 0; i < P.count; i++) { const x = o[i * 3], y = o[i * 3 + 1], d = Math.hypot(x - g.x, y - g.y), b = Math.min(1, (GW + .1 - Math.abs(x)) * 1.6) * Math.min(1, (GH + .1 - y) * 1.6); P.setZ(i, o[i * 3 + 2] - a * Math.exp(-d * d * .55) * b); } P.needsUpdate = true; if (g.t > 2.6) this.golpe = null; }
  pasoConfeti(dt) { const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), u = V(1, 1, 1); let viva = false; this.cp.forEach((p, i) => { if (!p.viva) return; viva = true; p.v.y -= 9 * dt; p.v.multiplyScalar(Math.exp(-dt * 1.3)); if (p.v.y < -2.1) p.v.y = -2.1; p.r += p.w * dt; p.p.addScaledVector(p.v, dt); p.p.x += Math.sin(p.r) * dt * .6; if (p.p.y < .02) { p.p.y = .02; p.v.set(0, 0, 0); p.w = 0; } M.compose(p.p, q.setFromEuler(e.set(p.w ? p.r : Math.PI / 2, p.r * .7, 0)), u); this.cf.setMatrixAt(i, M); }); if (viva) this.cf.instanceMatrix.needsUpdate = true; }
  limpiarConfeti() { this.cp.forEach((p) => { p.viva = false; }); const M = new THREE.Matrix4().makeTranslation(0, -9, 0); this.cp.forEach((_, i) => this.cf.setMatrixAt(i, M)); this.cf.instanceMatrix.needsUpdate = true; }
  planoTurno(seg = .9) { this.camara([3.9, 3.0, 17.6], [-.1, 1.75, 0], seg, 32); }
  dibujar() { if (this.oculto) return; if (this.q === 'alta') this.comp.render(); else this.r.render(this.s, this.cam); }
  correr() { let a = performance.now(); const f = (n) => { requestAnimationFrame(f); const real = (n - a) / 1000; a = n; if (real < 1) { this.fpsN = (this.fpsN || 0) + 1; this.fpsT = (this.fpsT || 0) + real; } this.avanza(Math.min(.12, real)); this.dibujar(); }; requestAnimationFrame(f);
    setInterval(() => { const n = performance.now(); if (n - a > 200) { this.avanza(Math.min(1.2, (n - a) / 1000)); a = n; } }, 100); }
  avanza(dt) { const n = Math.ceil(dt / .05); for (let i = 0; i < n; i++) this.paso(dt / n * (this.vel || 1)); }
  mediaFps() { const f = this.fpsT && !this.oculto ? this.fpsN / this.fpsT : 60; this.fpsN = this.fpsT = 0; return f; }
  trofeo(x, z) {
    if (!this.tro) {
      const G = this.tro = new THREE.Group(), oro = new THREE.MeshStandardMaterial({ color: '#ffbf2b', metalness: .9, roughness: .22, emissive: '#5a3300', emissiveIntensity: .5 }), pts = [[.0, .5], [.34, .5], [.36, .58], [.16, .66], [.09, .78], [.09, .98], [.2, 1.08], [.42, 1.3], [.53, 1.62], [.56, 1.95], [.5, 1.96], [.46, 1.64], [.3, 1.36], [0, 1.25]].map(([a, b]) => new THREE.Vector2(a, b));
      G.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 40), oro)); for (const s of [-1, 1]) { const t = new THREE.Mesh(new THREE.TorusGeometry(.27, .055, 12, 28), oro); t.position.set(s * .56, 1.6, 0); t.scale.y = 1.15; G.add(t); }
      const b = new THREE.Mesh(new THREE.CylinderGeometry(.42, .5, .5, 32), new THREE.MeshStandardMaterial({ color: '#2a1270', roughness: .4 })); b.position.y = .25; G.add(b); G.traverse((o) => (o.castShadow = true)); this.s.add(G);
    }
    this.tro.visible = true; this.tro.position.set(x, 0, z);
  }
}
