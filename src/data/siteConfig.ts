import mediaManifest from './mediaManifest.json';
import { assetUrl } from '../utils/assetUrl';

export interface HeroSlide {
  src: string;
  alt: string;
  projectTitle: string;
  location: string;
  slug: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface TeamGroup {
  role: string;
  members: string[];
}

export interface AdvantageItem {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Configuracion general de Estudio Silva Arquitectos.
 * Edita este archivo para actualizar datos de contacto, redes sociales,
 * textos institucionales o imagenes del Hero.
 */
export const siteConfig = {
  brandName: 'Estudio Silva Arquitectos',
  shortName: 'Estudio Silva',
  foundedYear: 2015,
  copyrightYear: 2026,
  tagline: 'Arquitectura y Diseño Integral',
  heroHeadline: 'Desde la idea hasta la obra construida. Tu proyecto lo hacemos realidad.',
  manifesto:
    'Desde el año 2015 nos hemos dedicado al desarrollo integral de proyectos de Arquitectura y Diseño en las más diversas áreas. Somos profesionales con vasta experiencia, enriquecida con un perfil común de servicio y que, sumado a la búsqueda de nuevas tendencias, nos hemos mantenido en la vanguardia de nuestro quehacer.',
  quote: {
    text: '«La arquitectura es un diálogo constante entre el territorio, el programa y las personas que habitan cada espacio.»',
    author: 'Patricio Silva P. & Ricardo Hernández S. — Socios Directores',
    thumb: assetUrl('/media/studio/team.webp'),
  },
  contact: {
    address: 'Cerro El Plomo 5931 Of. 1014, Las Condes, Santiago, Chile',
    phoneDisplay: '+56 2 2789 5107',
    phoneHref: 'tel:+56227895107',
    whatsappDisplay: '+56 9 9236 1525',
    whatsappHref:
      'https://wa.me/56992361525?text=Hola%20Patricio%2C%20me%20gustar%C3%ADa%20conversar%20sobre%20un%20proyecto%20de%20arquitectura.',
    // Datos generales temporales listos para reemplazar por informacion definitiva
    email: 'contacto@estudiosilva.cl',
    scheduleUrl: '/contacto#agendar',
    socials: {
      instagram: 'https://www.instagram.com/estudio_silva_arquitectos/',
    },
  },
  preloaderImage: assetUrl('/media/projects/edificios-albamar/01.webp'),
  ctaBannerImage: assetUrl('/media/projects/centro-comercial-paseo-dunas/02.webp'),
  contactGalleryImages: [
    assetUrl('/media/projects/edificios-albamar/01.webp'),
    assetUrl('/media/projects/edificio-la-foresta-del-mar/01.webp'),
    assetUrl('/media/projects/edificio-corporativo-minvest/01.webp'),
  ],
  heroSlides: [
    {
      src: assetUrl('/media/projects/centro-comercial-open-kennedy/01.webp'),
      alt: 'Centro Comercial Open Kennedy, Las Condes',
      projectTitle: 'Centro Comercial Open Kennedy',
      location: 'Las Condes, Santiago',
      slug: 'centro-comercial-open-kennedy',
    },
    {
      src: assetUrl('/media/projects/edificios-albamar/02.webp'),
      alt: 'Edificios Albamar, Viña del Mar',
      projectTitle: 'Edificios Albamar',
      location: 'Viña del Mar',
      slug: 'edificios-albamar',
    },
    {
      src: assetUrl('/media/projects/centro-comercial-arboleda/01.webp'),
      alt: 'Centro Comercial Arboleda, Viña del Mar',
      projectTitle: 'Centro Comercial Arboleda',
      location: 'Viña del Mar',
      slug: 'centro-comercial-arboleda',
    },
    {
      src: assetUrl('/media/projects/centro-comercial-paseo-dunas/01.webp'),
      alt: 'Centro Comercial Paseo Dunas, Viña del Mar',
      projectTitle: 'Centro Comercial Paseo Dunas',
      location: 'Viña del Mar',
      slug: 'centro-comercial-paseo-dunas',
    },
  ] satisfies HeroSlide[],
  stats: [
    { value: 36, suffix: '+', label: 'Proyectos y obras desarrolladas' },
    { value: 500, suffix: 'K+', label: 'm² proyectados y construidos' },
    { value: 10, suffix: '+', label: 'Años como Estudio Silva' },
    { value: 6, suffix: '', label: 'Áreas de especialidad' },
  ] satisfies StatItem[],
  teamPhoto: {
    ...mediaManifest.studio.team,
    src: assetUrl(mediaManifest.studio.team.src),
  },
  teamGroups: [
    {
      role: 'Arquitectos Socios',
      members: ['Patricio Silva P.', 'Ricardo Hernández S.'],
    },
    {
      role: 'Arquitecto y Diseñador',
      members: ['Andrés Montecinos L.'],
    },
    {
      role: 'Proyectistas de Arquitectura',
      members: ['Alexis Ponce S.', 'Waldemar Meza M.'],
    },
  ] satisfies TeamGroup[],
  advantages: [
    {
      number: '01',
      title: 'Desarrollo integral de alta complejidad',
      description:
        'Abordamos desde centros comerciales de gran escala y edificios de salud hasta torres residenciales, sedes corporativas e interiorismo corporativo con el mismo rigor técnico.',
      image: assetUrl('/media/projects/edificios-albamar/01.webp'),
      imageAlt: 'Detalle arquitectónico Edificios Albamar',
    },
    {
      number: '02',
      title: 'Visión inmobiliaria y constructiva',
      description:
        'Más de dos décadas de experiencia colaborando con las principales inmobiliarias, grupos retail e instituciones del país, optimizando cabidas, normativas y constructibilidad.',
      image: assetUrl('/media/projects/centro-comercial-open-kennedy/01.webp'),
      imageAlt: 'Fachada Centro Comercial Open Kennedy',
    },
    {
      number: '03',
      title: 'Acompañamiento cercano y transparente',
      description:
        'Un equipo multidisciplinario liderado directamente por sus arquitectos socios, asegurando continuidad creativa y control técnico en cada etapa del proyecto.',
      image: assetUrl('/media/projects/edificio-la-foresta-del-mar/01.webp'),
      imageAlt: 'Hall de acceso Edificio La Foresta del Mar',
    },
    {
      number: '04',
      title: 'Vanguardia espacial, material y visual',
      description:
        'Integramos modelado BIM, coordinación de especialidades y visualización arquitectónica avanzada para validar decisiones de diseño antes y durante la ejecución en obra.',
      image: assetUrl('/media/projects/edificio-balmaceda/01.webp'),
      imageAlt: 'Edificio Balmaceda en Reñaca',
    },
  ] satisfies AdvantageItem[],
  homeFaqs: [
    {
      question: '¿Qué servicios abarca un proyecto integral en Estudio Silva Arquitectos?',
      answer:
        'Acompañamos el ciclo completo: estudios de cabida y factibilidad normativa, anteproyecto arquitectónico, tramitación de permisos municipales y sectoriales, desarrollo de proyecto ejecutivo, coordinación de especialidades y supervisión arquitectónica en obra.',
    },
    {
      question: '¿En qué tipologías de edificios tienen mayor experiencia?',
      answer:
        'Nuestro portafolio concentra seis grandes líneas: centros comerciales y strip centers, edificios de vivienda en altura, infraestructura hospitalaria y clínica, edificios corporativos de oficinas, hoteles y centros de entretenimiento, además de habilitaciones interiores.',
    },
    {
      question: '¿Cómo trabajan con inmobiliarias, empresas e instituciones?',
      answer:
        'Cada encargo cuenta con participación directa de los arquitectos socios junto al equipo de diseño y proyectistas, manteniendo mesas técnicas semanales, control de presupuestos y coordinación estrecha con calculistas, constructores e inspectores técnicos.',
    },
    {
      question: '¿Cómo podemos cotizar o presentar un nuevo terreno o habilitación?',
      answer:
        'Puedes escribirnos desde la página de Contacto o agendar una reunión en nuestras oficinas de Las Condes. Con la ubicación, superficie aproximada y programa preliminar preparamos una propuesta técnica y de honorarios a medida.',
    },
  ] satisfies FaqItem[],
};
