export interface CommercialPlan {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  description: string;
  highlights: string[];
  caveat: string;
  priceLabel: string;
  ctaLabel: string;
  isProposal: true;
}

/**
 * Proposta MVP de oferta comercial (Brand Book p. 07).
 * Não publica preços, quantidades, prazos ou benefícios fictícios.
 */
export const COMMERCIAL_PLANS: CommercialPlan[] = [
  {
    id: 'essencial',
    number: '01',
    name: 'Essencial',
    subtitle: 'Conteúdo profissional pontual',
    description:
      'Pacote inicial de fotografias e vídeos para empresas que precisam renovar sua imagem com material bem-acabado.',
    highlights: [
      'Fotografia e vídeo sob medida para a marca',
      'Direção alinhada à realidade do negócio',
      'Quantidades, direitos de uso e periodicidade definidos na proposta',
    ],
    caveat: 'Escopo detalhado após conversa inicial de descoberta.',
    priceLabel: 'Escopo sob consulta',
    ctaLabel: 'Conversar sobre este plano',
    isProposal: true,
  },
  {
    id: 'presenca',
    number: '02',
    name: 'Presença',
    subtitle: 'Audiovisual + peças de comunicação',
    description:
      'Pacote ampliado de fotos e vídeos combinado com peças gráficas para fortalecer a consistência visual nas redes.',
    highlights: [
      'Produção ampliada de fotos e vídeos',
      'Peças de comunicação para redes sociais',
      'Escopo de design e volume combinados conforme necessidade',
    ],
    caveat: 'Formato ajustado à rotina e ao momento da empresa.',
    priceLabel: 'Escopo sob consulta',
    ctaLabel: 'Conversar sobre este plano',
    isProposal: true,
  },
  {
    id: 'identidade',
    number: '03',
    name: 'Identidade',
    subtitle: 'Conteúdo recorrente, marca e Instagram',
    description:
      'União de conteúdo recorrente, identidade visual ou logotipo quando pertinente e gestão de Instagram por período definido.',
    highlights: [
      'Conteúdo recorrente com direção criativa',
      'Identidade visual / logotipo quando pertinente',
      'Gestão de Instagram com canais, frequência e aprovações definidos',
    ],
    caveat: 'Sem gestão ilimitada: duração, canais e entregas claros em contrato.',
    priceLabel: 'Escopo sob consulta',
    ctaLabel: 'Conversar sobre este plano',
    isProposal: true,
  },
  {
    id: 'experiencia-digital',
    number: '04',
    name: 'Experiência digital',
    subtitle: 'Marca, conteúdo e site autoral',
    description:
      'Combinação completa de conteúdo, identidade, gestão e site autoral — com possibilidade de automações conforme diagnóstico.',
    highlights: [
      'Conteúdo, identidade visual e site autoral',
      'Automações opcionais conforme diagnóstico e viabilidade',
      'Hospedagem, domínio e manutenção definidos à parte',
    ],
    caveat: 'Desenvolvido por etapas com clareza de responsabilidades.',
    priceLabel: 'Escopo sob consulta',
    ctaLabel: 'Conversar sobre este plano',
    isProposal: true,
  },
];
