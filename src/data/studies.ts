import studiesMedia from './studiesMedia.json';
import { assetUrl } from '../utils/assetUrl';

export interface StudyMediaItem {
  src: string;
  width: number;
  height: number;
}

export interface StudyNarrativeBeat {
  id: string;
  code: string;
  stageLabel: string;
  title: string;
  body: string;
  tag?: string;
  image: StudyMediaItem;
  alt: string;
}

export interface StudyKpi {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface StudyProgramItem {
  label: string;
  area: string;
  share: number;
  detail: string;
}

export interface StudyNormativeRow {
  parameter: string;
  permitted: string;
  projected: string;
}

export interface StudyParkingRow {
  label: string;
  value: string;
  note: string;
}

export interface StudyPlanTab {
  id: string;
  label: string;
  title: string;
  description: string;
  image: StudyMediaItem;
  alt: string;
}

export interface StudyBeforeAfterPair {
  id: string;
  index: string;
  title: string;
  description: string;
  beforeImage: StudyMediaItem;
  afterImage: StudyMediaItem;
  beforeLabel: string;
  afterLabel: string;
}

export interface StudyGalleryItem {
  id: string;
  title: string;
  caption: string;
  image: StudyMediaItem;
  wide?: boolean;
}

export interface UrbanStudy {
  slug: string;
  eyebrow: string;
  formatLabel: string;
  title: string;
  subtitle: string;
  location: string;
  shortLocation: string;
  year: string;
  zone: string;
  summary: string;
  coverImage: StudyMediaItem;
  heroTelemetry: {
    leftTop: string;
    leftBottom: string;
    centerTop: string;
    centerBottom: string;
    rightTop: string;
    rightBottom: string;
  };
  cardMetrics: { value: string; label: string }[];
  territory: {
    eyebrow: string;
    heading: string;
    lead: string;
    beats: StudyNarrativeBeat[];
  };
  stages: {
    eyebrow: string;
    heading: string;
    lead: string;
    beats: StudyNarrativeBeat[];
  };
  metrics: {
    eyebrow: string;
    heading: string;
    lead: string;
    note: string;
    kpis: StudyKpi[];
    program: StudyProgramItem[];
    normative: StudyNormativeRow[];
    parking: StudyParkingRow[];
  };
  phase2: {
    eyebrow: string;
    heading: string;
    lead: string;
    plans: StudyPlanTab[];
    pairsEyebrow: string;
    pairsHeading: string;
    pairsLead: string;
    pairs: StudyBeforeAfterPair[];
  };
  gallery: {
    eyebrow: string;
    heading: string;
    items: StudyGalleryItem[];
  };
}

type SuperGreenKeys = keyof (typeof studiesMedia)['centro-urbano-super-green'];
const sgRaw = studiesMedia['centro-urbano-super-green'];

function sg(key: SuperGreenKeys): StudyMediaItem {
  const item = sgRaw[key];
  return {
    src: assetUrl(item.src),
    width: item.width,
    height: item.height,
  };
}

export const studies: UrbanStudy[] = [
  {
    slug: 'centro-urbano-super-green',
    eyebrow: 'Estudio Urbano · Masterplan · Fase 1 & 2',
    formatLabel: 'Recorrido interactivo · Fase 1 & 2',
    title: 'Centro Urbano Súper Green',
    subtitle: 'Distrito de Innovación · Loteo Foresta de Reñaca',
    location: 'Av. La Foresta de Reñaca y Los Médanos, Viña del Mar',
    shortLocation: 'Reñaca · Viña del Mar',
    year: '2026',
    zone: 'Zona V4 P.R.C. · Uso Mixto',
    summary:
      'Desarrollo de uso mixto de 84.200 m² proyectados sobre un macro lote de 38.700 m² frente al Parque Gastón Hamel. Articula un zócalo comercial orgánico de 300 m, viviendas escalonadas, torres residenciales, oficinas y hoteles bajo una estrategia de baja ocupación de suelo.',
    coverImage: sg('hero-aerea'),
    heroTelemetry: {
      leftTop: '38.700 M² MACRO LOTE',
      leftBottom: '84.200 M² PROYECTADOS',
      centerTop: 'ZONA V4 P.R.C. · USO MIXTO',
      centerBottom: 'FORESTA DE REÑACA · VIÑA DEL MAR',
      rightTop: 'FASE 1 + FASE 2',
      rightBottom: 'SCROLL ↓',
    },
    cardMetrics: [
      { value: '38.700 m²', label: 'Superficie de terreno' },
      { value: '84.200 m²', label: 'Total proyectado' },
      { value: '4 etapas', label: 'Desarrollo progresivo' },
      { value: 'Zona V4', label: 'P.R.C. · Uso mixto' },
    ],
    territory: {
      eyebrow: '01 · Territorio e Idea',
      heading: 'Un frente urbano abierto al parque y al borde costero',
      lead: 'El estudio parte de la continuidad ecológica del Parque Gastón Hamel en el eje de Av. Bosques de Montemar, integrando comercio, vivienda y trabajo con baja ocupación predial.',
      beats: [
        {
          id: 'ubicacion',
          code: '01',
          stageLabel: 'Ubicación',
          title: 'Inserción en el corredor costero de Reñaca',
          body: 'El macro lote se sitúa entre Av. La Foresta de Reñaca y Los Médanos, en directa conectividad con Av. Edmundo Eluchans, Av. Gastón Hamel Nieto y el borde de Av. Borgoño.',
          tag: 'Escala ciudad',
          image: sg('diag-ubicacion'),
          alt: 'Mapa aéreo de ubicación de Centro Urbano Súper Green en Reñaca',
        },
        {
          id: 'emplazamiento',
          code: '02',
          stageLabel: 'Emplazamiento',
          title: 'Subdivisión inscrita de 38.700 m² frente al parque',
          body: 'El polígono agrupa los lotes G2 a G6 y G27 a G30 (23.400 m²) junto con G7 a G11 y G23 a G26 (15.300 m²), enfrentando en toda su longitud el área verde consolidada.',
          tag: 'Macro lote',
          image: sg('diag-emplazamiento'),
          alt: 'Plano de emplazamiento y subdivisión del macro lote frente al parque',
        },
        {
          id: 'zonificacion',
          code: '03',
          stageLabel: 'Zonificación',
          title: 'Tres bandas programáticas de escala progresiva',
          body: 'Sobre el mismo trazado se ordenan tres franjas claras: distrito comercial hacia el parque, viviendas de escala media y oficinas en la banda intermedia, y edificación de escala mayor al interior.',
          tag: 'Uso mixto',
          image: sg('diag-zonificacion'),
          alt: 'Plano de zonificación en tres bandas: comercial, escala media y escala mayor',
        },
        {
          id: 'partido',
          code: '04',
          stageLabel: 'Partido',
          title: 'Pulmones verdes y recorridos peatonales transversales',
          body: 'El croquis inicial establece la regla del conjunto: una cubierta orgánica continua bordea el espejo de agua mientras pasarelas peatonales y patios arborizados perforan la manzana de sur a norte.',
          tag: 'Croquis de idea',
          image: sg('partido-acuarela'),
          alt: 'Croquis en acuarela del partido general y relación con el parque',
        },
      ],
    },
    stages: {
      eyebrow: '02 · Estrategia por Etapas',
      heading: 'Cómo se ensambla el masterplan sobre el mismo terreno',
      lead: 'Las ocho axonométricas comparten un mismo encuadre para mostrar cómo cada etapa se acopla a la anterior, cerrando con el corte de gradiente de alturas.',
      beats: [
        {
          id: 'etapa-1a',
          code: '01A',
          stageLabel: 'Etapa 1',
          title: 'Primera etapa comercial: despiece en tres planos',
          body: 'El extremo poniente del zócalo comercial se estructura en primer nivel transparente, segundo nivel con galerías y una cubierta orgánica perforada por óculos de luz natural.',
          tag: 'Despiece',
          image: sg('etapa-1a-explotada'),
          alt: 'Axonométrica explotada de la primera etapa del área comercial',
        },
        {
          id: 'etapa-1b',
          code: '01B',
          stageLabel: 'Etapa 1',
          title: 'Relación visual y peatonal inmediata con el parque',
          body: 'Al ensamblarse, la primera etapa extiende sus terrazas y puentes sobre el espejo de agua hacia los senderos de Av. Bosques de Montemar, activando el frente verde desde el inicio.',
          tag: 'Ensamble',
          image: sg('etapa-1b-ensamblada'),
          alt: 'Axonométrica ensamblada de la primera etapa comercial junto al parque',
        },
        {
          id: 'etapa-2a',
          code: '02A',
          stageLabel: 'Etapa 2',
          title: 'Segunda etapa comercial: continuidad del borde orgánico',
          body: 'La mitad oriente replica el sistema estructural ligero de losas curvas y vacíos circulares, permitiendo un crecimiento modular sin interrumpir la operación de la primera etapa.',
          tag: 'Despiece',
          image: sg('etapa-2a-explotada'),
          alt: 'Axonométrica explotada de la segunda etapa del área comercial',
        },
        {
          id: 'etapa-2b',
          code: '02B',
          stageLabel: 'Etapa 2',
          title: 'Un paseo semiabierto de aproximadamente 300 metros',
          body: 'Con ambas etapas integradas, el zócalo comercial consolida un frente de 300 m que mezcla comercio, gastronomía, cultura y servicios junto al espejo de agua.',
          tag: 'Ensamble',
          image: sg('etapa-2b-ensamblada'),
          alt: 'Axonométrica ensamblada del zócalo comercial completo frente al parque',
        },
        {
          id: 'etapa-3a',
          code: '03A',
          stageLabel: 'Etapa 3',
          title: 'Viviendas de escala media y edificio de oficinas',
          body: 'Detrás del zócalo comercial emergen los seis bloques residenciales escalonados de mediana altura (8–10 pisos según evolución de cabida) rematados en la esquina por una torre cilíndrica de oficinas.',
          tag: 'Despiece',
          image: sg('etapa-3a-explotada'),
          alt: 'Axonométrica explotada de la tercera etapa: viviendas de escala media y oficinas',
        },
        {
          id: 'etapa-3b',
          code: '03B',
          stageLabel: 'Etapa 3',
          title: 'Pasajes peatonales y circulación vehicular segregada',
          body: 'La calle interior ordena el flujo vehicular en paralelo al parque, mientras los ejes peatonales atraviesan entre los volúmenes escalonados para abrir vistas hacia el área verde.',
          tag: 'Ensamble',
          image: sg('etapa-3b-ensamblada'),
          alt: 'Axonométrica ensamblada de la tercera etapa mostrando circulaciones',
        },
        {
          id: 'etapa-4a',
          code: '04A',
          stageLabel: 'Etapa 4',
          title: 'Viviendas de 15 pisos y segundo remate en esquina',
          body: 'La banda posterior completa el conjunto con cinco edificios residenciales de 15 pisos y un segundo hito vertical en esquina que enmarca el eje de Los Médanos.',
          tag: 'Despiece',
          image: sg('etapa-4a-explotada'),
          alt: 'Axonométrica explotada de la cuarta etapa: viviendas de 15 pisos y oficinas',
        },
        {
          id: 'etapa-4b',
          code: '04B',
          stageLabel: 'Etapa 4',
          title: 'Conjunto consolidado y porosidad transversal',
          body: 'Las cinco torres quedan separadas por corredores verdes que resguardan el asoleamiento, la ventilación cruzada y la continuidad visual entre la ciudad interior y el parque.',
          tag: 'Masterplan',
          image: sg('etapa-4b-ensamblada'),
          alt: 'Axonométrica ensamblada completa del masterplan Centro Urbano Súper Green',
        },
        {
          id: 'corte',
          code: '05',
          stageLabel: 'Corte',
          title: 'Gradiente de alturas hacia el paisaje del parque',
          body: 'La sección esquemática sintetiza la estrategia volumétrica: la mayor densidad se retira al fondo y las alturas descienden progresivamente hasta el centro comercial y el espejo de agua.',
          tag: 'Sección',
          image: sg('corte-esquematico'),
          alt: 'Corte esquemático mostrando el gradiente de alturas desde las torres al parque',
        },
      ],
    },
    metrics: {
      eyebrow: '03 · Cifras y Normativa',
      heading: 'Balance de superficies y cumplimiento Zona V4 P.R.C.',
      lead: 'El estudio demuestra cómo un programa mixto de alta densidad puede resolverse liberando cerca del 76 % de la superficie de suelo para parque, agua y espacio público.',
      note: 'Nota de cabida: los diagramas axonométricos de Fase 1 señalan viviendas escalonadas de 8 pisos; el cuadro consolidado de superficies proyecta 6 edificios de 10 pisos (3.700 m² c/u) y 5 de 15 pisos (5.500 m² c/u).',
      kpis: [
        {
          value: 38700,
          suffix: ' m²',
          label: 'Macro lote',
          detail: '23.400 m² + 15.300 m² inscritos en C.B.R.',
        },
        {
          value: 84200,
          suffix: ' m²',
          label: 'Superficie proyectada',
          detail: 'Máximo permitido PRC: 100.620 m²',
        },
        {
          value: 24,
          suffix: '%',
          label: 'Ocupación de suelo',
          detail: '9.400 m² ocupados · ~76 % suelo libre',
        },
        {
          value: 1646,
          suffix: '',
          label: 'Estacionamientos',
          detail: 'Hasta 548 reemplazables por bicicletas',
        },
      ],
      program: [
        {
          label: 'Viviendas',
          area: '49.700 m²',
          share: 59.0,
          detail: '11 edificios (6 de 10 pisos + 5 de 15 pisos · 496 unidades)',
        },
        {
          label: 'Centro Comercial',
          area: '18.000 m²',
          share: 21.4,
          detail: '2 niveles + cubierta-terraza transitable frente al parque',
        },
        {
          label: 'Hoteles',
          area: '11.000 m²',
          share: 13.1,
          detail: '2 edificios de 15 pisos (lotes G3 y G24 · 5.500 m² c/u)',
        },
        {
          label: 'Oficinas',
          area: '5.500 m²',
          share: 6.5,
          detail: '1 edificio corporativo de 15 pisos (lote G11)',
        },
      ],
      normative: [
        {
          parameter: 'Usos permitidos (Zona V4)',
          permitted: 'Residencial · Equipamiento · Áreas verdes',
          projected: 'Mixto (Vivienda, Hotel, Comercio, Oficinas)',
        },
        {
          parameter: 'Coeficiente ocupación suelo',
          permitted: '0,25 (9.675,00 m²)',
          projected: '0,24 (9.400,00 m²)',
        },
        {
          parameter: 'Coeficiente constructibilidad',
          permitted: '2,60 (100.620,00 m²)',
          projected: '2,18 (84.200,00 m²)',
        },
        {
          parameter: 'Altura y rasante (Art. 2.6.13 OGUC)',
          permitted: 'Rasante 70° · Sistema aislado',
          projected: 'Rasante 70° · Sistema aislado',
        },
        {
          parameter: 'Antejardín y distanciamiento',
          permitted: '6,00 m · Dist. según OGUC',
          projected: '6,00 m · Dist. según OGUC',
        },
      ],
      parking: [
        {
          label: 'Comercio',
          value: '900 est.',
          note: '1 cada 20 m² construidos',
        },
        {
          label: 'Viviendas',
          value: '589 est.',
          note: '496 unidades por tramos m²',
        },
        {
          label: 'Oficinas',
          value: '157 est.',
          note: '1 cada 35 m² construidos',
        },
        {
          label: 'Accesibilidad universal',
          value: '16 est.',
          note: 'Art. 2.4.2 OGUC (incluidos en total)',
        },
      ],
    },
    phase2: {
      eyebrow: '04 · Fase 2 · Anteproyecto Comercial',
      heading: 'De la geometría pura al espacio habitado',
      lead: 'La segunda fase profundiza en los 18.000 m² del centro comercial: plantas de operación, cubiertas transitables y cinco encuadres comparativos que contrastan el modelo arquitectónico con su atmósfera final.',
      plans: [
        {
          id: 'niveles-0-1',
          label: 'Subterráneo + 1.º Nivel',
          title: 'Subterráneo y planta de primer nivel',
          description:
            'El subterráneo resuelve la operación vehicular y los núcleos verticales de acceso. En primer nivel, los pabellones curvos se abren al espejo de agua y a los puentes peatonales que conectan directamente con el parque.',
          image: sg('planta-niveles-0-1'),
          alt: 'Planta de subterráneo y primer nivel del centro comercial',
        },
        {
          id: 'niveles-2-3',
          label: '2.º Nivel + Cubierta',
          title: 'Segundo nivel y cubierta-terraza transitable',
          description:
            'El segundo piso articula locales y terrazas perimetrales bajo una losa continua de hormigón y madera. La cubierta se transforma en un tercer nivel público ajardinado perforado por óculos cenitales.',
          image: sg('planta-niveles-2-3'),
          alt: 'Planta de segundo nivel y cubierta terraza transitable',
        },
        {
          id: 'insercion-aerea',
          label: 'Inserción Aérea',
          title: 'Fotomontaje sobre el Parque Gastón Hamel',
          description:
            'Vista aérea del frente comercial de 300 metros integrado al arbolado existente del parque, con la secuencia de volúmenes residenciales y de equipamiento dispuestos en segunda línea.',
          image: sg('hero-aerea'),
          alt: 'Vista aérea del centro comercial insertado frente al Parque Gastón Hamel',
        },
      ],
      pairsEyebrow: 'Comparador interactivo',
      pairsHeading: 'Misma cámara, dos momentos del proyecto',
      pairsLead:
        'Al desplazarte, el modelo arquitectónico revela el espacio habitado con vegetación, agua y actividad comercial. También puedes arrastrar el divisor manualmente en cada vista.',
      pairs: [
        {
          id: 'par-01',
          index: '01',
          title: 'Acceso de calle y escalinata pública',
          description:
            'Una escalinata exterior conecta la vereda con las galerías superiores, convirtiendo el borde urbano en un pórtico abierto de encuentro.',
          beforeImage: sg('par-01-modelo'),
          afterImage: sg('par-01-habitado'),
          beforeLabel: 'Modelo arquitectónico',
          afterLabel: 'Espacio habitado',
        },
        {
          id: 'par-02',
          index: '02',
          title: 'Sendero desde el parque hacia las galerías',
          description:
            'La topografía arborizada y los senderos de maicillo conducen suavemente al visitante desde el área verde hacia las vitrinas cubiertas.',
          beforeImage: sg('par-02-modelo'),
          afterImage: sg('par-02-habitado'),
          beforeLabel: 'Modelo arquitectónico',
          afterLabel: 'Espacio habitado',
        },
        {
          id: 'par-03',
          index: '03',
          title: 'Puente peatonal sobre el espejo de agua',
          description:
            'Pasarelas de madera cruzan el espejo de agua y vinculan las terrazas gastronómicas con el parque, destacando las circulaciones mecánicas vidriadas.',
          beforeImage: sg('par-03-modelo'),
          afterImage: sg('par-03-habitado'),
          beforeLabel: 'Modelo arquitectónico',
          afterLabel: 'Espacio habitado',
        },
        {
          id: 'par-04',
          index: '04',
          title: 'Galería interior bajo cielo de madera y óculo',
          description:
            'Las perforaciones circulares de la losa introducen luz cenital y enmarcan el segundo nivel, manteniendo una lectura serena entre columnas esbeltas.',
          beforeImage: sg('par-04-modelo'),
          afterImage: sg('par-04-habitado'),
          beforeLabel: 'Modelo arquitectónico',
          afterLabel: 'Espacio habitado',
        },
        {
          id: 'par-05',
          index: '05',
          title: 'Recorrido curvo y pabellones transparentes',
          description:
            'Los volúmenes cilíndricos de vidrio se desprenden bajo la cubierta continua, multiplicando los frentes comerciales y las vistas cruzadas hacia el parque.',
          beforeImage: sg('par-05-modelo'),
          afterImage: sg('par-05-habitado'),
          beforeLabel: 'Modelo arquitectónico',
          afterLabel: 'Espacio habitado',
        },
      ],
    },
    gallery: {
      eyebrow: '05 · Atmósfera del Masterplan',
      heading: 'Selección visual del conjunto',
      items: [
        {
          id: 'r1',
          title: 'Vista cenital del masterplan',
          caption: 'Relación entre la cubierta orgánica, las bandas habitacionales y el parque consolidado.',
          image: sg('galeria-r1-cenital'),
          wide: true,
        },
        {
          id: 'r4',
          title: 'Pasarelas y óculos sobre el agua',
          caption: 'Doble losa curva en madera y acero negro abriendo claros de cielo frente a los pabellones.',
          image: sg('galeria-r4-pasarela'),
        },
        {
          id: 'r5',
          title: 'Puentes y terrazas vegetadas',
          caption: 'Borde húmedo con vegetación palustre que suaviza la transición entre arquitectura y parque.',
          image: sg('galeria-r5-puentes'),
        },
        {
          id: 'r7',
          title: 'Gran óculo hacia el arbolado',
          caption: 'La cubierta opera como un umbral sombreado que prolonga el paisaje bajo techo.',
          image: sg('galeria-r7-oculo'),
        },
        {
          id: 'r8',
          title: 'Galería exterior cubierta',
          caption: 'Pabellones facetados y transparentes resguardados bajo la techumbre continua.',
          image: sg('galeria-r8-galeria'),
        },
        {
          id: 'r9',
          title: 'Luces y sombras bajo cubierta',
          caption: 'El ritmo de perforaciones recrea la luz filtrada de un bosque sobre los recorridos.',
          image: sg('galeria-r9-luces'),
          wide: true,
        },
        {
          id: 'r10',
          title: 'Frente de agua y reflejos',
          caption: 'Piel vidriada curva que duplica la presencia del parque sobre el espejo de agua.',
          image: sg('galeria-r10-agua'),
        },
        {
          id: 'r11',
          title: 'Cubierta orgánica y torre corporativa',
          caption: 'Articulación entre la escala horizontal comercial y el remate vertical de oficinas.',
          image: sg('galeria-r11-cubierta'),
        },
        {
          id: 'r3',
          title: 'Frente comercial de 300 metros',
          caption: 'Implantación longitudinal vista desde el lado del parque y Av. Bosques de Montemar.',
          image: sg('galeria-r3-parque'),
        },
        {
          id: 'l26',
          title: 'Cubierta-terraza transitable (Fase 2)',
          caption: 'Tercer nivel público con praderas y senderos elevados que devuelven suelo verde al edificio.',
          image: sg('galeria-l26-terraza'),
        },
      ],
    },
  },
];

export function getStudyBySlug(slug: string | undefined): UrbanStudy | undefined {
  return studies.find((study) => study.slug === slug);
}
