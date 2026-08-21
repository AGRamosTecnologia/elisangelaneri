"use client";

import { useSyncExternalStore } from "react";

/**
 * Preferências do ambiente (media queries, scroll) são estado externo ao
 * React. `useSyncExternalStore` é a API correta para assiná-las: evita a
 * cascata de renders de um setState dentro de efeito e já entrega o valor
 * certo na primeira pintura no cliente.
 */
function subscribeToMedia(query: string) {
  return (onChange: () => void) => {
    const media = window.matchMedia(query);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  };
}

export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    subscribeToMedia(query),
    () => window.matchMedia(query).matches,
    () => false, // no servidor assumimos o caso base: sem restrição, desktop
  );
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const COMPACT_QUERY = "(max-width: 767px)";

/** O usuário pediu menos movimento no sistema. */
export function usePrefersReducedMotion(): boolean {
  return useMediaQuery(REDUCED_MOTION_QUERY);
}

/** Telas estreitas — usado para aliviar movimento e peso de mídia. */
export function useIsCompact(): boolean {
  return useMediaQuery(COMPACT_QUERY);
}

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange, { passive: true });
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

/**
 * `true` quando a página passou do limite informado, em pixels ou em
 * fração da altura da viewport.
 */
export function useScrolledPast({
  px = 0,
  viewportFraction = 0,
}: {
  px?: number;
  viewportFraction?: number;
}): boolean {
  return useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > Math.max(px, window.innerHeight * viewportFraction),
    () => false,
  );
}
