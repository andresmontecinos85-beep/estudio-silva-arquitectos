import { assetUrl } from '../utils/assetUrl';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Logotipo oficial "estudiosilva" (negro + rojo sobre claro; blanco + rojo sobre oscuro).
 */
export function BrandLogo({ variant = 'dark', className }: BrandLogoProps) {
  const src =
    variant === 'light'
      ? assetUrl('/media/brand/logotipo-light.webp')
      : assetUrl('/media/brand/logotipo-dark.webp');

  const classes = ['brand-logo', `brand-logo--${variant}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <img
      src={src}
      alt="Estudio Silva Arquitectos"
      width={175}
      height={31}
      decoding="async"
      className={classes}
    />
  );
}
