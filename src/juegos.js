// Lista de juegos del menú y del Rey de los Jueguitos. min: cuántas personas necesita
export const JUEGOS = [
  { id: 'penales', n: 'Penales', im: 'i/c-leon-alegre.webp', c: '#ff2f92', min: 1 },
  { id: 'garra', n: 'Garra de peluches', im: 'p/panda-m.webp', c: '#0e9c90', min: 1 },
  { id: 'pista', n: 'Encuentra el personaje', im: 'p/buho-m.webp', c: '#7a45e8', min: 1 },
  { id: 'campana', n: 'Campanazo', im: 'p/campana.webp', c: '#d98200', min: 1 },
  { id: 'casa', n: 'Impostor: Cuida al Hámster', im: 'h/h-feliz.webp', c: '#d9571a', min: 2 },
  { id: 'escon', n: 'Escondidas', im: 'h/1f50e.webp', c: '#2f8f1f', min: 2 },
  { id: 'globo', n: 'Infla el globo', im: 'g/rosa.webp', c: '#2b6fe0', min: 2 },
  { id: 'dibuja', n: 'Dibuja y adivina', im: 'h/1f3a8.webp', c: '#c2247f', min: 2 },
  { id: 'galleta', n: 'El ladrón de galletas', im: 'h/1f36a.webp', c: '#3a4fc4', min: 2 },
  { id: 'esquiva', n: '¡Esquiva!', im: 'p/equis.webp', c: '#12063a', min: 1 },
];
export const juego = (id) => JUEGOS.find((j) => j.id === id);
/** Los que pueden salir en el Rey de los Jueguitos. Penales no, porque es de dos y ya tiene su torneo */
export const delRey = (n) => JUEGOS.filter((j) => j.id !== 'penales' && j.min <= n);
