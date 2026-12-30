import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MoveHorizontal } from 'lucide-react';
import type { StudyMediaItem } from '../data/studies';

gsap.registerPlugin(ScrollTrigger);

interface BeforeAfterRevealProps {
  index: string;
  title: string;
  description: string;
  beforeImage: StudyMediaItem;
  afterImage: StudyMediaItem;
  beforeLabel?: string;
  afterLabel?: string;
}

export function BeforeAfterReveal({
  index,
  title,
  description,
  beforeImage,
  afterImage,
  beforeLabel = 'Modelo arquitectónico',
  afterLabel = 'Espacio habitado',
}: BeforeAfterRevealProps) {
  const wrapperRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const manualRef = useRef(false);
  const [percent, setPercent] = useState(50);
  const [isManual, setIsManual] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      stage.style.setProperty('--reveal', '0.5');
      setPercent(50);
      return;
    }

    stage.style.setProperty('--reveal', '0.08');
    setPercent(8);

    const ctx = gsap.context(() => {
      const progressState = { value: 0.08 };
      gsap.to(progressState, {
        value: 0.92,
        ease: 'none',
        scrollTrigger: {
          trigger: stage,
          start: 'top 74%',
          end: 'bottom 34%',
          scrub: 0.35,
        },
        onUpdate: () => {
          if (manualRef.current) return;
          const v = progressState.value;
          stage.style.setProperty('--reveal', v.toFixed(4));
          setPercent(Math.round(v * 100));
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const handleRangeChange = (value: number) => {
    manualRef.current = true;
    setIsManual(true);
    setPercent(value);
    stageRef.current?.style.setProperty('--reveal', (value / 100).toFixed(4));
  };

  const handleResumeScroll = () => {
    manualRef.current = false;
    setIsManual(false);
    ScrollTrigger.refresh();
  };

  return (
    <article ref={wrapperRef} className="ba-item">
      <div className="ba-item__meta">
        <span className="ba-item__index">{index}</span>
        <div>
          <h3 className="u-h3 ba-item__title">{title}</h3>
          <p className="ba-item__desc">{description}</p>
        </div>
        {isManual && (
          <button type="button" className="ba-item__reset" onClick={handleResumeScroll}>
            Seguir scroll
          </button>
        )}
      </div>

      <div ref={stageRef} className="ba-stage" data-cursor="photo">
        <img
          src={beforeImage.src}
          width={beforeImage.width}
          height={beforeImage.height}
          alt={`${title} — ${beforeLabel}`}
          className="ba-stage__img ba-stage__img--before"
          loading="lazy"
        />
        <img
          src={afterImage.src}
          width={afterImage.width}
          height={afterImage.height}
          alt={`${title} — ${afterLabel}`}
          className="ba-stage__img ba-stage__img--after"
          loading="lazy"
        />

        <div className="ba-stage__divider" aria-hidden="true">
          <span className="ba-stage__handle">
            <MoveHorizontal size={18} strokeWidth={1.75} />
          </span>
        </div>

        <span className="ba-badge ba-badge--left">{afterLabel}</span>
        <span className="ba-badge ba-badge--right">{beforeLabel}</span>

        <input
          type="range"
          min={0}
          max={100}
          value={percent}
          onChange={(event) => handleRangeChange(Number(event.target.value))}
          className="ba-stage__range"
          aria-label={`Comparar ${beforeLabel} y ${afterLabel}: ${title}`}
        />
      </div>
    </article>
  );
}
