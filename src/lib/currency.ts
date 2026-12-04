/**
 * Formatação monetária em BRL a partir de centavos inteiros.
 * Evita erros de ponto flutuante no cálculo de carrinho (Brand Book p. 08).
 */

const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

export function formatBRL(cents: number): string {
  const safeCents = Number.isFinite(cents) ? Math.round(cents) : 0;
  return brlFormatter.format(safeCents / 100);
}
