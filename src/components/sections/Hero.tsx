import { ArrowRight } from "lucide-react";
import { CinematicVideo } from "@/components/media/CinematicVideo";
import { VideoScrim } from "@/components/media/VideoScrim";
import { QuizTrigger } from "@/components/quiz/QuizTrigger";
import { buttonClass } from "@/components/ui/button-styles";
import { professional } from "@/lib/site-config";

export function Hero() {
  return (
    <section
      id="inicio"
      className="on-dark relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-brand-950 lg:justify-center"
    >
      {/*
        O vídeo é a própria seção, não um player embutido: sangra por toda a
        altura do Hero em qualquer viewport (wrapper absoluto com inset-0,
        100% x 100%, overflow hidden e object-cover no <video>). Nada de
        altura fixa em svh — foi o que abria uma faixa do fundo verde no meio
        da seção assim que o vídeo terminava antes do fim do bloco.

        Em retrato o corte do quadro 16:9 é só horizontal, então o
        object-position acompanha a profissional: 70% mantém cabelo e ombros
        dentro do enquadramento em telas estreitas.
      */}
      <CinematicVideo
        name="hero"
        scene="Elisângela em seu ambiente de atendimento"
        priority
        decorative
        objectPosition="object-[70%_center] lg:object-center"
      />

      {/* Mesma cobertura do vídeo: o degradê atravessa o Hero inteiro,
          sem emenda, e sustenta o contraste do texto sobre o quadro. */}
      <VideoScrim side="left" heightClass="h-full" fullBleed />

      {/*
        O recuo inferior no intervalo de tablet é proporcional à viewport, e
        não fixo. O reveal usa rootMargin -10% na base: com 5rem fixos, num
        iPad em retrato (1024px de altura) a linha de CTAs ficava a 922px —
        abaixo do limite de 921,6px — e, deslocada 28px para baixo pelo
        próprio estado inicial da animação, nunca chegava a intersectar.
        Resultado: os dois CTAs ficavam invisíveis acima da dobra até o
        primeiro scroll. `max()` nunca reduz o espaçamento atual.
      */}
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 pt-24 sm:pb-[max(5rem,12svh)] sm:pt-28 lg:px-8 lg:pb-32 lg:pt-40">
        <div className="max-w-xl lg:max-w-2xl">
          <div
            className="flex flex-wrap items-center gap-x-3 gap-y-2 text-canvas/85"
            data-reveal="up"
          >
            <span className="eyebrow">{professional.specialty}</span>
            <span aria-hidden="true" className="h-px w-8 bg-canvas/40" />
            <span className="text-xs font-medium tracking-wide">{professional.register}</span>
          </div>

          <h1 className="mt-5 text-[2.35rem] leading-[1.06] text-canvas sm:mt-6 sm:text-6xl lg:text-[4.25rem]">
            <span className="block" data-reveal="line" data-reveal-delay="120">
              <span>Transformando</span>
            </span>
            <span className="block" data-reveal="line" data-reveal-delay="220">
              <span>limitações</span>
            </span>
            <span className="block" data-reveal="line" data-reveal-delay="320">
              <span className="italic text-brand-200">em movimento.</span>
            </span>
          </h1>

          <p
            className="mt-6 max-w-lg text-lg leading-relaxed text-canvas/90 sm:mt-7 sm:text-xl"
            data-reveal="up"
            data-reveal-delay="440"
          >
            Mais mobilidade, menos dor e mais qualidade de vida.
          </p>

          <p
            className="mt-3 max-w-lg text-base text-canvas/85"
            data-reveal="up"
            data-reveal-delay="520"
          >
            Fisioterapia domiciliar e Pilates Terapêutico presencial em{" "}
            {professional.cityState}.
          </p>

          <div
            className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center"
            data-reveal="up"
            data-reveal-delay="600"
          >
            <QuizTrigger icon={<ArrowRight className="size-4" aria-hidden="true" />}>
              Agendar atendimento
            </QuizTrigger>
            <a href="#atendimentos" className={buttonClass("onDark")}>
              Conhecer atendimentos
            </a>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block"
      >
        <span className="block h-10 w-px bg-gradient-to-b from-transparent via-canvas/60 to-transparent animate-scroll-hint" />
      </div>
    </section>
  );
}
