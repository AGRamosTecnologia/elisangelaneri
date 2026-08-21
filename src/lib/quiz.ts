import { contact, location, services, type ServiceModality } from "@/lib/site-config";

export const UNDECIDED_SERVICE_ID = "nao-sei";

export type ContactPeriod = "manha" | "tarde" | "noite" | "sem-preferencia";

export type QuizAnswers = {
  name: string;
  serviceId: string;
  district: string;
  city: string;
  goal: string;
  period: ContactPeriod | "";
};

export const emptyAnswers: QuizAnswers = {
  name: "",
  serviceId: "",
  district: "",
  city: "",
  goal: "",
  period: "",
};

export const serviceOptions = [
  ...services.map((service) => ({
    id: service.id,
    label: service.name,
    modality: service.modality as ServiceModality | undefined,
  })),
  {
    id: UNDECIDED_SERVICE_ID,
    label: "Ainda não sei qual atendimento escolher",
    modality: undefined,
  },
];

export const periodOptions: { id: ContactPeriod; label: string }[] = [
  { id: "manha", label: "Manhã" },
  { id: "tarde", label: "Tarde" },
  { id: "noite", label: "Noite" },
  { id: "sem-preferencia", label: "Sem preferência" },
];

/** Etapas possíveis. `local` é removida quando o interesse é o Pilates presencial. */
export type QuizStepId = "nome" | "servico" | "local" | "objetivo" | "periodo" | "resumo";

export function getModality(serviceId: string): ServiceModality | undefined {
  return services.find((service) => service.id === serviceId)?.modality;
}

/**
 * O Pilates é presencial no estúdio, então não faz sentido perguntar o
 * bairro de atendimento. Quem ainda não escolheu o atendimento continua
 * respondendo a localidade, já que a maioria dos serviços é domiciliar.
 */
export function getSteps(answers: QuizAnswers): QuizStepId[] {
  const modality = getModality(answers.serviceId);
  const steps: QuizStepId[] = ["nome", "servico"];
  if (modality !== "presencial") steps.push("local");
  steps.push("objetivo", "periodo", "resumo");
  return steps;
}

export function getModalityNotice(serviceId: string): string | null {
  if (!serviceId) return null;
  const modality = getModality(serviceId);
  if (modality === "presencial") {
    return `Este atendimento é presencial em ${location.city}/${location.state}.`;
  }
  if (modality === "domiciliar") {
    return "Este atendimento é realizado em domicílio.";
  }
  return "Sem problema: Elisângela pode orientar você sobre a melhor opção pelo WhatsApp.";
}

export function getModalityLabel(serviceId: string): string {
  const modality = getModality(serviceId);
  if (modality === "presencial") return "Presencial";
  if (modality === "domiciliar") return "Domiciliar";
  return "A definir com a Elisângela";
}

export function getServiceLabel(serviceId: string): string {
  return (
    serviceOptions.find((option) => option.id === serviceId)?.label ??
    "Não informado"
  );
}

export function getPeriodLabel(period: QuizAnswers["period"]): string {
  return periodOptions.find((option) => option.id === period)?.label ?? "Não informado";
}

export function isStepValid(step: QuizStepId, answers: QuizAnswers): boolean {
  switch (step) {
    case "nome":
      return answers.name.trim().length >= 2;
    case "servico":
      return answers.serviceId !== "";
    case "local":
      return answers.district.trim().length >= 2 && answers.city.trim().length >= 2;
    case "objetivo":
      return true; // opcional por decisão de produto
    case "periodo":
      return answers.period !== "";
    default:
      return true;
  }
}

/** Localidade só entra na mensagem quando foi perguntada e respondida. */
function getLocalityLine(answers: QuizAnswers): string | null {
  const district = answers.district.trim();
  const city = answers.city.trim();
  if (getModality(answers.serviceId) === "presencial") return null;
  if (!district && !city) return null;
  return [district, city].filter(Boolean).join(" / ");
}

export type SummaryRow = { label: string; value: string; stepId: QuizStepId };

export function buildSummary(answers: QuizAnswers): SummaryRow[] {
  const rows: SummaryRow[] = [
    { label: "Nome", value: answers.name.trim(), stepId: "nome" },
    { label: "Interesse", value: getServiceLabel(answers.serviceId), stepId: "servico" },
    { label: "Modalidade", value: getModalityLabel(answers.serviceId), stepId: "servico" },
  ];

  const locality = getLocalityLine(answers);
  if (locality) rows.push({ label: "Localidade", value: locality, stepId: "local" });

  if (answers.goal.trim()) {
    rows.push({ label: "Objetivo informado", value: answers.goal.trim(), stepId: "objetivo" });
  }

  rows.push({
    label: "Melhor período para contato",
    value: getPeriodLabel(answers.period),
    stepId: "periodo",
  });

  return rows;
}

export function buildWhatsAppMessage(answers: QuizAnswers): string {
  const lines = [
    "Olá, Elisângela! Vim pelo seu site e gostaria de saber mais sobre um atendimento.",
    "",
    ...buildSummary(answers).map((row) => `${row.label}: ${row.value}`),
    "",
    "Gostaria de verificar a disponibilidade para atendimento.",
  ];
  return lines.join("\n");
}

export function buildWhatsAppUrl(answers: QuizAnswers): string {
  const text = encodeURIComponent(buildWhatsAppMessage(answers));
  return `https://wa.me/${contact.whatsappNumber}?text=${text}`;
}
