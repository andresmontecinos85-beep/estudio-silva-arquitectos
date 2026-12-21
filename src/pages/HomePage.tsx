import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteConfig } from '../data/siteConfig';
import { assetUrl } from '../utils/assetUrl';
import { getFeaturedProjects } from '../data/projects';
import { DualButton } from '../components/DualButton';
import { ProjectMosaic } from '../components/ProjectMosaic';
import { SplitAccordionSection } from '../components/SplitAccordionSection';
import { CtaBanner } from '../components/CtaBanner';
import { FaqSection } from '../components/FaqSection';
import { Footer } from '../components/Footer';
import { HeroPreloader } from '../components/HeroPreloader';

gsap.registerPlugin(ScrollTrigger);

const HERO_FILE_LABELS = [
  'OPEN_KENNEDY.JPG',
  'ALBAMAR.JPG',
  'ARBOLEDA.JPG',
  'PASEO_DUNAS.JPG',
];

export function HomePage() {
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroReady, setHeroReady] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const featuredProjects = getFeaturedProjects();
  const slides = siteConfig.heroSlides;
  const activeSlide = slides[heroIdx];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIdx((i) => (i + 1) % slides.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  // Animaciones de scroll estilo tyshahello.win sobre el Hero original:
  // parallax + zoom de fondo, ascenso + desvanecimiento del bloque inferior y tilt 3D de salida
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const updateHeroScroll = () => {
      const hero = heroRef.current;
      const media = heroMediaRef.current;
      const content = heroContentRef.current;

      if (hero && media && content) {
        const rect = hero.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const h = rect.height || vh;

        const scrolledPast = Math.max(0, -rect.top);
        const a = Math.min(Math.max(scrolledPast / h, 0), 1);

        media.style.transform = `translate3d(0, ${a * 30}%, 0) scale(${1 + a * 0.18})`;

        const fadeOpacity = Math.max(0, Math.min(1, 1 - a * 1.55));
        content.style.opacity = String(fadeOpacity);
        content.style.transform = `translate3d(0, ${-a * 52}px, 0)`;

        const exitProgress = Math.min(Math.max((vh - rect.bottom) / (vh * 0.85), 0), 1);
        const c = (1 - Math.cos(Math.PI * exitProgress)) / 2;
        if (c > 0.001) {
          hero.style.transform = `perspective(1800px) rotateX(${(3.5 * c).toFixed(3)}deg) scale(${(
            1 -
            0.012 * c
          ).toFixed(4)})`;
        } else {
          hero.style.transform = 'none';
        }
      }

      rafId = requestAnimationFrame(updateHeroScroll);
    };

    rafId = requestAnimationFrame(updateHeroScroll);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const nums = gsap.utils.toArray<HTMLElement>('[data-count-target]', el);
      nums.forEach((node) => {
        const target = Number(node.dataset.countTarget ?? '0');
        const suffix = node.dataset.countSuffix ?? '';
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
          onUpdate: () => {
            node.textContent = `${Math.round(counter.val)}${suffix}`;
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <main>
      <HeroPreloader heroImage={slides[0].src} onReady={() => setHeroReady(true)} />

      {/* 1. HERO FULL-BLEED ORIGINAL + ANIMACIONES TYSHA + TELEMETRIA */}
      <section ref={heroRef} className="hero-section" data-cursor="photo">
        <div ref={heroMediaRef} className="hero-media" data-hero-img aria-hidden="true">
          {slides.map((slide, idx) => (
            <div key={slide.src} className={`hero-slide ${idx === heroIdx ? 'is-active' : ''}`}>
              <img src={slide.src} alt={slide.alt} />
            </div>
          ))}
        </div>
        <div className="shade-hero" aria-hidden="true" />

        <div ref={heroContentRef} className="container-wide hero-content" data-hero-fade>
          <div className="hero-grid">
            <div className={`hero-text rv-blur ${heroReady ? 'is-in' : ''}`}>
              <p className="hero-eyebrow">{siteConfig.tagline}</p>
              <h1 className="u-h1">{siteConfig.heroHeadline}</h1>
            </div>

            <div className="hero-right">
              <div
                className={`hero-logotipo rv-blur ${heroReady ? 'is-in' : ''}`}
                style={{ transitionDelay: heroReady ? '80ms' : '0ms' }}
              >
                <img
                  src={assetUrl('/media/brand/logotipo-light.webp')}
                  alt="Estudio Silva Arquitectos"
                  width={370}
                  height={31}
                  decoding="async"
                />
              </div>

              <div
                className={`hero-actions rv-blur ${heroReady ? 'is-in' : ''}`}
                style={{ transitionDelay: heroReady ? '140ms' : '0ms' }}
              >
                <DualButton label="Portafolio" to="/proyectos" variant="glass" />
                <DualButton label="Iniciar proyecto" to="/contacto" variant="light" />
              </div>
            </div>
          </div>

          {/* Barra de telemetria conservada */}
          <div
            className={`hero-tysha-telemetry rv-blur ${heroReady ? 'is-in' : ''}`}
            style={{ transitionDelay: heroReady ? '200ms' : '0ms' }}
          >
            <div>
              <div>38+ PROYECTOS</div>
              <div>500.000+ M² PROYECTADOS</div>
            </div>

            <div>
              <div className="hero-tysha-tel-nowrap">33.4048° S · 70.5750° W</div>
              <div className="hero-tysha-tel-nowrap">LAS CONDES · SANTIAGO</div>
            </div>

            <div className="hero-tysha-tel-files">
              {slides.map((slide, idx) => (
                <button
                  key={slide.slug}
                  type="button"
                  className={`hero-tysha-file-btn ${idx === heroIdx ? 'is-active' : ''}`}
                  onClick={() => setHeroIdx(idx)}
                >
                  {HERO_FILE_LABELS[idx] ?? `${slide.slug.toUpperCase()}.JPG`}
                </button>
              ))}
              <Link
                to={`/proyectos/${activeSlide.slug}`}
                className="u-underline-link"
                style={{ color: '#ffffff', marginLeft: '0.25rem' }}
              >
                <span>↗ FICHA</span>
                <span className="u-underline-bar" />
              </Link>
            </div>

            <div className="hero-tysha-tel-right">
              <div>SCROLL ↓</div>
              <div>2015 → 2026</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED PROJECTS MOSAIC */}
      <section className="section-portfolio">
        <div className="section-header-center">
          <p className="u-eyebrow" style={{ marginBottom: '0.75rem' }}>
            Selección del estudio
          </p>
          <h2 className="u-h2">Proyectos Destacados</h2>
        </div>

        <ProjectMosaic projects={featuredProjects} />

        <div className="portfolio-cta-row">
          <DualButton label="Explorar portafolio completo" to="/proyectos" variant="dark" />
        </div>
      </section>

      {/* 3. STUDIO INTRO, STATS & TEAM */}
      <section id="estudio" className="section-about">
        <div className="container-wide">
          <div className="about-manifesto">
            <p className="u-eyebrow" style={{ marginBottom: '1rem' }}>
              Estudio · Desde {siteConfig.foundedYear}
            </p>
            <h2 className="u-h2">{siteConfig.manifesto}</h2>
            <p className="u-body-lg about-history">{siteConfig.approach}</p>
          </div>

          <div ref={statsRef} className="stats-grid">
            {siteConfig.stats.map((stat) => (
              <div key={stat.label} className="stat-cell">
                <p
                  className="stat-cell__value"
                  data-count-target={stat.value}
                  data-count-suffix={stat.suffix}
                >
                  {stat.value}
                  {stat.suffix}
                </p>
                <p className="stat-cell__label">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="team-editorial">
            <div className="team-photo-wrap">
              <img
                src={siteConfig.teamPhoto.src}
                width={siteConfig.teamPhoto.width}
                height={siteConfig.teamPhoto.height}
                alt="Equipo de Estudio Silva Arquitectos"
                loading="lazy"
              />
            </div>

            <div>
              <h3 className="u-h3">Nuestro equipo</h3>
              <div className="team-groups">
                {siteConfig.teamGroups.map((group) => (
                  <div key={group.role} className="team-group">
                    <p className="team-group__role">{group.role}</p>
                    <p className="team-group__names">{group.members.join('  ·  ')}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="studio-clients">
            <h3 className="u-h3">Nuestros Clientes</h3>
            <p className="u-body-lg">Hemos trabajado con…</p>
            <ul className="client-logos">
              {siteConfig.clients.map(({ name, logo, darkBackground }) => (
                <li key={name} title={name}>
                  {logo ? (
                    <img
                      className={darkBackground ? 'client-logo--dark' : undefined}
                      src={assetUrl(`/media/clients/${logo}`)}
                      alt={name}
                      loading="lazy"
                    />
                  ) : (
                    <span>{name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. WHY WORK WITH US (50/50 SPLIT) */}
      <SplitAccordionSection
        eyebrow="Metodología"
        heading="¿Por qué trabajar con nosotros?"
        items={siteConfig.advantages}
      />

      {/* 5. MID-PAGE CTA BANNER */}
      <CtaBanner />

      {/* 6. FAQ */}
      <FaqSection items={siteConfig.homeFaqs} />

      {/* 7. FOOTER */}
      <Footer />
    </main>
  );
}
