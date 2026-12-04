import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CATEGORY_FILTERS,
  ProjectCategory,
  archiveProjects,
  getProjectsByCategory,
  getSortedProjects,
} from '../data/projects';
import { ProjectMosaic } from '../components/ProjectMosaic';
import { Footer } from '../components/Footer';

export function PortfolioPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawCat = searchParams.get('categoria');

  const activeCategory: 'all' | ProjectCategory = useMemo(() => {
    const valid = CATEGORY_FILTERS.some((c) => c.key === rawCat);
    return valid ? (rawCat as 'all' | ProjectCategory) : 'all';
  }, [rawCat]);

  const allProjects = useMemo(() => getSortedProjects(), []);
  const filteredProjects = useMemo(
    () => getProjectsByCategory(activeCategory),
    [activeCategory]
  );

  const countByCat = (key: 'all' | ProjectCategory) => {
    if (key === 'all') return allProjects.length;
    return allProjects.filter((p) => p.category === key).length;
  };

  const handleSelectCategory = (key: 'all' | ProjectCategory) => {
    if (key === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ categoria: key });
    }
  };

  return (
    <main>
      <section className="portfolio-page-header container-wide">
        <p className="u-eyebrow" style={{ marginBottom: '0.75rem' }}>
          Archivo de obras y proyectos
        </p>
        <h1 className="u-h1">Portafolio</h1>

        <div className="filter-tabs" role="tablist" aria-label="Filtrar proyectos por tipología">
          {CATEGORY_FILTERS.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => handleSelectCategory(cat.key)}
              >
                {cat.label} ({countByCat(cat.key)})
              </button>
            );
          })}
        </div>
      </section>

      <section style={{ paddingBottom: 'var(--section-space-lg)' }}>
        <ProjectMosaic projects={filteredProjects} />
      </section>

      {activeCategory === 'all' && (
        <section className="archive-index-section">
          <div className="container-wide">
            <p className="u-eyebrow" style={{ marginBottom: '0.5rem' }}>
              Obras adicionales en índice histórico
            </p>
            <h2 className="u-h3">Proyectos en preparación fotográfica</h2>

            <div className="archive-index-grid">
              {archiveProjects.map((item) => (
                <div key={item.title} className="archive-row">
                  <div>
                    <p style={{ fontFamily: 'var(--font-display)', fontWeight: 500 }}>
                      {item.title}
                    </p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--ink-secondary)' }}>
                      {item.client} · {item.categoryLabel}
                    </p>
                  </div>
                  <span style={{ fontSize: '0.8125rem', color: 'var(--ink-muted)' }}>
                    En archivo
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
