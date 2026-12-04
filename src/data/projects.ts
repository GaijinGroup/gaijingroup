export type PortfolioDiscipline = 'Todos' | 'Fotografia' | 'Vídeo' | 'Identidade' | 'Web';

export interface PortfolioProject {
  id: string;
  code: string;
  title: string;
  discipline: Exclude<PortfolioDiscipline, 'Todos'>;
  summary: string;
  deliverables: string[];
  aspect: 'wide' | 'tall' | 'square';
  mediaType: 'photo' | 'video' | 'identity' | 'web';
  isDemo: true;
  placeholderNote: string;
}

/**
 * Espaços demonstrativos para a Fase 1 (Protótipo).
 * Regra do Brand Book (p. 06 e p. 10): nunca apresentar placeholder como trabalho real,
 * nem inventar clientes, métricas ou depoimentos.
 */
export const DEMO_PROJECTS: PortfolioProject[] = [
  {
    id: 'demo-foto-editorial',
    code: 'CASE 01 · FOTO',
    title: 'Ensaio Editorial & Direção Fotográfica',
    discipline: 'Fotografia',
    summary:
      'Espaço reservado para ensaios de produto, ambiente e retrato comercial com direção de arte autoral.',
    deliverables: ['Direção fotográfica', 'Tratamento editorial', 'Acervo para redes e site'],
    aspect: 'wide',
    mediaType: 'photo',
    isDemo: true,
    placeholderNote:
      'Exemplo demonstrativo de vitrine. Será substituído por projeto real autorizado pela equipe na Fase 2, contendo contexto, serviço e resultado somente quando comprovado.',
  },
  {
    id: 'demo-identidade-marca',
    code: 'CASE 02 · IDENTIDADE',
    title: 'Sistema de Identidade Visual',
    discipline: 'Identidade',
    summary:
      'Espaço reservado para construção de marca, paleta, tipografia e aplicações físicas e digitais sob medida.',
    deliverables: ['Logotipo e símbolo', 'Guia de identidade', 'Peças de aplicação'],
    aspect: 'tall',
    mediaType: 'identity',
    isDemo: true,
    placeholderNote:
      'Exemplo demonstrativo de vitrine. Não representa um cliente real; ilustra como estudos de identidade visual serão apresentados após aprovação interna.',
  },
  {
    id: 'demo-video-filme',
    code: 'CASE 03 · VÍDEO',
    title: 'Produção Audiovisual & Reels de Marca',
    discipline: 'Vídeo',
    summary:
      'Espaço reservado para filmes curtos, captação de bastidores e conteúdos verticais pensados para retenção real.',
    deliverables: ['Roteiro e captação', 'Edição e ritmo', 'Cortes verticais com capa dedicada'],
    aspect: 'square',
    mediaType: 'video',
    isDemo: true,
    placeholderNote:
      'Exemplo demonstrativo de vídeo com poster estático (vídeos reais entrarão sem som automático e com controles acessíveis).',
  },
  {
    id: 'demo-web-experiencia',
    code: 'CASE 04 · WEB',
    title: 'Site Autoral & Presença Digital',
    discipline: 'Web',
    summary:
      'Espaço reservado para páginas institucionais, catálogos e experiências digitais rápidas feitas do zero.',
    deliverables: ['Arquitetura e UI', 'Desenvolvimento React', 'Responsividade e SEO técnico'],
    aspect: 'wide',
    mediaType: 'web',
    isDemo: true,
    placeholderNote:
      'Exemplo demonstrativo de vitrine. Cases de desenvolvimento web serão publicados apenas com autorização e links verificáveis.',
  },
];

export const PORTFOLIO_DISCIPLINES: PortfolioDiscipline[] = [
  'Todos',
  'Fotografia',
  'Vídeo',
  'Identidade',
  'Web',
];
