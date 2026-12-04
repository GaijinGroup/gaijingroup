import type { ProductSize } from '../lib/cart';

export type GarageArtworkId = 'pistao' | 'engrenagem' | 'garagem-01' | 'torque';

export interface GarageProduct {
  id: string;
  code: string;
  name: string;
  edition: string;
  specLine: string;
  description: string;
  priceCents: number;
  availableSizes: ProductSize[];
  artworkId: GarageArtworkId;
  colorway: string;
  isDemo: true;
}

/**
 * Catálogo demonstrativo conforme Brand Book (p. 08).
 * Produtos e valores oriundos do HTML original, sinalizados como demonstrativos
 * até validação final de catálogo, estoque, fotos e fornecedor.
 */
export const DEMO_PRODUCTS: GarageProduct[] = [
  {
    id: 'pistao',
    code: 'GG-01 // PISTON',
    name: 'Pistão',
    edition: 'Série Mecânica · Drop 01',
    specLine: 'Estampa técnica · Corte reto urbano',
    description:
      'Arte autoral inspirada em desenhos técnicos de motores de alta rotação. Contraste seco em vermelho sangue e papel sobre base escura.',
    priceCents: 8990,
    availableSizes: ['P', 'M', 'G', 'GG'],
    artworkId: 'pistao',
    colorway: 'Preto / Vermelho #AA0000',
    isDemo: true,
  },
  {
    id: 'engrenagem',
    code: 'GG-02 // GEAR',
    name: 'Engrenagem',
    edition: 'Série Mecânica · Drop 01',
    specLine: 'Traço geométrico · Estética de oficina',
    description:
      'Composição gráfica de transmissão mecânica e precisão industrial, evocando a cultura de garagem japonesa dos anos 90.',
    priceCents: 8990,
    availableSizes: ['P', 'M', 'G', 'GG'],
    artworkId: 'engrenagem',
    colorway: 'Preto / Papel #F5F1E8',
    isDemo: true,
  },
  {
    id: 'garagem-01',
    code: 'GG-03 // GARAGE 01',
    name: 'Garagem 01',
    edition: 'Edição Assinatura · Drop 01',
    specLine: 'Tipografia condensada · Selo Gaijin',
    description:
      'Peça manifesto da Gaijin Garage: referências de revistas automotivas japonesas, sinalização de pista e identidade própria.',
    priceCents: 9490,
    availableSizes: ['P', 'M', 'G', 'GG'],
    artworkId: 'garagem-01',
    colorway: 'Preto / Vermelho / Gold',
    isDemo: true,
  },
  {
    id: 'torque',
    code: 'GG-04 // TORQUE',
    name: 'Torque',
    edition: 'Série Motor · Drop 01',
    specLine: 'Gráfico de curva · Alto contraste',
    description:
      'Leitura visual de força em baixa e alta rotação — minimalismo mecânico com presença direta nas ruas.',
    priceCents: 9490,
    availableSizes: ['P', 'M', 'G', 'GG'],
    artworkId: 'torque',
    colorway: 'Preto / Vermelho #AA0000',
    isDemo: true,
  },
];
