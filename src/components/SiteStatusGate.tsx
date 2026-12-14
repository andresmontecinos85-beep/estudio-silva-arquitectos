import { ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import {
  DEFAULT_MAINTENANCE_STATUS,
  fetchSiteControlStatus,
  getSiteControlUrl,
  isDevMaintenancePreview,
  type SiteControlStatus,
} from '../config/siteControl';
import { MaintenancePage } from './MaintenancePage';
import '../styles/maintenance.css';

interface SiteStatusGateProps {
  children: ReactNode;
}

const MIN_RECHECK_INTERVAL_MS = 10_000;

export function SiteStatusGate({ children }: SiteStatusGateProps) {
  const controlUrl = getSiteControlUrl();
  const devPreview = isDevMaintenancePreview();

  const [checking, setChecking] = useState<boolean>(() => !devPreview && Boolean(controlUrl));
  const [status, setStatus] = useState<SiteControlStatus>(() =>
    devPreview
      ? { ...DEFAULT_MAINTENANCE_STATUS, paused: true }
      : { ...DEFAULT_MAINTENANCE_STATUS, paused: false }
  );

  const lastCheckAtRef = useRef<number>(0);
  const originalTitleRef = useRef<string | null>(null);

  const runCheck = useCallback(
    async (signal?: AbortSignal) => {
      if (!controlUrl || devPreview) return;
      lastCheckAtRef.current = Date.now();
      const next = await fetchSiteControlStatus(controlUrl, signal);
      if (signal?.aborted) return;
      setStatus(next);
      setChecking(false);
    },
    [controlUrl, devPreview]
  );

  // Verificación inicial al cargar la web
  useEffect(() => {
    if (!controlUrl || devPreview) {
      setChecking(false);
      return;
    }

    const controller = new AbortController();
    void runCheck(controller.signal);

    return () => {
      controller.abort();
    };
  }, [controlUrl, devPreview, runCheck]);

  // Re-verificación silenciosa al volver a enfocar la pestaña
  useEffect(() => {
    if (!controlUrl || devPreview) return;

    const handleVisibilityChange = () => {
      if (document.visibilityState !== 'visible') return;
      if (Date.now() - lastCheckAtRef.current < MIN_RECHECK_INTERVAL_MS) return;
      void runCheck();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [controlUrl, devPreview, runCheck]);

  // Ajusta título y meta robots mientras el sitio esté pausado
  useEffect(() => {
    if (status.paused) {
      if (originalTitleRef.current === null) {
        originalTitleRef.current = document.title;
      }
      document.title = `${status.title} — Estudio Silva Arquitectos`;

      let robotsMeta = document.querySelector<HTMLMetaElement>(
        'meta[name="robots"][data-site-control="maintenance"]'
      );
      if (!robotsMeta) {
        robotsMeta = document.createElement('meta');
        robotsMeta.name = 'robots';
        robotsMeta.content = 'noindex, nofollow';
        robotsMeta.setAttribute('data-site-control', 'maintenance');
        document.head.appendChild(robotsMeta);
      }
    } else {
      if (originalTitleRef.current !== null) {
        document.title = originalTitleRef.current;
        originalTitleRef.current = null;
      }
      const robotsMeta = document.querySelector<HTMLMetaElement>(
        'meta[name="robots"][data-site-control="maintenance"]'
      );
      robotsMeta?.remove();
    }
  }, [status.paused, status.title]);

  if (checking) {
    return (
      <div className="site-status-checking" aria-busy="true" aria-label="Verificando disponibilidad">
        <span className="site-status-checking__bar" aria-hidden="true" />
      </div>
    );
  }

  if (status.paused) {
    return <MaintenancePage title={status.title} message={status.message} />;
  }

  return <>{children}</>;
}
