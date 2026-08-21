"use client";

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
  className?: string;
};

export function CinematicVideo({
  name,
  scene,
  priority = false,
  objectPosition = "object-center",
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

    const onPlaying = () => setPlaybackState("playing");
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
            // play() rejeita em algumas políticas de autoplay; o poster
            // permanece visível nesse caso, então o silêncio é aceitável.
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
  const showPlayButton = prefersReducedMotion && !manuallyPlaying && !hasEnded;

  return (
    <div ref={containerRef} className={`absolute inset-0 overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        // Mídia de fundo: o texto da seção carrega o conteúdo informativo
        aria-hidden="true"
        tabIndex={-1}
        muted
        playsInline
        preload={priority ? "auto" : "none"}
        poster={`/posters/${name}.jpg`}
        // Sem `loop`: cada vídeo toca uma única vez por carregamento.
        // O autoplay do Hero cai junto com o fim, para que uma eventual
        // troca de fonte (ex.: resize cruzando o breakpoint) não o reinicie.
        autoPlay={priority && !prefersReducedMotion && !hasEnded}
        data-playback-state={playbackState}
        className={`h-full w-full object-cover ${objectPosition}`}
        src={shouldLoad ? source : undefined}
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
