interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Vector wordmark faithful to _Material general/image3.svg & image5.svg:
 * "estudio" + "silva" (#DC0D15) + "| arquitectos"
 */
export function BrandLogo({ variant = 'dark', className }: BrandLogoProps) {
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
