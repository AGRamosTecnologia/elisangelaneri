import { ArrowRight, Instagram } from "lucide-react";
import { CinematicVideo } from "@/components/media/CinematicVideo";
import { VideoScrim } from "@/components/media/VideoScrim";
import { QuizTrigger } from "@/components/quiz/QuizTrigger";
import { LeafMark } from "@/components/ui/LeafMark";
import { contact, professional } from "@/lib/site-config";

export function FinalCta() {
  return (
    <section
      className="on-dark relative flex min-h-[92svh] items-end overflow-hidden bg-brand-950"
      aria-labelledby="cta-final"
    >
      {/* Elisângela ocupa a esquerda do quadro; o conteúdo usa o espaço à direita */}
      <CinematicVideo
        name="cta-final"
        scene="Elisângela convidando o visitante ao atendimento"
        objectPosition="object-[38%_center] lg:object-[30%_center]"
        className="h-[44svh] lg:h-full"
      />

      <VideoScrim side="right" heightClass="h-[44svh]" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-[38svh] sm:pb-20 lg:flex lg:justify-end lg:px-8 lg:py-28 lg:pt-28">
        <div className="max-w-xl">
          <div className="flex items-center gap-3 text-brand-200" data-reveal="up">
            <LeafMark className="h-4 w-12 text-brand-300" />
            <p className="eyebrow">Vamos começar</p>
          </div>

          <h2
            id="cta-final"
            className="mt-5 text-3xl leading-[1.12] text-canvas sm:text-4xl lg:text-[3rem]"
            data-reveal="up"
            data-reveal-delay="90"
          >
            Seu próximo movimento
            <span className="block italic text-brand-200">começa com uma conversa.</span>
          </h2>

          <p
            className="mt-6 text-base leading-relaxed text-canvas/85 sm:text-lg"
            data-reveal="up"
            data-reveal-delay="180"
          >
            Responda algumas perguntas rápidas e continue no WhatsApp com a mensagem
            já preparada. Quem responde do outro lado é a própria {professional.firstName}.
          </p>

          <div
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            data-reveal="up"
            data-reveal-delay="260"
          >
            <QuizTrigger icon={<ArrowRight className="size-4" aria-hidden="true" />}>
              Quero agendar meu atendimento
            </QuizTrigger>

            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-canvas/35 px-6 py-3.5 text-sm font-semibold text-canvas transition hover:border-canvas/70 hover:bg-canvas/10"
            >
              <Instagram className="size-4" aria-hidden="true" />
              {contact.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
