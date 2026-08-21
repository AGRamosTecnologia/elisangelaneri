"use client";

import { ArrowLeft, ArrowRight, Check, MapPin, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { useCallback, useEffect, useRef, useState } from "react";
import { location } from "@/lib/site-config";
import {
  buildSummary,
  buildWhatsAppUrl,
  emptyAnswers,
  getModality,
  getModalityNotice,
  getSteps,
  isStepValid,
  periodOptions,
  serviceOptions,
  type QuizAnswers,
  type QuizStepId,
} from "@/lib/quiz";

const STEP_TITLES: Record<QuizStepId, string> = {
  nome: "Como você se chama?",
  servico: "Qual atendimento você procura?",
  local: "Em qual bairro e cidade você está?",
  objetivo: "O que você gostaria de cuidar ou melhorar?",
  periodo: "Qual período é melhor para entrarem em contato com você?",
  resumo: "Confira suas respostas",
};

type QuizDialogProps = {
  onClose: () => void;
  /** Atendimento já escolhido, quando o quiz vem do modal de um tratamento. */
  initialServiceId?: string;
};

export function QuizDialog({ onClose, initialServiceId }: QuizDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stepBodyRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  const [answers, setAnswers] = useState<QuizAnswers>(() => ({
    ...emptyAnswers,
    serviceId: initialServiceId ?? "",
  }));
  const [stepIndex, setStepIndex] = useState(0);
  const [showValidation, setShowValidation] = useState(false);

  const steps = getSteps(answers);
  const currentStep = steps[Math.min(stepIndex, steps.length - 1)];
  const isLastStep = currentStep === "resumo";
  const canAdvance = isStepValid(currentStep, answers);

  // <dialog> nativo entrega focus trap, camada superior e Escape sem código extra
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const handleClose = useCallback(() => {
    document.body.style.overflow = "";
    onClose();
    // Devolve o foco ao botão que abriu o quiz
    previouslyFocused.current?.focus();
  }, [onClose]);

  // Move o foco para o início da etapa, para leitores de tela acompanharem
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const firstField = stepBodyRef.current?.querySelector<HTMLElement>(
        "input:not([type='radio']), textarea, input[type='radio']:checked, input[type='radio']",
      );
      if (firstField) firstField.focus();
      else stepBodyRef.current?.focus();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [stepIndex]);

  const update = <K extends keyof QuizAnswers>(key: K, value: QuizAnswers[K]) => {
    setAnswers((previous) => ({ ...previous, [key]: value }));
    setShowValidation(false);
  };

  const goNext = () => {
    if (!canAdvance) {
      setShowValidation(true);
      return;
    }
    setShowValidation(false);
    setStepIndex((index) => Math.min(index + 1, steps.length - 1));
  };

  const goBack = () => {
    setShowValidation(false);
    setStepIndex((index) => Math.max(index - 1, 0));
  };

  const goToStep = (stepId: QuizStepId) => {
    const target = steps.indexOf(stepId);
    if (target >= 0) setStepIndex(target);
  };

  const modalityNotice = getModalityNotice(answers.serviceId);
  const isPilates = getModality(answers.serviceId) === "presencial";
  const progress = ((stepIndex + 1) / steps.length) * 100;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="quiz-title"
      onCancel={(event) => {
        event.preventDefault();
        handleClose();
      }}
      onClick={(event) => {
        // Clique fora do painel fecha o quiz
        if (event.target === dialogRef.current) handleClose();
      }}
      className="m-auto w-[min(38rem,calc(100vw-1.5rem))] rounded-3xl bg-transparent p-0 backdrop:bg-brand-950/70 backdrop:backdrop-blur-sm"
    >
      <div className="relative flex max-h-[min(46rem,calc(100dvh-2rem))] flex-col overflow-hidden rounded-3xl border border-sand/70 bg-canvas shadow-2xl shadow-brand-950/25">
        <header className="border-b border-sand/70 px-5 pb-4 pt-5 sm:px-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow text-brand-700">Pré-atendimento</p>
              <h2 id="quiz-title" className="mt-1 text-xl text-ink sm:text-2xl">
                {STEP_TITLES[currentStep]}
              </h2>
            </div>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Fechar o formulário de pré-atendimento"
              className="-mr-1 -mt-1 grid size-11 shrink-0 place-items-center rounded-full text-ink-muted transition hover:bg-bone hover:text-ink"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <div
              className="h-1 flex-1 overflow-hidden rounded-full bg-bone"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={steps.length}
              aria-valuenow={stepIndex + 1}
              aria-label="Progresso do formulário"
            >
              <div
                className="h-full rounded-full bg-brand-700 transition-[width] duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-xs font-medium tabular-nums text-ink-muted">
              {stepIndex + 1} de {steps.length}
            </span>
          </div>
        </header>

        <div
          ref={stepBodyRef}
          tabIndex={-1}
          className="flex-1 overflow-y-auto px-5 py-6 focus:outline-none sm:px-7"
        >
          {currentStep === "nome" && (
            <div>
              <label htmlFor="quiz-nome" className="block text-sm font-medium text-ink">
                Seu nome
              </label>
              <input
                id="quiz-nome"
                type="text"
                autoComplete="given-name"
                value={answers.name}
                onChange={(event) => update("name", event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    goNext();
                  }
                }}
                placeholder="Como prefere ser chamada ou chamado"
                className="mt-2 w-full rounded-xl border border-sand bg-white px-4 py-3.5 text-base text-ink outline-none transition placeholder:text-ink-muted/60 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/25"
              />
              {showValidation && !canAdvance && (
                <p role="alert" className="mt-2 text-sm text-wood">
                  Informe seu nome para continuar.
                </p>
              )}
            </div>
          )}

          {currentStep === "servico" && (
            <fieldset>
              <legend className="sr-only">Atendimento de interesse</legend>
              <div className="grid gap-2">
                {serviceOptions.map((option) => {
                  const checked = answers.serviceId === option.id;
                  return (
                    <label
                      key={option.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 text-sm transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-600/40 ${
                        checked
                          ? "border-brand-600 bg-brand-50 text-ink"
                          : "border-sand bg-white text-ink-muted hover:border-brand-300 hover:text-ink"
                      }`}
                    >
                      <input
                        type="radio"
                        name="servico"
                        value={option.id}
                        checked={checked}
                        onChange={() => update("serviceId", option.id)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`grid size-5 shrink-0 place-items-center rounded-full border transition ${
                          checked ? "border-brand-700 bg-brand-700" : "border-sand bg-white"
                        }`}
                      >
                        {checked && <Check className="size-3 text-canvas" />}
                      </span>
                      <span className="font-medium">{option.label}</span>
                    </label>
                  );
                })}
              </div>

              {modalityNotice && (
                <div className="mt-4 rounded-xl border border-brand-200 bg-brand-50 px-4 py-3.5">
                  <p className="text-sm font-medium text-brand-800">{modalityNotice}</p>
                  {isPilates && (
                    <p className="mt-2 flex items-start gap-2 text-sm text-ink-muted">
                      <MapPin className="mt-0.5 size-4 shrink-0 text-brand-700" aria-hidden="true" />
                      <span>
                        {location.building}
                        <br />
                        {location.street} — {location.district}, {location.city}/{location.state}
                      </span>
                    </p>
                  )}
                </div>
              )}

              {showValidation && !canAdvance && (
                <p role="alert" className="mt-3 text-sm text-wood">
                  Escolha uma opção para continuar.
                </p>
              )}
            </fieldset>
          )}

          {currentStep === "local" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="quiz-bairro" className="block text-sm font-medium text-ink">
                  Bairro
                </label>
                <input
                  id="quiz-bairro"
                  type="text"
                  value={answers.district}
                  onChange={(event) => update("district", event.target.value)}
                  placeholder="Ex.: Canela"
                  className="mt-2 w-full rounded-xl border border-sand bg-white px-4 py-3.5 text-base text-ink outline-none transition placeholder:text-ink-muted/60 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/25"
                />
              </div>
              <div>
                <label htmlFor="quiz-cidade" className="block text-sm font-medium text-ink">
                  Cidade
                </label>
                <input
                  id="quiz-cidade"
                  type="text"
                  value={answers.city}
                  onChange={(event) => update("city", event.target.value)}
                  placeholder="Ex.: Salvador"
                  className="mt-2 w-full rounded-xl border border-sand bg-white px-4 py-3.5 text-base text-ink outline-none transition placeholder:text-ink-muted/60 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/25"
                />
              </div>
              {showValidation && !canAdvance && (
                <p role="alert" className="text-sm text-wood sm:col-span-2">
                  Preencha bairro e cidade para continuar.
                </p>
              )}
              <p className="text-sm text-ink-muted sm:col-span-2">
                Elisângela confirma pelo WhatsApp se atende a sua região.
              </p>
            </div>
          )}

          {currentStep === "objetivo" && (
            <div>
              <label htmlFor="quiz-objetivo" className="block text-sm font-medium text-ink">
                Conte em poucas palavras{" "}
                <span className="font-normal text-ink-muted">(opcional)</span>
              </label>
              <textarea
                id="quiz-objetivo"
                rows={4}
                value={answers.goal}
                onChange={(event) => update("goal", event.target.value)}
                placeholder="Ex.: quero recuperar movimento no ombro"
                className="mt-2 w-full resize-none rounded-xl border border-sand bg-white px-4 py-3.5 text-base text-ink outline-none transition placeholder:text-ink-muted/60 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/25"
              />
              <p className="mt-2 text-sm text-ink-muted">
                Não precisa detalhar seu histórico de saúde aqui — isso é conversado
                diretamente com a Elisângela.
              </p>
            </div>
          )}

          {currentStep === "periodo" && (
            <fieldset>
              <legend className="sr-only">Melhor período para contato</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {periodOptions.map((option) => {
                  const checked = answers.period === option.id;
                  return (
                    <label
                      key={option.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 text-sm transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-600/40 ${
                        checked
                          ? "border-brand-600 bg-brand-50 text-ink"
                          : "border-sand bg-white text-ink-muted hover:border-brand-300 hover:text-ink"
                      }`}
                    >
                      <input
                        type="radio"
                        name="periodo"
                        value={option.id}
                        checked={checked}
                        onChange={() => update("period", option.id)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`grid size-5 shrink-0 place-items-center rounded-full border transition ${
                          checked ? "border-brand-700 bg-brand-700" : "border-sand bg-white"
                        }`}
                      >
                        {checked && <Check className="size-3 text-canvas" />}
                      </span>
                      <span className="font-medium">{option.label}</span>
                    </label>
                  );
                })}
              </div>
              <p className="mt-3 text-sm text-ink-muted">
                Isso indica o melhor período para entrarem em contato com você, e não
                uma disponibilidade garantida de atendimento.
              </p>
              {showValidation && !canAdvance && (
                <p role="alert" className="mt-2 text-sm text-wood">
                  Escolha um período para continuar.
                </p>
              )}
            </fieldset>
          )}

          {currentStep === "resumo" && (
            <div>
              <dl className="divide-y divide-sand/80 overflow-hidden rounded-xl border border-sand bg-white">
                {buildSummary(answers).map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3"
                  >
                    <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      {row.label}
                    </dt>
                    <dd className="flex items-center gap-3 text-sm font-medium text-ink">
                      <span>{row.value}</span>
                      <button
                        type="button"
                        onClick={() => goToStep(row.stepId)}
                        className="rounded px-1 text-xs font-semibold text-brand-700 underline underline-offset-2 transition hover:text-brand-800"
                      >
                        Editar
                        <span className="sr-only"> {row.label.toLowerCase()}</span>
                      </button>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm text-ink-muted">
                Ao continuar, o WhatsApp abre com essa mensagem já escrita. Você confere
                e envia quando quiser.
              </p>
            </div>
          )}
        </div>

        <footer className="flex items-center justify-between gap-3 border-t border-sand/70 bg-bone/40 px-5 py-4 sm:px-7">
          <button
            type="button"
            onClick={goBack}
            disabled={stepIndex === 0}
            className="inline-flex items-center gap-2 rounded-full px-3 py-2.5 text-sm font-medium text-ink-muted transition hover:text-ink disabled:pointer-events-none disabled:opacity-0"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Voltar
          </button>

          {isLastStep ? (
            <a
              href={buildWhatsAppUrl(answers)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => window.setTimeout(handleClose, 250)}
              className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-6 py-3.5 text-sm font-semibold text-canvas shadow-lg shadow-brand-900/20 transition hover:bg-brand-800 active:scale-[0.98]"
            >
              <WhatsAppIcon className="size-4" />
              Continuar no WhatsApp
            </a>
          ) : (
            <button
              type="button"
              onClick={goNext}
              aria-disabled={!canAdvance}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition active:scale-[0.98] ${
                canAdvance
                  ? "bg-brand-700 text-canvas shadow-lg shadow-brand-900/20 hover:bg-brand-800"
                  : "bg-sand text-ink-muted"
              }`}
            >
              Continuar
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          )}
        </footer>
      </div>
    </dialog>
  );
}
