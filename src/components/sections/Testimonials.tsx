import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/site-config";

/**
 * Seção construída e pronta, porém desativada por configuração.
 *
 * Não existem depoimentos reais fornecidos para este projeto e nada aqui
 * pode ser inventado. Para ativar: preencha `testimonials.items` em
 * src/lib/site-config.ts com depoimentos verdadeiros e mude
 * `testimonials.enabled` para `true`. Nenhuma outra alteração é necessária.
 */
export function Testimonials() {
  if (!testimonials.enabled || testimonials.items.length === 0) return null;

  return (
    <section className="relative bg-canvas py-20 sm:py-28 lg:py-32" aria-labelledby="depoimentos">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Depoimentos"
          align="center"
          title={<span id="depoimentos">Quem já passou por aqui</span>}
        />

        <ul className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-3">
          {testimonials.items.map((testimonial, index) => (
            <li
              key={testimonial.name}
              className="rounded-3xl border border-sand bg-bone/40 p-8"
              data-reveal="up"
              data-reveal-delay={index * 120}
            >
              <blockquote className="text-base leading-relaxed text-ink">
                <p>{testimonial.quote}</p>
              </blockquote>
              <p className="mt-6 text-sm font-medium text-ink-muted">{testimonial.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
