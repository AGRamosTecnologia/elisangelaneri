import { BadgeCheck, HeartPulse, House, MapPin } from "lucide-react";
import { OrganicDivider } from "@/components/ui/LeafMark";
import { professional } from "@/lib/site-config";

/**
 * Transição do Hero para a página clara. Somente informações confirmadas —
 * nenhum número, estatística ou tempo de atuação.
 */
const facts = [
  { icon: HeartPulse, label: "Fisioterapia", detail: "Atendimento fisioterapêutico" },
  { icon: BadgeCheck, label: professional.register, detail: "Registro profissional" },
  { icon: House, label: "Atendimento domiciliar", detail: "Terapias no seu endereço" },
  { icon: MapPin, label: professional.cityState, detail: "Pilates presencial no Canela" },
];

export function Credentials() {
  return (
    <section className="relative bg-canvas" aria-label="Informações rápidas">
      {/* Curva orgânica costurando o vídeo do Hero à superfície clara */}
      <OrganicDivider className="absolute -top-px left-0 h-12 w-full text-canvas sm:h-20" />

      <div className="mx-auto max-w-7xl px-5 pb-6 pt-16 sm:pt-24 lg:px-8">
        <ul className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact, index) => (
            <li
              key={fact.label}
              className="flex items-start gap-4"
              data-reveal="up"
              data-reveal-delay={index * 110}
            >
              <span className="mt-0.5 grid size-11 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-200/70">
                <fact.icon className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-display text-lg leading-snug text-ink">
                  {fact.label}
                </span>
                <span className="mt-0.5 block text-sm text-ink-muted">{fact.detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
