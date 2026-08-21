type VideoScrimProps = {
  /** Lado onde o conteúdo fica no desktop — o scrim é mais denso ali. */
  side: "left" | "right";
  /** Deve espelhar a altura do vídeo no mobile (ex.: "h-[46svh]"). */
  heightClass: string;
  /**
   * Vídeo sangrando por toda a seção (Hero). No mobile o texto fica SOBRE o
   * vídeo, e não abaixo dele, então o degradê precisa de uma rampa longa e
   * contínua: nenhuma faixa opaca, nenhuma emenda no meio da seção.
   */
  fullBleed?: boolean;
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
export function VideoScrim({ side, heightClass, fullBleed = false }: VideoScrimProps) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-x-0 top-0 ${heightClass} lg:inset-0 lg:h-full`}
    >
      {/* Base uniforme: dá unidade cinematográfica e garante um piso de contraste */}
      <div className="absolute inset-0 bg-brand-950/20" />

      {/*
        Mobile. No layout em painel o texto vem depois do vídeo e o degradê
        fecha no rodapé. No full-bleed o texto está por cima do quadro: a
        rampa sobe até ~0,64 de cobertura efetiva na altura do olho (≈5,3:1
        com o texto canvas sobre o pior frame claro) sem nunca chegar ao
        opaco, para que a imagem continue legível de ponta a ponta.
      */}
      <div
        className={`absolute inset-0 lg:hidden ${
          fullBleed
            ? "bg-gradient-to-t from-brand-950/80 via-brand-950/62 via-50% to-brand-950/8"
            : "bg-gradient-to-t from-brand-950 via-brand-950/45 to-brand-950/10"
        }`}
      />

      {/* Desktop: degradê direcional cobrindo a coluna de texto */}
      <div
        className={`absolute inset-0 hidden from-brand-950/88 via-brand-950/70 via-45% to-transparent to-78% lg:block ${
          side === "left" ? "bg-gradient-to-r" : "bg-gradient-to-l"
        }`}
      />
    </div>
  );
}
