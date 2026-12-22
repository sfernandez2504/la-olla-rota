/*
 * CARTA DE LA OLLA ROTA
 * ---------------------
 * Edita esta lista para cambiar los platos de la página.
 *
 *  nombre      : nombre del plato
 *  descripcion : una línea corta
 *  cocina      : "criolla" | "marina" | "fusion" | "dia" (menú del día, solo sale en la carta QR)
 *  foto        : ruta de la imagen, por ejemplo "assets/img/platos/lomo-saltado.webp"
 *                (déjalo en "" mientras no haya foto; se muestra un plato vacío)
 *  destacado   : true para que aparezca también en "Platos de la casa"
 *  precio      : opcional, solo se muestra en la carta QR (carta.html), por ejemplo "S/ 35"
 *  disponible  : false para ocultar un plato sin borrarlo (por ejemplo, si hoy no hay)
 *  ingredientes: íconos de los ingredientes principales, separados por comas
 *                (claves disponibles en js/iconos.js), por ejemplo "res, cebolla, tomate"
 *
 * Recomendación para las fotos: cuadradas (1000 x 1000 px), plato visto desde arriba,
 * fondo oscuro o recortado (PNG/WebP con transparencia queda aún mejor).
 */

/*
 * OPCIONAL: carta desde una hoja de Google (para cambiarla cada día sin programar).
 * 1. Crea una hoja con estas columnas en la fila 1:
 *    nombre | descripcion | cocina | foto | destacado | precio | disponible | ingredientes
 * 2. Archivo > Compartir > Publicar en la web > elige la hoja > formato CSV > Publicar.
 * 3. Pega aquí el enlace que te da Google. Si lo dejas vacío, se usa la lista de abajo.
 */
window.CARTA_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vT4TKF7tfbjJVgmPjmpuS0NeGxUhohAN-kxre5t2HIT47iKSqGRIdvNafw7g63rQXjvsOyWLKkLLQgH/pub?gid=2004524105&single=true&output=csv";

/* Fotos provisionales de Unsplash (uso libre). Cuando tengas las fotos reales,
   cambia unsplash("...") por la ruta, por ejemplo "assets/img/platos/lomo-saltado.webp". */
const unsplash = id => `https://images.unsplash.com/${id}?w=900&h=900&fit=crop&q=72&auto=format`;

window.CARTA = [
  // Menú del día (solo en la carta QR). Cambia estos platos cada día o márcalos disponible: false.
  { nombre: "Entrada del día",     descripcion: "Sopa o entrada de la casa.",                       cocina: "dia", foto: unsplash("photo-1761037994516-502ed10932b0"), destacado: false },
  { nombre: "Segundo del día",     descripcion: "Plato de fondo que cambia cada día.",              cocina: "dia", foto: unsplash("photo-1761314036936-966ba07ae14b"), destacado: false },

  // Criolla
  { nombre: "Arroz verde con caja china", descripcion: "Arroz verde con chancho a la caja china crocante, sarsa criolla y crema de ají.", cocina: "criolla", foto: "assets/img/platos/arroz-verde-con-caja-china.webp", destacado: true, ingredientes: "cerdo, arroz, cebolla, aji" },
  { nombre: "Cuy frito", descripcion: "Cuy dorado y crocante con arroz, papa sancochada y cancha.", cocina: "criolla", foto: "assets/img/platos/cuy-frito.webp", destacado: true, ingredientes: "arroz, papa, choclo" },
  { nombre: "Tallarín verde con bistec", descripcion: "Tallarín al pesto con bistec a la plancha y papa a la huancaína.", cocina: "criolla", foto: "assets/img/platos/tallarin-verde-con-bistec.webp", destacado: true, ingredientes: "fideos, res, papa, aji" },
  { nombre: "Lomo saltado",        descripcion: "Lomo al wok con cebolla, tomate y papas fritas.",   cocina: "criolla", foto: unsplash("photo-1680084539070-e26f84603d95"), destacado: false, ingredientes: "res, cebolla, tomate, papa, arroz" },
  { nombre: "Ají de gallina",      descripcion: "Gallina deshilachada en crema de ají amarillo.",    cocina: "criolla", foto: unsplash("photo-1708184528306-f75a0a5118ee"), destacado: false },
  { nombre: "Seco de res",         descripcion: "Res guisada en culantro con frejoles y arroz.",     cocina: "criolla", foto: unsplash("photo-1678684277852-f63a7e359435"), destacado: false },
  { nombre: "Arroz con pato",      descripcion: "Arroz verde norteño con pato tierno.",              cocina: "criolla", foto: unsplash("photo-1759418661781-2b37f26c4573"), destacado: false },

  // Marina
  { nombre: "Dúo ceviche y chicharrón", descripcion: "Ceviche de pescado y mariscos con chicharrón de calamar, yuca y cancha.", cocina: "marina", foto: "assets/img/platos/duo-ceviche-chicharron.webp", destacado: true, ingredientes: "pescado, mariscos, limon, cebolla, choclo" },
  { nombre: "Ceviche clásico",     descripcion: "Pescado del día en leche de tigre, camote y choclo.", cocina: "marina", foto: unsplash("photo-1535399831218-d5bd36d1a6b3"), destacado: false, ingredientes: "pescado, limon, aji, cebolla, camote, choclo" },
  { nombre: "Jalea mixta",         descripcion: "Mariscos y pescado crocantes con sarsa criolla.",   cocina: "marina", foto: unsplash("photo-1761314025807-34cfab3c18e6"), destacado: false },
  { nombre: "Arroz con mariscos",  descripcion: "Arroz meloso con mariscos frescos.",                cocina: "marina", foto: unsplash("photo-1680674774705-90b4904b3a7f"), destacado: false },
  { nombre: "Parihuela",           descripcion: "Sopa concentrada de pescados y mariscos.",          cocina: "marina", foto: unsplash("photo-1571167366136-b57e07761625"), destacado: false },

  // Fusión
  { nombre: "Pollo con verduras", descripcion: "Pollo salteado al wok con brócoli, holantao, champiñones y salsa oriental.", cocina: "fusion", foto: "assets/img/platos/pollo-con-verduras.webp", destacado: true, ingredientes: "pollo, verduras, cebolla" },
  { nombre: "Causa acevichada",    descripcion: "Causa limeña coronada con ceviche.",                cocina: "fusion", foto: unsplash("photo-1766456127047-806cdecdc139"), destacado: false },
  { nombre: "Chaufa de mariscos",  descripcion: "Arroz chaufa al wok con mariscos.",                 cocina: "fusion", foto: unsplash("photo-1551326844-4df70f78d0e9"), destacado: false },
  { nombre: "Tallarín saltado",    descripcion: "Fideos al wok con lomo y salsa oriental.",          cocina: "fusion", foto: unsplash("photo-1705088295609-3ce7befbe8ee"), destacado: false },
  { nombre: "Maki acevichado",     descripcion: "Maki de langostinos con salsa acevichada.",         cocina: "fusion", foto: unsplash("photo-1787589481636-a69533c81edb"), destacado: false },
];
