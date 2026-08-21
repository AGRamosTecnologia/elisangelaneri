"use client";

import { useQuiz } from "@/components/quiz/QuizProvider";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { useScrolledPast } from "@/lib/motion";

/**
 * Botão flutuante. Continua abrindo o QUIZ de pré-atendimento — nunca uma
 * conversa vazia no WhatsApp.
 *
 * Três camadas, cada uma dona de um transform, para que não briguem entre si:
 * o wrapper cuida de entrar/sair com a rolagem, o flutuador faz a animação
 * contínua e o botão responde ao hover.
 */
export function WhatsAppFab() {
  const { openQuiz } = useQuiz();
  const isVisible = useScrolledPast({ viewportFraction: 0.6 });

  return (
    <div
      className={`fixed bottom-5 right-5 z-40 transition duration-500 ease-out sm:bottom-6 sm:right-6 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <div className="animate-fab-float">
        <button
          type="button"
          onClick={() => openQuiz()}
          aria-label="Agendar atendimento pelo WhatsApp"
          className="group grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-lg shadow-brand-950/25 ring-1 ring-brand-950/10 transition duration-200 ease-out hover:bg-whatsapp-dark hover:shadow-xl hover:shadow-brand-950/30 hover:ring-brand-950/20 active:scale-95 sm:size-16"
        >
          <WhatsAppIcon className="size-7 transition-transform duration-200 ease-out group-hover:scale-110 sm:size-8" />
        </button>
      </div>
    </div>
  );
}
