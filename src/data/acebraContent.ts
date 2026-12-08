export interface NavLinkItem {
  label: string;
  target: string;
}

export interface EventDetailItem {
  label: string;
  value: string;
}

export interface ModuleTopic {
  id: string;
  icon: 'compass' | 'cog' | 'file' | 'trending';
  title: string;
  description: string;
}

export interface PricingTier {
  id: 'assoc-1' | 'assoc-2' | 'assoc-3' | 'publico-geral';
  category: 'associado' | 'geral';
  label: string;
  participants: number;
  unitOrTotalCents: number;
  formattedPrice: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'O Desafio', target: 'desafio' },
  { label: 'Programa', target: 'programa' },
  { label: 'Investimento', target: 'investimento' },
];

export const HERO_DETAILS: EventDetailItem[] = [
  { label: 'DATA', value: '15 e 16 de Junho, 2026' },
  { label: 'LOCAL', value: 'Hotel Pestana, Curitiba/PR' },
  { label: 'CARGA HORÁRIA', value: '16 horas presenciais (Pontua no CRC)' },
];

export const CHALLENGE_HIGHLIGHTS: string[] = [
  'Conteúdo estritamente técnico e prático.',
  'Atualização estratégica para tomada de decisão ágil.',
  'Networking qualificado com líderes do setor.',
];

export const MODULE_TOPICS: ModuleTopic[] = [
  {
    id: 'arquitetura',
    icon: 'compass',
    title: 'Arquitetura da Reforma',
    description: 'Regimes diferenciados, regras de transição e impactos no agronegócio.',
  },
  {
    id: 'operacional',
    icon: 'cog',
    title: 'Operacional',
    description: 'Apuração assistida, Split Payment e a nova lógica de créditos e débitos.',
  },
  {
    id: 'documentacao',
    icon: 'file',
    title: 'Documentação e Contabilidade',
    description:
      'O novo modelo de documento fiscal eletrônico, Notas de Débito/Crédito e as mudanças no reconhecimento de receitas.',
  },
  {
    id: 'comercial',
    icon: 'trending',
    title: 'Visão Comercial',
    description:
      'Enquadramento do produtor rural e os reflexos contratuais na venda de insumos e aquisição de grãos.',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'assoc-1',
    category: 'associado',
    label: '1 Inscrição',
    participants: 1,
    unitOrTotalCents: 85000,
    formattedPrice: 'R$ 850,00',
  },
  {
    id: 'assoc-2',
    category: 'associado',
    label: '2 Inscrições',
    participants: 2,
    unitOrTotalCents: 150000,
    formattedPrice: 'R$ 1.500,00',
  },
  {
    id: 'assoc-3',
    category: 'associado',
    label: '3 Inscrições',
    participants: 3,
    unitOrTotalCents: 200000,
    formattedPrice: 'R$ 2.000,00',
  },
  {
    id: 'publico-geral',
    category: 'geral',
    label: 'Valor Único',
    participants: 1,
    unitOrTotalCents: 125000,
    formattedPrice: 'R$ 1.250,00',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'publico-alvo',
    question: 'Para quem é este treinamento?',
    answer:
      'Desenhamos o conteúdo sob medida para empresários, gestores e equipes técnicas de empresas cerealistas. O treinamento atende diretamente os profissionais das áreas fiscal, contábil, financeira, comercial e de gestão. É o ambiente exato para quem lidera a adaptação da empresa e precisa aplicar a nova legislação tributária no dia a dia.',
  },
  {
    id: 'finalidade',
    question: 'Qual a finalidade do curso?',
    answer:
      'Nosso foco é conectar a teoria da reforma tributária à realidade operacional do agronegócio. Vamos detalhar na prática como a chegada do IBS e da CBS impacta o setor cerealista. O objetivo final é entregar o conhecimento necessário para você tomar decisões com segurança técnica, reduzir riscos durante a transição dos impostos e planejar o futuro da sua operação com previsibilidade.',
  },
  {
    id: 'instrutores',
    question: 'Quem conduzirá as aulas?',
    answer:
      'A Garcia & Moreno Consultoria Corporativa lidera a entrega do conteúdo. Eles trazem mais de 50 anos de experiência prática resolvendo complexidades fisco-contábeis exclusivas do agronegócio. Escolhemos especialistas que realmente conhecem as rotinas internas e os desafios das empresas cerealistas.',
  },
  {
    id: 'temas',
    question: 'Quais temas técnicos vamos dominar?',
    answer:
      'Dissecamos a nova relação comercial com o produtor rural, desde a venda de insumos até a aquisição da safra. O programa avança pelos impactos do Split Payment, da apuração assistida e da emissão dos novos documentos fiscais. Mostramos na prática como usar Notas de Crédito e Débito na nova lógica de impostos.',
  },
  {
    id: 'formato',
    question: 'Qual o formato e a duração do encontro?',
    answer:
      'Preparamos 16 horas de treinamento intensivo e totalmente presencial. Estaremos reunidos nos dias 15 e 16 de junho de 2026, no Hotel Pestana, em Curitiba. Para as equipes de contabilidade, essa carga horária garante pontos valiosos de educação continuada no CRC.',
  },
];

export const ACEBRA_WHATSAPP_NUMBER = '5561999072831';

export const FOOTER_SOCIALS = [
  { label: 'Facebook', href: 'https://www.facebook.com/AcebraCerealistas/' },
  { label: 'Instagram', href: 'https://www.instagram.com/acebracerealistas/' },
  { label: 'LinkedIn', href: 'https://pt.linkedin.com/company/cerealistasbr' },
  { label: 'Twitter', href: 'https://twitter.com/cerealistasBR' },
];

export function formatBrl(cents: number): string {
  const value = cents / 100;
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export interface RegistrationSummary {
  tier: PricingTier;
  quantity: number;
  totalCents: number;
  formattedTotal: string;
  participantCount: number;
  categoryLabel: string;
}

export function calculateRegistration(
  tierId: PricingTier['id'],
  generalQuantity = 1
): RegistrationSummary {
  const tier = PRICING_TIERS.find((item) => item.id === tierId) ?? PRICING_TIERS[0];
  if (tier.category === 'geral') {
    const safeQty = Math.max(1, Math.min(20, Math.floor(generalQuantity || 1)));
    const totalCents = tier.unitOrTotalCents * safeQty;
    return {
      tier,
      quantity: safeQty,
      totalCents,
      formattedTotal: formatBrl(totalCents),
      participantCount: safeQty,
      categoryLabel: 'Público Geral',
    };
  }
  return {
    tier,
    quantity: 1,
    totalCents: tier.unitOrTotalCents,
    formattedTotal: formatBrl(tier.unitOrTotalCents),
    participantCount: tier.participants,
    categoryLabel: 'Empresas Associadas ACEPAR/ACEBRA',
  };
}

export function buildWhatsappEnrollmentMessage(input: {
  name: string;
  company: string;
  email: string;
  paymentMethod: 'PIX' | 'Boleto';
  summary: RegistrationSummary;
}): string {
  const cleanName = input.name.trim();
  const cleanCompany = input.company.trim();
  const cleanEmail = input.email.trim();
  const lines = [
    'Olá! Gostaria de garantir inscrição no treinamento ACEBRA — Reforma Tributária (IBS e CBS aplicados ao setor cerealista).',
    `Categoria: ${input.summary.categoryLabel}`,
    `Opção: ${input.summary.tier.label} (${input.summary.participantCount} ${input.summary.participantCount === 1 ? 'participante' : 'participantes'})`,
    `Valor total: ${input.summary.formattedTotal}`,
    `Forma de pagamento: ${input.paymentMethod}`,
    `Nome: ${cleanName}`,
    `Empresa: ${cleanCompany}`,
    `E-mail: ${cleanEmail}`,
  ];
  return lines.join('\n');
}
