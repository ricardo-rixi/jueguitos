// Lista de juegos del menú y del Rey de los Jueguitos. min: cuántas personas necesita
export const JUEGOS = [
  { id: 'penales', n: 'Penales', im: 'i/c-leon-alegre.webp', c: '#ff2f92', min: 1 },
  { id: 'garra', n: 'Garra de peluches', im: 'p/panda-m.webp', c: '#0e9c90', min: 1 },
  { id: 'pista', n: 'Encuentra el personaje', im: 'p/buho-m.webp', c: '#7a45e8', min: 1 },
  { id: 'campana', n: 'Campanazo', im: 'p/campana.webp', c: '#d98200', min: 1 },
  { id: 'casa', n: 'Impostor: Cuida al Hámster', im: 'h/h-feliz.webp', c: '#d9571a', min: 1 },
  { id: 'escon', n: 'Escondidas', im: 'h/1f50e.webp', c: '#2f8f1f', min: 1 },
  { id: 'globo', n: 'Infla el globo', im: 'g/rosa.webp', c: '#2b6fe0', min: 1 },
  { id: 'dibuja', n: 'Dibuja y adivina', im: 'h/1f3a8.webp', c: '#c2247f', min: 1 },
  { id: 'bolas', n: 'Bolas locas', im: 'h/1f535.webp', c: '#5330ca', min: 1 },
  { id: 'canasta', n: 'Canasta brava', im: 'h/1f3c0.webp', c: '#d9621a', min: 1 },
  { id: 'noche', n: 'Banderas de noche', im: 'h/1f526.webp', c: '#1c1f5e', min: 1 },
  { id: 'beng', n: 'El rey de la bengala', im: 'h/1f387.webp', c: '#d11f6f', min: 1 },
  { id: 'bolit', n: 'Bolitas en el pastel', im: 'h/1f382.webp', c: '#e0337f', min: 1 },
  { id: 'carr', n: 'Carritos locos', im: 'k/0.webp', c: '#1f7fe0', min: 1 },
  { id: 'barco', n: '¡Se hunde el barco!', im: 'h/1f6a2.webp', c: '#b3122a', min: 1 },
  { id: 'osc', n: 'Escondidas a oscuras', im: 'h/1f50e.webp', c: '#2f2a80', min: 1 },
  { id: 'monst', n: 'No despiertes al monstruo', im: 'h/1f92b.webp', c: '#6b2fc4', min: 1 },
  { id: 'paint', n: 'Paintball rebotón', im: 'h/1f52b.webp', c: '#e2620a', min: 1 },
  { id: 'cuad', n: 'Cuadritos locos', im: 'h/1f7e6.webp', c: '#7a34e0', min: 1 },
  { id: 'luz', n: 'Luz roja, luz verde', im: 'h/1f6a6.webp', c: '#1a8f46', min: 1 },
  { id: 'gorra', n: 'Gorra caliente', im: 'h/1f9e2.webp', c: '#d8283c', min: 1 },
  { id: 'pollos', n: 'Pollitos al corral', im: 'h/1f425.webp', c: '#e09a00', min: 1 },
  { id: 'torre', n: 'Torre de animales', im: 'h/1f992.webp', c: '#2b7de0', min: 1 },
  { id: 'mano', n: 'Dibuja con la mano', im: 'h/270b.webp', c: '#1489a8', min: 1 },
  { id: 'gara', n: 'Garabato exprés', im: 'h/1f355.webp', c: '#d43a2f', min: 1 },
  { id: 'abuela', n: 'La casa de la abuela', im: 'h/1f475.webp', c: '#3a4fc4', min: 1 },
  { id: 'laber', n: 'Carrera de laberinto', im: 'h/1f3c1.webp', c: '#1f9c4a', min: 1 },
  { id: 'esquiva', n: '¡Esquiva!', im: 'h/1f967.webp', c: '#12063a', min: 1 },
];
export const juego = (id) => JUEGOS.find((j) => j.id === id);
/** Los que pueden salir en el Rey de los Jueguitos. Penales no, porque es de dos y ya tiene su torneo. Jugando solo tampoco los que no son contra alguien */
export const delRey = (n, todos = n) => JUEGOS.filter((j) => j.id !== 'penales' && (n > 1 || (j.id !== 'esquiva' && j.id !== 'mano')) && (todos > 2 || n > 1 || j.id !== 'dibuja') && (todos > 2 || j.id !== 'gara'));
