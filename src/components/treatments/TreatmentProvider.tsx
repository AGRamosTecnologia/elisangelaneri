"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { TreatmentModal } from "@/components/treatments/TreatmentModal";
import { getTreatment } from "@/lib/treatments";

type TreatmentContextValue = {
  openTreatment: (slug: string) => void;
};

const TreatmentContext = createContext<TreatmentContextValue | null>(null);

/**
 * Mantém uma única instância do modal para a página inteira: qualquer
 * gatilho (linhas da lista de atendimentos, seções de destaque) abre o
 * mesmo componente, apenas trocando os dados.
 */
export function TreatmentProvider({ children }: { children: React.ReactNode }) {
  const [slug, setSlug] = useState<string | null>(null);

  const openTreatment = useCallback((next: string) => setSlug(next), []);
  const closeTreatment = useCallback(() => setSlug(null), []);

  const value = useMemo(() => ({ openTreatment }), [openTreatment]);
  const treatment = slug ? getTreatment(slug) : undefined;

  return (
    <TreatmentContext.Provider value={value}>
      {children}
      {treatment && (
        <TreatmentModal treatment={treatment} onClose={closeTreatment} />
      )}
    </TreatmentContext.Provider>
  );
}

export function useTreatment(): TreatmentContextValue {
  const context = useContext(TreatmentContext);
  if (!context) {
    throw new Error("useTreatment precisa estar dentro de <TreatmentProvider>.");
  }
  return context;
}
