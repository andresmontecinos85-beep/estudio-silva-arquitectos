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

  return (
    <main ref={galleryRef}>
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
          <img src={heroMedia.src} alt={`${project.title} — vista principal`} />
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

            <div className="project-meta-table">
              <div className="project-meta-row">
                <span className="project-meta-label">Año / Estado</span>
                <span>
                  {project.status} · {project.year}
                </span>
              </div>
              <div className="project-meta-row">
                <span className="project-meta-label">Ubicación</span>
                <span>{project.location}</span>
              </div>
              <div className="project-meta-row">
                <span className="project-meta-label">Mandante</span>
                <span>{project.client}</span>
              </div>
              <div className="project-meta-row">
                <span className="project-meta-label">Superficie</span>
                <span>{project.area}</span>
              </div>
              <div className="project-meta-row">
                <span className="project-meta-label">Arquitectos</span>
                <span>{project.architects}</span>
              </div>
            </div>
          </div>

          <div className="project-story">
            <p style={{ color: 'var(--ink-primary)', fontWeight: 500, fontSize: '1.2rem' }}>
              {project.summary}
            </p>
            {project.description.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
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
              aria-label={`Ampliar imagen ${idx + 2} de ${project.title}`}
            >
              <img
                src={img.src}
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
