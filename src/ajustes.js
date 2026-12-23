// Panel de ajustes: el mismo en la tele y en el celular del anfitrión
export const CFG0 = { mus: 6, efe: 8, tiros: 5, seg: 10, cal: 'auto' };
const OPC = { tiros: [[3, '3'], [5, '5']], seg: [[7, '7 s'], [10, '10 s'], [15, '15 s']], cal: [['auto', 'Automática'], ['alta', 'Alta'], ['media', 'Media'], ['baja', 'Baja']] };
export const valida = (k, v) => (k === 'mus' || k === 'efe') ? Number.isInteger(v) && v >= 0 && v <= 10 : !!OPC[k]?.some((o) => o[0] === v);
export function panelCfg(cfg, { vib, terminar, jugadores } = {}) {
  const barra = (k, t) => `<div class="fila"><span>${t}</span><div class="nivel"><button data-a="cfg" data-k="${k}" data-v="${Math.max(0, cfg[k] - 1)}" aria-label="Bajar ${t}">−</button><i style="--n:${cfg[k]}"></i><button data-a="cfg" data-k="${k}" data-v="${Math.min(10, cfg[k] + 1)}" aria-label="Subir ${t}">+</button></div></div>`;
  const ops = (k, t) => `<div class="fila"><span>${t}</span><div class="ops">${OPC[k].map(([v, n]) => `<button data-a="cfg" data-k="${k}" data-v="${v}" class="${cfg[k] === v ? 'si' : ''}" aria-pressed="${cfg[k] === v}">${n}</button>`).join('')}</div></div>`;
  return `<div class="panel"><h2>Ajustes</h2>${barra('mus', 'Música')}${barra('efe', 'Efectos')}${ops('tiros', 'Tiros')}${ops('seg', 'Tiempo')}${ops('cal', 'Gráficos')}${vib === undefined ? '' : `<div class="fila"><span>Vibración</span><div class="ops"><button data-a="vib" class="${vib ? 'si' : ''}">${vib ? 'Sí' : 'No'}</button></div></div>`}${jugadores || ''}<div class="pie">${terminar ? '<button data-a="menu" class="peligro">Terminar partida</button>' : ''}<button data-a="cerrar" class="oro">Listo</button></div></div>`;
}
export const lee = (k, v) => (k === 'cal' ? v : +v);
