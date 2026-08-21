import { House } from "lucide-react";
import { QuizTrigger } from "@/components/quiz/QuizTrigger";
import { TreatmentIndex } from "@/components/treatments/TreatmentIndex";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Índice editorial em vez de uma grade de seis cards iguais: cada
 * atendimento é uma linha larga, numerada, que ganha superfície e
 * deslocamento no hover/foco.
 */
export function Treatments() {
  return (
    <section id="atendimentos" className="relative bg-canvas py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Atendimentos"
            title={
              <>
                Terapias realizadas{" "}
                <span className="italic text-brand-700">em domicílio.</span>
              </>
            }
            description="Todos os atendimentos abaixo acontecem no seu endereço. O Método Pilates Terapêutico é o único conduzido presencialmente, no estúdio."
          />

          <div
            className="flex items-center gap-2.5 rounded-full border border-brand-200 bg-brand-50 px-4 py-2.5 text-sm font-medium text-brand-800"
            data-reveal="up"
            data-reveal-delay="240"
          >
            <House className="size-4" aria-hidden="true" />
            Atendimento domiciliar
          </div>
        </div>

        <TreatmentIndex />

        <div
          className="mt-12 flex flex-col items-start gap-4 rounded-3xl bg-bone/60 px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-9"
          data-reveal="up"
        >
          <p className="max-w-lg text-base text-ink-muted">
            Não tem certeza de qual atendimento procurar? Responda algumas perguntas
            rápidas e Elisângela orienta você pelo WhatsApp.
          </p>
          <QuizTrigger className="shrink-0">Quero ser orientado</QuizTrigger>
        </div>
      </div>
    </section>
  );
}
