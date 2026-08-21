import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contact, homeCareServices, location } from "@/lib/site-config";

/**
 * As respostas usam apenas informações confirmadas. Onde não há informação
 * (regiões, horários, valores), a orientação é verificar pelo WhatsApp —
 * nada é inventado.
 */
export const faqItems = [
  {
    question: "Quais atendimentos são domiciliares?",
    answer: `São realizados em domicílio: ${homeCareServices
      .map((service) => service.name)
      .join(", ")}.`,
  },
  {
    question: "O Pilates é presencial?",
    answer:
      "Sim. O Método Pilates Terapêutico é o único atendimento presencial e acontece no estúdio, não em domicílio.",
  },
  {
    question: "Onde acontece o Pilates?",
    answer: `No ${location.building}, ${location.street} — ${location.district}, ${location.city}/${location.state}.`,
  },
  {
    question: "Como funciona o agendamento?",
    answer:
      "Pelo botão de agendamento você responde algumas perguntas rápidas sobre o atendimento que procura. Ao final, o WhatsApp abre com a mensagem já preenchida para você conferir e enviar. Os detalhes são combinados diretamente com Elisângela.",
  },
  {
    question: "Como entrar em contato?",
    answer: `Pelo WhatsApp ${contact.whatsappDisplay} ou pelo Instagram ${contact.instagramHandle}.`,
  },
  {
    question: "Quais regiões são atendidas?",
    answer:
      "O atendimento domiciliar é realizado em Salvador/BA. Para confirmar a disponibilidade no seu bairro, consulte Elisângela pelo WhatsApp.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="relative bg-bone/50 py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Perguntas frequentes"
          align="center"
          title={
            <>
              Dúvidas <span className="italic text-brand-700">antes de começar.</span>
            </>
          }
        />

        <div className="mt-12 grid gap-3 lg:mt-16">
          {faqItems.map((item, index) => (
            <details
              key={item.question}
              name="faq"
              className="group overflow-hidden rounded-2xl border border-sand bg-canvas transition-colors duration-300 open:border-brand-300 open:bg-brand-50/60"
              data-reveal="up"
              data-reveal-delay={index * 70}
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-left text-base font-medium text-ink transition-colors hover:text-brand-800 sm:text-lg [&::-webkit-details-marker]:hidden">
                {item.question}
                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-full border border-sand bg-canvas text-brand-700 transition-transform duration-300 group-open:rotate-45 group-open:border-brand-300"
                >
                  <Plus className="size-4" />
                </span>
              </summary>
              <div className="px-6 pb-5 text-base leading-relaxed text-ink-muted">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
