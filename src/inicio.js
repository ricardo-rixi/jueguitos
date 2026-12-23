// La misma dirección sirve para todos: con código (#ABC123) o en un celular se abre el control; si no, la tele.
const q = new URLSearchParams(location.search), cel = q.has('movil') || location.hash.length > 1 || (!q.has('tele') && matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 600);
if (cel) import('./movil.js').then((m) => m.movil()); else import('./tele.js').then((m) => m.tele());
