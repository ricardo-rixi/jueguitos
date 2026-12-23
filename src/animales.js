export const ANIMALES = { gato: 'Gato', gallina: 'Gallina', vaca: 'Vaca', cocodrilo: 'Cocodrilo', venado: 'Venado', perro: 'Perro', elefante: 'Elefante', rana: 'Rana', jirafa: 'Jirafa', raton: 'Ratón', caballo: 'Caballo', leon: 'León', mono: 'Mono', buho: 'Búho', panda: 'Panda', pinguino: 'Pingüino', cerdo: 'Cerdo', conejo: 'Conejo', oveja: 'Oveja', tortuga: 'Tortuga', ballena: 'Ballena', orca: 'Orca', tiburon: 'Tiburón ballena', globo: 'Pez globo', cangrejo: 'Cangrejo', caballito: 'Caballito de mar', estrella: 'Estrella de mar', medusa: 'Medusa', calamar: 'Calamar' };
const T = Object.keys(ANIMALES), MAR = 'ballena orca tiburon globo cangrejo caballito estrella medusa calamar';
// [pista, los que cumplen, los que darían duda y no se muestran]
export const PISTAS = [
  ['Vive en el mar', MAR, 'tortuga pinguino cocodrilo'], ['Pone huevos', 'gallina cocodrilo rana buho pinguino tortuga', MAR], ['Dice muu', 'vaca', ''], ['Tiene el cuello más largo del mundo', 'jirafa', ''],
  ['Tiene trompa', 'elefante', ''], ['Come bambú todo el día', 'panda', 'elefante'], ['Le dicen el rey de la selva', 'leon', ''], ['Tiene plumas', 'gallina buho pinguino', ''],
  ['Vuela de noche y casi no hace ruido', 'buho', ''], ['Tiene tentáculos', 'calamar medusa', ''], ['Tiene pinzas', 'cangrejo', ''], ['Camina de lado', 'cangrejo', ''], ['Nos da lana', 'oveja', 'conejo'],
  ['Tiene orejas largas y va brincando', 'conejo', 'rana'], ['Tiene cuernos o astas', 'vaca venado', 'jirafa oveja'], ['Lleva su casa en la espalda', 'tortuga', 'cangrejo'], ['Ladra', 'perro', ''], ['Maúlla', 'gato', ''],
  ['Vive en una granja', 'vaca gallina caballo cerdo oveja', 'perro gato conejo raton buho'], ['Se infla cuando se asusta', 'globo', 'rana'], ['Le encantan los plátanos', 'mono', 'elefante'], ['Tiene melena', 'leon', 'caballo jirafa'],
  ['Es un ave que vive en el frío', 'pinguino', 'buho'], ['Es un mamífero que vive en el mar', 'ballena orca', ''], ['Hace croac', 'rana', ''], ['Tiene cinco brazos', 'estrella', ''], ['El papá carga a los bebés en su panza', 'caballito', 'pinguino'],
  ['En los cuentos siempre busca queso', 'raton', ''], ['Relincha', 'caballo', ''], ['Hace oinc', 'cerdo', ''], ['Es el animal más grande de la tierra firme', 'elefante', ''], ['Es el pez más grande del mundo', 'tiburon', ''],
  ['No tiene huesos', 'medusa calamar estrella cangrejo', 'tiburon'], ['Pica si la tocas en el mar', 'medusa', 'globo estrella cangrejo'], ['Tiene muchos dientes y vive en los ríos', 'cocodrilo', ''], ['Es verde', 'cocodrilo rana tortuga', ''],
  ['Nada pero no tiene patas', 'ballena orca tiburon globo caballito medusa', 'estrella calamar tortuga'], ['Suelta tinta para escapar', 'calamar', ''], ['Es un ave que nada pero no vuela', 'pinguino', 'gallina'], ['Come hojas de los árboles más altos', 'jirafa', 'elefante'],
  ['De chico fue renacuajo', 'rana', ''], ['Es blanco con manchas negras y da leche', 'vaca', ''], ['Se cuelga de las ramas con las manos', 'mono', 'panda'], ['Puede girar la cabeza casi por completo', 'buho', ''], ['Ruge', 'leon', 'cocodrilo'], ['Pone un huevo y cacarea', 'gallina', ''],
].map(([t, s, d]) => ({ t, si: s.split(' '), no: d ? d.split(' ') : [] }));
const rev = (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/** 12 opciones: de 1 a 3 correctas y el resto claramente incorrectas */
export function ronda(p) { const si = rev(p.si).slice(0, p.si.length > 3 ? 3 : p.si.length), malos = rev(T.filter((a) => !p.si.includes(a) && !p.no.includes(a))).slice(0, 12 - si.length); return { t: p.t, si, ops: rev([...si, ...malos]) }; }
export const mazo = () => rev(PISTAS);
