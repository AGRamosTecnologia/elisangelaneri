import { location, type ServiceModality } from "@/lib/site-config";

/**
 * Conteúdo detalhado dos tratamentos, exibido no modal.
 *
 * `slug` casa com o `id` do serviço em site-config quando existe equivalente,
 * o que permite pré-selecionar o atendimento no quiz. "Fisioterapia
 * Domiciliar" é o guarda-chuva do atendimento em casa e não é uma opção do
 * quiz — por isso `quizServiceId` é opcional.
 *
 * Redação revisada para não prometer cura nem resultado garantido: os textos
 * falam em objetivos possíveis e sempre remetem à avaliação individual.
 */
export type Treatment = {
  slug: string;
  title: string;
  modality: ServiceModality;
  duration: string;
  /** Id em site-config.services, quando o tratamento existe como opção do quiz. */
  quizServiceId?: string;
  /** Exibido apenas quando o atendimento é presencial. */
  location?: string;
  about: string;
  indications: string[];
  /** Ressalva específica do tratamento, quando houver. */
  caveat?: string;
  benefits: string[];
};

/** Ressalva exibida ao final de todos os modais. */
export const TREATMENT_DISCLAIMER =
  "As indicações e objetivos do atendimento podem variar conforme a avaliação fisioterapêutica individual.";

export const treatments: Treatment[] = [
  {
    slug: "traumato-ortopedica",
    title: "Fisioterapia Traumato-Ortopédica",
    modality: "domiciliar",
    duration: "60 minutos por sessão",
    quizServiceId: "traumato-ortopedica",
    about:
      "Abordagem voltada à avaliação e ao tratamento fisioterapêutico de alterações do sistema musculoesquelético. Conforme a avaliação individual, o acompanhamento pode envolver exercícios terapêuticos, terapia manual e outros recursos fisioterapêuticos apropriados.",
    indications: [
      "Dores e alterações funcionais relacionadas à coluna",
      "Tendinites, bursites e fascíte plantar",
      "Reabilitação após procedimentos ortopédicos",
      "Entorses, distensões e recuperação de fraturas",
      "Artrose e outras alterações articulares",
    ],
    benefits: [
      "Auxiliar no controle da dor",
      "Recuperar ou melhorar a amplitude de movimento",
      "Desenvolver força e capacidade funcional",
      "Favorecer o retorno progressivo às atividades do cotidiano",
    ],
  },
  {
    slug: "fisioterapia-domiciliar",
    title: "Fisioterapia Domiciliar",
    modality: "domiciliar",
    duration: "60 minutos por sessão",
    about:
      "Atendimento fisioterapêutico realizado na residência, permitindo que a avaliação, as orientações e os exercícios sejam adaptados às necessidades individuais e ao ambiente cotidiano do paciente.",
    indications: [
      "Pessoas idosas com limitações de mobilidade ou risco de quedas",
      "Recuperação pós-operatória com dificuldade de deslocamento",
      "Pessoas com limitações funcionais ou de marcha",
      "Pessoas que necessitam ou preferem acompanhamento em domicílio",
      "Situações em que a abordagem domiciliar seja considerada adequada após avaliação",
    ],
    benefits: [
      "Reduzir a necessidade de deslocamento",
      "Proporcionar acompanhamento individualizado no ambiente domiciliar",
      "Adaptar orientações e exercícios à realidade da residência",
      "Oferecer maior comodidade ao paciente e aos cuidadores",
    ],
  },
  {
    slug: "pilates-terapeutico",
    title: "Método Pilates Terapêutico",
    modality: "presencial",
    duration: "50 minutos por sessão",
    quizServiceId: "pilates-terapeutico",
    location: `${location.building}\n${location.street}\n${location.district} — ${location.city}/${location.state}`,
    about:
      "O Pilates Terapêutico utiliza princípios como controle, precisão, centralização e respiração associados ao conhecimento fisioterapêutico para trabalhar força, mobilidade, postura, equilíbrio e consciência corporal.",
    indications: [
      "Alterações posturais e desconfortos musculoesqueléticos",
      "Fraqueza muscular",
      "Redução de mobilidade ou flexibilidade",
      "Necessidade de desenvolver estabilidade e controle corporal",
      "Condicionamento físico orientado e individualizado",
    ],
    benefits: [
      "Desenvolver força e estabilidade do centro corporal",
      "Trabalhar postura e mobilidade",
      "Melhorar equilíbrio e coordenação",
      "Desenvolver consciência corporal e sensação de bem-estar",
    ],
  },
  {
    slug: "drenagem-linfatica",
    title: "Drenagem Linfática Manual (DLM)",
    modality: "domiciliar",
    duration: "50 minutos por sessão",
    quizServiceId: "drenagem-linfatica",
    about:
      "Técnica manual realizada com movimentos suaves e rítmicos, utilizada dentro de contextos específicos de cuidado para auxiliar no manejo de edemas e proporcionar conforto.",
    indications: [
      "Edemas e inchaços em membros",
      "Situações pós-operatórias quando houver indicação adequada",
      "Retenção de líquidos",
      "Sensação de peso ou desconforto nos membros inferiores",
    ],
    caveat:
      "Em situações pós-operatórias ou durante a gestação, o atendimento deve respeitar avaliação individual e eventuais orientações médicas.",
    benefits: [
      "Auxiliar no manejo de edemas",
      "Favorecer sensação de conforto e leveza",
      "Contribuir para o cuidado no período pós-operatório quando indicado",
      "Proporcionar relaxamento e bem-estar",
    ],
  },
  {
    slug: "liberacao-miofascial",
    title: "Liberação Miofascial Terapêutica",
    modality: "domiciliar",
    duration: "50 minutos por sessão",
    quizServiceId: "liberacao-miofascial",
    about:
      "Abordagem manual aplicada aos tecidos miofasciais com o objetivo de trabalhar tensões, mobilidade e conforto musculoesquelético. A resposta ao tratamento varia de acordo com cada pessoa e sua condição clínica.",
    indications: [
      "Pontos de tensão muscular",
      "Rigidez e restrições de mobilidade",
      "Desconfortos após atividades físicas",
      "Tensões musculares associadas à postura ou sobrecarga",
    ],
    benefits: [
      "Reduzir tensão e desconforto muscular",
      "Favorecer mobilidade e flexibilidade",
      "Melhorar o conforto durante o movimento",
      "Complementar programas de exercícios e reabilitação",
    ],
  },
  {
    slug: "auriculoterapia",
    title: "Auriculoterapia Terapêutica",
    modality: "domiciliar",
    duration: "30 minutos por sessão",
    quizServiceId: "auriculoterapia",
    about:
      "Prática integrativa que utiliza pontos específicos do pavilhão auricular por meio de estímulos locais, como sementes ou pequenas esferas, podendo ser utilizada de maneira complementar dentro de um plano de cuidado individualizado.",
    indications: [
      "Manejo complementar de desconfortos",
      "Estresse e tensão",
      "Queixas relacionadas ao sono",
      "Situações em que uma abordagem integrativa complementar seja considerada adequada",
    ],
    caveat:
      "A auriculoterapia é uma abordagem complementar e não substitui tratamentos médicos ou fisioterapêuticos necessários.",
    benefits: [
      "Oferecer uma abordagem complementar e pouco invasiva",
      "Favorecer relaxamento e bem-estar",
      "Complementar outras estratégias de cuidado quando indicado",
    ],
  },
  {
    slug: "moxabustao",
    title: "Moxabustão Terapêutica",
    modality: "domiciliar",
    duration: "40 minutos por sessão",
    quizServiceId: "moxabustao",
    about:
      "Técnica tradicional que utiliza calor produzido pela artemísia próximo a pontos específicos do corpo. Pode ser utilizada de maneira complementar com objetivo de promover aquecimento local, conforto e relaxamento.",
    indications: [
      "Tensões musculares",
      "Sensação de rigidez",
      "Desconfortos musculoesqueléticos",
      "Situações em que o uso terapêutico do calor seja considerado apropriado",
    ],
    benefits: [
      "Promover sensação de aquecimento local",
      "Favorecer relaxamento",
      "Auxiliar na redução da sensação de rigidez",
      "Complementar outras estratégias de cuidado",
    ],
  },
  {
    slug: "ventosaterapia",
    title: "Ventosaterapia",
    modality: "domiciliar",
    duration: "40 minutos por sessão",
    quizServiceId: "ventosaterapia",
    about:
      "Técnica que utiliza ventosas para produzir pressão negativa localizada sobre a pele e os tecidos superficiais, podendo ser utilizada de forma complementar dentro de um plano terapêutico individualizado.",
    indications: [
      "Tensão muscular em região dorsal e lombar",
      "Sensação de rigidez ou desconforto nas costas",
      "Sobrecarga muscular",
      "Situações em que a técnica seja considerada adequada após avaliação",
    ],
    benefits: [
      "Favorecer relaxamento local",
      "Auxiliar no manejo de tensões musculares",
      "Promover sensação de conforto",
      "Complementar outras abordagens fisioterapêuticas",
    ],
  },
];

export function getTreatment(slug: string): Treatment | undefined {
  return treatments.find((treatment) => treatment.slug === slug);
}
