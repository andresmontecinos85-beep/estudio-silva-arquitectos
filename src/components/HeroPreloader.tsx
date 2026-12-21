import { useEffect, useRef, useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { assetUrl } from '../utils/assetUrl';

interface HeroPreloaderProps {
  heroImage: string;
  onReady: () => void;
}

// Reproduce la entrada cinematografica una vez por carga de pagina en la SPA
let introPlayedInSession = false;

export function HeroPreloader({ heroImage, onReady }: HeroPreloaderProps) {
  const [done, setDone] = useState<boolean>(() => {
    if (introPlayedInSession) return true;
    if (typeof window !== 'undefined') {
      return Boolean(window.location.hash) || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  const rootRef = useRef<HTMLDivElement>(null);
  const capTopRef = useRef<HTMLDivElement>(null);
  const capBotRef = useRef<HTMLDivElement>(null);
  const shutLRef = useRef<HTMLDivElement>(null);
  const shutRRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const yearRef = useRef<HTMLSpanElement>(null);

  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  useEffect(() => {
    if (done) {
      introPlayedInSession = true;
      onReadyRef.current();
      return;
    }

    const root = rootRef.current;
    const brand = brandRef.current;
    const shutL = shutLRef.current;
    const shutR = shutRRef.current;
    const capT = capTopRef.current;
    const capB = capBotRef.current;
    if (!root || !brand || !shutL || !shutR || !capT || !capB) {
      onReadyRef.current();
      setDone(true);
      return;
    }

    let cancelled = false;
    let rafId = 0;
    const timers: number[] = [];

    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    const easePre = 'cubic-bezier(0.45, 0, 0.55, 1)';
    const easeBrand = 'cubic-bezier(0.16, 0.84, 0.24, 1)';

    // 1. Fade-in barras telemetricas y logotipo oficial del estudio
    capT.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 260,
      easing: easePre,
      fill: 'forwards',
    });
    capB.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 260,
      easing: easePre,
      fill: 'forwards',
    });
    brand.animate(
      [
        { opacity: 0, transform: 'translate3d(0, 26px, 0) scale(0.96)', filter: 'blur(8px)' },
        { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)', filter: 'blur(0px)' },
      ],
      {
        duration: 520,
        delay: 80,
        easing: easeBrand,
        fill: 'forwards',
      }
    );

    // 2. Contador telemetrico 000/100 y 2015 -> 2026
    const startTime = performance.now();
    const minDuration = 950;

    let assetsReady = false;
    const imgLoader = new Image();
    imgLoader.src = heroImage;
    const decodePromise = imgLoader.decode ? imgLoader.decode().catch(() => {}) : Promise.resolve();
    const fontsPromise = document.fonts ? document.fonts.ready.catch(() => {}) : Promise.resolve();
    Promise.race([
      Promise.all([decodePromise, fontsPromise]),
      new Promise((res) => window.setTimeout(res, 2000)),
    ]).then(() => {
      assetsReady = true;
    });

    const runReveal = () => {
      if (cancelled) return;

      // Abrir cortinas laterales (#0b0b0a)
      shutL.animate(
        [{ transform: 'translateX(0)' }, { transform: 'translateX(-100%)' }],
        { duration: 560, easing: easePre, fill: 'forwards' }
      );
      shutR.animate(
        [{ transform: 'translateX(0)' }, { transform: 'translateX(100%)' }],
        { duration: 560, easing: easePre, fill: 'forwards' }
      );

      // Desvanecer logotipo y barras hacia arriba
      brand.animate(
        [
          { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
          { opacity: 0, transform: 'translate3d(0, -28px, 0) scale(0.98)' },
        ],
        {
          duration: 320,
          delay: 140,
          easing: easePre,
          fill: 'forwards',
        }
      );

      capT.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 220,
        delay: 220,
        easing: easePre,
        fill: 'forwards',
      });
      capB.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 220,
        delay: 220,
        easing: easePre,
        fill: 'forwards',
      });

      // Iniciar blur-reveal del titular del Hero cuando se abren las cortinas
      timers.push(
        window.setTimeout(() => {
          if (cancelled) return;
          document.documentElement.style.overflow = prevOverflow;
          introPlayedInSession = true;
          onReadyRef.current();
          root.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 240,
            easing: 'ease-out',
            fill: 'forwards',
          });
        }, 420)
      );

      timers.push(
        window.setTimeout(() => {
          if (!cancelled) setDone(true);
        }, 700)
      );
    };

    const tick = (now: number) => {
      if (cancelled) return;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / minDuration, 1);

      if (pctRef.current) {
        pctRef.current.textContent = `${String(Math.round(progress * 100)).padStart(3, '0')} / 100`;
      }
      if (yearRef.current) {
        const y = Math.round(2015 + progress * (2026 - 2015));
        yearRef.current.textContent = `2015 → ${y}`;
      }

      if (progress >= 1 && assetsReady) {
        runReveal();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const skipIntro = () => {
      if (cancelled) return;
      cancelled = true;
      cancelAnimationFrame(rafId);
      timers.forEach((t) => window.clearTimeout(t));
      root.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 200,
        easing: 'ease-out',
        fill: 'forwards',
      });
      window.setTimeout(() => {
        document.documentElement.style.overflow = prevOverflow;
        introPlayedInSession = true;
        onReadyRef.current();
        setDone(true);
      }, 210);
    };

    window.addEventListener('pointerdown', skipIntro, { once: true });
    window.addEventListener('keydown', skipIntro, { once: true });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      timers.forEach((t) => window.clearTimeout(t));
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener('pointerdown', skipIntro);
      window.removeEventListener('keydown', skipIntro);
    };
  }, [done, heroImage]);

  if (done) return null;

  return (
    <div ref={rootRef} className="hero-pre" aria-hidden="true">
      <div className="hero-pre__photo">
        <img src={heroImage} alt="" />
        <div className="shade-hero" />
      </div>

      <div ref={shutLRef} className="hero-pre__shut-l" />
      <div ref={shutRRef} className="hero-pre__shut-r" />

      <div ref={capTopRef} className="hero-pre__cap-t">
        <span>ESTUDIO SILVA ARQUITECTOS</span>
        <span>LAS CONDES · SANTIAGO</span>
        <span>36+ PROYECTOS DESARROLLADOS</span>
        <span ref={yearRef} className="hero-pre__cap-r">
          2015 → 2015
        </span>
      </div>

      <div ref={capBotRef} className="hero-pre__cap-b">
        <span>ARQUITECTURA &amp; DISEÑO INTEGRAL</span>
        <span>33.4048° S · 70.5750° W</span>
        <span>COMERCIAL · VIVIENDA · SALUD</span>
        <span ref={pctRef} className="hero-pre__cap-r">
          000 / 100
        </span>
      </div>

      <div ref={brandRef} className="hero-pre__brand">
        <img
          src={assetUrl('/media/brand/isotipo.webp')}
          alt=""
          width={88}
          height={88}
          className="hero-pre__isotipo"
        />
        <BrandLogo variant="light" />
      </div>
    </div>
  );
}
