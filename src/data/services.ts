export interface ServiceItem {
  id: string;
  index: string;
  name: string;
  description: string;
  status: 'core' | 'to_confirm';
  statusNote?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'fotografia',
    index: '01',
    name: 'Fotografia',
    description:
      'Captação editorial de produtos, espaços, equipes e bastidores com olhar autoral que respeita o universo de cada negócio.',
    status: 'core',
  },
  {
    id: 'video',
    index: '02',
    name: 'Vídeo',
    description:
      'Filmes institucionais, peças curtas e conteúdos audiovisuais com ritmo limpo e intenção narrativa — sem fórmulas repetidas.',
    status: 'core',
  },
  {
    id: 'social-media',
    index: '03',
    name: 'Social Media',
    description:
      'Planejamento, peças de comunicação e gestão de presença em redes com canais, frequência e aprovações definidos com clareza.',
    status: 'core',
  },
  {
    id: 'identidade-visual',
    index: '04',
    name: 'Identidade Visual',
    description:
      'Construção ou reposicionamento de marca: símbolo, tipografia, paleta e sistema visual feitos para que sua marca pareça com você.',
    status: 'core',
  },
  {
    id: 'desenvolvimento-web',
    index: '05',
    name: 'Desenvolvimento Web',
    description:
      'Sites autorais, rápidos e responsivos — construídos sob medida para apresentar seu trabalho e facilitar o contato comercial.',
    status: 'core',
  },
  {
    id: 'automacoes',
    index: '06',
    name: 'Automações',
    description:
      'Integração de rotinas digitais e fluxos de atendimento avaliados caso a caso conforme diagnóstico técnico, viabilidade e escopo.',
    status: 'to_confirm',
    statusNote: 'Possibilidade sob diagnóstico · a confirmar',
  },
];
