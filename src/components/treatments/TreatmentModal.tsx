"use client";

import { ArrowRight, Check, Clock, House, MapPin, X } from "lucide-react";
import { useQuiz } from "@/components/quiz/QuizProvider";
import { Modal, useModalClose } from "@/components/ui/Modal";
import { TREATMENT_DISCLAIMER, type Treatment } from "@/lib/treatments";

type TreatmentModalProps = {
  treatment: Treatment;
  onClose: () => void;
};

/**
 * Modal único, reutilizado por todos os tratamentos: recebe os dados e
 * monta a mesma estrutura. Não existe um componente por tratamento.
 */
export function TreatmentModal({ treatment, onClose }: TreatmentModalProps) {
  return (
    <Modal
      labelledBy="treatment-title"
      onClose={onClose}
      placement="sheet"
      widthClassName="sm:w-[min(40rem,calc(100vw-3rem))]"
      panelClassName="flex max-h-[92dvh] flex-col overflow-hidden rounded-t-3xl border border-sand/70 bg-canvas shadow-2xl shadow-brand-950/30 sm:max-h-[calc(100dvh-4rem)] sm:rounded-3xl"
    >
      <TreatmentModalContent treatment={treatment} />
    </Modal>
  );
}

function TreatmentModalContent({ treatment }: { treatment: Treatment }) {
  const { requestClose } = useModalClose();
  const { openQuiz } = useQuiz();

  const isHomeCare = treatment.modality === "domiciliar";
  const ModalityIcon = isHomeCare ? House : MapPin;

  const handleSchedule = () => {
    requestClose();
    // Espera a saída do modal para não sobrepor dois diálogos
    window.setTimeout(() => openQuiz(treatment.quizServiceId), 210);
  };

  return (
    <>
      <header className="relative shrink-0 border-b border-sand/70 bg-bone/40 px-5 pb-5 pt-5 sm:px-8 sm:pb-6 sm:pt-7">
        {/* Alça visual do bottom sheet no mobile */}
        <span
          aria-hidden="true"
          className="mx-auto mb-4 block h-1 w-10 rounded-full bg-sand sm:hidden"
        />

        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="eyebrow text-brand-700">Atendimento</p>
            <h2
              id="treatment-title"
              className="mt-2 text-2xl leading-tight text-ink sm:text-3xl"
            >
              {treatment.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={requestClose}
            aria-label="Fechar detalhes do atendimento"
            className="-mr-1 grid size-11 shrink-0 place-items-center rounded-full text-ink-muted transition hover:bg-bone hover:text-ink"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-800">
            <ModalityIcon className="size-3.5" aria-hidden="true" />
            {isHomeCare ? "Domiciliar" : "Presencial"}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-canvas px-3 py-1.5 text-xs font-medium text-ink-muted">
            <Clock className="size-3.5" aria-hidden="true" />
            {treatment.duration}
          </span>
        </div>
      </header>

      {/* Só esta área rola; cabeçalho e CTA permanecem visíveis */}
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-8 sm:py-7">
        {treatment.location && (
          <p className="mb-6 flex items-start gap-3 rounded-2xl border border-brand-200/70 bg-brand-50/60 px-4 py-3.5 text-sm leading-relaxed text-ink-muted">
            <MapPin className="mt-0.5 size-4 shrink-0 text-brand-700" aria-hidden="true" />
            <span className="whitespace-pre-line">{treatment.location}</span>
          </p>
        )}

        <section>
          <h3 className="font-display text-lg text-ink sm:text-xl">
            Sobre este tratamento
          </h3>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            {treatment.about}
          </p>
        </section>

        <section className="mt-8">
          <h3 className="font-display text-lg text-ink sm:text-xl">
            Principais indicações
          </h3>
          <ul className="mt-4 grid gap-2.5">
            {treatment.indications.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base leading-relaxed text-ink-muted">
                <span
                  aria-hidden="true"
                  className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-500"
                />
                {item}
              </li>
            ))}
          </ul>
          {treatment.caveat && (
            <p className="mt-4 border-l-2 border-brand-300 pl-4 text-sm leading-relaxed text-ink-muted">
              {treatment.caveat}
            </p>
          )}
        </section>

        <section className="mt-8">
          <h3 className="font-display text-lg text-ink sm:text-xl">
            Possíveis objetivos e benefícios
          </h3>
          <ul className="mt-4 grid gap-2.5">
            {treatment.benefits.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base leading-relaxed text-ink-muted">
                <Check
                  className="mt-1 size-4 shrink-0 text-brand-600"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-8 border-t border-sand pt-5 text-sm leading-relaxed text-ink-muted/90">
          {TREATMENT_DISCLAIMER}
        </p>
      </div>

      <footer className="shrink-0 border-t border-sand/70 bg-bone/40 px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-8 sm:py-5">
        <button
          type="button"
          onClick={handleSchedule}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-700 px-7 py-3.5 text-sm font-semibold text-canvas shadow-lg shadow-brand-900/20 transition duration-200 hover:bg-brand-800 active:scale-[0.99]"
        >
          Agendar atendimento
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </footer>
    </>
  );
}
