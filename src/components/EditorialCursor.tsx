import { useEffect, useRef } from 'react';

export function EditorialCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const el = cursorRef.current;
    if (!el) return;

    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let visible = false;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        curX = targetX;
        curY = targetY;
        visible = true;
        el.classList.add('is-visible');
      }

      const hovered = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      const isInteractive = Boolean(hovered?.closest('a, button, [role="button"], input, select, textarea'));
      const isHeroPhoto = !isInteractive && Boolean(hovered?.closest('[data-cursor="photo"]'));

      el.classList.toggle('is-hot', isInteractive);
      el.classList.toggle('is-photo', isHeroPhoto);
    };

    const onLeave = () => {
      visible = false;
      el.classList.remove('is-visible', 'is-hot', 'is-photo');
    };

    const tick = () => {
      curX += (targetX - curX) * 0.2;
      curY += (targetY - curY) * 0.2;
      el.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div ref={cursorRef} className="ed-cursor" aria-hidden="true">
      <div className="ed-cursor__dot" />
      <div className="ed-cursor__bars">
        <span className="ed-cursor__bar" />
        <span className="ed-cursor__bar" />
        <span className="ed-cursor__bar" />
        <span className="ed-cursor__bar" />
        <span className="ed-cursor__bar" />
      </div>
    </div>
  );
}
