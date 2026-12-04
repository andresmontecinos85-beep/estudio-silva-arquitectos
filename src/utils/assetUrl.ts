/**
 * Prefija rutas locales (por ejemplo `/media/...`) con `import.meta.env.BASE_URL`
 * para que funcionen tanto en desarrollo (`/`) como en subrutas de GitHub Pages
 * (`/estudio-silva-arquitectos/`).
 */
export function assetUrl(path: string): string {
  if (!path) return path;
  if (/^(https?:|data:|blob:)/.test(path)) return path;

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}
