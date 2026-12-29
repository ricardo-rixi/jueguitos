export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const $ = (s, r = document) => r.querySelector(s);
// Cambia el contenido solo si es distinto (así no se reinician animaciones ni se pierde lo escrito)
export const pinta = (el, h) => { if (el._h === h) return false; el._h = h; el.innerHTML = h; return true; };
const conW = (j) => (j?.w > 0 ? `#w${j.w}` : '');
export const img = (j, pose = 'a') => `i/${j.p}-${j.c}-${pose}.webp${conW(j)}`;
/** Retrato: recibe al jugador (sale con lo que ha ganado) o solo el nombre del personaje */
export const cara = (j, e) => `i/c-${typeof j === 'string' ? j : j?.p || 'leon'}-${e}.webp${conW(j)}`;
export const COSAS = ['', 'un gorro de fiesta', 'unos lentes', 'un gorro de chef', 'un sombrero de copa', 'un sombrero charro', 'una corona', 'un gorro de mago', 'un casco vikingo', 'un sombrero pirata', 'una corona de flores', 'una gorra con hélice', 'una diadema 2027', 'el gorro de nieve', 'el gorro de volcán', 'la nube con arcoíris'];
// Las imágenes que terminan en #w3 se arman aquí: el personaje un poco más chico y encima la capa de lo que trae puesto
const VEST = {}, baja = (u) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
function viste(u) {
  const m = /^i\/(c-)?([a-z]+)-(?:[A-Z]+-)?([a-z]+)\.webp#w(\d+)$/.exec(u); if (!m) return null; if (VEST[u]) return VEST[u];
  const v = VEST[u] = { url: null }; v.p = Promise.all([baja(u.split('#')[0]), baja(`w/${m[2]}-${m[1] ? 'c' : m[3]}${m[4]}.webp`)]).then(([a, b]) => new Promise((ok) => { const c = document.createElement('canvas'), W = c.width = b.naturalWidth, H = c.height = b.naturalHeight, x = c.getContext('2d'); x.drawImage(a, W * .1, H * .2, W * .8, H * .8); x.drawImage(b, 0, 0); c.toBlob((l) => { v.url = l ? URL.createObjectURL(l) : null; ok(); }, 'image/png'); })).catch(() => { delete VEST[u]; }); return v;
}
function revisa(i) { const u = i.getAttribute('src'); if (!u || !u.includes('#w')) return; const v = viste(u); if (!v) return; if (v.url) i.src = v.url; else v.p.then(() => { if (v.url && i.getAttribute('src') === u) i.src = v.url; }); }
export function gorritos() { new MutationObserver((l) => { for (const m of l) { if (m.type === 'attributes') revisa(m.target); else for (const n of m.addedNodes) if (n.nodeType === 1) { if (n.tagName === 'IMG') revisa(n); else n.querySelectorAll?.('img[src*="#w"]').forEach(revisa); } } }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] }); }
/** Selector de cuántos bots entran. −1 es automático: solo los que falten */
export const eligeBots = (n) => `<div class="cbo"><span>Bots</span><button data-a="bots" data-v="${n - 1}" ${n < 0 ? 'disabled' : ''} aria-label="Menos bots">−</button><b>${n < 0 ? 'Los que falten' : n}</b><button data-a="bots" data-v="${n + 1}" ${n > 6 ? 'disabled' : ''} aria-label="Más bots">+</button></div>`;
export const nombre = (s) => String(s || '').replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e]/g, '').replace(/\s+/g, ' ').trim().slice(0, 10);
export async function despierta() { try { let w = await navigator.wakeLock?.request('screen'); document.addEventListener('visibilitychange', async () => { if (!document.hidden) try { w = await navigator.wakeLock?.request('screen'); } catch {} }); } catch {} }
export const ICO = {
  engrane: '<svg viewBox="0 0 60 60" aria-hidden="true"><g fill="currentColor"><circle cx="30" cy="30" r="20"/><rect x="24" y="2" width="12" height="56"/><rect x="24" y="2" width="12" height="56" transform="rotate(60 30 30)"/><rect x="24" y="2" width="12" height="56" transform="rotate(120 30 30)"/></g><circle cx="30" cy="30" r="9" fill="#12063a"/></svg>',
  copa: '<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M20 10h40v18a20 20 0 0 1-40 0ZM40 48v13M24 70h32v-9H24Z" fill="currentColor" stroke="currentColor" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M20 16H7c0 14 6 20 15 21M60 16h13c0 14-6 20-15 21" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>',
  garra: '<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M40 0v26M40 26 16 40l6 26 12 6M40 26l24 14-6 26-12 6M40 26v24" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/></svg>',
  lupa: '<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="34" cy="34" r="22" fill="none" stroke="currentColor" stroke-width="8"/><path d="M51 51 72 72" stroke="currentColor" stroke-width="10" stroke-linecap="round"/><circle cx="27" cy="32" r="3.500" fill="currentColor"/><circle cx="41" cy="32" r="3.500" fill="currentColor"/><path d="M26 41q8 7 16 0" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round"/></svg>',
  mira: '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="34" fill="none" stroke="#fff" stroke-width="7"/><circle cx="50" cy="50" r="10" fill="#ffc928"/><path d="M50 2v26M50 72v26M2 50h26M72 50h26" stroke="#fff" stroke-width="7"/></svg>',
  guante: '<svg viewBox="0 0 90 100" aria-hidden="true"><path d="M24 60 9 46c-6-7 4-16 11-10l8 6V17c0-9 12-9 12 0v-6c0-9 12-9 12 0v6c0-9 12-9 12 0v8c0-8 12-8 12 0v32c0 10-5 14-8 19H31c-2-6-3-10-7-16Z" fill="#0a1238"/><path d="M40 17v22M52 15v24M64 20v20" stroke="#25e6d6" stroke-width="5" stroke-linecap="round"/><rect x="28" y="81" width="44" height="14" fill="#ff2f92"/></svg>',
  gol: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 21l8 9L33 10" fill="none" stroke="currentColor" stroke-width="7"/></svg>',
  no: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M9 9l22 22M31 9L9 31" fill="none" stroke="currentColor" stroke-width="7"/></svg>',
};
