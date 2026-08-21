import { ArrowRight } from "lucide-react";
import { CinematicVideo } from "@/components/media/CinematicVideo";
import { VideoScrim } from "@/components/media/VideoScrim";
import { QuizTrigger } from "@/components/quiz/QuizTrigger";
import { TreatmentDetailsButton } from "@/components/treatments/TreatmentDetailsButton";
import { LeafMark } from "@/components/ui/LeafMark";

export function HomeCare() {
  return (
    <section
      id="domiciliar"
      className="on-dark relative flex min-h-[88svh] items-end overflow-hidden bg-brand-950"
    >
      {/*
        Vídeo em largura total como mídia da própria seção. Elisângela está
        à esquerda do quadro conversando com a paciente. No mobile o vídeo
        ocupa a faixa superior para preservar o enquadramento (ver Hero).
      */}
      <CinematicVideo
        name="fisioterapia-domiciliar"
        scene="Atendimento de fisioterapia no domicílio da paciente"
        objectPosition="object-[38%_center] lg:object-center"
        className="h-[46svh] lg:h-full"
      />

      <VideoScrim side="right" heightClass="h-[46svh]" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-[40svh] sm:pb-20 lg:flex lg:justify-end lg:px-8 lg:py-28 lg:pt-28">
        <div className="max-w-xl">
          <div className="flex items-center gap-3 text-brand-200" data-reveal="up">
            <LeafMark className="h-4 w-12 text-brand-300" />
            <p className="eyebrow">Fisioterapia domiciliar</p>
          </div>

          <h2
            className="mt-5 text-3xl leading-[1.12] text-canvas sm:text-4xl lg:text-[2.75rem]"
            data-reveal="up"
            data-reveal-delay="90"
          >
            O atendimento chega
            <span className="block italic text-brand-200">até a sua casa.</span>
          </h2>

          <p
            className="mt-6 text-base leading-relaxed text-canvas/85 sm:text-lg"
            data-reveal="up"
            data-reveal-delay="180"
          >
            A fisioterapia e as demais terapias podem ser realizadas no domicílio,
            no ambiente em que você já se sente à vontade e com o acompanhamento
            conduzido de perto por Elisângela.
          </p>

          <ul
            className="mt-8 grid gap-3 text-sm text-canvas/80 sm:grid-cols-2"
            data-reveal="up"
            data-reveal-delay="260"
          >
            {[
              "Sem deslocamento até o estúdio",
              "Atendimento individual no seu endereço",
              "Terapias manuais e fisioterapia",
              "Região confirmada pelo WhatsApp",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-300"
                />
                {item}
              </li>
            ))}
          </ul>

          <div
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2"
            data-reveal="up"
            data-reveal-delay="340"
          >
            <QuizTrigger icon={<ArrowRight className="size-4" aria-hidden="true" />}>
              Agendar atendimento domiciliar
            </QuizTrigger>
            <TreatmentDetailsButton
              slug="fisioterapia-domiciliar"
              label="Fisioterapia Domiciliar"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
