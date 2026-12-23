// La misma dirección sirve para todos: con código (#ABC123) o en un celular se abre el control; si no, la tele.
const q = new URLSearchParams(location.search), cel = q.has('movil') || location.hash.length > 1 || (!q.has('tele') && matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 600);
// Si quedó guardada una versión vieja que ya no existe, vuelve a pedir la página una sola vez
const otra = (e) => { console.error(e); if (!q.has('r')) { q.set('r', Date.now().toString(36)); location.replace(location.pathname + '?' + q + location.hash); } else document.body.textContent = 'No cargó el juego. Revisa tu internet y vuelve a abrir el link.'; };
if (cel) import('./movil.js').then((m) => m.movil(), otra); else import('./tele.js').then((m) => m.tele(), otra);
