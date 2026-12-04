import { useEffect, useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { BrandLogo } from './BrandLogo';

export function Preloader() {
  const [hidden, setHidden] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('es_preloader_seen') === '1';
    } catch {
      return false;
    }
  });
  const [removed, setRemoved] = useState<boolean>(hidden);

  useEffect(() => {
    if (hidden) return;
    const hideTimer = window.setTimeout(() => {
      setHidden(true);
      try {
        sessionStorage.setItem('es_preloader_seen', '1');
      } catch {
        // Ignore storage restrictions
      }
    }, 520);

    const removeTimer = window.setTimeout(() => {
      setRemoved(true);
    }, 1150);

    return () => {
      window.clearTimeout(hideTimer);
      window.clearTimeout(removeTimer);
    };
  }, [hidden]);

  if (removed) return null;

  return (
    <div className={`u-preloader ${hidden ? 'is-done' : ''}`} aria-hidden="true">
      <div className="u-preloader__frame">
        <img src={siteConfig.preloaderImage} alt="" />
      </div>
      <BrandLogo variant="dark" />
    </div>
  );
}
