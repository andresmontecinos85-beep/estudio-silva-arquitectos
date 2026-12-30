import { Link } from 'react-router-dom';
import { studies } from '../data/studies';
import { DualButton } from '../components/DualButton';
import { CtaBanner } from '../components/CtaBanner';
import { Footer } from '../components/Footer';

export function StudiesPage() {
  return (
    <main className="studies-page">
      <section className="studies-header container-wide">
        <p className="u-eyebrow studies-header__eyebrow">
          Investigación urbana · Masterplans · Casos de estudio
        </p>
        <h1 className="u-h1">Estudios</h1>
        <p className="u-body-lg studies-header__lead">
          Análisis de cabida, planes maestros y desarrollos urbanos explorados en profundidad.
          Cada estudio reúne normativa, estrategia por etapas y visualización en un recorrido
          interactivo.
        </p>
      </section>

      <section className="container-wide studies-list" aria-label="Estudios disponibles">
        {studies.map((study) => (
          <article key={study.slug} className="study-flagship">
            <Link
              to={`/estudios/${study.slug}`}
              className="study-flagship__media"
              data-cursor="photo"
              aria-label={`Explorar estudio ${study.title}`}
            >
              <img
                src={study.coverImage.src}
                width={study.coverImage.width}
                height={study.coverImage.height}
                alt={`${study.title} — vista aérea`}
              />
              <span className="study-flagship__badge">{study.formatLabel}</span>
            </Link>

            <div className="study-flagship__body">
              <div className="study-flagship__top">
                <p className="study-mono-eyebrow">
                  {study.year} · {study.shortLocation}
                </p>
                <h2 className="u-h2 study-flagship__title">
                  <Link to={`/estudios/${study.slug}`}>{study.title}</Link>
                </h2>
                <p className="study-flagship__subtitle">{study.subtitle}</p>
                <p className="study-flagship__summary">{study.summary}</p>
              </div>

              <div className="study-flagship__bottom">
                <dl className="study-flagship__metrics">
                  {study.cardMetrics.map((metric) => (
                    <div key={metric.label} className="study-flagship__metric">
                      <dt>{metric.label}</dt>
                      <dd>{metric.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="study-flagship__action">
                  <DualButton
                    label="Explorar estudio"
                    to={`/estudios/${study.slug}`}
                    variant="dark"
                    iconArrow
                  />
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <CtaBanner title="¿Tienes un terreno o proyecto urbano por estudiar?" />
      <Footer />
    </main>
  );
}
