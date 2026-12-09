import { assetUrl } from '../utils/assetUrl';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  format?: 'official' | 'wordmark';
  className?: string;
}

/**
 * Logotipo oficial "estudiosilva" (negro + rojo sobre claro; blanco + rojo sobre oscuro),
 * o wordmark vectorial original "estudio silva | arquitectos".
 */
export function BrandLogo({
  variant = 'dark',
  format = 'official',
  className,
}: BrandLogoProps) {
  if (format === 'wordmark') {
    const baseInk = variant === 'light' ? '#FFFFFF' : '#1F1F1F';

    return (
      <svg
        viewBox="0 0 240 26"
        width="210"
        height="23"
        className={className}
        role="img"
        aria-label="Estudio Silva Arquitectos"
      >
        <text
          x="0"
          y="19"
          fill={baseInk}
          fontFamily="var(--font-logo)"
          fontSize="19"
          letterSpacing="-0.01em"
        >
          estudio
          <tspan fill="#DC0D15" fontWeight="700">
            silva
          </tspan>
        </text>
        <rect x="115" y="4" width="1" height="17" fill={baseInk} opacity="0.65" />
        <text
          x="122"
          y="19"
          fill={baseInk}
          fontFamily="var(--font-logo)"
          fontSize="19"
          letterSpacing="-0.01em"
        >
          arquitectos
        </text>
      </svg>
    );
  }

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
