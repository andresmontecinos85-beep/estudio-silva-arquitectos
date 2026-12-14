export interface SiteControlStatus {
  paused: boolean;
  title: string;
  message: string;
  updatedAt: string | null;
}

export const DEFAULT_MAINTENANCE_STATUS: SiteControlStatus = {
  paused: false,
  title: 'Sitio en mantenimiento',
  message:
    'Estamos realizando trabajos de mantenimiento y actualización. Volveremos a estar disponibles a la brevedad.',
  updatedAt: null,
};

/**
 * URL del control externo (Cloudflare Worker).
 *
 * Se toma primero desde la variable de entorno VITE_SITE_CONTROL_URL
 * (definida en .env.local o en GitHub Actions Variables).
 *
 * Opcionalmente, una vez desplegado tu Worker en Cloudflare, puedes pegar
 * su URL pública aquí como respaldo (NO es un secreto; la contraseña solo
 * vive en Cloudflare Secrets) para que cualquier compilación o mudanza
 * de servidor conserve la conexión automáticamente.
 *
 * Ejemplo: 'https://esa-site-control.tu-subdominio.workers.dev'
 */
const FALLBACK_CONTROL_URL = 'https://esa-control.site-ops-cl.workers.dev';

const STATUS_FETCH_TIMEOUT_MS = 3500;

export function getSiteControlUrl(): string {
  const raw = import.meta.env.VITE_SITE_CONTROL_URL || FALLBACK_CONTROL_URL;
  return raw.trim().replace(/\/+$/, '');
}

export function isDevMaintenancePreview(): boolean {
  if (!import.meta.env.DEV || typeof window === 'undefined') {
    return false;
  }
  const params = new URLSearchParams(window.location.search);
  return params.get('preview') === 'mantenimiento';
}

/**
 * Consulta el estado en el control externo.
 * Política fail-open: si falla la red o vence el timeout, devuelve paused=false
 * para evitar caídas accidentales del sitio.
 */
export async function fetchSiteControlStatus(
  controlUrl: string,
  externalSignal?: AbortSignal
): Promise<SiteControlStatus> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), STATUS_FETCH_TIMEOUT_MS);

  const onExternalAbort = () => controller.abort();
  externalSignal?.addEventListener('abort', onExternalAbort, { once: true });

  try {
    const endpoint = `${controlUrl}/status?t=${Date.now()}`;
    const response = await fetch(endpoint, {
      method: 'GET',
      mode: 'cors',
      cache: 'no-store',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });

    if (!response.ok) {
      return { ...DEFAULT_MAINTENANCE_STATUS, paused: false };
    }

    const data: unknown = await response.json();
    if (!data || typeof data !== 'object') {
      return { ...DEFAULT_MAINTENANCE_STATUS, paused: false };
    }

    const record = data as Record<string, unknown>;
    return {
      paused: Boolean(record.paused),
      title:
        typeof record.title === 'string' && record.title.trim()
          ? record.title.trim()
          : DEFAULT_MAINTENANCE_STATUS.title,
      message:
        typeof record.message === 'string' && record.message.trim()
          ? record.message.trim()
          : DEFAULT_MAINTENANCE_STATUS.message,
      updatedAt: typeof record.updatedAt === 'string' ? record.updatedAt : null,
    };
  } catch {
    // Fail-open: si el servicio externo no responde o falla la red, mostrar la web normal
    return { ...DEFAULT_MAINTENANCE_STATUS, paused: false };
  } finally {
    window.clearTimeout(timeoutId);
    externalSignal?.removeEventListener('abort', onExternalAbort);
  }
}
