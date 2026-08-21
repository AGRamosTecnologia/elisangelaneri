"use client";

import { ArrowUpRight } from "lucide-react";
import { useTreatment } from "@/components/treatments/TreatmentProvider";

type TreatmentDetailsButtonProps = {
  slug: string;
  /** Nome do tratamento, usado no rótulo acessível. */
  label: string;
  tone?: "light" | "dark";
};

/**
 * Link discreto "Ver detalhes" para as seções que apresentam um atendimento
 * em destaque (Fisioterapia Domiciliar e Pilates), abrindo o mesmo modal
 * usado pela lista de atendimentos.
 */
export function TreatmentDetailsButton({
  slug,
  label,
  tone = "dark",
}: TreatmentDetailsButtonProps) {
  const { openTreatment } = useTreatment();

  return (
    <button
      type="button"
      onClick={() => openTreatment(slug)}
      aria-label={`Ver detalhes de ${label}`}
      className={`group inline-flex min-h-12 items-center gap-2 rounded-full px-1 text-sm font-semibold underline-offset-4 transition hover:underline ${
        tone === "dark"
          ? "text-brand-200 hover:text-canvas"
          : "text-brand-700 hover:text-brand-800"
      }`}
    >
      Ver detalhes
      <ArrowUpRight
        className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </button>
  );
}
