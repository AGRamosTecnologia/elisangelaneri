import { CinematicVideo } from "@/components/media/CinematicVideo";
import { LeafMark } from "@/components/ui/LeafMark";
import { professional } from "@/lib/site-config";

export function About() {
  return (
    <section id="sobre" className="relative overflow-hidden bg-canvas py-20 sm:py-28 lg:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/*
          Composição editorial: o vídeo ocupa um painel alto e sangra pela
          borda esquerda no desktop. Nada de moldura de card.
        */}
        <div className="relative lg:col-span-6 lg:-ml-[max(0px,calc((100vw-80rem)/2+2rem))]">
          <div
            className="relative aspect-4/5 w-full overflow-hidden rounded-[2rem] sm:aspect-3/2 lg:aspect-4/5 lg:rounded-l-none lg:rounded-r-[3rem]"
            data-reveal="clip"
          >
            <CinematicVideo
              name="sobre"
              scene="Elisângela em ambiente de acolhimento"
              objectPosition="object-[38%_center]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-brand-950/25 to-transparent"
            />
          </div>

          {/* Selo tipográfico sobreposto, ancorando a composição */}
          <div
            className="absolute -bottom-6 right-4 max-w-[15rem] rounded-2xl border border-sand/80 bg-canvas/95 px-5 py-4 shadow-xl shadow-brand-950/10 backdrop-blur-sm sm:right-8 lg:-right-6"
            data-reveal="up"
            data-reveal-delay="320"
          >
            <LeafMark className="h-3.5 w-11 text-brand-600" />
            <p className="mt-2 font-display text-lg leading-snug text-ink">
              {professional.name}
            </p>
            <p className="mt-0.5 text-xs uppercase tracking-[0.14em] text-ink-muted">
              {professional.register}
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 lg:pl-6">
          <div className="flex items-center gap-3" data-reveal="up">
            <LeafMark className="h-4 w-12 text-brand-600" />
            <p className="eyebrow text-brand-700">Sobre</p>
          </div>

          <h2
            className="mt-4 text-3xl leading-[1.12] text-ink sm:text-4xl lg:text-[2.75rem]"
            data-reveal="up"
            data-reveal-delay="90"
          >
            Um cuidado que acompanha
            <span className="block italic text-brand-700">o seu movimento.</span>
          </h2>

          <div className="mt-7 grid gap-5 text-base leading-relaxed text-ink-muted sm:text-lg">
            <p data-reveal="up" data-reveal-delay="180">
              Elisângela Neri é fisioterapeuta e instrutora de Pilates em{" "}
              {professional.cityState}. Seu trabalho reúne o atendimento
              fisioterapêutico realizado em domicílio e o Método Pilates Terapêutico,
              conduzido presencialmente no estúdio.
            </p>
            <p data-reveal="up" data-reveal-delay="260">
              A proposta é simples e exigente ao mesmo tempo: olhar para cada corpo
              como ele é hoje, respeitar o seu tempo e devolver movimento onde havia
              limitação — com mais mobilidade, menos dor e mais qualidade de vida.
            </p>
          </div>

          <div
            className="mt-9 grid gap-px overflow-hidden rounded-2xl bg-sand/70 sm:grid-cols-2"
            data-reveal="up"
            data-reveal-delay="340"
          >
            <div className="bg-brand-50/80 px-6 py-5">
              <p className="font-display text-xl text-ink">No seu domicílio</p>
              <p className="mt-1 text-sm text-ink-muted">
                Fisioterapia e demais terapias manuais
              </p>
            </div>
            <div className="bg-brand-50/80 px-6 py-5">
              <p className="font-display text-xl text-ink">No estúdio</p>
              <p className="mt-1 text-sm text-ink-muted">
                Método Pilates Terapêutico presencial
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
