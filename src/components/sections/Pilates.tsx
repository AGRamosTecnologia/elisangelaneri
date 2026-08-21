import { ArrowRight, MapPin } from "lucide-react";
import { CinematicVideo } from "@/components/media/CinematicVideo";
import { VideoScrim } from "@/components/media/VideoScrim";
import { QuizTrigger } from "@/components/quiz/QuizTrigger";
import { TreatmentDetailsButton } from "@/components/treatments/TreatmentDetailsButton";
import { LeafMark } from "@/components/ui/LeafMark";
import { location } from "@/lib/site-config";

export function Pilates() {
  return (
    <section
      id="pilates"
      className="on-dark relative flex min-h-[92svh] items-end overflow-hidden bg-brand-950"
    >
      {/* Elisângela está à direita do quadro, orientando a paciente no equipamento */}
      <CinematicVideo
        name="pilates"
        scene="Método Pilates Terapêutico conduzido no estúdio"
        objectPosition="object-[55%_center] lg:object-center"
        className="h-[42svh] lg:h-full"
      />

      <VideoScrim side="left" heightClass="h-[42svh]" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-[36svh] sm:pb-20 lg:px-8 lg:py-28 lg:pt-28">
        <div className="max-w-xl">
          <div className="flex items-center gap-3 text-brand-200" data-reveal="up">
            <LeafMark className="h-4 w-12 text-brand-300" />
            <p className="eyebrow">Método Pilates Terapêutico</p>
          </div>

          <h2
            className="mt-5 text-3xl leading-[1.12] text-canvas sm:text-4xl lg:text-[2.75rem]"
            data-reveal="up"
            data-reveal-delay="90"
          >
            Prática conduzida,
            <span className="block italic text-brand-200">corpo a corpo.</span>
          </h2>

          <p
            className="mt-6 text-base leading-relaxed text-canvas/85 sm:text-lg"
            data-reveal="up"
            data-reveal-delay="180"
          >
            O Pilates Terapêutico é adaptado a cada corpo, com foco em consciência
            corporal, força e mobilidade — sempre com acompanhamento direto durante
            a prática.
          </p>

          {/* A modalidade precisa ficar inequívoca */}
          <div
            className="mt-8 rounded-2xl border border-brand-300/30 bg-brand-950/55 p-6 backdrop-blur-sm"
            data-reveal="up"
            data-reveal-delay="260"
          >
            <p className="eyebrow text-brand-300">Atendimento presencial</p>
            <address className="mt-3 flex items-start gap-3 not-italic text-canvas/90">
              <MapPin className="mt-1 size-5 shrink-0 text-brand-300" aria-hidden="true" />
              <span className="text-base leading-relaxed">
                {location.building}
                <br />
                {location.street}
                <br />
                {location.district} — {location.city}/{location.state}
              </span>
            </address>
            <a
              href={location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-200 underline underline-offset-4 transition hover:text-canvas"
            >
              Ver no Google Maps
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>

          <div
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2"
            data-reveal="up"
            data-reveal-delay="340"
          >
            <QuizTrigger icon={<ArrowRight className="size-4" aria-hidden="true" />}>
              Agendar aula de Pilates
            </QuizTrigger>
            <TreatmentDetailsButton
              slug="pilates-terapeutico"
              label="Método Pilates Terapêutico"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
