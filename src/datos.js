// Personajes, países y uniformes
export const PERSONAJES = [
  { id: 'leon', n: 'León' }, { id: 'zorro', n: 'Zorro' }, { id: 'lobo', n: 'Lobo' },
  { id: 'toro', n: 'Toro' }, { id: 'gato', n: 'Gato' }, { id: 'elefante', n: 'Elefante' },
  { id: 'conejo', n: 'Conejo' }, { id: 'panda', n: 'Panda' }, { id: 'pato', n: 'Pato' }, { id: 'tigre', n: 'Tigre' },
];
// p = patrón, c = [fondo, detalle, borde, número]
export const PAISES = [
  { id: 'MEX', n: 'México', p: 'pecho', c: ['#0f7a4a', '#ffffff', '#d5283a', '#ffffff'] },
  { id: 'VEN', n: 'Venezuela', p: 'liso', c: ['#7d1b3a', '#ffd23c', '#ffd23c', '#ffffff'] },
  { id: 'ARG', n: 'Argentina', p: 'rayas', c: ['#f5f7fa', '#6cb4e8', '#141c3c', '#141c3c'] },
  { id: 'ESP', n: 'España', p: 'finas', c: ['#d3202f', '#f2b632', '#1d2b5c', '#ffd84a'] },
  { id: 'FRA', n: 'Francia', p: 'pecho', c: ['#1b2f7c', '#e33544', '#ffffff', '#ffffff'] },
  { id: 'ING', n: 'Inglaterra', p: 'cruz', c: ['#f7f8fb', '#d8dfee', '#1c2c66', '#1c2c66'] },
  { id: 'POR', n: 'Portugal', p: 'mitad', c: ['#c31f33', '#14784a', '#ffd23c', '#ffffff'] },
  { id: 'BRA', n: 'Brasil', p: 'liso', c: ['#ffdc2e', '#12914f', '#12914f', '#12663c'] },
  { id: 'MAR', n: 'Marruecos', p: 'banda', c: ['#b81f30', '#0f7446', '#0f7446', '#ffffff'] },
  { id: 'BEL', n: 'Bélgica', p: 'barras', c: ['#e0313f', '#16161c', '#ffcf33', '#ffffff'] },
];
export const pais = (id) => PAISES.find((p) => p.id === id) || PAISES[2];
export const personaje = (id) => PERSONAJES.find((p) => p.id === id) || PERSONAJES[0];

// Banderas simplificadas (SVG 30x20)
const B = {
  MEX: '<path fill="#0f7a4a" d="M0 0h10v20H0z"/><path fill="#fff" d="M10 0h10v20H10z"/><path fill="#d5283a" d="M20 0h10v20H20z"/><circle cx="15" cy="10" r="2.700" fill="#8a5a2b"/><path d="M12.200 11.500a3 3 0 0 0 5.600 0" stroke="#0f7a4a" fill="none"/>',
  VEN: '<path fill="#ffd23c" d="M0 0h30v7H0z"/><path fill="#1c3f94" d="M0 6.700h30v7H0z"/><path fill="#d5283a" d="M0 13.300h30V20H0z"/><g fill="#fff"><circle cx="9.500" cy="11.800" r=".8"/><circle cx="11" cy="10.200" r=".8"/><circle cx="12.800" cy="9.200" r=".8"/><circle cx="15" cy="8.800" r=".8"/><circle cx="17.200" cy="9.200" r=".8"/><circle cx="19" cy="10.200" r=".8"/><circle cx="20.500" cy="11.800" r=".8"/></g>',
  ARG: '<path fill="#6cb4e8" d="M0 0h30v20H0z"/><path fill="#fff" d="M0 6.700h30v6.600H0z"/><circle cx="15" cy="10" r="2.300" fill="#f2b632"/>',
  ESP: '<path fill="#d3202f" d="M0 0h30v20H0z"/><path fill="#f8c62e" d="M0 5h30v10H0z"/><path fill="#a5282f" d="M7 7.500h4v5H7z"/>',
  FRA: '<path fill="#1b3a94" d="M0 0h10v20H0z"/><path fill="#fff" d="M10 0h10v20H10z"/><path fill="#e33544" d="M20 0h10v20H20z"/>',
  ING: '<path fill="#fff" d="M0 0h30v20H0z"/><path fill="#d5202f" d="M12.800 0h4.400v20h-4.400zM0 7.800h30v4.400H0z"/>',
  POR: '<path fill="#14784a" d="M0 0h12v20H0z"/><path fill="#d3202f" d="M12 0h18v20H12z"/><circle cx="12" cy="10" r="3.800" fill="#f8c62e"/><path fill="#fff" stroke="#d3202f" d="M10.300 8h3.400v3.200a1.700 1.700 0 0 1-3.400 0z"/>',
  BRA: '<path fill="#12914f" d="M0 0h30v20H0z"/><path fill="#ffdc2e" d="M15 2.300 27 10 15 17.700 3 10z"/><circle cx="15" cy="10" r="4.200" fill="#1c3f94"/><path d="M11 9a9 9 0 0 1 8 2.500" stroke="#fff" fill="none"/>',
  MAR: '<path fill="#c1272d" d="M0 0h30v20H0z"/><path d="M15 5l3 9.200-7.900-5.700h9.800L12 14.200z" fill="none" stroke="#0f7446" stroke-width="1.300"/>',
  BEL: '<path fill="#16161c" d="M0 0h10v20H0z"/><path fill="#ffcf33" d="M10 0h10v20H10z"/><path fill="#e0313f" d="M20 0h10v20H20z"/>',
};
export const bandera = (id, cls = '') => B[id] ? `<svg class="bandera ${cls}" viewBox="0 0 30 20" aria-hidden="true">${B[id]}</svg>` : '';

const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lejos = (a, b) => { const x = lum(a), y = lum(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); };
// Uniforme de portero: color liso que no se confunda con el rival
export function kitPortero(p, rival) {
  const ops = ['#8a3cf0', '#ff4f9a', '#1fc7b6', '#c6e02a'];
  const base = ops.map((c) => [Math.min(lejos(c, rival.c[0]), lejos(c, p.c[0]) + 60), c]).sort((a, b) => b[0] - a[0])[0][1];
  return { p: 'zigzag', c: [base, p.c[0], '#17103a', '#17103a'] };
}
// Dibuja la camiseta en un canvas (mitad izquierda = frente, derecha = espalda)
export function dibujarKit(kit, num) {
  const HW = 768, SP = 1.34, ZS = .98, HEM = .03, W = HW * 2, H = Math.round(HW * ZS / SP), px = HW / SP;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d'), [f, d, b, n] = kit.c, Y = (z) => H - z * px;
  g.fillStyle = f; g.fillRect(0, 0, W, H);
  for (let k = 0; k < 2; k++) {
    const x0 = HW * k, c = x0 + HW / 2;
    g.save(); g.beginPath(); g.rect(x0, 0, HW, H); g.clip(); g.fillStyle = d; g.strokeStyle = d;
    if (kit.p === 'rayas') for (let i = -3; i < 4; i++) g.fillRect(c + (i * .27 - .0675) * px, 0, .135 * px, H);
    if (kit.p === 'finas') for (let i = -7; i < 8; i++) g.fillRect(c + (i * .11 - .008) * px, 0, .016 * px, H);
    if (kit.p === 'pecho') { g.fillRect(x0, Y(.60), HW, .05 * px); g.fillStyle = b; g.fillRect(x0, Y(.545), HW, .022 * px); }
    if (kit.p === 'mitad') g.fillRect(k ? x0 : c, 0, HW / 2, H);
    if (kit.p === 'banda') { g.lineWidth = .15 * px; g.beginPath(); const s = k ? -1 : 1; g.moveTo(c - s * .5 * px, Y(.85)); g.lineTo(c + s * .5 * px, Y(.05)); g.stroke(); }
    if (kit.p === 'barras') { g.fillRect(x0, Y(.62), HW, .09 * px); g.fillStyle = b; g.fillRect(x0, Y(.53), HW, .035 * px); }
    if (kit.p === 'cruz') { g.fillRect(x0, Y(.9), HW, .22 * px); }
    if (kit.p === 'zigzag') { g.lineWidth = .05 * px; g.beginPath(); for (let i = -9; i < 10; i++) g.lineTo(c + i * .09 * px, Y(i % 2 ? .20 : .28)); g.stroke(); }
    g.fillStyle = b; g.fillRect(x0, Y(HEM + .035), HW, H);
    for (const e of [-1, 1]) { const a = c + e * .592 * px, z = c + e * .67 * px; g.fillRect(Math.min(a, z), 0, Math.abs(z - a), Y(.24)); }
    g.font = `400 ${k ? 215 : 150}px Anton, Impact, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = f; g.strokeText(num, c, Y(k ? .42 : .33)); g.fillStyle = n; g.fillText(num, c, Y(k ? .42 : .33));
    g.restore();
  }
  return cv;
}
export const ZONAS = ['Arriba a la izquierda', 'Arriba al centro', 'Arriba a la derecha', 'Abajo a la izquierda', 'Abajo al centro', 'Abajo a la derecha'];
