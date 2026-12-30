import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PhotoSwipeLightbox from 'photoswipe/lightbox';
import 'photoswipe/style.css';
import { ArrowLeft, Maximize2 } from 'lucide-react';
import { getStudyBySlug } from '../data/studies';
import { BeforeAfterReveal } from '../components/BeforeAfterReveal';
import { DualButton } from '../components/DualButton';
import { SplitNavCards } from '../components/SplitNavCards';
import { CtaBanner } from '../components/CtaBanner';
import { Footer } from '../components/Footer';
import { assetUrl } from '../utils/assetUrl';

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  { id: 'territorio', label: '01 Territorio' },
  { id: 'etapas', label: '02 Etapas' },
  { id: 'cifras', label: '03 Cifras' },
  { id: 'fase-2', label: '04 Fase 2' },
  { id: 'galeria', label: '05 Galería' },
];

export function StudyDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const study = getStudyBySlug(slug);

  const rootRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);

  const [territoryIdx, setTerritoryIdx] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);
  const [activePlanIdx, setActivePlanIdx] = useState(0);
  const [activeChapter, setActiveChapter] = useState('territorio');
  const [showRail, setShowRail] = useState(false);

  useEffect(() => {
    setTerritoryIdx(0);
    setStageIdx(0);
    setActivePlanIdx(0);
    setActiveChapter('territorio');
    setShowRail(false);
  }, [slug]);

  // Parallax suave del Hero (mismo patrón editorial de HomePage)
  useEffect(() => {
    if (!study) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const update = () => {
      const hero = heroRef.current;
      const media = heroMediaRef.current;
      const content = heroContentRef.current;

      if (hero && media && content) {
        const rect = hero.getBoundingClientRect();
        const h = rect.height || window.innerHeight || 1;
        const scrolledPast = Math.max(0, -rect.top);
        const progress = Math.min(Math.max(scrolledPast / h, 0), 1);

        media.style.transform = `translate3d(0, ${progress * 26}%, 0) scale(${1 + progress * 0.14})`;
        content.style.opacity = String(Math.max(0, Math.min(1, 1 - progress * 1.45)));
        content.style.transform = `translate3d(0, ${-progress * 44}px, 0)`;
      }

      rafId = requestAnimationFrame(update);
    };

    rafId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafId);
  }, [study]);

  // PhotoSwipe para plantas, diagramas ampliables y galería curada
  useEffect(() => {
    if (!study || !rootRef.current) return;

    const lightbox = new PhotoSwipeLightbox({
      gallery: rootRef.current,
      children: 'a[data-pswp-src]',
      pswpModule: () => import('photoswipe'),
    });
    lightbox.init();

    return () => lightbox.destroy();
  }, [study]);

  // ScrollTriggers coordinados: rail de capítulos, Acto II, Acto III, KPIs y barras
  useEffect(() => {
    if (!study || !rootRef.current) return;
    const root = rootRef.current;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      // Visibilidad del rail de capítulos tras salir del hero
      if (heroRef.current) {
        ScrollTrigger.create({
          trigger: heroRef.current,
          start: 'bottom 120px',
          onEnter: () => setShowRail(true),
          onLeaveBack: () => setShowRail(false),
        });
      }

      // Capítulo activo
      CHAPTERS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 52%',
          end: 'bottom 52%',
          onEnter: () => setActiveChapter(id),
          onEnterBack: () => setActiveChapter(id),
        });
      });

      // Acto II: Territorio sticky crossfade
      gsap.utils.toArray<HTMLElement>('[data-territory-step]', root).forEach((step) => {
        const idx = Number(step.dataset.territoryStep ?? '0');
        ScrollTrigger.create({
          trigger: step,
          start: 'top 62%',
          end: 'bottom 38%',
          onEnter: () => setTerritoryIdx(idx),
          onEnterBack: () => setTerritoryIdx(idx),
        });
      });

      // Acto III: 4 etapas registradas + corte
      gsap.utils.toArray<HTMLElement>('[data-stage-step]', root).forEach((step) => {
        const idx = Number(step.dataset.stageStep ?? '0');
        ScrollTrigger.create({
          trigger: step,
          start: 'top 62%',
          end: 'bottom 38%',
          onEnter: () => setStageIdx(idx),
          onEnterBack: () => setStageIdx(idx),
        });
      });

      if (!prefersReduced) {
        // Acto IV: contadores KPI
        const kpiWrap = root.querySelector<HTMLElement>('.study-kpis');
        if (kpiWrap) {
          gsap.utils.toArray<HTMLElement>('[data-kpi-target]', kpiWrap).forEach((node) => {
            const target = Number(node.dataset.kpiTarget ?? '0');
            const suffix = node.dataset.kpiSuffix ?? '';
            const state = { val: 0 };

            gsap.to(state, {
              val: target,
              duration: 1.35,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: kpiWrap,
                start: 'top 82%',
                once: true,
              },
              onUpdate: () => {
                node.textContent = `${Math.round(state.val).toLocaleString('es-CL')}${suffix}`;
              },
            });
          });
        }

        // Acto IV: barras programáticas
        const barsWrap = root.querySelector<HTMLElement>('.study-program');
        if (barsWrap) {
          gsap.utils.toArray<HTMLElement>('[data-bar-share]', barsWrap).forEach((bar) => {
            const share = Number(bar.dataset.barShare ?? '0');
            gsap.fromTo(
              bar,
              { scaleX: 0 },
              {
                scaleX: share / 100,
                duration: 1.1,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: barsWrap,
                  start: 'top 84%',
                  once: true,
                },
              }
            );
          });
        }
      }
    }, root);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 260);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [study]);

  if (!study) {
    return (
      <main
        className="container-wide"
        style={{ paddingTop: '10rem', paddingBottom: '6rem', minHeight: '70vh' }}
      >
        <h1 className="u-h1">Estudio no encontrado</h1>
        <p className="u-body-lg" style={{ marginTop: '1rem', marginBottom: '2rem' }}>
          El estudio que buscas no está disponible o cambió de ruta.
        </p>
        <DualButton label="Volver a Estudios" to="/estudios" variant="dark" />
      </main>
    );
  }

  const jumpToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeStage = study.stages.beats[stageIdx] ?? study.stages.beats[0];
  const activePlan = study.phase2.plans[activePlanIdx] ?? study.phase2.plans[0];
  const stageProgress = ((stageIdx + 1) / study.stages.beats.length) * 100;

  return (
    <main ref={rootRef} className="study-detail">
      {/* Rail superior minimalista de progreso (desktop, tras el hero) */}
      <nav
        className={`study-chapter-rail ${showRail ? 'is-visible' : ''}`}
        aria-label="Capítulos del estudio"
      >
        <div className="container-wide study-chapter-rail__inner">
          <span className="study-chapter-rail__title">{study.title}</span>
          <div className="study-chapter-rail__links">
            {CHAPTERS.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                className={`study-chapter-rail__btn ${
                  activeChapter === chapter.id ? 'is-active' : ''
                }`}
                onClick={() => jumpToElement(chapter.id)}
              >
                {chapter.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ACTO I · HERO CINEMATOGRÁFICO */}
      <section ref={heroRef} className="study-hero" data-cursor="photo">
        <div ref={heroMediaRef} className="study-hero__media" aria-hidden="true">
          <img
            src={study.coverImage.src}
            width={study.coverImage.width}
            height={study.coverImage.height}
            alt=""
          />
        </div>
        <div className="study-hero__scrim" aria-hidden="true" />

        <div ref={heroContentRef} className="container-wide study-hero__content">
          <Link to="/estudios" className="study-hero__back u-underline-link">
            <ArrowLeft size={15} strokeWidth={1.8} />
            <span>Estudios</span>
            <span className="u-underline-bar" />
          </Link>

          <div className="study-hero__main">
            <p className="study-hero__eyebrow">{study.eyebrow}</p>
            <h1 className="u-h1 study-hero__title">{study.title}</h1>
            <p className="study-hero__subtitle">{study.subtitle}</p>
          </div>

          <div className="study-hero__telemetry">
            <div>
              <div>{study.heroTelemetry.leftTop}</div>
              <div>{study.heroTelemetry.leftBottom}</div>
            </div>
            <div>
              <div>{study.heroTelemetry.centerTop}</div>
              <div>{study.heroTelemetry.centerBottom}</div>
            </div>
            <div className="study-hero__telemetry-right">
              <div>{study.heroTelemetry.rightTop}</div>
              <div>{study.heroTelemetry.rightBottom}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ACTO II · TERRITORIO, LOTEO E IDEA */}
      <section id="territorio" className="study-territory">
        <div className="container-wide">
          <header className="study-section-head">
            <p className="study-mono-eyebrow">{study.territory.eyebrow}</p>
            <h2 className="u-h2">{study.territory.heading}</h2>
            <p className="u-body-lg study-section-head__lead">{study.territory.lead}</p>
          </header>

          <div className="study-territory__grid">
            <div className="study-territory__steps">
              {study.territory.beats.map((beat, idx) => (
                <article
                  key={beat.id}
                  data-territory-step={idx}
                  className={`study-step-card ${idx === territoryIdx ? 'is-active' : ''}`}
                >
                  <div className="study-step-card__mobile-media">
                    <img
                      src={beat.image.src}
                      width={beat.image.width}
                      height={beat.image.height}
                      alt={beat.alt}
                      loading="lazy"
                    />
                  </div>
                  <div className="study-step-card__head">
                    <span className="study-step-card__code">{beat.code}</span>
                    <span className="study-step-card__tag">{beat.tag ?? beat.stageLabel}</span>
                  </div>
                  <h3 className="u-h3 study-step-card__title">{beat.title}</h3>
                  <p className="study-step-card__body">{beat.body}</p>
                </article>
              ))}
            </div>

            <div className="study-territory__visual" aria-live="polite">
              <div className="study-sticky-frame study-sticky-frame--light">
                {study.territory.beats.map((beat, idx) => (
                  <a
                    key={beat.id}
                    href={beat.image.src}
                    data-pswp-src={beat.image.src}
                    data-pswp-width={beat.image.width}
                    data-pswp-height={beat.image.height}
                    className={`study-sticky-layer ${idx === territoryIdx ? 'is-active' : ''}`}
                    tabIndex={idx === territoryIdx ? 0 : -1}
                    aria-label={`Ampliar ${beat.title}`}
                  >
                    <img
                      src={beat.image.src}
                      width={beat.image.width}
                      height={beat.image.height}
                      alt={beat.alt}
                    />
                  </a>
                ))}
              </div>
              <div className="study-plate-meta study-plate-meta--light">
                <span>
                  {study.territory.beats[territoryIdx]?.code} ·{' '}
                  {study.territory.beats[territoryIdx]?.stageLabel}
                </span>
                <span>
                  {String(territoryIdx + 1).padStart(2, '0')} /{' '}
                  {String(study.territory.beats.length).padStart(2, '0')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACTO III · CONSTRUCCIÓN EN 4 ETAPAS + CORTE */}
      <section id="etapas" className="study-stages">
        <div className="container-wide">
          <header className="study-section-head study-section-head--dark">
            <p className="study-mono-eyebrow study-mono-eyebrow--dark">{study.stages.eyebrow}</p>
            <h2 className="u-h2">{study.stages.heading}</h2>
            <p className="study-section-head__lead study-section-head__lead--dark">
              {study.stages.lead}
            </p>

            <div className="study-stage-nav" role="tablist" aria-label="Selector rápido de etapas">
              {study.stages.beats.map((beat, idx) => (
                <button
                  key={beat.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === stageIdx}
                  className={`study-stage-nav__btn ${idx === stageIdx ? 'is-active' : ''}`}
                  onClick={() => {
                    setStageIdx(idx);
                    jumpToElement(`stage-beat-${beat.id}`);
                  }}
                >
                  <span className="study-stage-nav__code">{beat.code}</span>
                  <span className="study-stage-nav__label">{beat.stageLabel}</span>
                </button>
              ))}
            </div>
          </header>

          <div className="study-stages__grid">
            <div className="study-stages__visual">
              <div className="study-sticky-frame study-sticky-frame--plate">
                {study.stages.beats.map((beat, idx) => (
                  <a
                    key={beat.id}
                    href={beat.image.src}
                    data-pswp-src={beat.image.src}
                    data-pswp-width={beat.image.width}
                    data-pswp-height={beat.image.height}
                    className={`study-sticky-layer ${idx === stageIdx ? 'is-active' : ''}`}
                    tabIndex={idx === stageIdx ? 0 : -1}
                    aria-label={`Ampliar ${beat.title}`}
                  >
                    <img
                      src={beat.image.src}
                      width={beat.image.width}
                      height={beat.image.height}
                      alt={beat.alt}
                    />
                  </a>
                ))}
              </div>
              <div className="study-plate-bar">
                <span className="study-plate-bar__label">
                  {activeStage.code} · {activeStage.stageLabel} — {activeStage.tag}
                </span>
                <span className="study-plate-bar__count">
                  {String(stageIdx + 1).padStart(2, '0')} /{' '}
                  {String(study.stages.beats.length).padStart(2, '0')}
                </span>
              </div>
              <div className="study-plate-progress" aria-hidden="true">
                <span style={{ transform: `scaleX(${stageProgress / 100})` }} />
              </div>
            </div>

            <div className="study-stages__steps">
              {study.stages.beats.map((beat, idx) => (
                <article
                  key={beat.id}
                  id={`stage-beat-${beat.id}`}
                  data-stage-step={idx}
                  className={`study-step-card study-step-card--dark ${
                    idx === stageIdx ? 'is-active' : ''
                  }`}
                >
                  <div className="study-step-card__mobile-media study-step-card__mobile-media--plate">
                    <img
                      src={beat.image.src}
                      width={beat.image.width}
                      height={beat.image.height}
                      alt={beat.alt}
                      loading="lazy"
                    />
                  </div>
                  <div className="study-step-card__head">
                    <span className="study-step-card__code study-step-card__code--dark">
                      {beat.code}
                    </span>
                    <span className="study-step-card__tag study-step-card__tag--dark">
                      {beat.stageLabel} · {beat.tag}
                    </span>
                  </div>
                  <h3 className="u-h3 study-step-card__title study-step-card__title--dark">
                    {beat.title}
                  </h3>
                  <p className="study-step-card__body study-step-card__body--dark">{beat.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ACTO IV · EL PROYECTO EN CIFRAS Y NORMATIVA */}
      <section id="cifras" className="study-metrics">
        <div className="container-wide">
          <header className="study-section-head">
            <p className="study-mono-eyebrow">{study.metrics.eyebrow}</p>
            <h2 className="u-h2">{study.metrics.heading}</h2>
            <p className="u-body-lg study-section-head__lead">{study.metrics.lead}</p>
          </header>

          <div className="study-kpis">
            {study.metrics.kpis.map((kpi) => (
              <div key={kpi.label} className="study-kpi-cell">
                <p
                  className="study-kpi-cell__value"
                  data-kpi-target={kpi.value}
                  data-kpi-suffix={kpi.suffix}
                >
                  {kpi.value.toLocaleString('es-CL')}
                  {kpi.suffix}
                </p>
                <p className="study-kpi-cell__label">{kpi.label}</p>
                <p className="study-kpi-cell__detail">{kpi.detail}</p>
              </div>
            ))}
          </div>

          <div className="study-metrics__columns">
            <div className="study-program">
              <p className="study-mono-eyebrow">Distribución programática (84.200 m²)</p>
              <div className="study-program__list">
                {study.metrics.program.map((item) => (
                  <div key={item.label} className="study-program__row">
                    <div className="study-program__top">
                      <span className="study-program__name">{item.label}</span>
                      <span className="study-program__value">
                        {item.area} · {item.share.toLocaleString('es-CL', { minimumFractionDigits: 1 })} %
                      </span>
                    </div>
                    <div className="study-program__track" aria-hidden="true">
                      <span
                        className="study-program__fill"
                        data-bar-share={item.share}
                        style={{ transform: `scaleX(${item.share / 100})` }}
                      />
                    </div>
                    <p className="study-program__detail">{item.detail}</p>
                  </div>
                ))}
              </div>
              <p className="study-metrics__note">{study.metrics.note}</p>
            </div>

            <div className="study-normative">
              <p className="study-mono-eyebrow">Parámetros Zona V4 P.R.C. / OGUC</p>
              <div className="study-table-wrap">
                <table className="study-table">
                  <thead>
                    <tr>
                      <th>Parámetro</th>
                      <th>Permitido</th>
                      <th>Proyectado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {study.metrics.normative.map((row) => (
                      <tr key={row.parameter}>
                        <td>{row.parameter}</td>
                        <td>{row.permitted}</td>
                        <td className="is-projected">{row.projected}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="study-parking">
                <p className="study-mono-eyebrow">Dotación de estacionamientos (1.646 total)</p>
                <div className="study-parking__grid">
                  {study.metrics.parking.map((item) => (
                    <div key={item.label} className="study-parking__cell">
                      <span className="study-parking__label">{item.label}</span>
                      <strong className="study-parking__val">{item.value}</strong>
                      <span className="study-parking__note">{item.note}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACTO V · FASE 2: ANTEPROYECTO COMERCIAL */}
      <section id="fase-2" className="study-phase2">
        <div className="container-wide">
          <header className="study-section-head study-section-head--dark">
            <p className="study-mono-eyebrow study-mono-eyebrow--dark">{study.phase2.eyebrow}</p>
            <h2 className="u-h2">{study.phase2.heading}</h2>
            <p className="study-section-head__lead study-section-head__lead--dark">
              {study.phase2.lead}
            </p>
          </header>

          {/* Navegador de plantas por nivel */}
          <div className="study-plans">
            <div className="study-plans__tabs" role="tablist" aria-label="Plantas y vista aérea">
              {study.phase2.plans.map((plan, idx) => (
                <button
                  key={plan.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activePlanIdx}
                  className={`study-plans__tab ${idx === activePlanIdx ? 'is-active' : ''}`}
                  onClick={() => setActivePlanIdx(idx)}
                >
                  {plan.label}
                </button>
              ))}
            </div>

            <div className="study-plans__stage">
              <a
                href={activePlan.image.src}
                data-pswp-src={activePlan.image.src}
                data-pswp-width={activePlan.image.width}
                data-pswp-height={activePlan.image.height}
                className="study-plans__media"
                aria-label={`Ampliar ${activePlan.title}`}
              >
                <img
                  src={activePlan.image.src}
                  width={activePlan.image.width}
                  height={activePlan.image.height}
                  alt={activePlan.alt}
                />
                <span className="study-plans__zoom">
                  <Maximize2 size={14} strokeWidth={1.8} />
                  <span>Ampliar lámina</span>
                </span>
              </a>

              <div className="study-plans__info">
                <h3 className="u-h3">{activePlan.title}</h3>
                <p>{activePlan.description}</p>
              </div>
            </div>
          </div>

          {/* 5 Pares antes/después */}
          <div className="study-pairs">
            <div className="study-pairs__head">
              <p className="study-mono-eyebrow study-mono-eyebrow--dark">
                {study.phase2.pairsEyebrow}
              </p>
              <h2 className="u-h2">{study.phase2.pairsHeading}</h2>
              <p className="study-section-head__lead study-section-head__lead--dark">
                {study.phase2.pairsLead}
              </p>
            </div>

            <div className="study-pairs__list">
              {study.phase2.pairs.map((pair) => (
                <BeforeAfterReveal
                  key={pair.id}
                  index={pair.index}
                  title={pair.title}
                  description={pair.description}
                  beforeImage={pair.beforeImage}
                  afterImage={pair.afterImage}
                  beforeLabel={pair.beforeLabel}
                  afterLabel={pair.afterLabel}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ACTO VI · GALERÍA CURADA */}
      <section id="galeria" className="study-gallery">
        <div className="container-wide">
          <header className="study-section-head">
            <p className="study-mono-eyebrow">{study.gallery.eyebrow}</p>
            <h2 className="u-h2">{study.gallery.heading}</h2>
          </header>

          <div className="study-gallery__grid">
            {study.gallery.items.map((item) => (
              <figure
                key={item.id}
                className={`study-gallery__card ${item.wide ? 'study-gallery__card--wide' : ''}`}
              >
                <a
                  href={item.image.src}
                  data-pswp-src={item.image.src}
                  data-pswp-width={item.image.width}
                  data-pswp-height={item.image.height}
                  className="study-gallery__link"
                  data-cursor="photo"
                  aria-label={`Ampliar ${item.title}`}
                >
                  <img
                    src={item.image.src}
                    width={item.image.width}
                    height={item.image.height}
                    alt={item.title}
                    loading="lazy"
                  />
                </a>
                <figcaption className="study-gallery__caption">
                  <strong>{item.title}</strong>
                  <span>{item.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <SplitNavCards
        items={[
          {
            eyebrow: 'Sección',
            title: 'Volver a Estudios',
            ctaLabel: 'Ver todos los estudios',
            to: '/estudios',
            image: study.gallery.items[0].image.src,
          },
          {
            eyebrow: 'Obras construidas',
            title: 'Explorar Portafolio',
            ctaLabel: 'Ver proyectos',
            to: '/proyectos',
            image: assetUrl('/media/projects/centro-comercial-open-kennedy/01.webp'),
          },
        ]}
      />

      <CtaBanner title="¿Evaluamos un terreno o plan maestro juntos?" />
      <Footer />
    </main>
  );
}
