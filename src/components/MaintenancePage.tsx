import { BrandLogo } from './BrandLogo';
import { siteConfig } from '../data/siteConfig';
import '../styles/maintenance.css';

interface MaintenancePageProps {
  title: string;
  message: string;
}

/**
 * Pantalla sobria de mantenimiento con identidad de Estudio Silva Arquitectos
 * (sin datos de contacto ni navegación).
 */
export function MaintenancePage({ title, message }: MaintenancePageProps) {
  return (
    <main className="maintenance-shell" role="main" aria-live="polite">
      <div className="maintenance-grid" aria-hidden="true" />

      <div className="maintenance-frame">
        <header className="maintenance-header">
          <BrandLogo variant="light" format="official" className="maintenance-logo" />
        </header>

        <section className="maintenance-content">
          <div className="maintenance-rule" aria-hidden="true">
            <span className="maintenance-rule__accent" />
          </div>
          <p className="maintenance-eyebrow">Estado del sitio · Mantenimiento</p>
          <h1 className="maintenance-title">{title}</h1>
          <p className="maintenance-message">{message}</p>
        </section>

        <footer className="maintenance-footer">
          <span>
            © {siteConfig.copyrightYear} {siteConfig.brandName}
          </span>
        </footer>
      </div>
    </main>
  );
}
