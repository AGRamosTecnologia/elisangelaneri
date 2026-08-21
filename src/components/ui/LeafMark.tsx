type LeafMarkProps = {
  className?: string;
};

/**
 * Ramo desenhado a partir do motivo vegetal da logomarca. Serve como
 * pontuação gráfica das seções — a logomarca em si não é repetida
 * decorativamente pela página.
 */
export function LeafMark({ className = "" }: LeafMarkProps) {
  return (
    <svg
      viewBox="0 0 120 40"
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      <path
        d="M2 20c22 0 34-9 48-9s20 9 34 9"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M84 20c8 0 14-4 18-9 1 6-2 11-7 13-4 1.6-8 1-11-4Z"
        fill="currentColor"
        opacity="0.75"
      />
      <path
        d="M84 20c8 .4 14 4.6 17 10-6 1.2-11-.4-14-4-1.6-1.8-2.4-3.8-3-6Z"
        fill="currentColor"
        opacity="0.5"
      />
      <path
        d="M100 20h18"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  );
}

/** Curva orgânica usada como transição entre seções, no lugar de bordas retas. */
export function OrganicDivider({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 96"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M0 96V38c180-32 358-38 534-18 176 20 290 34 438 24 148-10 292-34 468-44v96H0Z"
        fill="currentColor"
      />
    </svg>
  );
}
