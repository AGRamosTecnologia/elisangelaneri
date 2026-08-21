type VideoScrimProps = {
  /** Lado onde o conteúdo fica no desktop — o scrim é mais denso ali. */
  side: "left" | "right";
  /** Deve espelhar a altura do vídeo no mobile (ex.: "h-[46svh]"). */
  heightClass: string;
};

/**
 * Scrim de legibilidade sobre os vídeos.
 *
 * As opacidades não são estéticas, são calculadas: com texto claro
 * (luminância ~0,87) sobre um frame branco, só se atinge 4,5:1 quando o
 * scrim cobre ~60% ou mais; abaixo disso o texto falha assim que a cena
 * clareia. As camadas combinadas garantem ~0,73 de cobertura mínima na
 * coluna de texto e mantêm o outro lado do quadro visível.
 */
export function VideoScrim({ side, heightClass }: VideoScrimProps) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-x-0 top-0 ${heightClass} lg:inset-0 lg:h-full`}
    >
      {/* Base uniforme: dá unidade cinematográfica e garante um piso de contraste */}
      <div className="absolute inset-0 bg-brand-950/20" />

      {/* Mobile: o texto fica abaixo do vídeo, então o degradê fecha no rodapé */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/45 to-brand-950/10 lg:hidden" />

      {/* Desktop: degradê direcional cobrindo a coluna de texto */}
      <div
        className={`absolute inset-0 hidden from-brand-950/88 via-brand-950/70 via-45% to-transparent to-78% lg:block ${
          side === "left" ? "bg-gradient-to-r" : "bg-gradient-to-l"
        }`}
      />
    </div>
  );
}
