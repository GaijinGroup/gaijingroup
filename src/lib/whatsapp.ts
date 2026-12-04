import { formatBRL } from './currency';
import type { CartItem } from './cart';
import { CONTACTS } from '../data/contacts';

export interface GroupInquiryPayload {
  planName?: string;
  contactName?: string;
  companyName?: string;
  notes?: string;
}

export function buildGroupWhatsAppMessage(payload: GroupInquiryPayload): string {
  const lines: string[] = [
    'Olá, equipe Gaijin Group!',
  ];

  if (payload.planName && payload.planName !== 'Contato geral') {
    lines.push(`Tenho interesse em conversar sobre: ${payload.planName}.`);
  } else {
    lines.push('Gostaria de conversar sobre um projeto com a Gaijin Group.');
  }

  if (payload.contactName?.trim()) {
    lines.push(`Nome: ${payload.contactName.trim()}`);
  }
  if (payload.companyName?.trim()) {
    lines.push(`Marca / Empresa: ${payload.companyName.trim()}`);
  }
  if (payload.notes?.trim()) {
    lines.push(`Contexto: ${payload.notes.trim()}`);
  }

  lines.push('');
  lines.push('(Mensagem gerada pelo site — escopo e orçamento sob consulta)');

  return lines.join('\n');
}

export function buildGarageOrderMessage(items: CartItem[], subtotalCents: number): string {
  const lines: string[] = [
    'Olá, Gaijin Garage! Montei a seguinte seleção no catálogo:',
    '',
  ];

  items.forEach((item, index) => {
    const lineTotal = item.priceCents * item.quantity;
    lines.push(
      `${index + 1}. ${item.name} — Tamanho ${item.size} — Qtd: ${item.quantity} — ${formatBRL(lineTotal)}`
    );
  });

  lines.push('');
  lines.push(`Subtotal estimado: ${formatBRL(subtotalCents)}`);
  lines.push('');
  lines.push(
    'Observação: aguardo confirmação de disponibilidade em estoque, valor do frete e forma de pagamento.'
  );

  if (CONTACTS.isDemoMode) {
    lines.push('[MODO DEMONSTRAÇÃO — pedido ilustrativo para validação interna]');
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanPhone = phoneDigits.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encoded}`;
}
