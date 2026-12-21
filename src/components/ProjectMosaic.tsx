import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Project } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

interface ProjectMosaicProps {
  projects: Project[];
}

/**
 * Replica el patron ritmico de Bloom3D: bloques de 5 tarjetas alternando
 * fila de 2 panoramicas (span 3) y fila de 3 cuadradas/verticales (span 2).
 */
function getTileSpanClass(index: number, count: number): string {
  // Completar la última fila incluso con filtros de 3, 4 o 6 obras.
  const tail = count % 5;
  if (tail === 1 && count > 1 && index >= count - 6) return 'mosaic-tile--third';
  if (tail === 3 && index >= count - 3) return 'mosaic-tile--third';
  if (tail === 4 && index >= count - 4) return 'mosaic-tile--wide';
  return index % 5 < 2 ? 'mosaic-tile--wide' : 'mosaic-tile--third';
}

export function ProjectMosaic({ projects }: ProjectMosaicProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tiles = gsap.utils.toArray<HTMLElement>('.mosaic-tile', el);
      if (tiles.length === 0) return;

      gsap.fromTo(
        tiles,
        { y: 24, opacity: 0.85 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power3.out',
          stagger: 0.05,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [projects]);

  return (
    <div ref={gridRef} className="mosaic-grid">
      {projects.map((project, index) => {
        const cover = project.gallery.find((image) => image.src === project.coverImage);
        return (
          <Link
            key={project.slug}
            to={`/proyectos/${project.slug}`}
            className={`mosaic-tile ${getTileSpanClass(index, projects.length)}`}
          >
            <img
              src={project.coverImage}
              width={cover?.width}
              height={cover?.height}
              alt={`${project.title} — ${project.location}`}
              className="mosaic-tile__img"
              loading={index < 4 ? 'eager' : 'lazy'}
            />
            <div className="mosaic-tile__scrim" aria-hidden="true" />
            <div className="mosaic-tile__caption">
              <h3 className="mosaic-tile__title">{project.title}</h3>
              <span className="mosaic-tile__location">{project.location}</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
