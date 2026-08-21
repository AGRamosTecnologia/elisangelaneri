"use client";

import { useEffect } from "react";

/**
 * Motor de movimento da página, montado uma única vez.
 *
 * Optamos deliberadamente por NÃO usar GSAP: a narrativa desta landing page
 * é feita de reveals ao entrar na viewport, clip reveals, stagger e parallax
 * de fundo — tudo alcançável com IntersectionObserver + transições CSS, sem
 * 30kb+ de dependência e sem scroll hijacking. GSAP só se justificaria com
 * timelines com scrub/pin, que aqui seriam prejudiciais ao scroll natural.
 *
 * Um observador central evita transformar cada seção em client component.
 */
export function MotionRoot() {
  useEffect(() => {
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Sem movimento: revela tudo imediatamente. A página estática precisa
    // estar completa, não apenas sem animação.
    const revealAll = () => {
      document
        .querySelectorAll<HTMLElement>("[data-reveal]")
        .forEach((element) => element.setAttribute("data-revealed", "true"));
    };

    if (reduceQuery.matches) {
      revealAll();
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute("data-revealed", "true");
          revealObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );

    const revealTargets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    revealTargets.forEach((element) => {
      // Elementos com stagger recebem o atraso via atributo, não via CSS fixo
      const delay = element.dataset.revealDelay;
      if (delay) element.style.setProperty("--reveal-delay", `${delay}ms`);
      revealObserver.observe(element);
    });

    // --- Parallax -----------------------------------------------------------
    // Apenas camadas decorativas/de fundo, nunca texto ou controles.
    const isCompact = window.matchMedia("(max-width: 767px)").matches;
    const parallaxTargets = isCompact
      ? []
      : Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));

    let frame = 0;

    const applyParallax = () => {
      frame = 0;
      const viewportHeight = window.innerHeight;
      parallaxTargets.forEach((element) => {
        const rect = element.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > viewportHeight + 200) return;
        const strength = Number(element.dataset.parallax) || 0.08;
        // Progresso de -1 (abaixo da viewport) a 1 (acima dela)
        const progress = (rect.top + rect.height / 2 - viewportHeight / 2) / viewportHeight;
        const offset = progress * strength * viewportHeight;
        element.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
      });
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(applyParallax);
    };

    if (parallaxTargets.length > 0) {
      applyParallax();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
    }

    // Se o usuário ligar "reduzir movimento" com a página aberta, paramos tudo
    const onPreferenceChange = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      revealAll();
      parallaxTargets.forEach((element) => {
        element.style.transform = "";
      });
    };
    reduceQuery.addEventListener("change", onPreferenceChange);

    return () => {
      revealObserver.disconnect();
      reduceQuery.removeEventListener("change", onPreferenceChange);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
