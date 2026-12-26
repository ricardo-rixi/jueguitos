// Lo que les falta a los iPhone y iPad con sistema viejo (Safari 14 a 16.3). No usar (?<=…) en expresiones regulares: ahí no carga nada.
const pon = (o, k, f) => { if (!o[k]) Object.defineProperty(o, k, { value: f, writable: true, configurable: true }); };
for (const T of [Array, String, Object.getPrototypeOf(Int8Array)]) pon(T.prototype, 'at', function (i) { i = Math.trunc(i) || 0; return this[i < 0 ? this.length + i : i]; });
if (!window.structuredClone) window.structuredClone = (x) => (x === undefined ? x : JSON.parse(JSON.stringify(x)));
if (window.CanvasRenderingContext2D) pon(CanvasRenderingContext2D.prototype, 'roundRect', function (x, y, w, h, r = 0) { r = Math.min(Array.isArray(r) ? r[0] : r, Math.abs(w) / 2, Math.abs(h) / 2); this.moveTo(x + r, y); this.arcTo(x + w, y, x + w, y + h, r); this.arcTo(x + w, y + h, x, y + h, r); this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + w, y, r); this.closePath(); });
