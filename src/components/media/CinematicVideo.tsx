"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useIsCompact, usePrefersReducedMotion } from "@/lib/motion";

/**
 * Estado de reprodução de um vídeo, válido apenas enquanto a página estiver
 * aberta. Nada é persistido (sem storage, cookie ou servidor): um F5
 * reconstrói tudo e libera cada vídeo para tocar uma vez novamente.
 */
type PlaybackState = "notStarted" | "playing" | "paused" | "ended";

type CinematicVideoProps = {
  /** Nome base em /public/videos, sem extensão. Ex.: "hero" */
  name: string;
  /**
   * Descrição da cena. Não é lida como alt (o vídeo é mídia de fundo e o
   * conteúdo textual da seção carrega o significado), mas documenta o take
   * e alimenta o title do controle de reprodução manual.
   */
  scene: string;
  /** O vídeo do Hero carrega imediatamente; os demais só perto da viewport. */
  priority?: boolean;
  /** Classes de object-position, ajustadas por vídeo para não cortar rostos. */
  objectPosition?: string;
  /**
   * Mídia estritamente decorativa (Hero): nunca oferece nenhuma superfície
   * de reprodução — nem o botão manual de `prefers-reduced-motion`. Se o
   * autoplay for recusado (iOS em baixo consumo, economia de dados, política
   * do navegador), o poster estático permanece e é isso.
   */
  decorative?: boolean;
  className?: string;
};

export function CinematicVideo({
  name,
  scene,
  priority = false,
  objectPosition = "object-center",
  decorative = false,
  className = "",
}: CinematicVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  // Variante 720p no mobile: metade do peso, mesma composição
  const isCompact = useIsCompact();

  const [shouldLoad, setShouldLoad] = useState(priority);
  const [manuallyPlaying, setManuallyPlaying] = useState(false);
  const [playbackState, setPlaybackState] = useState<PlaybackState>("notStarted");
  /**
   * Só vira `true` no evento real `playing`. Até lá o vídeo fica renderizado
   * porém invisível, com o poster por cima — é essa camada, e não um seletor
   * experimental de shadow DOM, que garante que nenhum botão nativo de play
   * do WebKit chegue a ser visto.
   */
  const [hasPlayed, setHasPlayed] = useState(false);

  // Espelho em ref: o callback do observer precisa do valor corrente, não do
  // capturado no fechamento em que foi criado.
  const hasEndedRef = useRef(false);
  const hasEnded = playbackState === "ended";

  // Carrega o arquivo só quando a seção se aproxima da viewport
  useEffect(() => {
    if (shouldLoad) return;
    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [shouldLoad]);

  // Acompanha as transições de estado a partir dos eventos do próprio vídeo
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // React não serializa `muted` no HTML do servidor. Sem a propriedade
    // aplicada de fato, o iOS trata o autoplay como reprodução com som e o
    // recusa — que é justamente quando o botão nativo apareceria.
    video.muted = true;

    const onPlaying = () => {
      setHasPlayed(true);
      setPlaybackState("playing");
    };
    const onPause = () => {
      // Alguns navegadores emitem `pause` junto com `ended`; o fim tem
      // precedência, senão o vídeo voltaria a ser considerado pausado.
      if (!video.ended) setPlaybackState("paused");
    };
    const onEnded = () => {
      hasEndedRef.current = true;
      setPlaybackState("ended");
    };

    video.addEventListener("playing", onPlaying);
    video.addEventListener("pause", onPause);
    video.addEventListener("ended", onEnded);

    // O <video autoplay> do HTML do servidor pode começar a tocar durante o
    // parse, ANTES desta hidratação — nesse caso `playing` já passou e os
    // listeners acima nunca o veriam: o vídeo ficaria em opacity 0 sob o
    // poster para sempre. Sincronizamos com o estado real do elemento.
    if (video.ended) {
      hasEndedRef.current = true;
      setHasPlayed(true);
      setPlaybackState("ended");
    } else if (!video.paused && video.readyState >= 2) {
      onPlaying();
    }

    return () => {
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("ended", onEnded);
    };
  }, []);

  /**
   * Reprodução única por carregamento da página.
   *
   * Entrar na viewport dá play; sair pausa; voltar retoma do mesmo ponto —
   * nunca reiniciamos `currentTime`. Depois de `ended` o observer é
   * desligado de vez, então nem scroll nem resize conseguem chamar play()
   * outra vez, e o último frame permanece na tela (o poster não reaparece).
   */
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad) return;
    if (prefersReducedMotion && !manuallyPlaying) {
      video.pause();
      return;
    }
    if (hasEndedRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (hasEndedRef.current) {
            observer.disconnect();
            return;
          }
          if (entry.isIntersecting) {
            // play() rejeita em algumas políticas de autoplay; nesse caso
            // `playing` nunca dispara, o vídeo continua invisível e o poster
            // estático segue cobrindo o quadro. Sem botão, sem replay.
            void video.play().catch(() => undefined);
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.15 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [shouldLoad, prefersReducedMotion, manuallyPlaying, hasEnded]);

  const source = isCompact ? `/videos/${name}-720.mp4` : `/videos/${name}.mp4`;
  /**
   * O HTML do servidor não conhece a preferência do usuário, então ele sai
   * sempre com `autoplay` e o vídeo chega a arrancar antes da hidratação.
   * Manter o poster por cima nesse caso é o que entrega de fato a versão
   * estática pedida por `prefers-reduced-motion` — sem controle nenhum.
   */
  const suppressMotion = prefersReducedMotion && !manuallyPlaying;
  const showVideo = hasPlayed && !suppressMotion;
  const showPlayButton = !decorative && suppressMotion && !hasEnded;

  return (
    <div ref={containerRef} className={`absolute inset-0 overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        // Mídia de fundo: o texto da seção carrega o conteúdo informativo
        aria-hidden="true"
        tabIndex={-1}
        muted
        playsInline
        // Nenhuma barra de controle, nenhum destino remoto, nenhum PiP — e
        // nada no código volta a ligar `controls` depois.
        controls={false}
        disablePictureInPicture
        disableRemotePlayback
        controlsList="nodownload noplaybackrate noremoteplayback nofullscreen"
        // Alvo do bloqueio de controles nativos do WebKit, em globals.css
        data-cinematic-video=""
        preload={priority ? "auto" : "none"}
        // Sem `loop`: cada vídeo toca uma única vez por carregamento.
        // O autoplay do Hero cai junto com o fim, para que uma eventual
        // troca de fonte (ex.: resize cruzando o breakpoint) não o reinicie.
        autoPlay={priority && !prefersReducedMotion && !hasEnded}
        data-playback-state={playbackState}
        className={`pointer-events-none h-full w-full object-cover transition-opacity duration-500 ${objectPosition} ${
          showVideo ? "opacity-100" : "opacity-0"
        }`}
        src={shouldLoad ? source : undefined}
      />

      {/*
        Poster como camada própria, e não como atributo `poster`: assim ele
        fica ACIMA do vídeo e só sai de cena depois do evento `playing`. O
        botão central de play do iOS vive no shadow DOM do <video>, portanto
        fica coberto mesmo quando o autoplay é recusado. Mesmo container,
        mesmo object-fit e mesmo object-position: a troca acontece sem
        deslocamento nem salto de layout.
      */}
      <Image
        src={`/posters/${name}.jpg`}
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        // `priority` está depreciado no Next 16 e é ignorado. O poster do
        // Hero é o candidato a LCP, então ele carrega adiantado; os demais
        // seguem lazy, junto com a própria carga tardia do vídeo.
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className={`pointer-events-none object-cover transition-opacity duration-500 ${objectPosition} ${
          showVideo ? "opacity-0" : "opacity-100"
        }`}
      />

      {showPlayButton && (
        <button
          type="button"
          onClick={() => {
            setManuallyPlaying(true);
            void videoRef.current?.play().catch(() => undefined);
          }}
          className="absolute bottom-6 right-6 z-20 flex items-center gap-2 rounded-full bg-brand-950/70 px-4 py-3 text-sm font-medium text-canvas backdrop-blur-sm transition hover:bg-brand-900 focus-visible:outline-brand-100"
          title={scene}
        >
          <Play className="size-4" aria-hidden="true" />
          Reproduzir vídeo
        </button>
      )}
    </div>
  );
}
