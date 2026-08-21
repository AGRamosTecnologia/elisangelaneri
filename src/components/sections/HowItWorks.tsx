import { ArrowRight } from "lucide-react";
import { QuizTrigger } from "@/components/quiz/QuizTrigger";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    title: "Escolha o atendimento",
    description:
      "Você indica o que procura — ou diz que ainda não sabe, e Elisângela orienta.",
  },
  {
    title: "Responda algumas perguntas rápidas",
    description:
      "São poucas etapas, só o necessário para entender o seu caso e a modalidade.",
  },
  {
    title: "Continue pelo WhatsApp",
    description:
      "A conversa abre com a sua mensagem já escrita. Você confere e envia.",
  },
  {
    title: "Combine os detalhes",
    description:
      "Disponibilidade, local e próximos passos são combinados diretamente com Elisângela.",
  },
];

export function HowItWorks() {
  return (
    <section className="relative bg-bone/50 py-20 sm:py-28 lg:py-32" aria-labelledby="como-funciona">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Como funciona"
          align="center"
          title={
            <span id="como-funciona">
              Do primeiro clique até a{" "}
              <span className="italic text-brand-700">conversa com Elisângela.</span>
            </span>
          }
        />

        <ol className="relative mt-16 grid gap-10 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          {/* Fio condutor entre as etapas, atrás dos números */}
          <div
            aria-hidden="true"
            className="absolute left-[1.4rem] top-3 hidden h-[calc(100%-2rem)] w-px bg-gradient-to-b from-brand-300 via-brand-300/60 to-transparent sm:block lg:left-0 lg:top-[1.4rem] lg:h-px lg:w-full lg:bg-gradient-to-r"
          />

          {steps.map((step, index) => (
            <li
              key={step.title}
              className="relative flex gap-5 sm:pl-0 lg:flex-col lg:gap-6"
              data-reveal="up"
              data-reveal-delay={index * 150}
            >
              <span className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full border border-brand-300 bg-canvas font-display text-base text-brand-800 shadow-sm">
                {index + 1}
              </span>
              <div>
                <h3 className="text-lg leading-snug text-ink sm:text-xl">{step.title}</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-muted sm:text-base">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex justify-center" data-reveal="up">
          <QuizTrigger icon={<ArrowRight className="size-4" aria-hidden="true" />}>
            Começar agora
          </QuizTrigger>
        </div>
      </div>
    </section>
  );
}
