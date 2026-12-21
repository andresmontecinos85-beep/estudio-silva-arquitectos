import mediaManifest from './mediaManifest.json';
import { assetUrl } from '../utils/assetUrl';

export type ProjectCategory =
  | 'centros-comerciales'
  | 'tiendas-retail'
  | 'viviendas'
  | 'casas'
  | 'salud'
  | 'oficinas'
  | 'hoteles'
  | 'interiorismo'
  | 'industria-logistica';

export interface MediaItem {
  src: string;
  width: number;
  height: number;
  highRes?: boolean;
  framing?: 'panorama' | 'full';
}

export interface Project {
  slug: string;
  /** Orden general en el portafolio completo (menor numero aparece primero) */
  order: number;
  /** Si aparece en la grilla de Proyectos Destacados de la portada */
  featured: boolean;
  /** Orden especifico en la portada (1..15) */
  featuredOrder?: number;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  location: string;
  year: string;
  status: string;
  client: string;
  clientLabel?: 'Mandante' | 'Propietario';
  area: string;
  summary: string;
  description: string[];
  storeGroups?: { label: string; locations: string[] }[];
  coverImage: string;
  gallery: MediaItem[];
}

export interface ArchiveProjectItem {
  title: string;
  categoryLabel: string;
  client: string;
  note: string;
}

export const CATEGORY_FILTERS: { key: 'all' | ProjectCategory; label: string }[] = [
  { key: 'all', label: 'Todos' },
  { key: 'centros-comerciales', label: 'Centros Comerciales' },
  { key: 'tiendas-retail', label: 'Tiendas y Retail' },
  { key: 'viviendas', label: 'Viviendas' },
  { key: 'casas', label: 'Casas' },
  { key: 'salud', label: 'Salud' },
  { key: 'oficinas', label: 'Oficinas' },
  { key: 'hoteles', label: 'Hoteles' },
  { key: 'interiorismo', label: 'Interiorismo' },
  { key: 'industria-logistica', label: 'Industria y Logística' },
];

const manifestProjects = mediaManifest.projects as Record<string, MediaItem[]>;

function getGallery(slug: string): MediaItem[] {
  return (manifestProjects[slug] ?? []).map((item) => ({
    ...item,
    src: assetUrl(item.src),
  }));
}

function getCover(slug: string, index = 0): string {
  const items = getGallery(slug);
  return items[index]?.src ?? items[0]?.src ?? '';
}

/**
 * Fuente centralizada de proyectos de Estudio Silva Arquitectos.
 * Para reordenar proyectos en portada o catalogo, basta ajustar
 * `featured`, `featuredOrder` y `order`.
 */
export const projects: Project[] = [
  {
    slug: 'centro-comercial-boulevard-dunas',
    order: 1,
    featured: true,
    featuredOrder: 1,
    title: 'Centro Comercial Boulevard Dunas',
    category: 'centros-comerciales',
    categoryLabel: 'Centros Comerciales',
    location: 'Reñaca · Concón, Viña del Mar',
    year: '2026',
    status: 'Proyecto',
    client: 'Inmobiliaria Ardac',
    area: '3.164,74 m²',
    summary:
      'Boulevard comercial y gastronómico a cielo abierto que articula locales vidriados, terrazas sombreadas y un parque urbano peatonal en el borde costero.',
    description: [
      'Concebido como un nuevo punto de encuentro urbano y comercial, Boulevard Dunas organiza su programa en dos niveles de volúmenes blancos, revestimientos de madera vertical y amplias vitrinas abiertas hacia recorridos peatonales arbolados.',
      'El diseño prioriza la escala humana y la relación con el paisaje exterior, integrando plazas de permanencia, terrazas gastronómicas y circulaciones protegidas que conectan de manera fluida el comercio con su entorno residencial y corporativo.',
    ],
    coverImage: getCover('centro-comercial-boulevard-dunas'),
    gallery: getGallery('centro-comercial-boulevard-dunas'),
  },
  {
    slug: 'centro-comercial-trama',
    order: 2,
    featured: true,
    featuredOrder: 2,
    title: 'Centro Comercial Trama',
    category: 'centros-comerciales',
    categoryLabel: 'Centros Comerciales',
    location: 'Viña del Mar',
    year: '2026',
    status: 'Proyecto',
    client: 'Inmobiliaria Bezanilla',
    area: '1.097,34 m²',
    summary:
      'Centro comercial contemporáneo de dos niveles definido por una trama rítmica de celosías de madera, volúmenes de ladrillo oscuro y terrazas gastronómicas.',
    description: [
      'Centro Comercial Trama propone una arquitectura de marcada identidad material, combinando pórticos en albañilería oscura, estructura metálica negra y un sistema modular de quiebresoles cálidos en segundo nivel con acentos cromáticos en terracota.',
      'Las fachadas completamente vidriadas en primer piso activan las veredas y terrazas al aire libre, ordenando con claridad los accesos peatonales, el paisajismo perimetral y la plaza de estacionamientos adoquinada.',
    ],
    coverImage: getCover('centro-comercial-trama'),
    gallery: getGallery('centro-comercial-trama'),
  },
  {
    slug: 'edificio-nexo',
    order: 3,
    featured: true,
    featuredOrder: 3,
    title: 'Edificio Nexo',
    category: 'oficinas',
    categoryLabel: 'Oficinas',
    location: 'Reñaca · Concón, Viña del Mar',
    year: '2026',
    status: 'Proyecto',
    client: 'Desarrollo Inmobiliario',
    area: 'Torre corporativa y zócalo comercial',
    summary:
      'Torre corporativa de oficinas de líneas contemporáneas con fachadas vidriadas de piso a cielo, desplazamientos volumétricos y un zócalo comercial activo.',
    description: [
      'Edificio Nexo articula plantas libres de oficinas en altura mediante volúmenes sutilmente desplazados y remates metálicos facetados que aportan ritmo, control solar y una silueta reconocible en el paisaje urbano.',
      'En sus primeros niveles, la torre se abre a la ciudad a través de una placa comercial y gastronómica transparente vinculada a paseos peatonales, consolidando un polo mixto de trabajo y encuentro.',
    ],
    coverImage: getCover('edificio-nexo'),
    gallery: getGallery('edificio-nexo'),
  },
  {
    slug: 'centro-comercial-open-kennedy',
    order: 4,
    featured: true,
    featuredOrder: 4,
    title: 'Centro Comercial Open Kennedy',
    category: 'centros-comerciales',
    categoryLabel: 'Centros Comerciales',
    location: 'Las Condes, Santiago',
    year: '2022',
    status: 'Construido',
    client: 'Inmobiliaria Soc. Rentas Falabella',
    area: '124.000 m² aprox.',
    summary:
      'Complejo comercial y gastronómico de gran escala en el eje Kennedy, articulado mediante fachadas vidriadas y terrazas abiertas hacia la ciudad.',
    description: [
      'Desarrollado para Inmobiliaria Sociedad Rentas Falabella en la comuna de Las Condes, Open Kennedy consolida un polo comercial de 124.000 m² aproximados con fuerte presencia urbana sobre Avenida Presidente Kennedy.',
      'La arquitectura prioriza la permeabilidad visual desde la vía pública mediante muros cortina translúcidos, circulaciones verticales expuestas y niveles superiores dedicados a gastronomía con terrazas abiertas.',
    ],
    coverImage: getCover('centro-comercial-open-kennedy'),
    gallery: getGallery('centro-comercial-open-kennedy'),
  },
  {
    slug: 'edificios-albamar',
    order: 1,
    featured: true,
    featuredOrder: 1,
    title: 'Edificios Albamar',
    category: 'viviendas',
    categoryLabel: 'Viviendas',
    location: 'Viña del Mar',
    year: '2023',
    status: 'Construido',
    client: 'Bezanilla & Ardac Inmobiliarias',
    area: '25.000 m² aprox.',
    summary:
      'Conjunto residencial costero de volumetría curva blanca que dialoga con la topografía de Reñaca y las vistas abiertas al océano Pacífico.',
    description: [
      'Emplazado en el borde costero de Viña del Mar, Edificios Albamar explora una arquitectura blanca de balcones continuos y líneas orgánicas pensadas para capturar la luminosidad marina.',
      'Con 25.000 m² aproximados, el proyecto integra departamentos de amplia terraza, recorridos cubiertos de geometría depurada y un hall de acceso diseñado a doble altura.',
    ],
    coverImage: getCover('edificios-albamar', 1),
    gallery: getGallery('edificios-albamar'),
  },
  {
    slug: 'centro-comercial-paseo-dunas',
    order: 2,
    featured: true,
    featuredOrder: 2,
    title: 'Centro Comercial Paseo Dunas',
    category: 'centros-comerciales',
    categoryLabel: 'Centros Comerciales',
    location: 'Viña del Mar',
    year: '2023',
    status: 'Construido',
    client: 'Inmobiliaria Ardac',
    area: '18.900 m² aprox.',
    summary:
      'Centro comercial mixto en el sector alto de Reñaca-Concón que articula placa comercial abierta y torre profesional.',
    description: [
      'Concebido como equipamiento vecinal y de destino para Inmobiliaria Ardac, Paseo Dunas integra locales comerciales, servicios y terrazas gastronómicas bajo una gran cubierta metálica contemporánea.',
      'Sus 18.900 m² aproximados responden a la pendiente natural de la avenida, generando accesos peatonales claros y celosías metálicas que tamizan la radiación solar poniente.',
    ],
    coverImage: getCover('centro-comercial-paseo-dunas'),
    gallery: getGallery('centro-comercial-paseo-dunas'),
  },
  {
    slug: 'centro-comercial-arboleda',
    order: 3,
    featured: true,
    featuredOrder: 3,
    title: 'Centro Comercial Arboleda',
    category: 'centros-comerciales',
    categoryLabel: 'Centros Comerciales',
    location: 'Viña del Mar',
    year: '2023',
    status: 'Proyecto',
    client: 'Bezanilla Inmobiliaria',
    area: '1.900 m² aprox.',
    summary:
      'Strip center de escala barrial diseñado con quiebresoles de madera, hormigón visto y vitrinas continuas integradas al paisaje arborizado.',
    description: [
      'Proyectado para Bezanilla Inmobiliaria, Arboleda optimiza un paño comercial de 1.900 m² mediante una fachada horizontal limpia protegida por celosías cálidas en segundo nivel.',
      'La relación directa entre estacionamientos, vereda peatonal y locales comerciales permite una operación ágil y amable con el entorno residencial.',
    ],
    coverImage: getCover('centro-comercial-arboleda'),
    gallery: getGallery('centro-comercial-arboleda'),
  },
  {
    slug: 'edificio-la-foresta-del-mar',
    order: 6,
    featured: true,
    featuredOrder: 5,
    title: 'Edificio La Foresta del Mar',
    category: 'viviendas',
    categoryLabel: 'Viviendas',
    location: 'Viña del Mar',
    year: '2017',
    status: 'Construido',
    client: 'Bezanilla Inmobiliaria',
    area: '7.750 m² aprox.',
    summary:
      'Edificio residencial distinguido por un hall vidriado en doble altura con muros cortina de cristal templado y piedra travertino.',
    description: [
      'Ubicado en Viña del Mar, La Foresta del Mar suma 7.750 m² construidos donde la transparencia del acceso principal conecta el interior con la ladera costera.',
      'La combinación de vidrio con fijaciones puntuales, madera natural y revestimientos pétreos otorga sobriedad y permanencia material a las áreas comunes.',
    ],
    coverImage: getCover('edificio-la-foresta-del-mar'),
    gallery: getGallery('edificio-la-foresta-del-mar'),
  },
  {
    slug: 'edificio-palmas-de-renaca',
    order: 16,
    featured: true,
    featuredOrder: 8,
    title: 'Edificio Palmas de Reñaca',
    category: 'viviendas',
    categoryLabel: 'Viviendas',
    location: 'Viña del Mar',
    year: '2010',
    status: 'Construido',
    client: 'Bezanilla Inmobiliaria',
    area: '30.000 m² aprox.',
    summary:
      'Conjunto residencial en altura de 30.000 m² caracterizado por un núcleo vertical vidriado iluminado y amplias terrazas escalonadas.',
    description: [
      'Palmas de Reñaca articula dos volúmenes residenciales de gran esbeltez que dialogan con palmeras y jardines en el plano de acceso.',
      'El cuerpo central vidriado opera como linterna urbana nocturna, jerarquizando las circulaciones y vistas hacia el borde costero de Reñaca.',
    ],
    coverImage: getCover('edificio-palmas-de-renaca'),
    gallery: getGallery('edificio-palmas-de-renaca'),
  },
  {
    slug: 'clinica-san-carlos-de-apoquindo',
    order: 19,
    featured: true,
    featuredOrder: 9,
    title: 'Clínica San Carlos de Apoquindo',
    category: 'salud',
    categoryLabel: 'Salud',
    location: 'Las Condes, Santiago',
    year: '2008',
    status: 'Construido',
    client: 'Pontificia Universidad Católica de Chile',
    area: '24.500 m² aprox.',
    summary:
      'Infraestructura hospitalaria universitaria de 24.500 m² concebida con flujos clínicos precisos, iluminación natural y sobriedad formal.',
    description: [
      'Desarrollada para la Pontificia Universidad Católica de Chile en Las Condes, esta clínica resuelve áreas de hospitalización, pabellones, urgencia y consultas ambulatorias bajo estrictos estándares médicos.',
      'Su implantación aprovecha las vistas hacia la precordillera andina para humanizar las salas de espera y recuperación.',
    ],
    coverImage: getCover('clinica-san-carlos-de-apoquindo'),
    gallery: getGallery('clinica-san-carlos-de-apoquindo'),
  },
  {
    slug: 'edificio-corporativo-minvest',
    order: 11,
    featured: true,
    featuredOrder: 6,
    title: 'Edificio Corporativo MINVEST',
    category: 'oficinas',
    categoryLabel: 'Oficinas',
    location: 'Las Condes, Santiago',
    year: '2013',
    status: 'Construido',
    client: 'Grupo Gildemeister',
    area: '34.000 m² aprox.',
    summary:
      'Sede corporativa de 34.000 m² en Las Condes con plantas libres eficientes, muro cortina de control solar y hall institucional de gran escala.',
    description: [
      'Proyectado para Grupo Gildemeister, el Edificio Corporativo MINVEST organiza 34.000 m² de oficinas en una lectura volumétrica nítida y contemporánea.',
      'El zócalo urbano recibe al visitante mediante un amplio vestíbulo de doble altura integrado con el espacio público.',
    ],
    coverImage: getCover('edificio-corporativo-minvest'),
    gallery: getGallery('edificio-corporativo-minvest'),
  },
  {
    slug: 'edificio-balmaceda',
    order: 20,
    featured: true,
    featuredOrder: 10,
    title: 'Edificio Balmaceda',
    category: 'oficinas',
    categoryLabel: 'Oficinas',
    location: 'Reñaca, Viña del Mar',
    year: '2008',
    status: 'Construido',
    client: 'Inmobiliaria Bezanilla',
    area: '8.000 m² aprox.',
    summary:
      'Edificio de oficinas y servicios revestido en piedra natural con ritmo vertical de vanos vidriados y placa comercial en primer nivel.',
    description: [
      'Emplazado en el corazón de Reñaca, Edificio Balmaceda ofrece 8.000 m² distribuidos en plantas flexibles orientadas a oficinas, consultas y comercio.',
      'La fachada combina revestimiento pétreo claro con cristales de alta eficiencia energética y remate superior ajardinado.',
    ],
    coverImage: getCover('edificio-balmaceda'),
    gallery: getGallery('edificio-balmaceda'),
  },
  {
    slug: 'hotel-best-western-premier-las-condes',
    order: 15,
    featured: true,
    featuredOrder: 7,
    title: 'Hotel Best Western Premier Las Condes',
    category: 'hoteles',
    categoryLabel: 'Hoteles',
    location: 'Las Condes, Santiago',
    year: '2011',
    status: 'Construido',
    client: 'Inmobiliaria Ardac',
    area: '20.000 m² aprox.',
    summary:
      'Torre hotelera ejecutiva de 20.000 m² en el distrito financiero de Las Condes con salones de eventos, restaurante y habitaciones panorámicas.',
    description: [
      'Concebido para atender al segmento corporativo y turístico de Santiago oriente, el Hotel Best Western Premier articula un basamento activo con una torre de habitaciones de lectura limpia.',
      'La organización de circulaciones separa con claridad la operación hotelera, los salones de convenciones y las áreas públicas.',
    ],
    coverImage: getCover('hotel-best-western-premier-las-condes'),
    gallery: getGallery('hotel-best-western-premier-las-condes'),
  },
  {
    slug: 'habilitacion-oficinas-gs1-chile',
    order: 24,
    featured: true,
    featuredOrder: 12,
    title: 'Habilitación Oficinas GS1 Chile',
    category: 'interiorismo',
    categoryLabel: 'Interiorismo',
    location: 'Las Condes, Santiago',
    year: 'Habilitación',
    status: 'Construido',
    client: 'GS1 Chile',
    area: 'Habilitación interior',
    summary:
      'Arquitectura interior corporativa basada en transparencias acústicas, carpinterías a medida e iluminación integrada para trabajo colaborativo.',
    description: [
      'La habilitación de las oficinas corporativas de GS1 Chile en Las Condes combina áreas abiertas de trabajo, salas de directorio acústicas y espacios de recepción contemporáneos.',
      'El diseño de mobiliario fijo, cielos y tabiques vidriados refuerza la identidad institucional de la organización.',
    ],
    coverImage: getCover('habilitacion-oficinas-gs1-chile'),
    gallery: getGallery('habilitacion-oficinas-gs1-chile'),
  },
  {
    slug: 'habilitacion-hall-acceso-edificio-albamar',
    order: 23,
    featured: true,
    featuredOrder: 11,
    title: 'Habilitación Hall Acceso Edificio Albamar',
    category: 'interiorismo',
    categoryLabel: 'Interiorismo',
    location: 'Viña del Mar',
    year: 'Habilitación',
    status: 'Construido',
    client: 'Edificio Albamar',
    area: 'Hall residencial',
    summary:
      'Diseño interior de acceso residencial que prolonga la estética blanca y luminosa de la arquitectura exterior hacia el recibo interior.',
    description: [
      'Concebido como antesala acogedora para residentes y visitas, el hall de acceso de Edificio Albamar trabaja pavimentos continuos, revestimientos nobles e iluminación indirecta.',
      'Cada elemento fue detallado para resistir el alto tráfico manteniendo una atmósfera serena y atemporal.',
    ],
    coverImage: getCover('habilitacion-hall-acceso-edificio-albamar'),
    gallery: getGallery('habilitacion-hall-acceso-edificio-albamar'),
  },
  {
    slug: 'centro-comercial-mallplaza-mirador-bio-bio',
    order: 8,
    featured: false,
    title: 'Centro Comercial Mallplaza Mirador Bio-Bio',
    category: 'centros-comerciales',
    categoryLabel: 'Centros Comerciales',
    location: 'Concepción',
    year: '2014',
    status: 'Construido',
    client: 'Mall Plaza',
    area: '96.000 m² aprox.',
    summary:
      'Gran centro comercial urbano de 96.000 m² orientado hacia el río Biobío, integrando comercio, entretención y paseo ribereño.',
    description: [
      'Ubicado estratégicamente frente al río Biobío en Concepción, este desarrollo de 96.000 m² redefine la relación entre infraestructura comercial y paisaje fluvial.',
      'Grandes lucarnas y paseos interiores permiten orientar al visitante y aprovechar la luz natural del sur de Chile.',
    ],
    coverImage: getCover('centro-comercial-mallplaza-mirador-bio-bio'),
    gallery: getGallery('centro-comercial-mallplaza-mirador-bio-bio'),
  },
  {
    slug: 'centro-comercial-autoshopping',
    order: 12,
    featured: false,
    title: 'Centro Comercial AutoShopping',
    category: 'centros-comerciales',
    categoryLabel: 'Centros Comerciales',
    location: 'Macul, Santiago',
    year: '2013',
    status: 'Proyecto',
    client: 'Inmobiliaria Autoshopping',
    area: '12.000 m² aprox.',
    summary:
      'Centro especializado automotriz de 12.000 m² con exhibición continua en vitrina, bahías de servicio y circulaciones vehiculares segregadas.',
    description: [
      'Proyectado en la comuna de Macul, AutoShopping reúne concesionarios, talleres y servicios en un frente comercial continuo de 12.000 m².',
      'La propuesta arquitectónica ordena las maniobras logísticas y potencia la visibilidad de marca hacia la avenida principal.',
    ],
    coverImage: getCover('centro-comercial-autoshopping'),
    gallery: getGallery('centro-comercial-autoshopping'),
  },
  {
    slug: 'centro-comercial-open-bosque',
    order: 17,
    featured: false,
    title: 'Centro Comercial OPEN Bosque',
    category: 'centros-comerciales',
    categoryLabel: 'Centros Comerciales',
    location: 'El Bosque, Santiago',
    year: '2010',
    status: 'Construido',
    client: 'Falabella Inmobiliaria',
    area: '43.000 m² aprox.',
    summary:
      'Equipamiento comercial metropolitano de más de 41.300–43.000 m² que articula tiendas ancla, patio de comidas y plaza exterior cubierta.',
    description: [
      'Construido en 2010 para Falabella Inmobiliaria, OPEN El Bosque consolidó un polo de servicios y comercio para la zona sur de Santiago.',
      'Su volumetría combina cubiertas tensadas, fachadas ventiladas y espacios de encuentro comunitario protegidos del clima.',
    ],
    coverImage: getCover('centro-comercial-open-bosque'),
    gallery: getGallery('centro-comercial-open-bosque'),
  },
  {
    slug: 'edificio-la-foresta-i',
    order: 9,
    featured: false,
    title: 'Edificio La Foresta I',
    category: 'viviendas',
    categoryLabel: 'Viviendas',
    location: 'Viña del Mar',
    year: '2014',
    status: 'Construido',
    client: 'Bezanilla Inmobiliaria',
    area: '25.000 m² aprox.',
    summary:
      'Conjunto habitacional rodeado de bosque nativo con 25.000 m² construidos, circulaciones luminosas y terrazas hacia quebradas arborizadas.',
    description: [
      'La Foresta I inserta un volumen residencial de 25.000 m² en un entorno privilegiado de vegetación costera en Viña del Mar.',
      'El diseño prioriza el asoleamiento norte-poniente, áreas comunes equipadas y una materialidad cálida resistente a la brisa marina.',
    ],
    coverImage: getCover('edificio-la-foresta-i'),
    gallery: getGallery('edificio-la-foresta-i'),
  },
  {
    slug: 'edificio-alto-lilenes',
    order: 5,
    featured: false,
    title: 'Edificio Alto Lilenes',
    category: 'viviendas',
    categoryLabel: 'Viviendas',
    location: 'Viña del Mar',
    year: '2018',
    status: 'Construido',
    client: 'Inmobiliaria Ardac',
    area: '10.100 m² aprox.',
    summary:
      'Edificio residencial de 10.100 m² con vistas directas a Playa Los Lilenes y áreas comunes panorámicas.',
    description: [
      'Desarrollado para Inmobiliaria Ardac en 2018, Alto Lilenes resuelve un edificio de escala precisa con departamentos orientados hacia la costa.',
      'Las proporciones de fachada alternan planos estucados, celosías y paños vidriados continuos.',
    ],
    coverImage: getCover('edificio-alto-lilenes'),
    gallery: getGallery('edificio-alto-lilenes'),
  },
  {
    slug: 'edificio-lomas-de-cochoa',
    order: 7,
    featured: false,
    title: 'Edificio Lomas de Cochoa',
    category: 'viviendas',
    categoryLabel: 'Viviendas',
    location: 'Viña del Mar',
    year: '2015',
    status: 'Proyecto',
    client: 'Inmobiliaria Desco',
    area: '21.200 m² aprox.',
    summary:
      'Proyecto residencial de 21.200 m² en sector Cochoa diseñado para aprovechar la topografía elevada y las vistas hacia el océano.',
    description: [
      'Proyectado para Inmobiliaria Desco, Lomas de Cochoa organiza 21.200 m² habitacionales en una implantación aterrazada sobre la loma.',
      'La volumetría fragmentada reduce el impacto visual y multiplica las fachadas con vista despejada al mar.',
    ],
    coverImage: getCover('edificio-lomas-de-cochoa'),
    gallery: getGallery('edificio-lomas-de-cochoa'),
  },
  {
    slug: 'edificios-playa-mar-i-y-ii',
    order: 10,
    featured: false,
    title: 'Edificios Playa Mar I y II',
    category: 'viviendas',
    categoryLabel: 'Viviendas',
    location: 'Viña del Mar',
    year: '2014',
    status: 'Construido',
    client: 'Bezanilla Inmobiliaria',
    area: '30.200 m² aprox.',
    summary:
      'Torres residenciales gemelas de 30.200 m² con arquitectura contemporánea y amplias zonas recreativas frente al borde costero.',
    description: [
      'Playa Mar I y II conforman un conjunto de 30.200 m² ejecutado para Bezanilla Inmobiliaria en Viña del Mar.',
      'El distanciamiento entre ambas torres resguarda el asoleamiento de los jardines centrales y libera vistas cruzadas hacia la costa.',
    ],
    coverImage: getCover('edificios-playa-mar-i-y-ii'),
    gallery: getGallery('edificios-playa-mar-i-y-ii'),
  },
  {
    slug: 'centro-medico-lira-85',
    order: 21,
    featured: false,
    title: 'Centro Médico Lira 85',
    category: 'salud',
    categoryLabel: 'Salud',
    location: 'Santiago Centro',
    year: '2005',
    status: 'Construido',
    client: 'Pontificia Universidad Católica de Chile',
    area: '16.000 m² aprox.',
    summary:
      'Edificio de atención ambulatoria y diagnóstico de 16.000 m² integrado al complejo clínico universitario del centro de Santiago.',
    description: [
      'Ubicado en calle Lira, este centro médico de 16.000 m² responde a la alta demanda ambulatoria mediante circulaciones diferenciadas para pacientes y personal clínico.',
      'Su fachada urbana dialoga con la trama consolidada del barrio universitario mediante proporciones ordenadas y acceso jerarquizado.',
    ],
    coverImage: getCover('centro-medico-lira-85'),
    gallery: getGallery('centro-medico-lira-85'),
  },
  {
    slug: 'centro-ciencias-biologicas',
    order: 22,
    featured: false,
    title: 'Centro Ciencias Biológicas',
    category: 'salud',
    categoryLabel: 'Salud',
    location: 'Santiago',
    year: '2003',
    status: 'Construido',
    client: 'Pontificia Universidad Católica de Chile',
    area: '8.500 m² aprox.',
    summary:
      'Edificio académico y de laboratorios de 8.500 m² diseñado para investigación biomédica de alta exigencia técnica.',
    description: [
      'Desarrollado para la Pontificia Universidad Católica de Chile, el Centro de Ciencias Biológicas alberga laboratorios, salas docentes y oficinas de investigación.',
      'La modulación estructural y de instalaciones permite reconfigurar laboratorios ante nuevas tecnologías científicas.',
    ],
    coverImage: getCover('centro-ciencias-biologicas'),
    gallery: getGallery('centro-ciencias-biologicas'),
  },
  {
    slug: 'edificio-corporativo-sodimac',
    order: 14,
    featured: false,
    title: 'Edificio Corporativo SODIMAC',
    category: 'oficinas',
    categoryLabel: 'Oficinas',
    location: 'Renca, Santiago',
    year: '2012',
    status: 'Construido',
    client: 'Falabella Inmobiliaria',
    area: '18.000 m² aprox.',
    summary:
      'Centro corporativo de 18.000 m² diseñado con plantas de gran amplitud, eficiencia energética y patios interiores iluminados.',
    description: [
      'Construido en 2012 para Falabella Inmobiliaria en la comuna de Renca, la sede corporativa de Sodimac reúne áreas administrativas, capacitación y servicios en 18.000 m².',
      'La arquitectura prioriza espacios colaborativos flexibles con abundante luz natural controlada.',
    ],
    coverImage: getCover('edificio-corporativo-sodimac'),
    gallery: getGallery('edificio-corporativo-sodimac'),
  },
  {
    slug: 'hotel-dreams-valdivia',
    order: 18,
    featured: false,
    title: 'Hotel Dreams Valdivia',
    category: 'hoteles',
    categoryLabel: 'Hoteles',
    location: 'Valdivia',
    year: '2009',
    status: 'Construido',
    client: 'Grupo Pacífico Sur',
    area: '',
    summary: 'La torre del Hotel Dreams Valdivia se abre hacia el río Calle-Calle.',
    description: [
      'Los elementos verticales de la fachada enmarcan las vistas al río y se prolongan por encima de la cubierta.',
    ],
    coverImage: getCover('hotel-dreams-valdivia'),
    gallery: getGallery('hotel-dreams-valdivia'),
  },
  {
    slug: 'hotel-dreams-temuco',
    order: 18,
    featured: false,
    title: 'Hotel Dreams Temuco',
    category: 'hoteles',
    categoryLabel: 'Hoteles',
    location: 'Temuco',
    year: '2009',
    status: 'Construido',
    client: 'Grupo Pacífico Sur',
    area: '',
    summary: 'En la avenida Alemania, el Hotel Dreams Temuco reúne alojamiento, casino y espacios para eventos.',
    description: [
      'La propuesta combina una torre de fachada curva con un volumen bajo que se extiende a lo largo de la avenida.',
    ],
    coverImage: getCover('hotel-dreams-temuco'),
    gallery: getGallery('hotel-dreams-temuco'),
  },
  {
    slug: 'hotel-dreams-punta-arenas',
    order: 18,
    featured: false,
    title: 'Hotel Dreams Punta Arenas',
    category: 'hoteles',
    categoryLabel: 'Hoteles',
    location: 'Punta Arenas',
    year: '2009',
    status: 'Construido',
    client: 'Grupo Pacífico Sur',
    area: '',
    summary: 'El Hotel Dreams Punta Arenas forma parte del frente costero de la ciudad, junto al estrecho de Magallanes.',
    description: [
      'El volumen de vidrio se curva sobre el acceso. Una marquesina apoyada en columnas protege la llegada al hotel.',
    ],
    coverImage: getCover('hotel-dreams-punta-arenas'),
    gallery: getGallery('hotel-dreams-punta-arenas'),
  },
  {
    slug: 'habilitacion-hall-ascensores-edificio-vespucio-100',
    order: 25,
    featured: false,
    title: 'Habilitación Hall Ascensores Vespucio 100',
    category: 'interiorismo',
    categoryLabel: 'Interiorismo',
    location: 'Las Condes, Santiago',
    year: 'Habilitación',
    status: 'Construido',
    client: 'Edificio Vespucio 100',
    area: 'Núcleo de circulaciones',
    summary:
      'Renovación arquitectónica de hall de ascensores corporativos mediante revestimientos lineales, iluminación cenital y señalética integrada.',
    description: [
      'El proyecto actualiza la experiencia de llegada en los pisos y lobby de Edificio Vespucio 100 en Las Condes.',
      'Planos continuos de piedra, metal y luz lineal ordenan la lectura espacial de los núcleos verticales.',
    ],
    coverImage: getCover('habilitacion-hall-ascensores-edificio-vespucio-100'),
    gallery: getGallery('habilitacion-hall-ascensores-edificio-vespucio-100'),
  },
  {
    slug: 'habilitacion-oficinas-corporativas-b-b',
    order: 26,
    featured: false,
    title: 'Habilitación Oficinas Corporativas B&B',
    category: 'interiorismo',
    categoryLabel: 'Interiorismo',
    location: 'Reñaca, Viña del Mar',
    year: 'Habilitación',
    status: 'Construido',
    client: 'Oficinas B&B',
    area: 'Habilitación corporativa',
    summary:
      'Espacio de trabajo ejecutivo en Reñaca diseñado con maderas cálidas, divisiones acristaladas y equipamiento a medida.',
    description: [
      'Las oficinas B&B integran estaciones de trabajo, sala de reuniones y recepción en un programa compacto y luminoso.',
      'La selección material privilegia la calidez visual sin perder rigor corporativo.',
    ],
    coverImage: getCover('habilitacion-oficinas-corporativas-b-b'),
    gallery: getGallery('habilitacion-oficinas-corporativas-b-b'),
  },
  {
    slug: 'habilitacion-sucursal-prime-santander-titanium',
    order: 27,
    featured: false,
    title: 'Sucursal Prime Santander — Titanium',
    category: 'interiorismo',
    categoryLabel: 'Interiorismo',
    location: 'Las Condes, Santiago',
    year: 'Habilitación',
    status: 'Construido',
    client: 'Banco Santander',
    area: 'Sucursal banca privada',
    summary:
      'Sucursal de atención preferente ubicada en Torre Titanium La Portada, enfocada en privacidad acústica y materiales de alto estándar.',
    description: [
      'Diseñada en el distrito financiero de Las Condes, esta sucursal Prime traduce el estándar de banca privada en salones discretos y confortables.',
      'Se cuidó especialmente el control acústico entre privados de atención y las zonas de espera.',
    ],
    coverImage: getCover('habilitacion-sucursal-prime-santander-titanium'),
    gallery: getGallery('habilitacion-sucursal-prime-santander-titanium'),
  },
  {
    slug: 'habilitacion-sucursal-ing-apoquindo',
    order: 28,
    featured: false,
    title: 'Habilitación Sucursal ING Apoquindo',
    category: 'interiorismo',
    categoryLabel: 'Interiorismo',
    location: 'Las Condes, Santiago',
    year: 'Habilitación',
    status: 'Construido',
    client: 'ING Chile',
    area: 'Sucursal comercial',
    summary:
      'Habilitación de sucursal financiera en Avenida Apoquindo con módulos de atención ágiles y clara identidad espacial.',
    description: [
      'El proyecto organiza el flujo de clientes desde el acceso en Avenida Apoquindo hacia los módulos de asesoría financiera.',
      'La iluminación y el mobiliario diseñado a medida definen un ambiente limpio y funcional.',
    ],
    coverImage: getCover('habilitacion-sucursal-ing-apoquindo'),
    gallery: getGallery('habilitacion-sucursal-ing-apoquindo'),
  },
  {
    slug: 'hall-acceso-edificio-minvest',
    order: 13,
    featured: false,
    title: 'Hall Acceso Edificio MINVEST',
    category: 'interiorismo',
    categoryLabel: 'Interiorismo',
    location: 'Las Condes, Santiago',
    year: '2013',
    status: 'Construido',
    client: 'Grupo Gildemeister',
    area: 'Hall corporativo',
    summary:
      'Vestíbulo principal de gran escala con revestimientos pétreos, luminarias lineales y control de acceso integrado a la arquitectura.',
    description: [
      'El hall de acceso del Edificio Corporativo MINVEST establece el tono institucional del inmueble desde el primer paso.',
      'El diálogo entre piedra natural, vidrio y acero inoxidable refuerza la sobriedad del edificio.',
    ],
    coverImage: getCover('hall-acceso-edificio-minvest'),
    gallery: getGallery('hall-acceso-edificio-minvest'),
  },
  {
    slug: 'habilitacion-sala-de-reuniones-anglo-american',
    order: 29,
    featured: false,
    title: 'Sala de Reuniones Anglo American',
    category: 'interiorismo',
    categoryLabel: 'Interiorismo',
    location: 'Santiago',
    year: 'Habilitación',
    status: 'Construido',
    client: 'Anglo American',
    area: 'Sala de directorio',
    summary:
      'Diseño interior de sala de directorio ejecutiva con integración audiovisual invisible, acústica controlada y mesa monumental.',
    description: [
      'Habilitación de sala de reuniones de alta dirección para Anglo American, integrando tecnología de videoconferencia y control lumínico en un envolvente arquitectónico sobrio.',
    ],
    coverImage: getCover('habilitacion-sala-de-reuniones-anglo-american'),
    gallery: getGallery('habilitacion-sala-de-reuniones-anglo-american'),
  },
  {
    slug: 'ikea-open-kennedy',
    order: 30,
    featured: false,
    title: 'IKEA Open Kennedy',
    category: 'tiendas-retail',
    categoryLabel: 'Tiendas y Retail',
    location: 'Las Condes, Santiago',
    year: '2023',
    status: 'Construido',
    client: 'IKEA',
    area: '15.300 m² aprox.',
    summary:
      'En IKEA Open Kennedy, una lucarna ilumina el espacio de doble altura que conecta los niveles de la tienda.',
    description: [
      'Las escaleras mecánicas y la escalera de peldaños de madera comparten este espacio. En el comedor, las lámparas suspendidas acercan la luz a las mesas bajo la estructura de cubierta a la vista.',
    ],
    coverImage: getCover('ikea-open-kennedy'),
    gallery: getGallery('ikea-open-kennedy'),
  },
  {
    slug: 'tiendas-sodimac',
    order: 31,
    featured: false,
    title: 'Tiendas Sodimac',
    category: 'tiendas-retail',
    categoryLabel: 'Tiendas y Retail',
    location: 'Chile',
    year: '',
    status: '',
    client: 'Sodimac Homecenter',
    area: '',
    summary:
      'Desde Alto Hospicio hasta Coyhaique, el trabajo para Sodimac reúne 20 tiendas de hogar y 10 habilitaciones de locales.',
    description: [
      'Las vistas aéreas muestran cómo cambia la relación entre la sala de ventas, los accesos y los estacionamientos según la forma de cada terreno.',
    ],
    storeGroups: [
      {
        label: 'Tiendas hogar',
        locations: [
          'Alto Hospicio', 'Calama', 'Concepción', 'Copiapó', 'Coyhaique',
          'El Bosque', 'Gran Avenida', 'Angol', 'Antofagasta', 'Las Condes',
          'Ñuñoa', 'Puerto Montt', 'Quilicura', 'Quilín', 'Huechuraba',
          'Fontova', 'Osorno', 'Temuco', 'Talca', 'Valdivia',
        ],
      },
      {
        label: 'Habilitaciones de tiendas',
        locations: [
          'Villarrica', 'Los Pablos', 'Megacenter', 'Paseo Estación', 'Puerto Montt 2',
          'Rancagua', 'Talcahuano', 'Chicureo', 'Valparaíso', 'Los Dominicos',
        ],
      },
    ],
    coverImage: getCover('tiendas-sodimac'),
    gallery: getGallery('tiendas-sodimac'),
  },
  {
    slug: 'edificio-terrazas-de-cochoa',
    order: 32,
    featured: false,
    title: 'Edificio Terrazas de Cochoa',
    category: 'viviendas',
    categoryLabel: 'Viviendas',
    location: 'Viña del Mar',
    year: '2015',
    status: 'Construido',
    client: 'Inmobiliaria Numancia',
    area: '24.000 m² aprox.',
    summary:
      'En Cochoa, las terrazas escalonadas dibujan el perfil del edificio sobre la ladera.',
    description: [
      'Los primeros pisos forman una base continua frente a la calle. Más arriba, cada nivel retrocede y deja espacio para terrazas con jardineras y pérgolas blancas.',
    ],
    coverImage: getCover('edificio-terrazas-de-cochoa'),
    gallery: getGallery('edificio-terrazas-de-cochoa'),
  },
  {
    slug: 'edificio-arboleda',
    order: 33,
    featured: false,
    title: 'Edificio Arboleda',
    category: 'viviendas',
    categoryLabel: 'Viviendas',
    location: 'Viña del Mar',
    year: '2025',
    status: 'En construcción',
    client: 'Bezanilla Inmobiliaria',
    area: '15.000 m² aprox.',
    summary:
      'Los balcones de Arboleda envuelven las esquinas de este edificio residencial de Viña del Mar.',
    description: [
      'Los bordes curvos de las losas se prolongan a lo largo de la fachada. Entre los balcones, franjas verticales de luz recorren el edificio hasta las cubiertas del último piso.',
    ],
    coverImage: getCover('edificio-arboleda'),
    gallery: getGallery('edificio-arboleda'),
  },
  {
    slug: 'casa-angulo-i',
    order: 34,
    featured: false,
    title: 'Casa Angulo I',
    category: 'casas',
    categoryLabel: 'Casas',
    location: 'Hacienda Chicureo',
    year: '2011',
    status: 'Construida',
    client: 'Daniel Angulo',
    clientLabel: 'Propietario',
    area: '',
    summary:
      'Una terraza cubierta une los recintos de la casa con el jardín y la piscina en Hacienda Chicureo.',
    description: [
      'El alero recorre la fachada sobre ventanales de piso a cielo. Una serie de celosías verticales filtra la luz en un tramo de la terraza.',
    ],
    coverImage: getCover('casa-angulo-i'),
    gallery: getGallery('casa-angulo-i'),
  },
  {
    slug: 'casa-angulo-ii',
    order: 35,
    featured: false,
    title: 'Casa Angulo II',
    category: 'casas',
    categoryLabel: 'Casas',
    location: 'Hacienda Chicureo',
    year: '',
    status: 'En proyecto (2025)',
    client: 'Daniel Angulo',
    clientLabel: 'Propietario',
    area: '',
    summary:
      'La segunda casa en Hacienda Chicureo se escalona sobre un terreno en pendiente.',
    description: [
      'Los niveles superiores se proyectan sobre la ladera. Muros y losas enmarcan terrazas profundas frente a los recintos interiores.',
    ],
    coverImage: getCover('casa-angulo-ii'),
    gallery: getGallery('casa-angulo-ii'),
  },
  {
    slug: 'casa-mirador-del-lago',
    order: 36,
    featured: false,
    title: 'Casa Mirador del Lago',
    category: 'casas',
    categoryLabel: 'Casas',
    location: 'Pucón',
    year: '',
    status: 'En construcción (2025)',
    client: 'Julio Panez',
    clientLabel: 'Propietario',
    area: '',
    summary:
      'En Pucón, la Casa Mirador del Lago se organiza en varios volúmenes escalonados que siguen la pendiente del terreno.',
    description: [
      'Una escalera exterior atraviesa el jardín y conecta el acceso con las terrazas. Las pasarelas de madera rodean los árboles y enlazan los distintos niveles de la casa.',
    ],
    coverImage: getCover('casa-mirador-del-lago'),
    gallery: getGallery('casa-mirador-del-lago'),
  },
  {
    slug: 'casa-rinimapu',
    order: 37,
    featured: false,
    title: 'Casa Riñimapu',
    category: 'casas',
    categoryLabel: 'Casas',
    location: 'Panguipulli',
    year: '',
    status: 'En construcción (2025)',
    client: 'Privado',
    area: '',
    summary:
      'En Panguipulli, una sucesión de apoyos en V sostiene la casa sobre la pendiente.',
    description: [
      'El volumen principal se extiende en horizontal frente a la pradera. Un cuerpo rojo sobresale de la cubierta y marca el centro de la fachada vidriada.',
    ],
    coverImage: getCover('casa-rinimapu'),
    gallery: getGallery('casa-rinimapu'),
  },
  {
    slug: 'talleres-bss-primaria',
    order: 38,
    featured: false,
    title: 'Talleres y Oficinas BSS Primaria',
    category: 'industria-logistica',
    categoryLabel: 'Industria y Logística',
    location: 'Quilicura, Santiago',
    year: '',
    status: 'En construcción (2025)',
    client: 'BSS Primaria',
    area: '',
    summary:
      'En Quilicura, una fachada de celosías verticales se extiende frente a la nave de los talleres de BSS Primaria.',
    description: [
      'Un marco amarillo delimita la celosía sobre el revestimiento oscuro. El mismo color señala los accesos en los extremos del edificio.',
    ],
    coverImage: getCover('talleres-bss-primaria'),
    gallery: getGallery('talleres-bss-primaria'),
  },
  {
    slug: 'talleres-d-layout',
    order: 39,
    featured: false,
    title: 'Talleres y Oficinas D-Layout',
    category: 'industria-logistica',
    categoryLabel: 'Industria y Logística',
    location: 'Lampa, Santiago',
    year: '2024',
    status: 'Construido',
    client: 'D-Layout SpA',
    area: '',
    summary:
      'Un ventanal de doble altura deja ver la escalera interior desde el acceso a las oficinas de D-Layout en Lampa.',
    description: [
      'El revestimiento oscuro de los talleres enmarca el frente vidriado. Una marquesina marca la entrada al término del sendero peatonal.',
    ],
    coverImage: getCover('talleres-d-layout'),
    gallery: getGallery('talleres-d-layout'),
  },
  {
    slug: 'bodega-robotizada-lo-espejo',
    order: 40,
    featured: false,
    title: 'Bodega Robotizada CD Lo Espejo',
    category: 'industria-logistica',
    categoryLabel: 'Industria y Logística',
    location: 'Cerrillos, Santiago',
    year: '',
    status: 'Construida',
    client: 'Sodimac S.A.',
    area: '24.226 m²',
    summary:
      'La bodega robotizada del Centro de Distribución Lo Espejo de Sodimac ocupa 24.226 m² en Cerrillos.',
    description: [
      'En el interior de la nave, pasillos longitudinales recorren las estructuras metálicas que sostienen varios niveles de trabajo. La instalación incorpora brazos robóticos.',
    ],
    coverImage: getCover('bodega-robotizada-lo-espejo'),
    gallery: getGallery('bodega-robotizada-lo-espejo'),
  },
  {
    slug: 'diseno-piloto-edificio-arboleda',
    order: 41,
    featured: false,
    title: 'Diseño piloto Edificio Arboleda',
    category: 'interiorismo',
    categoryLabel: 'Interiorismo',
    location: 'Viña del Mar',
    year: '2026',
    status: 'Propuesta',
    client: 'Inmobiliaria Bezanilla',
    area: '',
    summary:
      'En el departamento piloto del piso 15 del Edificio Arboleda, el estar y el comedor se abren a una terraza de borde curvo.',
    description: [
      'La luz indirecta enmarca el muro del recibidor y destaca las vetas horizontales que se repiten en el estar. En la cocina, una repisa negra suspendida sobre la isla deja libre la vista hacia el comedor.',
    ],
    coverImage: getCover('diseno-piloto-edificio-arboleda'),
    gallery: getGallery('diseno-piloto-edificio-arboleda'),
  },
];

/**
 * Obras presentes en el indice historico del estudio pendientes de carga fotografica.
 */
export const archiveProjects: ArchiveProjectItem[] = [
  {
    title: 'Edificio Corporativo ADESSA TOTTUS',
    categoryLabel: 'Oficinas',
    client: 'Falabella Inmobiliaria',
    note: 'Registro en archivo — fotografías por incorporar',
  },
  {
    title: 'Centro Comercial San Fernando',
    categoryLabel: 'Centros Comerciales',
    client: 'Inmobiliaria Riachuelo',
    note: 'Registro en archivo — fotografías por incorporar',
  },
  {
    title: 'Centro Comercial Calama',
    categoryLabel: 'Centros Comerciales',
    client: 'Falabella Inmobiliaria',
    note: 'Registro en archivo — fotografías por incorporar',
  },
  {
    title: 'Centro Comercial Shopping La Dehesa',
    categoryLabel: 'Centros Comerciales',
    client: 'Walmart Chile',
    note: 'Registro en archivo — fotografías por incorporar',
  },
  {
    title: 'Edificio Vista Parque',
    categoryLabel: 'Viviendas',
    client: 'Bezanilla Inmobiliaria',
    note: 'Registro en archivo — fotografías por incorporar',
  },
  {
    title: 'Edificio Parque Norte',
    categoryLabel: 'Viviendas',
    client: 'Inmobiliaria Ardac',
    note: 'Registro en archivo — fotografías por incorporar',
  },
  {
    title: 'Edificio Calafquén',
    categoryLabel: 'Viviendas',
    client: 'Bezanilla Inmobiliaria',
    note: 'Registro en archivo — fotografías por incorporar',
  },
  {
    title: 'Centro de Alta Complejidad',
    categoryLabel: 'Salud',
    client: 'Pontificia Universidad Católica de Chile',
    note: 'Registro en archivo — fotografías por incorporar',
  },
];

function getSortableYear(year: string): number {
  const parsed = Number.parseInt(year, 10);
  return Number.isNaN(parsed) ? -1 : parsed;
}

export function getSortedProjects(): Project[] {
  return [...projects].sort((a, b) => {
    const yearDiff = getSortableYear(b.year) - getSortableYear(a.year);
    return yearDiff !== 0 ? yearDiff : a.order - b.order;
  });
}

export function getFeaturedProjects(): Project[] {
  return projects
    .filter((p) => p.featured)
    .sort((a, b) => {
      const yearDiff = getSortableYear(b.year) - getSortableYear(a.year);
      if (yearDiff !== 0) return yearDiff;
      return (a.featuredOrder ?? 999) - (b.featuredOrder ?? 999);
    });
}

export function getProjectsByCategory(category: 'all' | ProjectCategory): Project[] {
  const sorted = getSortedProjects();
  if (category === 'all') return sorted;
  return sorted.filter((p) => p.category === category);
}

export function getProjectBySlug(slug: string | undefined): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(project: Project) {
  const category = getProjectsByCategory(project.category);
  const index = category.findIndex((item) => item.slug === project.slug);
  if (index < 0) return [];

  // En los extremos, tomar los dos vecinos disponibles del mismo lado.
  const start = Math.max(0, Math.min(index - 1, category.length - 3));
  return category.slice(start, start + 3)
    .map((item, i) => ({ project: item, offset: start + i - index }))
    .filter(({ offset }) => offset !== 0);
}
