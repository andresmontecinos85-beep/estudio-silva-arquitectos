import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { DualButton } from './DualButton';
import { serviceAreas } from '../data/services';
import { siteConfig } from '../data/siteConfig';
import { assetUrl } from '../utils/assetUrl';

export function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(true);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  // Home, Project Detail, and Service Detail start with full-bleed dark hero photography
  const hasDarkHero =
    location.pathname === '/' ||
    location.pathname.startsWith('/proyectos/') ||
    location.pathname.startsWith('/servicios/');

  useEffect(() => {
    const projectHero = document.querySelector<HTMLElement>('.project-hero-full');
    const checkScroll = () => {
      const threshold = projectHero
        ? projectHero.offsetHeight - 64
        : hasDarkHero ? Math.max(window.innerHeight * 0.68, 360) : 10;
      setScrolledPastHero(window.scrollY > threshold);
    };

    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      window.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [hasDarkHero, location.pathname]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isOnHero = hasDarkHero && !scrolledPastHero;

  return (
    <>
      <header className={`navbar ${isOnHero ? 'navbar--on-hero' : 'navbar--on-light'}`}>
        <div className="navbar__inner">
          <Link to="/" className="navbar__brand" aria-label={siteConfig.brandName}>
            <img
              src={assetUrl('/media/brand/isotipo.webp')}
              alt="Estudio Silva Arquitectos"
              width={44}
              height={44}
              decoding="async"
              className="navbar__isotipo"
            />
          </Link>

          <div className="navbar__right">
            <nav className="navbar__quick-links" aria-label="Navegación principal">
              <Link
                to="/proyectos"
                className={`u-underline-link ${location.pathname === '/proyectos' ? 'is-active' : ''}`}
              >
                <span>Portafolio</span>
                <span className="u-underline-bar" />
              </Link>
              <Link
                to="/servicios/centros-comerciales"
                className={`u-underline-link ${location.pathname.startsWith('/servicios/') ? 'is-active' : ''}`}
              >
                <span>Especialidades</span>
                <span className="u-underline-bar" />
              </Link>
              <Link
                to="/contacto"
                className={`u-underline-link ${location.pathname === '/contacto' ? 'is-active' : ''}`}
              >
                <span>Contacto</span>
                <span className="u-underline-bar" />
              </Link>
            </nav>

            <button
              type="button"
              className="burger-btn"
              aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isOpen}
              aria-controls="main-nav-drawer"
              onClick={() => setIsOpen((v) => !v)}
            >
              <span className="burger-btn__line" />
              <span className="burger-btn__line" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`nav-backdrop ${isOpen ? 'is-open' : ''}`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      <aside
        id="main-nav-drawer"
        className={`nav-drawer ${isOpen ? 'is-open' : ''}`}
        aria-label="Menú de navegación"
        aria-hidden={!isOpen}
      >
        <div>
          <div className="nav-drawer__top">
            <Link to="/" onClick={() => setIsOpen(false)}>
              <BrandLogo variant="dark" />
            </Link>
            <button
              type="button"
              className="burger-btn"
              aria-label="Cerrar menú"
              onClick={() => setIsOpen(false)}
            >
              <X size={22} strokeWidth={1.6} />
            </button>
          </div>

          <ul className="nav-drawer__list">
            <li className="nav-drawer__item">
              <Link
                to="/"
                className={`u-underline-link ${location.pathname === '/' ? 'is-active' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                <span>Inicio</span>
                <span className="u-underline-bar" />
              </Link>
            </li>
            <li className="nav-drawer__item">
              <Link
                to="/proyectos"
                className={`u-underline-link ${location.pathname === '/proyectos' ? 'is-active' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                <span>Portafolio</span>
                <span className="u-underline-bar" />
              </Link>
            </li>
            <li className="nav-drawer__item">
              <button
                type="button"
                className="nav-drawer__toggle"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((prev) => !prev)}
              >
                <span>Especialidades</span>
                <ChevronDown
                  size={22}
                  strokeWidth={1.6}
                  className={`nav-drawer__chevron ${servicesOpen ? 'is-open' : ''}`}
                />
              </button>
              <div className={`nav-drawer__sublist ${servicesOpen ? 'is-open' : ''}`}>
                <div className="nav-drawer__sublist-inner">
                  {serviceAreas.map((area) => (
                    <Link
                      key={area.slug}
                      to={`/servicios/${area.slug}`}
                      className="nav-drawer__sublink"
                      onClick={() => setIsOpen(false)}
                    >
                      {area.title}
                    </Link>
                  ))}
                </div>
              </div>
            </li>
            <li className="nav-drawer__item">
              <Link
                to="/#estudio"
                className="u-underline-link"
                onClick={() => setIsOpen(false)}
              >
                <span>El Estudio</span>
                <span className="u-underline-bar" />
              </Link>
            </li>
            <li className="nav-drawer__item">
              <Link
                to="/contacto"
                className={`u-underline-link ${location.pathname === '/contacto' ? 'is-active' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                <span>Contacto</span>
                <span className="u-underline-bar" />
              </Link>
            </li>
          </ul>
        </div>

        <div className="nav-drawer__footer">
          <p className="nav-drawer__cta-title">Hablemos sobre tu próximo proyecto</p>
          <div className="nav-drawer__cta-actions">
            <DualButton
              label="Habla con nosotros"
              href={siteConfig.contact.whatsappHref}
              variant="dark"
              iconArrow
              fullWidth
              onClick={() => setIsOpen(false)}
            />
            <DualButton
              label="Consultar proyecto"
              to="/contacto#formulario"
              variant="outline-dark"
              fullWidth
              onClick={() => setIsOpen(false)}
            />
          </div>
        </div>
      </aside>
    </>
  );
}
