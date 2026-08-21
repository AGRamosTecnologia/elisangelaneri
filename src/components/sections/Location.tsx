import { ArrowUpRight, House, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { location } from "@/lib/site-config";

export function Location() {
  return (
    <section className="relative bg-canvas py-20 sm:py-28 lg:py-32" aria-labelledby="localizacao">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-8">
        <div>
          <SectionHeading
            eyebrow="Localização"
            title={
              <span id="localizacao">
                O estúdio fica no{" "}
                <span className="italic text-brand-700">Canela.</span>
              </span>
            }
            description="É onde acontece o Método Pilates Terapêutico presencial. Os demais atendimentos vão até o seu endereço."
          />
        </div>

        <div
          className="relative overflow-hidden rounded-[2rem] border border-sand bg-bone/50 p-8 sm:p-10"
          data-reveal="up"
        >
          {/* Marca d'água orgânica, no lugar de um mapa estático inventado */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-brand-100/60 blur-2xl"
          />

          <div className="relative">
            <span className="grid size-12 place-items-center rounded-full bg-brand-700 text-canvas">
              <MapPin className="size-5" aria-hidden="true" />
            </span>

            <address className="mt-6 not-italic">
              <p className="font-display text-2xl leading-snug text-ink">
                {location.building}
              </p>
              <p className="mt-2 text-base leading-relaxed text-ink-muted">
                {location.street}
                <br />
                {location.district} — {location.city}/{location.state}
              </p>
            </address>

            <a
              href={location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-700 px-6 py-3.5 text-sm font-semibold text-canvas shadow-lg shadow-brand-900/20 transition hover:bg-brand-800 active:scale-[0.98]"
            >
              Ver no Google Maps
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>

            <p className="mt-7 flex items-start gap-3 border-t border-sand pt-6 text-sm text-ink-muted">
              <House className="mt-0.5 size-4 shrink-0 text-brand-700" aria-hidden="true" />
              <span>
                Para os atendimentos domiciliares, a disponibilidade para a sua região
                é confirmada pelo WhatsApp.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
