// Torre de animales. Física y turnos sin pantalla: entre todos arman una torre; si algo se cae en tu turno, quedas fuera.
import { World, Vec2, Polygon, Box } from 'planck';
import { FIG } from './figuras.js';
export const NOM = Object.keys(FIG), MEDIO = 2.35, RANGO = 3.4, FONDO = -3.2, PASO = 1 / 60;
const uno = (l) => l[Math.floor(Math.random() * l.length)], rev = (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const RAD = Object.fromEntries(NOM.map((a) => [a, FIG[a].f.reduce((m, f) => { for (let i = 0; i < f.length; i += 2) m = Math.max(m, Math.hypot(f[i], f[i + 1])); return m; }, 0)]));
export const radio = (a) => RAD[a];
export class Torre {
  constructor(js) { this.js = rev(js); this.vivos = [...this.js]; this.fuera = []; this.t = -1; this.n = 0; this.b = []; this.caen = []; this.et = 'apunta'; this.bolsa = []; this.gana = null; this.q = 0; this.mundo(); }
  mundo(l) { this.w = new World({ gravity: new Vec2(0, -10), allowSleep: true }); const s = this.w.createBody(); s.createFixture({ shape: new Box(MEDIO, .5, new Vec2(0, -.5)), friction: .95 }); this.b = []; for (const o of l || []) this.pon(o.a, o.x, o.y, o.r); }
  pon(a, x, y, r) { const c = this.w.createBody({ type: 'dynamic', position: new Vec2(x, y), angle: r, angularDamping: .9, linearDamping: .05 }); for (const f of FIG[a].f) { const v = []; for (let i = 0; i < f.length; i += 2) v.push(new Vec2(f[i], f[i + 1])); c.createFixture({ shape: new Polygon(v), density: FIG[a].d, friction: .85, restitution: .02 }); } c.a = a; this.b.push(c); return c; }
  alto(sin) { let y = 0; for (const c of this.b) if (c !== sin) for (let f = c.getFixtureList(); f; f = f.getNext()) y = Math.max(y, f.getAABB(0).upperBound.y); return y; }
  /** Le toca al siguiente que sigue jugando */
  turno(faltan = () => false) {
    for (const i of [...this.vivos]) if (faltan(i) && this.vivos.length > 1) this.saca(i); if (this.vivos.length < 2) { this.gana = this.vivos[0] || null; this.et = 'fin'; return null; }
    do { this.t = (this.t + 1) % this.js.length; } while (!this.vivos.includes(this.js[this.t])); if (!this.bolsa.length) this.bolsa = rev(NOM); this.a = this.bolsa.pop(); this.r = Math.random() < .68 ? 0 : uno([Math.PI / 2, -Math.PI / 2, .5, -.5]); this.x = 0; this.y = this.alto() + RAD[this.a] + 1.5; this.et = 'apunta'; this.culpa = false; return this.js[this.t];
  }
  de() { return this.js[this.t]; }
  mueve(i, u) { if (this.et !== 'apunta' || i !== this.de() || !(u >= 0 && u <= 1)) return false; this.x = (u * 2 - 1) * RANGO; return true; }
  suelta(i) { if (this.et !== 'apunta' || i !== this.de()) return false; this.ult = this.pon(this.a, this.x, this.y, this.r); this.ult.setLinearVelocity(new Vec2(0, -1.5)); this.et = 'cae'; this.q = 0; this.s = 0; return true; }
  /** Un paso de física. Regresa los que se cayeron en este paso */
  paso() {
    if (this.et !== 'cae') return []; this.w.step(PASO); this.s += PASO; const f = this.b.filter((c) => c.getPosition().y < FONDO || Math.abs(c.getPosition().x) > 14); for (const c of f) { this.w.destroyBody(c); this.b.splice(this.b.indexOf(c), 1); this.culpa = true; }
    const m = this.b.some((c) => c.isAwake() && (c.getLinearVelocity().length() > .06 || Math.abs(c.getAngularVelocity()) > .06)), cae = this.b.some((c) => c.getPosition().y < -.6); this.q = m || cae ? 0 : this.q + PASO; if ((this.q > .55 && this.s > .9) || (this.s > 11 && !cae) || this.s > 16) this.et = 'quieto'; return f.map((c) => ({ a: c.a, x: c.getPosition().x }));
  }
  /** Ya se quedó quieta: si algo se cayó, quien soltó queda fuera */
  cierra() { const i = this.de(); for (const c of this.b) { c.setLinearVelocity(new Vec2(0, 0)); c.setAngularVelocity(0); } this.n++; if (this.culpa) this.saca(i); if (this.vivos.length < 2) { this.gana = this.vivos[0] || i; this.et = 'fin'; } return this.culpa; }
  saca(i) { if (!this.vivos.includes(i)) return; this.vivos = this.vivos.filter((x) => x !== i); this.fuera.unshift(i); }
  /** Lugares del primero al último */
  orden() { return [...this.vivos, ...this.fuera]; }
  foto() { return this.b.map((c) => ({ a: c.a, x: c.getPosition().x, y: c.getPosition().y, r: c.getAngle() })); }
  /** Ensaya en una copia si soltándolo ahí se cae algo */
  ensaya(u) { const T = Object.create(Torre.prototype); T.mundo(this.foto()); const c = T.pon(this.a, (u * 2 - 1) * RANGO, this.y, this.r); c.setLinearVelocity(new Vec2(0, -1.5)); let q = 0; for (let s = 0; s < 4; s += 1 / 40) { T.w.step(1 / 40); if (T.b.some((b) => b.getPosition().y < -.4)) return null; if (c.getLinearVelocity().length() < .1 && s > .8) { if ((q += 1) > 12) break; } else q = 0; } return T.alto(); }
}
/** Bot: ensaya varios lugares y escoge uno bueno, pero le tiembla la mano y a veces ni ensaya */
export function eligeBot(T, tonto = .16) { const l = []; if (Math.random() > tonto) for (let k = 0; k < 7; k++) { const u = .5 + (k - 3) * .085 + (Math.random() - .5) * .05, h = T.ensaya(u); if (h !== null) l.push([u, h]); } l.sort((a, b) => a[1] - b[1]); const u = l.length ? uno(l.slice(0, 3))[0] : .5 + (Math.random() - .5) * .5; return Math.max(.05, Math.min(.95, u + (Math.random() + Math.random() - 1) * .045)); }
