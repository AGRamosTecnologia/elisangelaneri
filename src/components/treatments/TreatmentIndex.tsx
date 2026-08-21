"use client";

import { ArrowUpRight } from "lucide-react";
import { useTreatment } from "@/components/treatments/TreatmentProvider";
import { homeCareServices } from "@/lib/site-config";

/**
 * Índice editorial dos atendimentos — mesma composição aprovada, agora com
 * a linha inteira clicável.
 *
 * Cada linha é um <button> (e não uma div com onClick) para herdar foco,
 * ativação por Enter/Espaço e semântica de controle. Os ids de
 * `homeCareServices` correspondem aos slugs em lib/treatments.ts.
 */
export function TreatmentIndex() {
  const { openTreatment } = useTreatment();

  return (
    <ul className="mt-14 border-t border-sand lg:mt-20">
      {homeCareServices.map((service, index) => (
        <li
          key={service.id}
          className="border-b border-sand"
          data-reveal="up"
          data-reveal-delay={index * 80}
        >
          <button
            type="button"
            onClick={() => openTreatment(service.id)}
            aria-label={`Ver detalhes de ${service.name}`}
            className="group relative grid w-full cursor-pointer items-baseline gap-x-8 gap-y-3 px-2 py-7 text-left transition-colors duration-500 hover:bg-brand-50/70 focus-visible:bg-brand-50/70 focus-visible:outline-offset-[-3px] sm:px-6 lg:grid-cols-12 lg:py-9"
          >
            <span className="font-display text-sm tabular-nums text-brand-700 lg:col-span-1">
              {String(index + 1).padStart(2, "0")}
            </span>

            <h3 className="text-xl leading-snug text-ink transition-transform duration-500 ease-out group-hover:translate-x-1 sm:text-2xl lg:col-span-5">
              {service.name}
            </h3>

            <p className="max-w-xl text-base leading-relaxed text-ink-muted lg:col-span-5">
              {service.description}
            </p>

            <span className="flex items-center gap-3 lg:col-span-1 lg:flex-col lg:items-end lg:gap-2">
              {/* Sem a opacidade de 70% do design original: em 12px ela
                  rendia 3,23:1 sobre o canvas, abaixo do mínimo de 4,5:1. */}
              <span className="text-xs uppercase tracking-[0.14em] text-brand-700">
                Domiciliar
              </span>
              {/* O sinal de hover é mudança de cor, não de opacidade:
                  brand-700 a 65% cai para 2,83:1 sobre o canvas. */}
              <span
                aria-hidden="true"
                className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-ink-muted transition-colors duration-300 group-hover:text-brand-700 group-focus-visible:text-brand-700"
              >
                Ver detalhes
                <ArrowUpRight className="size-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
