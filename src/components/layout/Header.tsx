"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { QuizTrigger } from "@/components/quiz/QuizTrigger";
import { useScrolledPast } from "@/lib/motion";
import { navigation, professional } from "@/lib/site-config";

export function Header() {
  const isScrolled = useScrolledPast({ px: 40 });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);

  // Escape fecha o menu e devolve o foco ao botão que o abriu
  useEffect(() => {
    if (!isMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Mantém o foco dentro do painel enquanto ele estiver aberto
  useEffect(() => {
    if (!isMenuOpen) return;
    const panel = menuPanelRef.current;
    if (!panel) return;

    const focusables = panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
    focusables[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    panel.addEventListener("keydown", onKeyDown);
    return () => panel.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const onDark = !isScrolled && !isMenuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-500 ease-out ${
        isScrolled || isMenuOpen
          ? "border-b border-sand/60 bg-canvas/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      } ${onDark ? "on-dark" : ""}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
        <a
          href="#inicio"
          className="flex shrink-0 items-center gap-3 rounded-lg py-1"
          aria-label={`${professional.name} — ir para o início`}
        >
          <Image
            src={
              onDark
                ? "/brand/logo-elisangela-neri-knockout.png"
                : "/brand/logo-elisangela-neri.png"
            }
            alt=""
            width={720}
            height={553}
            priority
            className="h-11 w-auto transition-opacity duration-500 sm:h-12"
          />
          <span className="sr-only">{professional.name}</span>
          <span
            className={`hidden text-sm font-medium leading-tight transition-colors duration-500 sm:block ${
              onDark ? "text-canvas" : "text-ink"
            }`}
          >
            <span className="block font-display text-base">{professional.name}</span>
            <span
              className={`text-[0.7rem] uppercase tracking-[0.16em] ${
                onDark ? "text-brand-100/80" : "text-ink-muted"
              }`}
            >
              {professional.specialty}
            </span>
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`inline-flex min-h-11 items-center rounded-full px-3.5 text-sm font-medium transition ${
                    onDark
                      ? "text-canvas/85 hover:bg-canvas/15 hover:text-canvas"
                      : "text-ink-muted hover:bg-brand-50 hover:text-brand-800"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* O wrapper controla a visibilidade: aplicar `hidden` na mesma
              string de classes do botão colidiria com o `inline-flex` da base
              (mesma camada de display no Tailwind, ordem imprevisível). */}
          <div className="hidden sm:block">
            <QuizTrigger
              variant={onDark ? "onDark" : "primary"}
              className="!px-5 !py-2.5 !text-[0.8rem]"
            >
              Agendar atendimento
            </QuizTrigger>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="menu-mobile"
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            className={`grid size-11 place-items-center rounded-full transition lg:hidden ${
              onDark ? "text-canvas hover:bg-canvas/15" : "text-ink hover:bg-bone"
            }`}
          >
            {isMenuOpen ? (
              <X className="size-6" aria-hidden="true" />
            ) : (
              <Menu className="size-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div
          id="menu-mobile"
          ref={menuPanelRef}
          className="border-t border-sand/60 bg-canvas lg:hidden"
        >
          <nav aria-label="Navegação principal (mobile)" className="px-5 py-4">
            <ul className="grid gap-1">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex min-h-12 items-center rounded-xl px-4 text-base font-medium text-ink transition hover:bg-brand-50 hover:text-brand-800"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4" onClick={() => setIsMenuOpen(false)}>
              <QuizTrigger className="w-full">Agendar atendimento</QuizTrigger>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
