export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface BrandValue {
  name: string;
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  focus: string;
  note?: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Escutar',
    description:
      'Começamos ouvindo sua história, seu momento e seus objetivos reais — antes de propor qualquer estética ou formato.',
  },
  {
    number: '02',
    title: 'Compreender',
    description:
      'Mapeamos público, contexto local e prioridades para separar o que faz sentido agora do que é apenas ruído.',
  },
  {
    number: '03',
    title: 'Propor',
    description:
      'Montamos um escopo claro, honesto e adaptado à sua realidade — sem prometer resultados sem evidência.',
  },
  {
    number: '04',
    title: 'Criar',
    description:
      'Unimos direção artística, comunicação e código com cuidado em cada detalhe, padronizando o processo sem padronizar sua marca.',
  },
  {
    number: '05',
    title: 'Entregar e acompanhar',
    description:
      'Entregamos com responsabilidade, transparência de uso e acompanhamento combinado conforme o projeto.',
  },
];

export const BRAND_VALUES: BrandValue[] = [
  {
    name: 'Autenticidade',
    description: 'Assumir quem somos e não copiar fórmulas prontas.',
  },
  {
    name: 'Coragem',
    description: 'Sair da zona de conforto e recomeçar quantas vezes for preciso.',
  },
  {
    name: 'Resiliência',
    description: 'Quem está em terra estranha aprende a se adaptar sem perder a essência.',
  },
  {
    name: 'Paixão pelo ofício',
    description: 'Dedicação em cada detalhe, da ideia à entrega.',
  },
  {
    name: 'Pertencimento',
    description: 'Criar uma comunidade onde os de fora se reconhecem entre si.',
  },
  {
    name: 'Qualidade',
    description: 'Serviços e produtos bem-acabados que respeitam quem confia no nosso trabalho.',
  },
];

/**
 * Equipe conforme Brand Book (p. 02 e p. 06).
 * Sem inventar nomes, cargos oficiais ou biografias fictícias.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'leonardo',
    name: 'Leonardo',
    focus: 'Direção artística, marketing e design',
  },
  {
    id: 'afonso',
    name: 'Afonso',
    focus: 'Desenvolvimento e automações',
  },
  {
    id: 'samuel',
    name: 'Samuel',
    focus: 'Finanças e música',
  },
  {
    id: 'quarta-integrante',
    name: 'Quarta integrante',
    focus: 'Contratos',
    note: 'Nome a confirmar na revisão interna',
  },
];
