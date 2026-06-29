// Contenido bilingüe (ES / EN). Editar acá. Los componentes leen dict(Astro.currentLocale).
// Datos no traducibles (dirección, teléfonos, imágenes) viven en ../data/site.ts

export type Locale = 'es' | 'en';

const es = {
  topbarBrunch: 'Brunch buffet los sábados · lugares limitados —',
  topbarCta: 'Reservá tu lugar',
  nav: [
    { href: '/la-casa', label: 'La casa' },
    { href: '/carta', label: 'Carta' },
    { href: '/la-casa#eventos', label: 'Eventos' },
    { href: '/blog', label: 'Blog' },
    { href: '/#visitanos', label: 'Visitanos' },
  ],
  ui: { reservar: 'Reservar', verCarta: 'Ver la carta', verCartaCompleta: 'Ver la carta completa', conoceLaCasa: 'Conocé la casa', reservarMesa: 'Reservar mesa', reservarPorWA: 'Reservar por WhatsApp', reservarMerienda: 'Reservar la merienda', volverInicio: 'Volver al inicio' },
  wa: {
    mesa: '¡Hola! quiero reservar una mesa en Café del Jardín.',
    merienda: '¡Hola! quiero reservar mesa para la Merienda 1923.',
    brunch: '¡Hola! quiero reservar lugar para el brunch del sábado.',
    eventos: '¡Hola! quiero consultar por un evento en la casona.',
    generico: '¡Hola Café del Jardín!',
  },
  hero: {
    eyebrow: 'Cafetería de especialidad · Pocitos · desde 1923',
    titulo: 'No venís a tomar café,',
    tituloEm: 'venís a volver.',
    lede: 'En una ciudad llena de cafeterías donde sos uno más, acá te recibimos por tu nombre. Un refugio en una casona de 1923 — la casa de Flor y Luis.',
    badges: [
      { fuerte: '★', texto: 'Destacados en Diario El País' },
      { fuerte: '49.8K', texto: 'en Instagram · excelentes reseñas en Google' },
    ],
  },
  banda: { pre: 'Nuestro jardín es interior: un ', strong: 'oasis de calma', post: ' en plena ciudad.' },
  casona: {
    kick: 'La casona · Flor y Luis',
    h2: 'Una casa con historia, atendida por sus dueños.',
    citaElPais: 'Una casona de 1923 considerada tesoro arquitectónico en el corazón de Pocitos.',
    citaDuenos: 'Cambiamos la neumocardiología y la ingeniería en informática por el calor del horno y el aroma a café recién molido. Esta es nuestra casa, y ustedes son nuestros invitados.',
    cuerpo: 'Entrás y baja el ruido de la ciudad. La estufa a leña, los pisos sevillanos, la carpintería original. Acá no sos uno más: te recibimos por tu nombre, como recibe Flor, como recibe Luis.',
    cta: 'Conocé la casa',
  },
  destacados: {
    kick: 'Momentos de la casa',
    h2: 'Hay días que piden algo distinto',
    ruleta: { tag: 'Lunes a jueves', nombre: 'La Ruleta del Café', desc: 'De lunes a jueves, girá la ruleta en tu mesa: café gratis, 2×1 para traer un amigo, torta a mitad de precio y más. Cambian seguido, siempre hay sorpresa nueva.' },
    brunch: { tag: 'Sábados · 09:30 a 13:30', nombre: 'Brunch Buffet Casero', desc: 'Cada sábado armamos propuestas distintas de cocina caliente: tostón con huevos revueltos, french toast, sándwiches calientes y especialidades saladas. Lugares limitados.', cta: 'Reservar el brunch' },
  },
  meriendas: {
    kick: 'La carta · 100% casero',
    h2: 'Meriendas que se amasan acá',
    intro: 'Nuestra rebelión es contra la comida estandarizada: nada de premezclas ni procesos industriales. Cada scon, cada torta y cada plato se amasa y hornea en el día.',
    destacada: { badge: '★ La más elegida', eyebrow: 'Colección artesanal · 1923', nombre: 'Merienda 1923', precio: 'Desde $1.450 · para 2 o 3', desc: 'Bebidas calientes a elección, agua mineral (600 ml), triángulos de sándwich en pan de nuez casero (jamón y queso; bondiola y queso crema; lomito ahumado, rúcula y queso crema), scones de queso con mermelada, alfajores artesanales y budines del día.' },
    otras: [
      { nombre: 'Merienda Peque', para: 'Para 1', desc: 'Chocolate con marshmallows + una opción a elección: scon de queso, cookie, alfajor o muffin del día.' },
      { nombre: 'La Pausa Semanal', para: 'Para 2', desc: 'La merienda intermedia para bajar un cambio a media tarde.' },
      { nombre: 'Premium', para: 'Para 2 o 3', desc: 'La experiencia más exclusiva: bebidas de toda la carta, jugo natural y cinco delicias a elegir.' },
    ],
  },
  cafe: {
    kick: 'Café de especialidad',
    h2: 'El café no es solo una bebida',
    intro: 'Es una pausa, un ritual y una historia que empieza mucho antes de llegar a tu taza. Solo trabajamos café de especialidad: más de 80 puntos en evaluación sensorial.',
    puntos: [
      { ic: '❖', titulo: 'Las mejores regiones', desc: 'Granos de las zonas más reconocidas del mundo, por sus suelos ricos y altitudes ideales.' },
      { ic: '✦', titulo: 'Calidad +80 puntos', desc: 'Sabores limpios, dulces y equilibrados, bajo los más altos estándares internacionales.' },
      { ic: '◉', titulo: 'Trazabilidad certificada', desc: 'Cada lote puede rastrearse hasta su finca de origen. Una historia real y transparente.' },
    ],
  },
  novedades: {
    kick: 'Novedades de barra',
    h2: 'Rituales para volver',
    items: [
      { nombre: 'Más de 50 formas de despertar', desc: 'Más de 50 combinaciones únicas de café, del exótico Capuchino Dubái al Carajillo Shakeado.' },
      { nombre: 'El Ritual del Chocolate Europeo', desc: 'Chocolatera artesanal: densidad y aroma que se sienten antes del primer sorbo. Clásico bien espeso, o Ferrero, Pistacho o Vainilla.' },
      { nombre: 'Churros con chocolate', desc: 'Solo los miércoles: chocolate caliente espeso + dip a elección (dulce de leche o frosting). $450.' },
    ],
  },
  galeria: { kick: 'El lugar', h2: 'Un rincón para quedarse' },
  opiniones: {
    kick: 'Lo que dicen',
    h2: 'Se nota cuando se hace con tiempo',
    items: [
      { stars: 5, texto: 'Se nota cuando las cosas se hacen con tiempo y amor. El mejor scon que probé.', autor: 'Reseña de cliente · Google' },
      { stars: 5, texto: 'Cada detalle de la casona está cuidado. Una belleza arquitectónica.', autor: 'Daniela E. · Google' },
      { stars: 5, texto: 'Ambiente tranquilo, ideal para leer un libro mientras merendás.', autor: 'Fernando R. · Google' },
    ],
  },
  visitanos: { kick: 'Visitanos', h2: 'Te esperamos en la casa', kDir: 'Dirección', kHor: 'Horario', kCont: 'Contacto', note: 'Para dos, te recibimos por orden de llegada. ¿Son tres o más? Reservá tu mesa.', cta: 'Reservar por WhatsApp' },
  footer: { desc: 'Cafetería de especialidad y pastelería 100% casera en una casona patrimonial de 1923.', colCasa: 'La casa', colVisita: 'Visitanos', legalSuffix: '· Alejandro Chucarro 1152, Pocitos, Montevideo, Uruguay.' },
  // === Subpágina LA CASA ===
  historia: {
    eyebrow: 'Nuestra historia · desde 1923',
    h1: 'Volver al origen. Esa fue nuestra decisión.',
    quoteDuenos: 'Cambiamos la neumocardiología y la ingeniería en informática por el calor del horno y el aroma a café recién molido. Esta es nuestra casa, y ustedes son nuestros invitados.',
    h2: 'Una casona de 1923 rescatada para el encuentro.',
    body1: 'Todo comenzó en 2022. Florencia decidió seguir su verdadera pasión: crear un refugio de hospitalidad y sabores auténticos. Lo que empezó como una idea en Bulevar Artigas, encontró su escenario perfecto en esta joya arquitectónica.',
    body2: 'En 2024, Luis se unió a este sueño, aportando la estructura de un ingeniero. Juntos restauraron la casona de los arquitectos Bello y Reborati, preservando sus pisos sevillanos y carpintería original.',
    valoresH: 'Elegimos el camino difícil. El gratificante.',
    valores: [
      { t: 'Sin premezclas', d: 'Todo parte de ingredientes reales. Nada industrial, nada de atajos.' },
      { t: 'Preparado hoy', d: 'Si no fue hecho esta mañana, no sale al salón. Sin excepciones.' },
      { t: 'De temporada', d: 'El menú cambia con lo que la tierra da en su momento justo.' },
      { t: 'Hecho con cariño', d: 'Cada receta, probada y perfeccionada hasta quedar excelente.' },
    ],
    promesa: 'Cuando te decimos "hecho en casa", lo decimos en serio. Sin asteriscos.',
  },
  eventos: {
    kick: 'El arte del encuentro',
    h2: 'La casona, también para tu evento',
    intro: 'Un entorno con alma para tus momentos. Atendido por los dueños, con propuesta gastronómica 100% casera.',
    items: [
      { nombre: 'Reuniones y baby showers', desc: 'Un cálido living privado, aislado del resto del salón. Ideal para grupos pequeños y momentos familiares.' },
      { nombre: 'Offsites de empresas', desc: 'Reservá la casona en exclusiva por la mañana (antes del horario habitual). El entorno ideal para que tu equipo decida y celebre.' },
      { nombre: 'Despedidas y after office', desc: 'El ambiente perfecto para tu grupo, con una propuesta artesanal diseñada para la ocasión.' },
      { nombre: 'Merienda Mística', desc: 'Una vez al mes, noche temática con tarot y una merienda especial. Atención: se agota rápido.' },
    ],
    cta: 'Consultar por un evento',
  },
  cartaPage: { eyebrow: 'La carta · 100% casero', h1: 'Todo lo que se cocina en la casa', intro: 'Meriendas, café de especialidad, brunch del sábado y los rituales de la casa. Todo amasado y horneado en el día.' },
  blogPage: {
    eyebrow: 'Bitácora',
    h1: 'Historias de la casa',
    intro: 'Café, oficio y la vida de una casona de 1923. (Sección en preparación — se conecta con el blog del sitio.)',
    posts: [
      { titulo: 'Más de 50 formas de despertar', desc: 'Un recorrido por nuestras combinaciones de café, del Capuchino Dubái al Carajillo Shakeado.' },
      { titulo: '¿Qué es el café de especialidad?', desc: 'Más de 80 puntos, trazabilidad y oficio: qué hay detrás de cada taza.' },
      { titulo: 'La casona de 1923', desc: 'Bello y Reborati, pisos sevillanos y una restauración hecha con respeto.' },
    ],
  },
  meta: {
    home: { title: 'Café del Jardín — Cafetería de especialidad en una casona de 1923 · Pocitos, Montevideo', desc: 'Cafetería de especialidad y pastelería 100% casera en una casona de 1923 en Pocitos. La casa de Flor y Luis. Reservá tu mesa.' },
    laCasa: { title: 'La casa · Nuestra historia y eventos — Café del Jardín', desc: 'La historia de la casona de 1923, de Flor y Luis, y la casona para tus eventos: baby showers, offsites, despedidas.' },
    carta: { title: 'La carta · Meriendas, café y brunch — Café del Jardín', desc: 'Meriendas caseras, café de especialidad y brunch buffet de los sábados en una casona de 1923 en Pocitos.' },
    blog: { title: 'Bitácora — Café del Jardín', desc: 'Historias de café, oficio y la casona de 1923.' },
  },
};

const en: typeof es = {
  topbarBrunch: 'Saturday brunch buffet · limited seats —',
  topbarCta: 'Book your spot',
  nav: [
    { href: '/la-casa', label: 'The house' },
    { href: '/carta', label: 'Menu' },
    { href: '/la-casa#eventos', label: 'Events' },
    { href: '/blog', label: 'Journal' },
    { href: '/#visitanos', label: 'Visit us' },
  ],
  ui: { reservar: 'Book', verCarta: 'See the menu', verCartaCompleta: 'See the full menu', conoceLaCasa: 'Meet the house', reservarMesa: 'Book a table', reservarPorWA: 'Book on WhatsApp', reservarMerienda: 'Book the afternoon tea', volverInicio: 'Back to home' },
  wa: {
    mesa: "Hi! I'd like to book a table at Café del Jardín.",
    merienda: "Hi! I'd like to book a table for the Merienda 1923.",
    brunch: "Hi! I'd like to book a spot for Saturday brunch.",
    eventos: "Hi! I'd like to ask about hosting an event at the house.",
    generico: 'Hi Café del Jardín!',
  },
  hero: {
    eyebrow: 'Specialty coffee · Pocitos · since 1923',
    titulo: "You don't come for the coffee,",
    tituloEm: 'you come to return.',
    lede: 'In a city full of cafés where you are just another face, here we greet you by name. A refuge in a 1923 house — the home of Flor and Luis.',
    badges: [
      { fuerte: '★', texto: 'Featured in Diario El País' },
      { fuerte: '49.8K', texto: 'on Instagram · excellent Google reviews' },
    ],
  },
  banda: { pre: 'Our garden is within: an ', strong: 'oasis of calm', post: ' in the heart of the city.' },
  casona: {
    kick: 'The house · Flor & Luis',
    h2: 'A home with history, run by its owners.',
    citaElPais: 'A 1923 house considered an architectural treasure in the heart of Pocitos.',
    citaDuenos: 'We traded cardiology and software engineering for the warmth of the oven and the smell of freshly ground coffee. This is our home, and you are our guests.',
    cuerpo: 'You step in and the city quiets down. The wood-fire stove, the Sevillian floors, the original woodwork. Here you are not just another face: we greet you by name, the way Flor does, the way Luis does.',
    cta: 'Meet the house',
  },
  destacados: {
    kick: 'Moments at the house',
    h2: 'Some days call for something different',
    ruleta: { tag: 'Monday to Thursday', nombre: 'The Coffee Wheel', desc: 'Monday through Thursday, spin the wheel at your table: free coffee, 2-for-1 to bring a friend, half-price cake and more. They change often — always a new surprise.' },
    brunch: { tag: 'Saturdays · 9:30 to 13:30', nombre: 'Homemade Brunch Buffet', desc: 'Every Saturday a different spread of hot, home-cooked dishes: toast with scrambled eggs, French toast, hot sandwiches and savory specialties. Limited seats.', cta: 'Book brunch' },
  },
  meriendas: {
    kick: 'The menu · 100% homemade',
    h2: 'Afternoon teas kneaded right here',
    intro: 'Our rebellion is against standardized food: no pre-mixes, no industrial shortcuts. Every scone, cake and dish is kneaded and baked the same day.',
    destacada: { badge: '★ Most chosen', eyebrow: 'Artisanal collection · 1923', nombre: 'Merienda 1923', precio: 'From $1,450 · for 2 or 3', desc: 'Hot drinks of your choice, mineral water (600 ml), walnut-bread sandwich triangles (ham & cheese; pork & cream cheese; smoked tenderloin, arugula & cream cheese), cheese scones with jam, artisanal alfajores and the day’s loaves.' },
    otras: [
      { nombre: 'Merienda Peque', para: 'For 1', desc: 'Hot chocolate with marshmallows + one choice: cheese scone, cookie, alfajor or muffin of the day.' },
      { nombre: 'The Weekly Pause', para: 'For 2', desc: 'The in-between afternoon tea to slow down in mid-afternoon.' },
      { nombre: 'Premium', para: 'For 2 or 3', desc: 'The most exclusive experience: drinks from the whole menu, fresh juice and five treats of your choice.' },
    ],
  },
  cafe: {
    kick: 'Specialty coffee',
    h2: 'Coffee is more than a drink',
    intro: 'It is a pause, a ritual and a story that begins long before it reaches your cup. We only work with specialty coffee: over 80 points in sensory evaluation.',
    puntos: [
      { ic: '❖', titulo: 'The best regions', desc: 'Beans from the world’s most renowned regions, for their rich soils and ideal altitudes.' },
      { ic: '✦', titulo: 'Quality +80 points', desc: 'Clean, sweet, balanced flavors, under the highest international standards.' },
      { ic: '◉', titulo: 'Certified traceability', desc: 'Every lot can be traced back to its farm of origin. A real, transparent story.' },
    ],
  },
  novedades: {
    kick: 'From the bar',
    h2: 'Rituals to come back for',
    items: [
      { nombre: 'Over 50 ways to wake up', desc: 'More than 50 unique coffee combinations, from the exotic Dubai Cappuccino to the Shaken Carajillo.' },
      { nombre: 'The European Chocolate Ritual', desc: 'Artisanal chocolate pot: a density and aroma you feel before the first sip. Classic and thick, or Ferrero, Pistachio or Vanilla.' },
      { nombre: 'Churros with chocolate', desc: 'Wednesdays only: thick hot chocolate + dip of your choice (dulce de leche or frosting). $450.' },
    ],
  },
  galeria: { kick: 'The place', h2: 'A corner to linger in' },
  opiniones: {
    kick: 'What they say',
    h2: 'You can tell when it is made with time',
    items: [
      { stars: 5, texto: 'You can tell when things are made with time and love. The best scone I have ever had.', autor: 'Customer review · Google' },
      { stars: 5, texto: 'Every detail of the house is cared for. An architectural beauty.', autor: 'Daniela E. · Google' },
      { stars: 5, texto: 'Quiet atmosphere, perfect to read a book while you have tea.', autor: 'Fernando R. · Google' },
    ],
  },
  visitanos: { kick: 'Visit us', h2: 'We will be waiting at the house', kDir: 'Address', kHor: 'Hours', kCont: 'Contact', note: 'For two, we seat you on a first-come basis. Three or more? Book your table.', cta: 'Book on WhatsApp' },
  footer: { desc: 'Specialty café and 100% homemade pastry in a 1923 heritage house.', colCasa: 'The house', colVisita: 'Visit us', legalSuffix: '· Alejandro Chucarro 1152, Pocitos, Montevideo, Uruguay.' },
  historia: {
    eyebrow: 'Our story · since 1923',
    h1: 'Going back to the source. That was our decision.',
    quoteDuenos: 'We traded cardiology and software engineering for the warmth of the oven and the smell of freshly ground coffee. This is our home, and you are our guests.',
    h2: 'A 1923 house rescued for gathering.',
    body1: 'It all began in 2022. Florencia decided to follow her true passion: to create a refuge of hospitality and authentic flavors. What started as an idea on Bulevar Artigas found its perfect stage in this architectural gem.',
    body2: 'In 2024, Luis joined the dream, bringing an engineer’s structure. Together they restored the house by architects Bello and Reborati, preserving its Sevillian floors and original woodwork.',
    valoresH: 'We chose the hard road. The rewarding one.',
    valores: [
      { t: 'No pre-mixes', d: 'It all starts from real ingredients. Nothing industrial, no shortcuts.' },
      { t: 'Made today', d: 'If it was not made this morning, it does not reach the floor. No exceptions.' },
      { t: 'In season', d: 'The menu changes with what the land gives at the right moment.' },
      { t: 'Made with care', d: 'Every recipe, tested and perfected until it is excellent.' },
    ],
    promesa: 'When we say "homemade", we mean it. No asterisks.',
  },
  eventos: {
    kick: 'The art of gathering',
    h2: 'The house, for your event too',
    intro: 'A space with soul for your moments. Run by the owners, with a 100% homemade menu.',
    items: [
      { nombre: 'Gatherings & baby showers', desc: 'A warm private living room, set apart from the main floor. Ideal for small groups and family moments.' },
      { nombre: 'Company offsites', desc: 'Book the house exclusively in the morning (before regular hours). The ideal setting for your team to decide and celebrate.' },
      { nombre: 'Send-offs & after office', desc: 'The perfect atmosphere for your group, with an artisanal menu designed for the occasion.' },
      { nombre: 'Mystic Afternoon Tea', desc: 'Once a month, a themed night with tarot and a special tea. Heads up: it sells out fast.' },
    ],
    cta: 'Ask about an event',
  },
  cartaPage: { eyebrow: 'The menu · 100% homemade', h1: 'Everything we cook at the house', intro: 'Afternoon teas, specialty coffee, Saturday brunch and the house rituals. All kneaded and baked the same day.' },
  blogPage: {
    eyebrow: 'Journal',
    h1: 'Stories from the house',
    intro: 'Coffee, craft and the life of a 1923 house. (Section in progress — connects to the site’s blog.)',
    posts: [
      { titulo: 'Over 50 ways to wake up', desc: 'A tour through our coffee combinations, from the Dubai Cappuccino to the Shaken Carajillo.' },
      { titulo: 'What is specialty coffee?', desc: 'Over 80 points, traceability and craft: what is behind every cup.' },
      { titulo: 'The 1923 house', desc: 'Bello and Reborati, Sevillian floors and a restoration done with respect.' },
    ],
  },
  meta: {
    home: { title: 'Café del Jardín — Specialty café in a 1923 house · Pocitos, Montevideo', desc: 'Specialty café and 100% homemade pastry in a 1923 house in Pocitos. The home of Flor and Luis. Book your table.' },
    laCasa: { title: 'The house · Our story & events — Café del Jardín', desc: 'The story of the 1923 house, of Flor and Luis, and the house for your events: baby showers, offsites, send-offs.' },
    carta: { title: 'The menu · Afternoon teas, coffee & brunch — Café del Jardín', desc: 'Homemade afternoon teas, specialty coffee and Saturday brunch buffet in a 1923 house in Pocitos.' },
    blog: { title: 'Journal — Café del Jardín', desc: 'Stories of coffee, craft and the 1923 house.' },
  },
};

const C: Record<string, typeof es> = { es, en };

export function dict(locale?: string) {
  return locale === 'en' ? en : es;
}

// Base del sitio ('/' en local, '/cafeDelJardin/' en GitHub Pages). Lo setea astro.config.
const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, ''); // sin barra final

// Prefija una ruta absoluta con el base del sitio. Deja anclas (#) y URLs externas intactas.
function withBase(path: string) {
  if (path.startsWith('#') || path.startsWith('http')) return path;
  return BASE + path;
}

// Link interno: agrega /en para inglés y el base del sitio. Anclas y externas quedan igual.
export function loc(path: string, locale?: string) {
  if (path.startsWith('#') || path.startsWith('http')) return path;
  const p = locale === 'en' ? '/en' + (path === '/' ? '' : path) : path;
  return withBase(p);
}

// Ruta a un asset de /public (imágenes), con el base del sitio.
export function asset(path: string) {
  return withBase(path.startsWith('/') ? path : '/' + path);
}

export { BASE };
