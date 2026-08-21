"use client";

import { useQuiz } from "@/components/quiz/QuizProvider";
import { buttonClass, type ButtonVariant } from "@/components/ui/button-styles";

type QuizTriggerProps = {
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  icon?: React.ReactNode;
};

/**
 * Todo CTA de agendamento passa por aqui: nenhum botão abre o WhatsApp
 * diretamente — antes, o visitante responde o quiz de pré-atendimento.
 */
export function QuizTrigger({
  children,
  variant = "primary",
  className = "",
  icon,
}: QuizTriggerProps) {
  const { openQuiz } = useQuiz();

  return (
    <button
      type="button"
      onClick={() => openQuiz()}
      className={buttonClass(variant, className)}
    >
      {children}
      {icon}
    </button>
  );
}
