interface SilvaMonumentWordmarkProps {
  mode?: 'static' | 'build';
  className?: string;
}

/**
 * Wordmark monumental geometrico "SILVA" (viewBox 1056x220).
 * - mode="static": trazos limpios en currentColor (#EAE6DE) para el anclaje del Hero.
 * - mode="build": 5 bloques solidos (.pre-slab) + recortes en espacio negativo (.pre-cut)
 *   para la coreografia arquitectonica del preloader estilo tyshahello.win.
 */
export function SilvaMonumentWordmark({
  mode = 'static',
  className = '',
}: SilvaMonumentWordmarkProps) {
  if (mode === 'static') {
    return (
      <svg
        viewBox="0 0 1056 220"
        width="1056"
        height="220"
        className={className}
        role="img"
        aria-label="SILVA"
      >
        {/* S */}
        <path
          fill="currentColor"
          d="M 18 0 H 180 Q 198 0 198 18 V 58 H 68 V 88 H 180 Q 198 88 198 106 V 202 Q 198 220 180 220 H 18 Q 0 220 0 202 V 162 H 130 V 132 H 18 Q 0 132 0 114 V 18 Q 0 0 18 0 Z"
        />
        {/* I */}
        <rect x="220" y="0" width="104" height="220" rx="16" fill="currentColor" />
        {/* L */}
        <path
          fill="currentColor"
          d="M 364 0 H 428 Q 444 0 444 16 V 142 H 524 Q 540 142 540 158 V 204 Q 540 220 524 220 H 364 Q 348 220 348 204 V 16 Q 348 0 364 0 Z"
        />
        {/* V */}
        <path
          fill="currentColor"
          d="M 572 0 H 638 L 676 134 L 714 0 H 780 Q 796 0 796 16 V 38 L 736 206 Q 731 220 716 220 H 636 Q 621 220 616 206 L 556 38 V 16 Q 556 0 572 0 Z"
        />
        {/* A */}
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M 858 0 H 1010 Q 1024 0 1027 14 L 1055 204 Q 1057 220 1041 220 H 970 L 956 144 H 912 L 898 220 H 827 Q 811 220 813 204 L 841 14 Q 844 0 858 0 Z M 918 54 V 104 H 950 V 54 Z"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 1056 220"
      width="1056"
      height="220"
      className={className}
      aria-hidden="true"
    >
      {/* 5 bloques arquitectonicos solidos */}
      <rect className="pre-slab" x="0" y="0" width="198" height="220" rx="18" fill="currentColor" />
      <rect className="pre-slab" x="220" y="0" width="104" height="220" rx="16" fill="currentColor" />
      <rect className="pre-slab" x="348" y="0" width="192" height="220" rx="16" fill="currentColor" />
      <rect className="pre-slab" x="556" y="0" width="240" height="220" rx="16" fill="currentColor" />
      <rect className="pre-slab" x="812" y="0" width="244" height="220" rx="16" fill="currentColor" />

      {/* Recortes en espacio negativo (#0b0b0a) */}
      <g className="pre-cuts" fill="#0b0b0a">
        {/* S cortes horizontales */}
        <rect className="pre-cut" data-orig="198px 73px" x="68" y="58" width="132" height="30" />
        <rect className="pre-cut" data-orig="0px 147px" x="-2" y="132" width="132" height="30" />
        {/* L corte superior derecho */}
        <rect className="pre-cut" data-orig="540px 0px" x="444" y="-2" width="98" height="144" />
        {/* V muesca central y angulos laterales */}
        <polygon className="pre-cut" data-orig="676px 0px" points="638,-2 714,-2 676,134" />
        <polygon className="pre-cut" data-orig="556px 220px" points="554,36 620,222 554,222" />
        <polygon className="pre-cut" data-orig="796px 220px" points="798,36 798,222 732,222" />
        {/* A angulos exteriores, arco inferior y vano interior */}
        <polygon className="pre-cut" data-orig="812px 0px" points="810,-2 844,-2 814,206 810,206" />
        <polygon className="pre-cut" data-orig="1056px 0px" points="1058,-2 1024,-2 1054,206 1058,206" />
        <polygon className="pre-cut" data-orig="934px 220px" points="898,222 912,144 956,144 970,222" />
        <rect className="pre-cut" data-orig="934px 79px" x="918" y="54" width="32" height="50" />
      </g>
    </svg>
  );
}
