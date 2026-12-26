// La misma dirección sirve para todos: con código (#ABC123) o en un celular se abre el control; si no, la tele.
import './viejitos.js';
const q = new URLSearchParams(location.search), a = screen.width, b = screen.height;
const chico = matchMedia('(pointer:coarse)').matches && Math.min(a, b) < 600;
// Celular con "Sitio de escritorio": finge una pantalla más ancha que la real. Ahí se muestra el juego, como en la laptop.
const escritorio = chico && innerWidth > (innerWidth > innerHeight ? Math.max(a, b) : Math.min(a, b)) * 1.15;
const cel = q.has('movil') || location.hash.length > 1 || (!q.has('tele') && chico && !escritorio);
// Si quedó guardada una versión vieja que ya no existe, vuelve a pedir la página una sola vez
const otra = (e) => { console.error(e); if (!q.has('r')) { q.set('r', Date.now().toString(36)); location.replace(location.pathname + '?' + q + location.hash); } else { document.body.textContent = 'No cargó el juego. Vuelve a abrir el link. Si sigue igual, manda una foto de esto: '; document.body.append(String(e?.message || e).slice(0, 160) + ' · ' + navigator.userAgent.replace(/^.*?\(/, '(').slice(0, 90)); } };
if (cel) import('./movil.js').then((m) => m.movil(), otra); else import('./tele.js').then((m) => m.tele(), otra);
