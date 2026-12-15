import { ChevronDown } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import {
  CATEGORY_FILTERS,
  ProjectCategory,
  archiveProjects,
  getSortedProjects,
} from '../data/projects';
import { ProjectMosaic } from '../components/ProjectMosaic';
import { Footer } from '../components/Footer';

const allProjects = getSortedProjects();
const filters = CATEGORY_FILTERS.map(({ key, label }) => ({
  key,
  label,
  projects: key === 'all' ? allProjects : allProjects.filter((p) => p.category === key),
  archive: key === 'all' ? archiveProjects : archiveProjects.filter((p) => p.categoryLabel === label),
}));

export function PortfolioPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const active = filters.find(({ key }) => key === searchParams.get('categoria')) ?? filters[0];

  const handleSelectCategory = (key: 'all' | ProjectCategory) => {
    if (key === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ categoria: key });
    }
  };

  return (
    <main className="portfolio-page">
      <section className="portfolio-page-header container-wide">
        <p className="u-eyebrow" style={{ marginBottom: '0.75rem' }}>
          Archivo de obras y proyectos
        </p>
        <h1 className="u-h1">Portafolio</h1>

        <div className="filter-tabs" role="group" aria-label="Filtrar proyectos por tipología">
          {filters.map((cat) => {
            const isActive = active.key === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                aria-pressed={isActive}
                className={`filter-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => handleSelectCategory(cat.key)}
              >
                {cat.label} ({cat.projects.length})
              </button>
            );
          })}
        </div>
        <label className="filter-select">
          <select
            aria-label="Filtrar proyectos por tipología"
            value={active.key}
            onChange={(event) => handleSelectCategory(event.target.value as ProjectCategory | 'all')}
          >
            {filters.map((cat) => (
              <option key={cat.key} value={cat.key}>
                {cat.label} ({cat.projects.length})
              </option>
            ))}
          </select>
          <ChevronDown size={18} aria-hidden="true" />
        </label>
      </section>

      <section className="portfolio-mosaic" aria-label={`Proyectos · ${active.label}`}>
        <ProjectMosaic projects={active.projects} />
      </section>

      {active.archive.length > 0 && (
        <section className="archive-index-section">
          <div className="container-wide">
            <p className="u-eyebrow" style={{ marginBottom: '0.5rem' }}>
              Obras adicionales en índice histórico
            </p>
            <h2 className="u-h3">Proyectos en preparación fotográfica</h2>

            <div className="archive-index-grid">
              {active.archive.map((item) => (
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
