"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { QuizDialog } from "@/components/quiz/QuizDialog";

type QuizContextValue = {
  /**
   * `serviceId` opcional pré-seleciona o atendimento (usado quando o quiz é
   * aberto a partir do modal de um tratamento). Deve corresponder a um id de
   * `services` em site-config.
   */
  openQuiz: (serviceId?: string) => void;
};

const QuizContext = createContext<QuizContextValue | null>(null);

export function QuizProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<{ serviceId?: string } | null>(null);

  const openQuiz = useCallback((serviceId?: string) => setSession({ serviceId }), []);
  const closeQuiz = useCallback(() => setSession(null), []);

  const value = useMemo(() => ({ openQuiz }), [openQuiz]);

  return (
    <QuizContext.Provider value={value}>
      {children}
      {/* Montar apenas quando aberto zera as respostas a cada abertura, sem
          efeito de reset: os dados do quiz são deliberadamente efêmeros. */}
      {session && (
        <QuizDialog onClose={closeQuiz} initialServiceId={session.serviceId} />
      )}
    </QuizContext.Provider>
  );
}

export function useQuiz(): QuizContextValue {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error("useQuiz precisa estar dentro de <QuizProvider>.");
  }
  return context;
}
