/**
 * Fonte única de verdade para todas as informações da profissional.
 *
 * REGRA: nenhum dado de contato, endereço, registro ou serviço deve ser
 * escrito diretamente em componentes. Tudo vem daqui.
 *
 * Somente informações confirmadas entram neste arquivo. Não adicionar
 * horários, valores, convênios, formação, tempo de experiência,
 * depoimentos ou estatísticas sem confirmação.
 */

export const professional = {
  name: "Elisângela Neri",
  firstName: "Elisângela",
  role: "Fisioterapeuta e instrutora de Pilates",
  specialty: "Fisioterapia & Pilates",
  register: "CREFITO 356018-F",
  city: "Salvador",
  state: "BA",
  cityState: "Salvador/BA",
} as const;

export const contact = {
  /** Formato E.164 sem símbolos, exigido pelo wa.me */
  whatsappNumber: "5571982599391",
  whatsappDisplay: "+55 71 98259-9391",
  instagramHandle: "@elisangelaneri.fisio",
  instagramUrl: "https://www.instagram.com/elisangelaneri.fisio/",
} as const;

export const location = {
  building: "Condomínio Empresarial Canela",
  street: "Rua Marechal Floriano, 64",
  district: "Canela",
  city: "Salvador",
  state: "BA",
  get full() {
    return `${this.building}, ${this.street} — ${this.district}, ${this.city}/${this.state}`;
  },
  get mapsUrl() {
    const query = encodeURIComponent(
      `${this.street} - ${this.district}, ${this.city} - ${this.state}`,
    );
    return `https://www.google.com/maps/search/?api=1&query=${query}`;
  },
} as const;

export type ServiceModality = "domiciliar" | "presencial";

export type Service = {
  id: string;
  name: string;
  shortName: string;
  modality: ServiceModality;
  description: string;
};

/**
 * Método Pilates Terapêutico é o único atendimento presencial.
 * Todos os demais são realizados em domicílio.
 */
export const services: Service[] = [
  {
    id: "traumato-ortopedica",
    name: "Fisioterapia Traumato-Ortopédica",
    shortName: "Traumato-Ortopédica",
    modality: "domiciliar",
    description:
      "Acompanhamento fisioterapêutico voltado a lesões, pós-operatórios e condições que afetam ossos, músculos e articulações.",
  },
  {
    id: "drenagem-linfatica",
    name: "Drenagem Linfática Manual (DLM)",
    shortName: "Drenagem Linfática",
    modality: "domiciliar",
    description:
      "Técnica manual suave que trabalha o sistema linfático, com toque leve e ritmado.",
  },
  {
    id: "liberacao-miofascial",
    name: "Liberação Miofascial Terapêutica",
    shortName: "Liberação Miofascial",
    modality: "domiciliar",
    description:
      "Trabalho manual sobre a fáscia e a musculatura, para devolver deslizamento e amplitude ao movimento.",
  },
  {
    id: "auriculoterapia",
    name: "Auriculoterapia Terapêutica",
    shortName: "Auriculoterapia",
    modality: "domiciliar",
    description:
      "Estímulo de pontos específicos do pavilhão auricular, aplicado de forma integrada ao seu acompanhamento.",
  },
  {
    id: "moxabustao",
    name: "Moxabustão Terapêutica",
    shortName: "Moxabustão",
    modality: "domiciliar",
    description:
      "Aplicação de calor terapêutico sobre pontos específicos, associada às demais técnicas do atendimento.",
  },
  {
    id: "ventosaterapia",
    name: "Ventosaterapia",
    shortName: "Ventosaterapia",
    modality: "domiciliar",
    description:
      "Uso de ventosas para trabalhar tensões e a mobilidade dos tecidos.",
  },
  {
    id: "pilates-terapeutico",
    name: "Método Pilates Terapêutico",
    shortName: "Pilates Terapêutico",
    modality: "presencial",
    description:
      "Prática conduzida e adaptada a cada corpo, com foco em consciência corporal, força e mobilidade.",
  },
];

export const homeCareServices = services.filter((s) => s.modality === "domiciliar");
export const inPersonServices = services.filter((s) => s.modality === "presencial");

export const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Atendimentos", href: "#atendimentos" },
  { label: "Pilates", href: "#pilates" },
  { label: "FAQ", href: "#faq" },
  { label: "Contato", href: "#contato" },
] as const;

/**
 * A seção de depoimentos está construída, porém desativada: não existem
 * depoimentos reais fornecidos. Para ativar, basta preencher `items` com
 * depoimentos verdadeiros e mudar `enabled` para true.
 */
export const testimonials: {
  enabled: boolean;
  items: { name: string; quote: string }[];
} = {
  enabled: false,
  items: [],
};

export const siteConfig = {
  url: "https://elisangelaneri.com.br",
  title: "Elisângela Neri | Fisioterapia Domiciliar e Pilates em Salvador",
  description:
    "Fisioterapia domiciliar e Método Pilates Terapêutico presencial em Salvador/BA com Elisângela Neri, fisioterapeuta e instrutora de Pilates (CREFITO 356018-F).",
  locale: "pt_BR",
  professional,
  contact,
  location,
  services,
  testimonials,
} as const;
