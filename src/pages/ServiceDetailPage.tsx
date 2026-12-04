import { useParams } from 'react-router-dom';
import { getAdjacentServices, getServiceBySlug } from '../data/services';
import { getProjectsByCategory } from '../data/projects';
import { ProjectMosaic } from '../components/ProjectMosaic';
import { SplitAccordionSection } from '../components/SplitAccordionSection';
import { CtaBanner } from '../components/CtaBanner';
import { FaqSection } from '../components/FaqSection';
import { SplitNavCards } from '../components/SplitNavCards';
import { Footer } from '../components/Footer';
import { DualButton } from '../components/DualButton';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);

  if (!service) {
    return (
      <main
        className="container-wide"
        style={{ paddingTop: '10rem', paddingBottom: '6rem', minHeight: '70vh' }}
      >
        <h1 className="u-h1">Especialidad no encontrada</h1>
        <p className="u-body-lg" style={{ marginTop: '1rem', marginBottom: '2rem' }}>
          Explora nuestras seis líneas de arquitectura y diseño en el portafolio.
        </p>
        <DualButton label="Ir al inicio" to="/" variant="dark" />
      </main>
    );
  }

  const categoryProjects = getProjectsByCategory(service.categoryKey);
  const { prev, next } = getAdjacentServices(service.slug);

  return (
    <main>
      {/* 1. Service Hero */}
      <section className="service-hero">
        <img src={service.heroImage} alt={service.title} />
        <div className="service-hero__scrim" aria-hidden="true" />
        <div className="service-hero__content">
          <p className="hero-subtitle">Área de especialidad</p>
          <h1 className="u-h1">{service.title}</h1>
          <p style={{ fontSize: '1.0625rem', color: 'rgba(255,255,255,0.88)', lineHeight: 1.6 }}>
            {service.subtitle}
          </p>
        </div>
      </section>

      {/* 2. Filtered Portfolio Mosaic */}
      <section className="section-portfolio">
        <div className="section-header-center">
          <p className="u-eyebrow" style={{ marginBottom: '0.75rem' }}>
            Experiencia comprobada
          </p>
          <h2 className="u-h2">Obras en {service.shortTitle}</h2>
        </div>

        <ProjectMosaic projects={categoryProjects} />
      </section>

      {/* 3. Deliverables 4-Column Grid */}
      <section className="section-service-info">
        <div className="container-wide">
          <div className="section-header-center" style={{ marginBottom: 0 }}>
            <h2 className="u-h2">{service.deliverablesTitle}</h2>
          </div>

          <div className="deliverables-grid">
            {service.deliverables.map((item) => (
              <article key={item.title} className="deliverable-card">
                <h3 className="deliverable-card__title">{item.title}</h3>
                <p className="deliverable-card__desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 5-Step Process 50/50 Split */}
      <SplitAccordionSection
        eyebrow="Metodología de trabajo"
        heading={service.processTitle}
        items={service.processSteps}
      />

      {/* 5. CTA Banner */}
      <CtaBanner />

      {/* 6. Service-Specific FAQ */}
      <FaqSection title="Preguntas sobre esta especialidad" items={service.faqs} />

      {/* 7. Prev / Next Service 50/50 Nav */}
      <SplitNavCards
        left={{
          eyebrow: 'Especialidad anterior',
          title: prev.title,
          ctaLabel: 'Ver especialidad',
          to: `/servicios/${prev.slug}`,
          image: prev.heroImage,
        }}
        right={{
          eyebrow: 'Siguiente especialidad',
          title: next.title,
          ctaLabel: 'Ver especialidad',
          to: `/servicios/${next.slug}`,
          image: next.heroImage,
        }}
      />

      {/* 8. Footer */}
      <Footer />
    </main>
  );
}
