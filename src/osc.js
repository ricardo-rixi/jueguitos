// Escondidas a oscuras: uno busca con linterna. Los demás se esconden y hacen tareas para que el tiempo se acabe más rápido.
import { Noche, NX, NZ, RL, AL } from './noche.js';
export const DURAN = 120, HACE = 2.6, VENT = 7, SALE = 6, TAR = 5; const hip = Math.hypot, uno = (l) => l[Math.floor(Math.random() * l.length)], dang = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b)), R = .42;
const MAPAS = [[[-11, -6.8, .3, 3.2, 1.3], [-11, 4.8, .3, 2.6, 1.3], [-6.6, -2.8, 2.4, .3, 1.3], [-6.4, 3, 1.9, .3, 1.3], [-4, 7.6, .3, 2.4, 1.3], [-2.6, -6.4, .3, 2, 1.3], [-14.6, -1.2, 1.3, .3, 1.3], [0, 0, .9, .9, 1.1]], [[-10.4, -3, 3, .3, 1.3], [-13, 3.4, .3, 2.6, 1.3], [-8.4, 6.2, 2.2, .3, 1.3], [-6, -7.4, .3, 2.6, 1.3], [-5, 1.2, .3, 2.3, 1.3], [-1.6, 5.4, 1.5, .3, 1.3], [-1.6, -4.4, .8, .8, 1.1]]], MIT = [[[-14.6, -7], [-14.6, 7], [-7.6, -7], [-7.8, 6.6], [-2.6, 2.6], [-7.6, .3], [-15.6, 2]], [[-15.4, -7], [-15.6, 1], [-9, -6.6], [-9.4, 2.4], [-4.8, 8], [-2.6, -1], [-14, 8]]], TUN = [[[-16.6, -3.6], [-1.2, -8.6]], [[-16.6, -4.4], [-2.6, 8.6]]];
const doble = (l) => l.flatMap(([x, z]) => [{ x, z }, { x: -x, z: -z }]);
export class Casona extends Noche {
  constructor(js, bus, m = Math.floor(Math.random() * MAPAS.length)) {
    super([[bus], js.filter((i) => i !== bus)], MAPAS[m]); this.bus = bus; this.co = this.eq[1]; this.viv = [...this.co]; this.sal = []; this.luga = doble(MIT[m]); this.tun = doble(TUN[m]).map((o, id) => ({ ...o, id })); this.resta = DURAN; this.qui = Math.max(2.4, Math.min(9, 16 / this.co.length)); this.hech = 0; this.nt = 0; this.tar = []; this.des = []; this.caj = []; for (let k = 0; k < TAR; k++) this.nueva();
    const b = this.q[bus]; Object.assign(b, { x: 0, z: -2.4, a: -Math.PI / 2, luz: true }); const l = this.luga.filter((o) => hip(o.x, o.z) > 7).sort(() => Math.random() - .5); this.co.forEach((i, k) => Object.assign(this.q[i], { x: l[k % l.length].x + (k >= l.length ? 1 : 0), z: l[k % l.length].z, luz: false, hac: 0, tub: 0, cdt: 0, fan: false, n: 0, usa: false })); this.js.forEach((i) => { this.q[i].inm = 0; this.q[i].fla = 0; });
  }
  nueva() { const l = this.luga.filter((o) => !this.tar.some((t) => t.x === o.x && t.z === o.z) && !this.co.some((i) => hip(this.q[i].x - o.x, this.q[i].z - o.z) < 1.5)), o = uno(l); if (o) this.tar.push({ id: ++this.nt, x: o.x, z: o.z, k: this.nt % 4 }); }
  vive(i) { return this.viv.includes(i); }
  lit(x, z) { const b = this.q[this.bus], d = hip(x - b.x, z - b.z); return d < 1.7 || (d < RL && Math.abs(dang(Math.atan2(z - b.z, x - b.x), b.a)) < AL + .04 && this.ve(b.x, b.z, x, z)); }
  /** Se ve en la laptop solo si la linterna lo alumbra. Los fantasmitas y los del túnel no */
  visible(q) { return q.i === this.bus || (!q.fan && !(q.tub > 0) && (q.fla > 0 || this.lit(q.x, q.z))); }
  mueve(i, x, z, c) { const q = this.q[i], n = hip(x, z); if (!q || !Number.isFinite(n)) return; q.jx = n > 1 ? x / n : x; q.jz = n > 1 ? z / n : z; q.usa = !!c; }
  cercaT(q) { return this.tar.find((t) => hip(t.x - q.x, t.z - q.z) < 1.05); }
  cercaV(q) { return this.tun.find((t) => hip(t.x - q.x, t.z - q.z) < 1.05); }
  /** Se mete al túnel y sale en otro */
  tunel(i) { const q = this.q[i], v = i !== this.bus && this.cercaV(q); if (!v || q.fan || q.tub > 0 || q.cdt > 0) return false; const b = this.q[this.bus], o = this.tun.filter((t) => t !== v).sort((a, c) => hip(c.x - b.x, c.z - b.z) - hip(a.x - b.x, a.z - b.z))[Math.random() < .7 ? 0 : 1]; q.tub = .9; q.cdt = VENT; q.hac = 0; q.va = o; this.ev.push({ t: 'tunel', i, x: v.x, z: v.z }); return true; }
  paso(dt) {
    this.t += dt; if (this.t > SALE) this.resta = Math.max(0, this.resta - dt); this.des = this.des.filter((d) => (d.t += dt) < 1.6); const Q = this.js.map((i) => this.q[i]), b = this.q[this.bus];
    for (const q of Q) { q.fla = Math.max(0, q.fla - dt); if (q.tub > 0) { q.tub -= dt; q.vx = q.vz = q.mov = 0; if (q.tub <= 0) { q.x = q.va.x; q.z = q.va.z; this.ev.push({ t: 'sale', i: q.i, x: q.x, z: q.z }); } continue; } if (q.cdt > 0) q.cdt = Math.max(0, q.cdt - dt); const bu = q === b, v = bu ? (this.t < SALE ? 0 : 4.75) : q.hac > 0 ? 0 : q.fan ? 5.2 : 4.5, k = Math.min(1, 11 * dt); q.vx += (q.jx * v - q.vx) * k; q.vz += (q.jz * v - q.vz) * k; q.x += q.vx * dt; q.z += q.vz * dt; q.mov = hip(q.vx, q.vz); if (hip(q.jx, q.jz) > .2 && (!bu || this.t > SALE)) q.a += dang(Math.atan2(q.jz, q.jx), q.a) * Math.min(1, dt * (bu ? 9 : 14)); this.choca(q); }
    for (const i of this.co) { const q = this.q[i]; if (q.tub > 0) continue; const t = q.usa && this.t > 1 && this.cercaT(q); if (!t) { q.hac = 0; continue; } q.hac += dt * (q.fan ? .7 : 1); if (q.hac < HACE) continue; q.hac = 0; q.n++; this.hech++; this.resta = Math.max(0, this.resta - this.qui * (q.fan ? .5 : 1)); this.tar.splice(this.tar.indexOf(t), 1); this.nueva(); this.des.push({ x: t.x, z: t.z, t: 0 }); this.ev.push({ t: 'tarea', i, x: t.x, z: t.z }); }
    if (this.t > SALE) for (const i of [...this.viv]) { const q = this.q[i]; if (q.tub > 0 || hip(q.x - b.x, q.z - b.z) > 1.08 || !this.ve(b.x, b.z, q.x, q.z)) continue; this.viv.splice(this.viv.indexOf(i), 1); this.sal.push(i); q.fan = true; q.hac = 0; q.fla = 0; this.ev.push({ t: 'atrapa', i, x: q.x, z: q.z }); }
  }
  /** Qué tan cerca está el que busca, para que lata el celular */
  dis(i) { const q = this.q[i], b = this.q[this.bus]; return hip(q.x - b.x, q.z - b.z); }
  get listo() { return !this.viv.length || this.resta <= 0; }
  get rank() { const v = [...this.viv].sort((a, b) => this.q[b].n - this.q[a].n), s = [...this.sal].reverse(); return v.length ? [...v, ...s, this.bus] : [this.bus, ...s]; }
}
/** Bot. El que busca revisa cuartos y persigue lo que ve; los demás hacen tareas y corren si está cerca */
export class PilotoE {
  constructor(c, i) { this.c = c; this.i = i; this.t = Math.random() * .3; this.o = null; this.per = 0; this.hu = 0; this.co = Math.random(); }
  paso(dt) {
    if ((this.t -= dt) > 0) return; const s = .11 + Math.random() * .1; this.t = s; const c = this.c, q = c.q[this.i], D = (o) => hip(o.x - q.x, o.z - q.z), ir = (o, f) => { const [x, z] = c.rumbo(q, o.x, o.z), n = hip(x, z) || 1; c.mueve(this.i, x / n * f, z / n * f, false); };
    if (this.i === c.bus) { const v = c.viv.map((i) => c.q[i]).filter((o) => !(o.tub > 0) && c.lit(o.x, o.z) && D(o) < RL).sort((a, b) => D(a) - D(b))[0]; if (v && Math.random() < .75) { this.per = 1.1; this.o = { x: v.x, z: v.z }; } else if ((this.per -= s) > 0) { /* sigue a donde lo vio */ } else { const d = c.des.find((d) => d.t < .4 && D(d) < 12); if (d && Math.random() < .3) this.o = { x: d.x, z: d.z }; if (!this.o || D(this.o) < 1.2) this.o = uno([...c.luga, ...c.tun]); } return ir(this.o, this.per > 0 ? .93 : .78); }
    const d = c.dis(this.i), b = c.q[c.bus]; if (!q.fan && d < 5.2 && (c.lit(q.x, q.z) || d < 3.4)) this.hu = .8 + Math.random() * .8; if ((this.hu -= s) > 0 && !q.fan) { if (c.cercaV(q) && !q.cdt && Math.random() < .5) return c.tunel(this.i); if (!this.esc || D(this.esc) < 1) this.esc = [...c.luga, ...c.tun].map((o) => [hip(o.x - b.x, o.z - b.z) * 1.1 - D(o) + (Math.sign((o.x - q.x) * (q.x - b.x) + (o.z - q.z) * (q.z - b.z)) * 3), o]).sort((a, b) => b[0] - a[0])[0][1]; return ir(this.esc, .98); } this.esc = null;
    if (!this.o || !c.tar.includes(this.o)) this.o = c.tar.map((o) => [D(o) + Math.random() * 8 - (q.fan ? 0 : Math.min(8, hip(o.x - b.x, o.z - b.z)) * .7), o]).sort((a, b) => a[0] - b[0])[0]?.[1]; if (!this.o) return c.mueve(this.i, 0, 0, false); if (D(this.o) < .8) return c.mueve(this.i, 0, 0, Math.random() < .95); ir(this.o, .85);
  }
}
