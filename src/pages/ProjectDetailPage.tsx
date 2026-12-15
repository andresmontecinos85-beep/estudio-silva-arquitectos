import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import PhotoSwipeLightbox from 'photoswipe/lightbox';
import 'photoswipe/style.css';
import { getAdjacentProjects, getProjectBySlug } from '../data/projects';
import { SplitNavCards } from '../components/SplitNavCards';
import { DualButton } from '../components/DualButton';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const galleryRef = useRef<HTMLDivElement>(null);
  const project = getProjectBySlug(slug);

  useEffect(() => {
    if (!project || !galleryRef.current) return;

    const lightbox = new PhotoSwipeLightbox({
      gallery: galleryRef.current,
      children: 'a[data-pswp-src]',
      pswpModule: () => import('photoswipe'),
    });
    lightbox.init();

    return () => {
      lightbox.destroy();
    };
  }, [project]);

  if (!project) {
    return (
      <main
        className="container-wide"
        style={{ paddingTop: '10rem', paddingBottom: '6rem', minHeight: '70vh' }}
      >
        <h1 className="u-h1">Proyecto no encontrado</h1>
        <p className="u-body-lg" style={{ marginTop: '1rem', marginBottom: '2rem' }}>
          La obra que buscas no está disponible o cambió de ruta.
        </p>
        <DualButton label="Volver al portafolio" to="/proyectos" variant="dark" />
      </main>
    );
  }

  const heroMedia = project.gallery[0];
  const restGallery = project.gallery.slice(1);
  const { prev, next } = getAdjacentProjects(project.slug);
  const details = [
    ['Año / Estado', [project.status, project.year].filter(Boolean).join(' · ')],
    ['Ubicación', project.location],
    ['Mandante', project.client],
    ['Superficie', project.area],
    ['Arquitectos', project.architects],
  ].filter(([, value]) => value);

  return (
    <main className="project-detail" ref={galleryRef}>
      {/* Full-bleed clickable Hero (PhotoSwipe) */}
      {heroMedia && (
        <a
          href={heroMedia.src}
          data-pswp-src={heroMedia.src}
          data-pswp-width={heroMedia.width}
          data-pswp-height={heroMedia.height}
          className="project-hero-full"
          aria-label={`Ampliar fotografía principal de ${project.title}`}
        >
          <img
            src={heroMedia.src}
            width={heroMedia.width}
            height={heroMedia.height}
            alt={`${project.title} — vista principal`}
          />
          <span className="project-hero-badge">Ver en pantalla completa ({project.gallery.length})</span>
        </a>
      )}

      {/* Editorial Metadata & Story */}
      <section className="project-editorial-section">
        <div className="container-wide project-editorial-grid">
          <div>
            <Link
              to={`/proyectos?categoria=${project.category}`}
              className="u-eyebrow u-underline-link"
              style={{ marginBottom: '0.85rem' }}
            >
              <span>{project.categoryLabel}</span>
              <span className="u-underline-bar" />
            </Link>

            <h1 className="u-h1">{project.title}</h1>

            <dl className="project-meta-table">
              {details.map(([label, value]) => (
                <div className="project-meta-row" key={label}>
                  <dt className="project-meta-label">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="project-story">
            <p style={{ color: 'var(--ink-primary)', fontWeight: 500, fontSize: '1.2rem' }}>
              {project.summary}
            </p>
            {project.description.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
            {project.storeGroups?.map(({ label, locations }) => (
              <section className="project-locations" key={label}>
                <h2 className="u-h3">{label} <span>({locations.length})</span></h2>
                <ul>
                  {locations.map((location) => <li key={location}>{location}</li>)}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* Vertical High-Res Media Gallery */}
      {restGallery.length > 0 && (
        <section className="container-wide project-gallery-stack">
          {restGallery.map((img, idx) => (
            <a
              key={img.src}
              href={img.src}
              data-pswp-src={img.src}
              data-pswp-width={img.width}
              data-pswp-height={img.height}
              className="project-gallery-item"
              style={{ maxWidth: `min(${img.width}px, ${88 * img.width / img.height}vh)` }}
              aria-label={`Ampliar imagen ${idx + 2} de ${project.title}`}
            >
              <img
                src={img.src}
                width={img.width}
                height={img.height}
                alt={`${project.title} — vista ${idx + 2}`}
                loading="lazy"
              />
            </a>
          ))}
        </section>
      )}

      {/* 50/50 Prev / Next Project Navigation (Bloom3D ends detail pages here without footer) */}
      <SplitNavCards
        left={{
          eyebrow: 'Proyecto anterior',
          title: prev.title,
          ctaLabel: 'Ver proyecto',
          to: `/proyectos/${prev.slug}`,
          image: prev.coverImage,
        }}
        right={{
          eyebrow: 'Siguiente proyecto',
          title: next.title,
          ctaLabel: 'Ver proyecto',
          to: `/proyectos/${next.slug}`,
          image: next.coverImage,
        }}
      />
    </main>
  );
}
