import Image from "next/image";
import { Instagram, MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { contact, location, navigation, professional } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-brand-950 text-brand-100" id="contato">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Image
              src="/brand/logo-elisangela-neri-knockout.png"
              alt={`${professional.name} — Fisioterapia e Pilates`}
              width={720}
              height={553}
              className="h-20 w-auto"
            />
            <p className="mt-6 font-display text-2xl text-canvas">{professional.name}</p>
            <p className="mt-1 text-sm text-brand-200/80">{professional.specialty}</p>
            <p className="mt-3 text-sm text-brand-200/70">{professional.register}</p>
            <p className="text-sm text-brand-200/70">{professional.cityState}</p>
          </div>

          <nav aria-label="Navegação do rodapé">
            <h2 className="eyebrow text-brand-300">Navegar</h2>
            <ul className="mt-5 grid gap-2.5">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-sm text-brand-100/85 transition hover:text-canvas"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-brand-300">Contato</h2>
            <ul className="mt-5 grid gap-4">
              <li>
                <a
                  href={`https://wa.me/${contact.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-start gap-3 text-sm text-brand-100/85 transition hover:text-canvas"
                >
                  <WhatsAppIcon className="mt-0.5 size-4 shrink-0 text-brand-300" />
                  <span>
                    WhatsApp
                    <span className="block text-brand-200/70">{contact.whatsappDisplay}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-start gap-3 text-sm text-brand-100/85 transition hover:text-canvas"
                >
                  <Instagram className="mt-0.5 size-4 shrink-0 text-brand-300" aria-hidden="true" />
                  <span>
                    Instagram
                    <span className="block text-brand-200/70">{contact.instagramHandle}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-start gap-3 text-sm text-brand-100/85 transition hover:text-canvas"
                >
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand-300" aria-hidden="true" />
                  <span>
                    Estúdio (Pilates presencial)
                    <span className="block text-brand-200/70">
                      {location.building}
                      <br />
                      {location.street} — {location.district}
                      <br />
                      {location.city}/{location.state}
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-brand-800/60 pt-7">
          <p className="text-xs text-brand-200/60">
            © {year} {professional.name}. {professional.register}.
          </p>
        </div>
      </div>
    </footer>
  );
}
