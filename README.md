# Jueguitos

Minijuegos para la tele. La computadora muestra el juego y cada celular es un control.

**Jugar:** https://ricardo-rixi.github.io/jueguitos

1. Abre el link en la computadora conectada a la tele y presiona Empezar.
2. Cada quien escanea el QR, escribe su nombre y elige personaje y país.
3. El primero en entrar elige el juego desde su celular.

## Minijuegos

- **Penales** (listo): uno contra uno, el que gana se queda, o torneo de 3 a 8 jugadores.
- **Garra de peluches** (listo): de 1 a 8 a la vez. Saca los peluches con el borde de tu color. Si no lo agarras bien, se cae. Gana el primero con 3.
- **Encuentra el personaje** (listo): de 1 a 8 a la vez. La pantalla da una pista y el primero que toque un animal correcto gana la ronda. Gana el primero con 5.
- **Campanazo** (listo): cartas de frutas, de 1 a 8. En tu turno tiras una carta. Cuando se ven exactamente 5 de una fruta, el primero que toca la campana se lleva la mesa. Si tocas mal, das una carta a cada quien. Sin cartas quedas fuera.
- **Impostor: Cuida al Hámster** (listo): de 2 a 8. En cada una de las 8 rondas hay un juego distinto de puntería, tiempo o pulso, y van uno por uno. Cada quien puede fallar una vez; si falla dos se pierde un corazón. El impostor falla a propósito. Hay discusión de 1 minuto, votación de 35 segundos, misiones secretas, semilla apestosa y chat secreto. Con 2 o 3 jugadores entran animales de relleno. Iconos de objetos: Fluent Emoji de Microsoft (licencia MIT).
- **Escondidas** (listo): de 2 a 8. Uno busca y los demás escogen en secreto uno de 6 lugares. Quien busca tiene 4 oportunidades (3 si son 2 o 3 jugadores) y gana 1 punto por encontrado. Quien se salva gana 2. Gana quien llegue a 10.
- **Infla el globo** (listo): de 2 a 8, en parejas. Uno infla tocando rápido y el otro amarra; a medio minuto cambian. Dura 1 minuto y gana quien haga más globos sin que truenen ni queden chiquitos. Con 2 personas es uno contra otro y si falta alguien entra un animal.
- **Dibuja y adivina** (listo): de 2 a 8. Uno dibuja en su celular una palabra secreta en 15 segundos y se ve en la laptop. Los demás escriben qué es, con corrector, y tienen 20 segundos más. El primero que atina y quien dibujó ganan 1 punto. Se gana con 6. Las palabras están en `src/dibujos.js`.
- **Carrera de laberinto**: 3 carreras con puntos, cada una en un laberinto nuevo. El celular se usa acostado, con joystick, Correr y Poder. Las cajitas dan súper velocidad, saltar pared, cáscara, congelar o cambiar de lugar. Reglas en `src/laberinto.js`, pista 3D en `src/pista.js`.
- **La casa de la abuela**: casa de dos pisos con ocho cuartos. Los nietos caminan con el joystick y hacen tareas en su celular; uno es el travieso y hace travesuras a escondidas. Quien encuentra una le grita a la abuela y todos votan (`src/abuela.js`, `src/abuelam.js` y la sala con chimenea en `src/sala.js`).
- **Garabato exprés**: uno adivina y los demás dibujan la misma palabra a la vez. Los dibujos caen en una pizza en el orden en que acaban y se voltean uno por uno. Hay rondas a ciegas y la última vale doble (`src/garabato.js`). La música `s/gara.mp3` es original.
- **Dibuja con la mano**: se dibuja en el aire frente a la cámara: la mano abierta pinta, el dedo índice borra y cualquier otra se mueve sin pintar (`src/aire.js`, `src/mano.js`). Usa MediaPipe Hands de Google (Apache 2.0) en `mano/`; el video no sale de la laptop. La música `s/mano.mp3` es original.
- **Torre de animales**: entre todos arman una torre por turnos; si algo se cae en tu turno, quedas fuera (`src/torre.js`, `src/torrev.js`, `src/figuras.js`). La física es de Planck.js (MIT). La música `s/torre.mp3` es original.
- **Bolas locas**: dos equipos dentro de bolas gigantes; uno ataca los círculos 60 segundos, el otro lo empuja, y cambian (`src/gladia.js`, `src/gladiav.js`). La música `s/bolas.mp3` es original.
- **Canasta brava**: dos equipos; uno lleva pelotas a los botes, el otro los taclea, y cambian. Usa el mismo motor que Bolas locas. La música `s/canasta.mp3` es original.
- **Banderas de noche**: roba la bandera a oscuras, con linternas y pintura. Gana el equipo con más banderas en 3 minutos. La música `s/noche.mp3` es original.
- **Pollitos al corral**: para niños de 6 o 7 años, solo se mueven. Llevan pollitos al corral y uno, el Espantapollos, los espanta. La música `s/pollos.mp3` es original.
- **Gorra caliente**: como la papa caliente. Haces un retito, pasas la gorra y truena por sorpresa. Gana el último que quede. La música `s/gorra.mp3` es original.
- **Luz roja, luz verde**: agitas el celular para correr y te congelas en la roja. Un jugador es el semáforo y decide cuándo voltear. La música `s/luz.mp3` es original.
- **Cuadritos locos**: pintas los cuadritos que pisas. Unos se caen y otros traen sorpresa. Se vota si es por equipos. La música `s/cuad.mp3` es original.
- **Paintball rebotón**: bolas de pintura que rebotan. Una vida, corazones para juntar más y una cancha que se encoge. La música `s/paint.mp3` es original.
- **No despiertes al monstruo**: le roban dulces de puntitas. Despierta si corren, pisan un juguete o hablan fuerte. El micrófono solo mide el volumen en el celular: no graba ni manda audio. La música `s/monst.mp3` es original.
- **El rey de la bengala**: una sola luz de bengala; te la quitan con solo tocarte y gana quien la traiga más segundos. Cajitas y cohetes que caen. La música `s/beng.mp3` es original.
- **Bolitas en el pastel**: jalas y sueltas en el celular, todos salen volando juntos y el pastel se desmorona. La música `s/bolit.mp3` es original.
- **Carritos locos**: carreras de 5 vueltas; cada quien escoge su carro y el celular es el volante. La música `s/carr.mp3` es original.
- **¡Se hunde el barco!**: juego en equipo; tapan hoyos, sacan agua, cuidan el timón y le disparan al pulpo. La música `s/barco.mp3` es original.
- **Tómbola de cuyes**: atínale a la casita de color donde se mete el cuy; una zanahoria por juego. Solo puntos, sin apuestas. La música `s/cuyes.mp3` es original.
- **Copia la pose**: la cámara de la laptop mide qué tanto te pareces a la pose. El video y las fotos no salen de la laptop. La música `s/pose.mp3` es original.
- **La cuerda**: todos amarrados suben juntos; cuatro mapas por votación y un gorrito secreto en los difíciles. La música `s/cuerda.mp3` es original.
- **¡Puro cuento!**: uno sabe la verdad, los demás inventan y alguien atrapa mentirosos. 56 preguntas propias y 6 lugares. La música `s/cuento.mp3` es original.
- **La uva podrida**: hay 12 uvas en el plato y una está podrida. Comes 1, 2 o 3 por turno, puedes oler una, y las picantes te hacen echar fuego. Gana el último que quede.
- **Nave en apuros**: todos en equipo en una nave, un submarino, un tren o un avión. Cada quien tiene un control distinto y la laptop dice qué mover cuando suena la alarma.
- **El piso es lava**: carrera hasta la meta en cinco mapas. Cuando sale ¡LAVA! hay que treparse, y se puede brincar entre las cosas cargando el salto. Solos o en equipos.
- **Grande y chiquito**: obby de parejas. Uno es grande y el otro chiquito, se necesitan para llegar a la meta y de la nada se cambian.
- **Escondidas a oscuras**: uno busca con linterna y los demás hacen tareas para que se acabe el tiempo. Hay túneles y el celular late cuando está cerca. La música `s/osc.mp3` es original.
- **¡Esquiva!** (listo): con la cámara de la laptop, tu personaje en 3D copia tus movimientos y le avientan pasteles, tomates y rodillos. Los demás atacan desde su celular. Uno a la vez, 45 segundos y 3 vidas. Reglas en `src/esquiva.js`, escena en `src/arena.js`. El video no sale de la laptop.
- **Rey de los Jueguitos** (listo): torneo de 3, 5 o todos los juegos, al azar y sin repetir. Después de cada juego sale la tabla de posiciones y gana quien gane más juegos. Si hay empate se juega uno extra. Entre juegos cada quien puede robar un juego ganado (una vez por torneo) y más o menos 1 de cada 3 rondas vale doble (`src/poderes.js`). La lista de juegos está en `src/juegos.js`.
- **Gorritos** (listo): cada juego ganado le pone algo nuevo al personaje: gorro de fiesta, lentes, gorro de chef, sombrero de copa, sombrero charro y corona. Los modelos están en `src/gorros.js` y las capas de los retratos en `w/`.

## Para modificarlo

`npm install`, cambia lo que quieras en `src/` y corre `npm run construir`. `npm run prueba` revisa las reglas de la tanda y del torneo.

Los personajes, la música y los efectos tienen licencia de Envato para este proyecto. No se pueden sacar de aquí para usarse en otro lado.

## Bots
Conejo, panda, pato y tigre (y otros personajes si hacen falta más). En el menú se escoge cuántos; en automático entran solo los que falten.

En Dibuja y adivina los bots reconocen dibujos con una red neuronal chiquita que corre en la laptop (`src/ojo.js`, archivos en `o/`):
- Modelo: [machine-learning-experiments](https://github.com/trekhleb/machine-learning-experiments) de Oleksii Trekhleb, licencia MIT, recortado y en 8 bits.
- Dibujos del bot: The Quick, Draw! Dataset, de Google, licencia CC BY 4.0, convertidos a trazos.
