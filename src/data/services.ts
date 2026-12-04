import { ProjectCategory } from './projects';
import { FaqItem } from './siteConfig';
import { assetUrl } from '../utils/assetUrl';

export interface DeliverableItem {
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ServiceArea {
  slug: string;
  categoryKey: ProjectCategory;
  title: string;
  shortTitle: string;
  subtitle: string;
  heroImage: string;
  carouselImage: string;
  deliverablesTitle: string;
  deliverables: DeliverableItem[];
  processTitle: string;
  processSteps: ProcessStep[];
  faqs: FaqItem[];
}

const rawServiceAreas: ServiceArea[] = [
  {
    slug: 'centros-comerciales',
    categoryKey: 'centros-comerciales',
    title: 'Centros Comerciales & Retail',
    shortTitle: 'Centros Comerciales',
    subtitle:
      'Infraestructura comercial de gran escala, strip centers y polos gastronómicos pensados para maximizar flujo, visibilidad e integración urbana.',
    heroImage: '/media/projects/centro-comercial-open-kennedy/01.webp',
    carouselImage: '/media/projects/centro-comercial-open-kennedy/01.webp',
    deliverablesTitle: 'Nuestro servicio en Centros Comerciales incluye',
    deliverables: [
      {
        title: 'Estudio de Cabida & Masterplan',
        description:
          'Análisis normativo, densidad comercial, estacionamientos, accesos vehiculares y mix de tiendas ancla y locales menores.',
      },
      {
        title: 'Arquitectura de Flujos & Paseo',
        description:
          'Diseño de circulaciones continuas, plazas de encuentro, lucarnas y terrazas que prolongan la permanencia del visitante.',
      },
      {
        title: 'Permisos & Coordinación Técnica',
        description:
          'Tramitación municipal, estudios de impacto vial/ambiental y coordinación integral con especialidades estructurales y MEP.',
      },
      {
        title: 'Manuales de Locatarios & Obra',
        description:
          'Definición de criterios de fachada, letreros y seguimiento arquitectónico durante construcción y puesta en marcha.',
      },
    ],
    processTitle: 'Proceso claro con resultados medibles',
    processSteps: [
      {
        number: '01',
        title: 'Análisis del Paño y Normativa',
        description:
          'Evaluamos potencial constructivo, rasantes, accesibilidad y requerimientos comerciales del operador o inmobiliaria.',
        image: '/media/projects/centro-comercial-open-kennedy/02.webp',
        imageAlt: 'Open Kennedy fachada nocturna',
      },
      {
        number: '02',
        title: 'Anteproyecto y Layout Comercial',
        description:
          'Optimizamos la relación entre superficie arrendable, tiendas ancla, estacionamientos y operación logística.',
        image: '/media/projects/centro-comercial-paseo-dunas/01.webp',
        imageAlt: 'Centro Comercial Paseo Dunas',
      },
      {
        number: '03',
        title: 'Imagen Urbana y Visualización',
        description:
          'Validamos materialidad de fachadas, protecciones solares y experiencia peatonal mediante vistas de alta fidelidad.',
        image: '/media/projects/centro-comercial-arboleda/01.webp',
        imageAlt: 'Centro Comercial Arboleda',
      },
      {
        number: '04',
        title: 'Proyecto Ejecutivo BIM',
        description:
          'Planos de detalle, especificaciones técnicas y coordinación sin interferencias junto a cálculo e instalaciones.',
        image: '/media/projects/centro-comercial-mallplaza-mirador-bio-bio/03.webp',
        imageAlt: 'Mallplaza Mirador Bio-Bio',
      },
      {
        number: '05',
        title: 'Supervisión y Entrega de Obra',
        description:
          'Acompañamos la ejecución en terreno y la habilitación de locales hasta la apertura comercial.',
        image: '/media/projects/centro-comercial-open-bosque/01.webp',
        imageAlt: 'Centro Comercial OPEN Bosque',
      },
    ],
    faqs: [
      {
        question: '¿Desarrollan tanto grandes malls como strip centers de barrio?',
        answer:
          'Sí. Nuestra experiencia abarca desde complejos de más de 120.000 m² como Open Kennedy o Mallplaza Mirador Bio-Bio hasta centros comerciales vecinales como Arboleda de 1.900 m².',
      },
      {
        question: '¿Trabajan la coordinación de estacionamientos y logística de carga?',
        answer:
          'Desde el anteproyecto separamos los flujos peatonales, vehiculares de clientes y patios de maniobra y descarga para garantizar una operación fluida.',
      },
      {
        question: '¿Incluyen visualización 3D para comercialización previa?',
        answer:
          'Sí, preparamos perspectivas exteriores e interiores clave para respaldar el arriendo temprano de locales y presentaciones a directorio.',
      },
      {
        question: '¿Cuánto demora la etapa de anteproyecto comercial?',
        answer:
          'Dependiendo de la escala del terreno y complejidad normativa, un anteproyecto validado con cabida y layout comercial suele tomar entre 4 y 8 semanas.',
      },
    ],
  },
  {
    slug: 'viviendas',
    categoryKey: 'viviendas',
    title: 'Edificios de Viviendas',
    shortTitle: 'Viviendas',
    subtitle:
      'Torres residenciales y conjuntos habitacionales en altura diseñados con énfasis en luz natural, vistas panorámicas y eficiencia inmobiliaria.',
    heroImage: '/media/projects/edificios-albamar/01.webp',
    carouselImage: '/media/projects/edificios-albamar/02.webp',
    deliverablesTitle: 'Nuestro servicio en Edificios de Viviendas incluye',
    deliverables: [
      {
        title: 'Cabida & Eficiencia de Planta',
        description:
          'Maximización de superficie útil vendible, núcleos de circulación optimizados y distribución inteligente de tipologías.',
      },
      {
        title: 'Arquitectura de Terrazas & Vistas',
        description:
          'Orientación solar, adaptación a pendientes costeras o urbanas y diseño de envolventes durables frente al clima.',
      },
      {
        title: 'Áreas Comunes & Paisajismo',
        description:
          'Halls de acceso, quinchos panorámicos, salones multiuso, piscinas y recorridos exteriores con identidad propia.',
      },
      {
        title: 'Expediente Municipal & Licitación',
        description:
          'Desarrollo completo de planos de permisos, detalles constructivos y especificaciones para licitación con constructoras.',
      },
    ],
    processTitle: 'De la cabida inmobiliaria al edificio habitado',
    processSteps: [
      {
        number: '01',
        title: 'Estudio de Cabida y Mix',
        description:
          'Evaluamos el terreno junto a la inmobiliaria para definir altura, densidad y mezcla óptima de departamentos.',
        image: '/media/projects/edificios-albamar/02.webp',
        imageAlt: 'Edificios Albamar torre curva',
      },
      {
        number: '02',
        title: 'Anteproyecto y Asoleamiento',
        description:
          'Ajustamos orientación, profundidades de terraza y expresión volumétrica en diálogo con el entorno.',
        image: '/media/projects/edificio-terrazas-de-cochoa/01.webp',
        imageAlt: 'Edificio Terrazas de Cochoa',
      },
      {
        number: '03',
        title: 'Permiso de Edificación',
        description:
          'Preparamos el expediente completo ante la Dirección de Obras Municipales cumpliendo OGUC y normativa local.',
        image: '/media/projects/edificio-palmas-de-renaca/01.webp',
        imageAlt: 'Edificio Palmas de Reñaca',
      },
      {
        number: '04',
        title: 'Proyecto de Construcción',
        description:
          'Coordinamos arquitectura, cálculo estructural, especialidades sanitarias, eléctricas y climatización.',
        image: '/media/projects/edificios-playa-mar-i-y-ii/01.webp',
        imageAlt: 'Edificios Playa Mar I y II',
      },
      {
        number: '05',
        title: 'Halls y Terminaciones',
        description:
          'Diseñamos el interiorismo de accesos y espacios comunes para elevar el valor percibido al entregar las unidades.',
        image: '/media/projects/edificio-la-foresta-del-mar/01.webp',
        imageAlt: 'Hall La Foresta del Mar',
      },
    ],
    faqs: [
      {
        question: '¿Tienen experiencia en terrenos con pendiente fuerte en el borde costero?',
        answer:
          'Sí. Gran parte de nuestros proyectos residenciales en Viña del Mar y Reñaca —como Albamar, Terrazas de Cochoa, La Foresta y Palmas de Reñaca— resuelven laderas complejas y ambiente marino.',
      },
      {
        question: '¿También diseñan los halls de acceso y áreas comunes del edificio?',
        answer:
          'Sí, integramos el diseño interior de vestíbulos, salones y accesos dentro de la propuesta arquitectónica global.',
      },
      {
        question: '¿Cuál es la escala habitual de los edificios residenciales que abordan?',
        answer:
          'Hemos proyectado desde edificios boutique de 7.750 m² hasta conjuntos residenciales de más de 30.000 m² construidos.',
      },
      {
        question: '¿Realizan revisión de interferencias y apoyo durante la obra?',
        answer:
          'Acompañamos al equipo constructor con visitas de obra, aprobación de muestras materiales y resolución oportuna de RDI.',
      },
    ],
  },
  {
    slug: 'salud',
    categoryKey: 'salud',
    title: 'Arquitectura de Salud',
    shortTitle: 'Salud',
    subtitle:
      'Clínicas, centros médicos ambulatorios y edificios de investigación biomédica diseñados con precisión clínica y calidez humana.',
    heroImage: '/media/projects/clinica-san-carlos-de-apoquindo/01.webp',
    carouselImage: '/media/projects/clinica-san-carlos-de-apoquindo/01.webp',
    deliverablesTitle: 'Nuestro servicio en Arquitectura de Salud incluye',
    deliverables: [
      {
        title: 'Programación Médico-Arquitectónica',
        description:
          'Definición rigurosa de áreas limpias y sucias, pabellones, imagenología, hospitalización y consultas ambulatorias.',
      },
      {
        title: 'Flujos Clínicos Segregados',
        description:
          'Separación precisa entre pacientes ambulatorios, urgencia, hospitalizados, personal médico y abastecimiento.',
      },
      {
        title: 'Normativa Sanitaria & Técnica',
        description:
          'Cumplimiento estricto de autorizaciones sanitarias, climatización clínica, gases médicos y seguridad contra incendios.',
      },
      {
        title: 'Humanización del Espacio',
        description:
          'Uso de luz natural, vistas exteriores y materiales durables para reducir el estrés de pacientes y equipos médicos.',
      },
    ],
    processTitle: 'Rigor clínico en cada etapa del diseño',
    processSteps: [
      {
        number: '01',
        title: 'Levantamiento con Equipos Clínicos',
        description:
          'Trabajamos junto a directores médicos y jefaturas de servicio para validar cada recinto y equipamiento.',
        image: '/media/projects/clinica-san-carlos-de-apoquindo/01.webp',
        imageAlt: 'Clínica San Carlos de Apoquindo',
      },
      {
        number: '02',
        title: 'Zonificación y Flujos',
        description:
          'Estructuramos circulaciones verticales y horizontales que garantizan asepsia, rapidez y claridad de orientación.',
        image: '/media/projects/centro-medico-lira-85/01.webp',
        imageAlt: 'Centro Médico Lira 85',
      },
      {
        number: '03',
        title: 'Coordinación de Instalaciones Críticas',
        description:
          'Compatibilizamos arquitectura con clima hospitalario, presión diferencial, respaldo eléctrico y redes de gases.',
        image: '/media/projects/centro-ciencias-biologicas/01.webp',
        imageAlt: 'Centro Ciencias Biológicas',
      },
      {
        number: '04',
        title: 'Especificación de Materiales Clínicos',
        description:
          'Seleccionamos revestimientos antibacterianos, lavables y de larga vida útil adecuados para uso intensivo.',
        image: '/media/projects/clinica-san-carlos-de-apoquindo/02.webp',
        imageAlt: 'Interior clínico',
      },
      {
        number: '05',
        title: 'Acompañamiento en Puesta en Marcha',
        description:
          'Asistencia técnica durante construcción y certificación sanitaria de recintos asistenciales y laboratorios.',
        image: '/media/projects/centro-medico-lira-85/02.webp',
        imageAlt: 'Fachada Centro Médico Lira 85',
      },
    ],
    faqs: [
      {
        question: '¿Qué experiencia tienen en infraestructura hospitalaria y académica?',
        answer:
          'Hemos desarrollado proyectos emblemáticos para la Pontificia Universidad Católica de Chile, incluyendo la Clínica San Carlos de Apoquindo (24.500 m²), Centro Médico Lira 85 (16.000 m²) y Centro de Ciencias Biológicas (8.500 m²).',
      },
      {
        question: '¿Pueden proyectar ampliaciones o remodelaciones en clínicas en operación?',
        answer:
          'Sí, planificamos etapas constructivas y mitigaciones para intervenir sectores clínicos sin detener el funcionamiento del recinto.',
      },
      {
        question: '¿Coordinan los requerimientos de equipamiento médico pesado?',
        answer:
          'Incorporamos desde anteproyecto las fichas de escáneres, resonadores, pabellones y laboratorios para asegurar losas, blindajes y alturas libres.',
      },
      {
        question: '¿Cumplen con exigencias del MINSAL y normativa vigente?',
        answer:
          'Cada proyecto se desarrolla alineado a las guías técnicas ministeriales, accesibilidad universal y normativa de protección contra incendios.',
      },
    ],
  },
  {
    slug: 'oficinas',
    categoryKey: 'oficinas',
    title: 'Edificios Corporativos & Oficinas',
    shortTitle: 'Oficinas',
    subtitle:
      'Sedes corporativas e inmobiliarias de oficinas de planta libre con envolventes eficientes, confort lumínico e identidad institucional.',
    heroImage: '/media/projects/edificio-corporativo-minvest/01.webp',
    carouselImage: '/media/projects/edificio-corporativo-minvest/01.webp',
    deliverablesTitle: 'Nuestro servicio en Edificios Corporativos incluye',
    deliverables: [
      {
        title: 'Plantas Libres & Flexibilidad',
        description:
          'Grillas estructurales eficientes que permiten subdividir oficinas o configurar sedes corporativas de piso completo.',
      },
      {
        title: 'Envolventes de Eficiencia Energética',
        description:
          'Muros cortina, quiebresoles y revestimientos pétreos o metálicos calibrados para control térmico y lumínico.',
      },
      {
        title: 'Halls & Zócalos Activos',
        description:
          'Vestíbulos corporativos de doble altura, control de accesos y comercio de apoyo integrado al espacio público.',
      },
      {
        title: 'Desarrollo Ejecutivo Completo',
        description:
          'Coordinación de ascensores, climatización central, eficiencia operativa y estándares para certificación.',
      },
    ],
    processTitle: 'Arquitectura corporativa de alto desempeño',
    processSteps: [
      {
        number: '01',
        title: 'Brief Corporativo e Inmobiliario',
        description:
          'Analizamos dotación, requerimientos de representación institucional, estacionamientos y relación urbana.',
        image: '/media/projects/edificio-corporativo-minvest/01.webp',
        imageAlt: 'Edificio Corporativo MINVEST',
      },
      {
        number: '02',
        title: 'Eficiencia de Planta y Núcleos',
        description:
          'Optimizamos el factor de eficiencia neta respecto a superficie total construida y flujos de ascensores.',
        image: '/media/projects/edificio-corporativo-sodimac/01.webp',
        imageAlt: 'Edificio Corporativo SODIMAC',
      },
      {
        number: '03',
        title: 'Diseño de Fachada y Control Solar',
        description:
          'Estudiamos orientación, factor vidrio-opaco y detalles de muro cortina para confort y menor consumo.',
        image: '/media/projects/edificio-balmaceda/01.webp',
        imageAlt: 'Edificio Balmaceda',
      },
      {
        number: '04',
        title: 'Ingeniería de Detalles',
        description:
          'Integración de fachadas, pavimentos elevados, cielos registrables y lobbies de acceso.',
        image: '/media/projects/hall-acceso-edificio-minvest/01.webp',
        imageAlt: 'Hall acceso MINVEST',
      },
      {
        number: '05',
        title: 'Coordinación y Obra',
        description:
          'Seguimiento técnico hasta la recepción final y habilitación interior de pisos tipo.',
        image: '/media/projects/edificio-balmaceda/02.webp',
        imageAlt: 'Acceso Edificio Balmaceda',
      },
    ],
    faqs: [
      {
        question: '¿Qué sedes corporativas han proyectado?',
        answer:
          'Entre nuestros desarrollos destacan el Edificio Corporativo MINVEST para Grupo Gildemeister (34.000 m²), Edificio Corporativo SODIMAC (18.000 m²) y Edificio Balmaceda en Reñaca (8.000 m²).',
      },
      {
        question: '¿Pueden diseñar tanto el edificio base como la habilitación interior de la empresa?',
        answer:
          'Sí, ofrecemos continuidad total desde la arquitectura del inmueble hasta el diseño interior de las oficinas, salas de directorio y halls.',
      },
      {
        question: '¿Cómo optimizan el consumo energético del edificio?',
        answer:
          'Mediante el estudio de orientación, control solar en fachada, cristales de bajas emisiones y coordinación temprana con clima e iluminación eficiente.',
      },
      {
        question: '¿Trabajan proyectos de oficinas fuera de Santiago?',
        answer:
          'Sí, desarrollamos proyectos en la Región Metropolitana, Región de Valparaíso y distintas regiones del país.',
      },
    ],
  },
  {
    slug: 'hoteles',
    categoryKey: 'hoteles',
    title: 'Hoteles & Entretenimiento',
    shortTitle: 'Hoteles',
    subtitle:
      'Infraestructura hotelera ejecutiva y complejos turísticos de entretenimiento diseñados para ofrecer hospitalidad memorable y operación eficiente.',
    heroImage: '/media/projects/hotel-best-western-premier-las-condes/01.webp',
    carouselImage: '/media/projects/hotel-best-western-premier-las-condes/01.webp',
    deliverablesTitle: 'Nuestro servicio en Hoteles & Entretenimiento incluye',
    deliverables: [
      {
        title: 'Estándares de Cadenas Hoteleras',
        description:
          'Alineamiento arquitectónico con manuales técnicos internacionales de marca, habitaciones tipo y áreas públicas.',
      },
      {
        title: 'Back-of-House & Operación',
        description:
          'Logística invisible de cocinas, lavandería, bodegas y circulaciones de servicio sin cruce con el huésped.',
      },
      {
        title: 'Salones, Casinos & Gastronomía',
        description:
          'Grandes luces estructurales para centros de eventos, espectáculos, restaurantes y áreas de entretención.',
      },
      {
        title: 'Confort Acústico & Material',
        description:
          'Control sonoro entre habitaciones y recintos de alta convocatoria junto a materialidades de alto estándar.',
      },
    ],
    processTitle: 'Hospitalidad diseñada desde la operación',
    processSteps: [
      {
        number: '01',
        title: 'Programa Hotelero y Operador',
        description:
          'Coordinamos número de llaves, categorías de habitaciones, amenidades y requerimientos del operador.',
        image: '/media/projects/hotel-best-western-premier-las-condes/01.webp',
        imageAlt: 'Hotel Best Western Premier Las Condes',
      },
      {
        number: '02',
        title: 'Zonificación Pública y Privada',
        description:
          'Separamos el zócalo público —lobby, convenciones y restaurantes— de la torre de descanso.',
        image: '/media/projects/casinos-hoteles-dreams-temuco-valdivia-y-punta-arenas/01.webp',
        imageAlt: 'Casinos Hoteles Dreams',
      },
      {
        number: '03',
        title: 'Habitaciones Tipo y Mockup',
        description:
          'Detallamos baños, iluminación, climatización silenciosa y mobiliario de las habitaciones estándar y suites.',
        image: '/media/projects/hotel-best-western-premier-las-condes/02.webp',
        imageAlt: 'Vista Hotel Best Western',
      },
      {
        number: '04',
        title: 'Coordinación Acústica y Seguridad',
        description:
          'Cumplimiento de normativa de evacuación para recintos de reunión masiva y estándares hoteleros internacionales.',
        image: '/media/projects/casinos-hoteles-dreams-temuco-valdivia-y-punta-arenas/02.webp',
        imageAlt: 'Complejo hotelero Dreams',
      },
      {
        number: '05',
        title: 'Entrega a Operación',
        description:
          'Acompañamiento técnico hasta las pruebas de sistemas y recepción definitiva.',
        image: '/media/projects/hotel-best-western-premier-las-condes/03.webp',
        imageAlt: 'Hotel Best Western Las Condes detalle',
      },
    ],
    faqs: [
      {
        question: '¿Qué proyectos hoteleros respaldan la experiencia del estudio?',
        answer:
          'Proyectamos el Hotel Best Western Premier en Las Condes (20.000 m²) y los complejos Casinos Hoteles Dreams en Temuco, Valdivia y Punta Arenas (98.000 m² conjuntos).',
      },
      {
        question: '¿Adaptan los diseños a climas extremos como el sur austral?',
        answer:
          'Sí, trabajamos envolventes térmicas de alto desempeño, accesos protegidos del viento y lluvia, y materialidades locales.',
      },
      {
        question: '¿Coordinan el proyecto con especialistas de cocina, acústica e iluminación?',
        answer:
          'Trabajamos integradamente con asesores gastronómicos, diseñadores de iluminación y especialistas en acústica hotelera.',
      },
      {
        question: '¿Incluyen diseño interior de lobbies y áreas comunes?',
        answer:
          'Sí, podemos abarcar tanto la arquitectura general del edificio como la habilitación interior de lobbies, salones y bares.',
      },
    ],
  },
  {
    slug: 'interiorismo',
    categoryKey: 'interiorismo',
    title: 'Habilitaciones & Interiorismo',
    shortTitle: 'Interiorismo',
    subtitle:
      'Habilitaciones corporativas, sucursales bancarias, salas de directorio y halls de acceso resueltos al milímetro en materialidad, acústica y luz.',
    heroImage: '/media/projects/habilitacion-oficinas-gs1-chile/01.webp',
    carouselImage: '/media/projects/habilitacion-oficinas-gs1-chile/01.webp',
    deliverablesTitle: 'Nuestro servicio en Habilitaciones & Interiorismo incluye',
    deliverables: [
      {
        title: 'Layout & Estrategia Espacial',
        description:
          'Distribución eficiente de puestos de trabajo, privados acústicos, salas de reunión y áreas de recepción.',
      },
      {
        title: 'Carpinterías & Mobiliario a Medida',
        description:
          'Diseño detallado de mesones de recepción, revestimientos de muro, puertas de piso a cielo y muebles fijos.',
      },
      {
        title: 'Iluminación & Confort Acústico',
        description:
          'Especificación de luminarias arquitectónicas, cielos fonoabsorbentes y tabiques vidriados de alta aislación.',
      },
      {
        title: 'Planos de Obra & Seguimiento',
        description:
          'Expediente ejecutivo para licitación de contratistas de habilitación y supervisión hasta entrega llave en mano.',
      },
    ],
    processTitle: 'Precisión constructiva en escala interior',
    processSteps: [
      {
        number: '01',
        title: 'Levantamiento y Programa',
        description:
          'Medimos el recinto existente y definimos cultura de trabajo, aforos, imagen corporativa y presupuesto objetivo.',
        image: '/media/projects/habilitacion-oficinas-gs1-chile/01.webp',
        imageAlt: 'Oficinas GS1 Chile',
      },
      {
        number: '02',
        title: 'Layout e Imagen 3D',
        description:
          'Presentamos opciones de planta y visualizaciones interiores con paleta de materiales, iluminación y mobiliario.',
        image: '/media/projects/habilitacion-hall-acceso-edificio-albamar/01.webp',
        imageAlt: 'Hall acceso Albamar',
      },
      {
        number: '03',
        title: 'Detalles de Carpintería y Especialidades',
        description:
          'Dibujamos cada encuentro de cielo, pavimento, tabique, climatización, red de datos y audiovisuales.',
        image: '/media/projects/habilitacion-sala-de-reuniones-anglo-american/01.webp',
        imageAlt: 'Sala de Reuniones Anglo American',
      },
      {
        number: '04',
        title: 'Licitación con Contratistas',
        description:
          'Entregamos itemizado técnico y especificaciones claras para comparar presupuestos en igualdad de condiciones.',
        image: '/media/projects/habilitacion-sucursal-prime-santander-titanium/01.webp',
        imageAlt: 'Sucursal Prime Santander Titanium',
      },
      {
        number: '05',
        title: 'Supervisión y Recepción Final',
        description:
          'Controlamos terminaciones, iluminación y mobiliario en terreno para entregar el espacio listo para operar.',
        image: '/media/projects/habilitacion-hall-ascensores-edificio-vespucio-100/01.webp',
        imageAlt: 'Hall ascensores Vespucio 100',
      },
    ],
    faqs: [
      {
        question: '¿Qué tipo de habilitaciones interiores realizan?',
        answer:
          'Oficinas corporativas (GS1 Chile, B&B), salas de directorio (Anglo American), sucursales bancarias (Santander Prime Titanium, ING Apoquindo) y halls residenciales o corporativos (Albamar, MINVEST, Vespucio 100).',
      },
      {
        question: '¿Incluyen el diseño de mobiliario fijo y mesones?',
        answer:
          'Sí, entregamos planos constructivos detallados de mesones, muebles de apoyo, revestimientos y carpinterías especiales.',
      },
      {
        question: '¿Cuánto demora el diseño de una habilitación interior?',
        answer:
          'Para oficinas o halls de escala media, entre diseño conceptual y planos ejecutivos suelen requerirse entre 3 y 6 semanas.',
      },
      {
        question: '¿Coordinan las normativas internas de edificios clase A?',
        answer:
          'Sí, elaboramos los antecedentes exigidos por administraciones de edificios corporativos (como Titanium, Vespucio o Apoquindo) para aprobar el inicio de obras.',
      },
    ],
  },
];

export const serviceAreas: ServiceArea[] = rawServiceAreas.map((area) => ({
  ...area,
  heroImage: assetUrl(area.heroImage),
  carouselImage: assetUrl(area.carouselImage),
  processSteps: area.processSteps.map((step) => ({
    ...step,
    image: assetUrl(step.image),
  })),
}));

export function getServiceBySlug(slug: string | undefined): ServiceArea | undefined {
  return serviceAreas.find((s) => s.slug === slug);
}

export function getAdjacentServices(slug: string): { prev: ServiceArea; next: ServiceArea } {
  const idx = serviceAreas.findIndex((s) => s.slug === slug);
  const safeIdx = idx === -1 ? 0 : idx;
  const prev = serviceAreas[(safeIdx - 1 + serviceAreas.length) % serviceAreas.length];
  const next = serviceAreas[(safeIdx + 1) % serviceAreas.length];
  return { prev, next };
}
