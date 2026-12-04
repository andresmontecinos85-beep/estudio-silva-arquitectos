import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { serviceAreas } from '../data/services';

export function ServicesCarousel3D() {
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerStartX = useRef<number | null>(null);
  const total = serviceAreas.length;

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) next();
      else prev();
    }
  };

  return (
    <div className="carousel-3d-shell">
      <div
        className="carousel-3d-stage"
        role="region"
        aria-label="Áreas de especialidad"
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') next();
          if (e.key === 'ArrowLeft') prev();
        }}
      >
        {serviceAreas.map((service, idx) => {
          const offset = getOffset(idx);
          const abs = Math.abs(offset);
          const visible = abs <= 2;

          // Cylindrical 3D arc transformation inspired by Bloom3D
          const translateX = offset * 330;
          const translateZ = -abs * 170;
          const rotateY = -offset * 16;
          const scale = Math.max(0.76, 1 - abs * 0.11);
          const opacity = visible ? Math.max(0.25, 1 - abs * 0.32) : 0;
          const zIndex = 10 - abs;

          return (
            <article
              key={service.slug}
              className="carousel-3d-card"
              style={{
                transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex,
                pointerEvents: visible ? 'auto' : 'none',
              }}
              onClick={() => {
                if (offset !== 0) setActiveIndex(idx);
              }}
            >
              <img src={service.carouselImage} alt={service.title} loading="lazy" />
              <div className="carousel-3d-card__scrim" aria-hidden="true" />
              <div className="carousel-3d-card__content">
                <span className="carousel-3d-card__index">
                  {String(idx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
                <h3 className="carousel-3d-card__title">{service.title}</h3>
                <Link
                  to={`/servicios/${service.slug}`}
                  className="u-underline-link group-hover-underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span>Ver especialidad</span>
                  <span className="u-underline-bar" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <div className="carousel-3d-controls">
        <button
          type="button"
          className="carousel-3d-arrow"
          onClick={prev}
          aria-label="Especialidad anterior"
        >
          <ArrowLeft size={18} strokeWidth={1.6} />
        </button>
        <span className="carousel-3d-counter">
          {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <button
          type="button"
          className="carousel-3d-arrow"
          onClick={next}
          aria-label="Siguiente especialidad"
        >
          <ArrowRight size={18} strokeWidth={1.6} />
        </button>
      </div>
    </div>
  );
}
