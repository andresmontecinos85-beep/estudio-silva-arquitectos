import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { DualButton } from './DualButton';
import { siteConfig } from '../data/siteConfig';
import { assetUrl } from '../utils/assetUrl';

export function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  const hasDarkHero =
    location.pathname === '/' ||
    location.pathname.startsWith('/proyectos/') ||
    location.pathname.startsWith('/estudios/');

  useEffect(() => {
    const header = document.querySelector<HTMLElement>('.navbar');
    const projectHero = document.querySelector<HTMLElement>('.project-hero-full, .study-hero');
    const checkScroll = () => {
      const threshold = projectHero
        ? Math.max(0, projectHero.offsetHeight - (header?.offsetHeight ?? 0) - 4)
        : hasDarkHero ? Math.max(window.innerHeight * 0.68, 360) : 10;
      setScrolledPastHero(window.scrollY >= threshold);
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

  const links = siteConfig.navigation.map(({ label, to }) => {
    const active = to.includes('#')
      ? to === location.pathname + location.hash
      : location.pathname.startsWith(to);
    return (
      <Link
        key={to}
        to={to}
        className={`u-underline-link ${active ? 'is-active' : ''}`}
        aria-current={active ? 'location' : undefined}
        onClick={() => setIsOpen(false)}
      >
        <span>{label}</span>
        <span className="u-underline-bar" />
      </Link>
    );
  });

  return (
    <>
      <header className={`navbar ${isOnHero ? 'navbar--on-hero' : 'navbar--on-light'}`}>
        <div className="navbar__inner">
          <Link to="/" className="navbar__brand" aria-label={siteConfig.brandName}>
            <img
              src={assetUrl('/media/brand/isotipo.webp')}
              alt="Estudio Silva Arquitectos"
              width={80}
              height={80}
              decoding="async"
              className="navbar__isotipo"
            />
          </Link>

          <div className="navbar__right">
            <nav className="navbar__quick-links" aria-label="Navegación principal">
              {links}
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
        inert={!isOpen}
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
            {links.map((link) => (
              <li key={link.key} className="nav-drawer__item">{link}</li>
            ))}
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
