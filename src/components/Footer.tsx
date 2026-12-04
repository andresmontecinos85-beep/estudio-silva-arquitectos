import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe, Instagram, Linkedin } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { serviceAreas } from '../data/services';
import { DualButton } from './DualButton';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer className="section-footer">
      <div className="container-wide">
        <div className="footer-top">
          <div className="footer-cta">
            <BrandLogo variant="light" />
            <h2 className="u-h2">Hablemos sobre tu próximo proyecto</h2>
            <DualButton label="Solicitar propuesta" to="/contacto" variant="light" />
          </div>

          <div className="footer-cols">
            <div>
              <p className="footer-col__heading">Navegación</p>
              <ul className="footer-col__list">
                <li>
                  <Link to="/proyectos" className="u-underline-link">
                    <span>Portafolio</span>
                    <span className="u-underline-bar" />
                  </Link>
                </li>
                <li>
                  <Link to="/#estudio" className="u-underline-link">
                    <span>El Estudio</span>
                    <span className="u-underline-bar" />
                  </Link>
                </li>
                <li>
                  <Link to="/contacto" className="u-underline-link">
                    <span>Contacto</span>
                    <span className="u-underline-bar" />
                  </Link>
                </li>
                {serviceAreas.slice(0, 3).map((s) => (
                  <li key={s.slug}>
                    <Link to={`/servicios/${s.slug}`} className="u-underline-link">
                      <span>{s.shortTitle}</span>
                      <span className="u-underline-bar" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="footer-col__heading">Contacto</p>
              <ul className="footer-col__list">
                <li>
                  <a href={`mailto:${siteConfig.contact.email}`} className="u-underline-link">
                    <span>{siteConfig.contact.email}</span>
                    <span className="u-underline-bar" />
                  </a>
                </li>
                <li>
                  <a href={siteConfig.contact.phoneHref} className="u-underline-link">
                    <span>{siteConfig.contact.phoneDisplay}</span>
                    <span className="u-underline-bar" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="footer-col__heading">Oficina</p>
              <p style={{ fontSize: '0.9375rem', lineHeight: 1.6, color: '#ffffff' }}>
                {siteConfig.contact.address}
              </p>
            </div>

            <div>
              <p className="footer-col__heading">Redes</p>
              <div className="socials-row">
                <a
                  href={siteConfig.contact.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-square-btn social-square-btn--dark"
                  aria-label="Instagram Estudio Silva"
                >
                  <Instagram size={18} strokeWidth={1.6} />
                </a>
                <a
                  href={siteConfig.contact.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-square-btn social-square-btn--dark"
                  aria-label="LinkedIn Estudio Silva"
                >
                  <Linkedin size={18} strokeWidth={1.6} />
                </a>
                <a
                  href={siteConfig.contact.socials.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-square-btn social-square-btn--dark"
                  aria-label="Portafolio externo Estudio Silva"
                >
                  <Globe size={18} strokeWidth={1.6} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            {siteConfig.brandName} © {siteConfig.copyrightYear}
          </span>
          <button
            type="button"
            onClick={() => setPrivacyOpen(true)}
            className="u-underline-link"
          >
            <span>Política de Privacidad</span>
            <span className="u-underline-bar" />
          </button>
        </div>
      </div>

      {privacyOpen && (
        <div
          className="privacy-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-title"
          onClick={() => setPrivacyOpen(false)}
        >
          <div className="privacy-modal-card" onClick={(e) => e.stopPropagation()}>
            <h3 id="privacy-title" className="u-h3">
              Política de Privacidad
            </h3>
            <p className="u-body-lg">
              La información proporcionada a través de los formularios de contacto de{' '}
              {siteConfig.brandName} se utiliza exclusivamente para responder consultas
              profesionales, cotizaciones de proyectos de arquitectura y coordinación de reuniones.
              No compartimos ni cedemos datos a terceros.
            </p>
            <div>
              <DualButton label="Cerrar" variant="dark" onClick={() => setPrivacyOpen(false)} />
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
