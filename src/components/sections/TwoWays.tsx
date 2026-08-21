import { ArrowUpRight, House, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeCareServices, location } from "@/lib/site-config";

const ways = [
  {
    number: "01",
    label: "No seu domicílio",
    icon: House,
    title: "Fisioterapia e terapias manuais onde você está",
    description:
      "A fisioterapia e as demais terapias acontecem no seu endereço, sem deslocamento.",
    detail: `${homeCareServices.length} atendimentos disponíveis`,
    href: "#atendimentos",
    cta: "Ver os atendimentos",
  },
  {
    number: "02",
    label: "Presencialmente",
    icon: MapPin,
    title: "Método Pilates Terapêutico no estúdio",
    description:
      "A prática do Pilates Terapêutico é conduzida presencialmente, com equipamentos e acompanhamento direto.",
    detail: `${location.district} — ${location.city}/${location.state}`,
    href: "#pilates",
    cta: "Conhecer o Pilates",
  },
];

export function TwoWays() {
  return (
    <section className="relative overflow-hidden bg-brand-950 py-20 sm:py-28 lg:py-32">
      {/* Halo orgânico, respirando lentamente — decorativo e discreto */}
      <div
        aria-hidden="true"
        className="animate-breathe pointer-events-none absolute -right-32 top-10 size-[28rem] rounded-full bg-brand-800/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Duas formas de cuidar"
          tone="dark"
          title={
            <>
              Escolha o caminho que faz sentido{" "}
              <span className="italic text-brand-300">para o seu momento.</span>
            </>
          }
          description="A diferença é simples: quase tudo vai até você. O Pilates Terapêutico é o atendimento que acontece no estúdio."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-brand-800/50 lg:mt-20 lg:grid-cols-2">
          {ways.map((way, index) => (
            <article
              key={way.number}
              className="group relative flex flex-col justify-between gap-10 bg-brand-950 p-8 transition-colors duration-500 hover:bg-brand-900/70 sm:p-10 lg:p-12"
              data-reveal="up"
              data-reveal-delay={index * 140}
            >
              <div>
                <div className="flex items-baseline gap-4">
                  {/* brand-600 é o tom mais escuro que atinge 3:1 sobre brand-950 */}
                  <span className="font-display text-5xl leading-none text-brand-600 transition-colors duration-500 group-hover:text-brand-400 sm:text-6xl">
                    {way.number}
                  </span>
                  <span className="flex items-center gap-2 text-brand-200">
                    <way.icon className="size-4" aria-hidden="true" />
                    <span className="eyebrow">{way.label}</span>
                  </span>
                </div>

                <h3 className="mt-7 text-2xl leading-snug text-canvas sm:text-3xl">
                  {way.title}
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-brand-100/75">
                  {way.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-brand-800/70 pt-6">
                <span className="text-sm text-brand-200/70">{way.detail}</span>
                <a
                  href={way.href}
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-canvas transition"
                >
                  {way.cta}
                  <ArrowUpRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
