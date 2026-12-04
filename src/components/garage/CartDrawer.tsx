import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, MessageSquare, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { CONTACTS } from '../../data/contacts';
import {
  calculateSubtotalCents,
  countCartItems,
  type CartItem,
} from '../../lib/cart';
import { formatBRL } from '../../lib/currency';
import { buildGarageOrderMessage, buildWhatsAppUrl } from '../../lib/whatsapp';
import { Dialog } from '../ui/Dialog';
import { Button } from '../ui/Button';
import { DemoBadge } from '../ui/DemoBadge';
import './garage.css';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (variantKey: string, nextQuantity: number) => void;
  onRemoveItem: (variantKey: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const totalItems = countCartItems(items);
  const subtotalCents = calculateSubtotalCents(items);
  const orderMessage = buildGarageOrderMessage(items, subtotalCents);
  const whatsappUrl = buildWhatsAppUrl(CONTACTS.whatsappNumber, orderMessage);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
    } catch {
      // Clipboard unavailable
    }
  };

  const footer =
    items.length > 0 ? (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div className="cart-subtotal-row">
          <span className="spec-code" style={{ color: 'var(--text-secondary)' }}>
            Subtotal ({totalItems} {totalItems === 1 ? 'peça' : 'peças'})
          </span>
          <span className="cart-subtotal-value">{formatBRL(subtotalCents)}</span>
        </div>

        <Button
          variant="primary"
          size="lg"
          fullWidth
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageSquare size={18} aria-hidden="true" />
          Enviar pedido pelo WhatsApp
          <ExternalLink size={16} aria-hidden="true" />
        </Button>

        <div style={{ display: 'flex', gap: '8px' }}>
          <Button variant="secondary" size="sm" fullWidth onClick={handleCopy}>
            {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            {copied ? 'Pedido copiado' : 'Copiar resumo'}
          </Button>
          <Button variant="ghost" size="sm" onClick={onClearCart} aria-label="Limpar carrinho">
            <Trash2 size={15} aria-hidden="true" />
            Limpar
          </Button>
        </div>

        <p style={{ margin: 0, fontSize: '0.75rem', lineHeight: 1.5, color: 'var(--text-muted)' }}>
          Este botão apenas abre o WhatsApp com o texto preenchido — o pedido não é reservado nem
          pago automaticamente. Estoque, frete e pagamento são confirmados manualmente no
          atendimento.
          {CONTACTS.isDemoMode ? ' (Número em modo demonstração.)' : ''}
        </p>
      </div>
    ) : undefined;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Seu Carrinho"
      subtitle={
        totalItems > 0
          ? `${totalItems} ${totalItems === 1 ? 'item selecionado' : 'itens selecionados'} · Gaijin Garage`
          : 'Gaijin Garage · Pedido via WhatsApp'
      }
      variant="drawer"
      footer={footer}
    >
      {items.length === 0 ? (
        <div className="cart-empty">
          <ShoppingBag size={40} color="var(--text-muted)" aria-hidden="true" />
          <h3 className="display-h3" style={{ marginTop: '8px' }}>
            Seu carrinho está vazio
          </h3>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9375rem', maxWidth: '30ch' }}>
            Escolha o modelo e o tamanho na coleção para montar seu pedido e continuar no WhatsApp.
          </p>
          <Button
            variant="primary"
            size="sm"
            onClick={onClose}
            style={{ marginTop: '8px' }}
          >
            Ver coleção
          </Button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {CONTACTS.isDemoMode && (
            <DemoBadge label="Valores e atendimento demonstrativos" tone="gold" />
          )}

          <ul className="cart-list">
            {items.map((item) => {
              const lineTotal = item.priceCents * item.quantity;
              return (
                <li key={item.variantKey} className="cart-item">
                  <div className="cart-item__top">
                    <div>
                      <h3 className="cart-item__title">{item.name}</h3>
                      <span className="cart-item__meta">
                        {item.code} · Tamanho <strong>{item.size}</strong> · Unit.{' '}
                        {formatBRL(item.priceCents)}
                      </span>
                    </div>
                    <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--paper)' }}>
                      {formatBRL(lineTotal)}
                    </strong>
                  </div>

                  <div className="cart-item__controls">
                    <div className="qty-stepper" aria-label={`Quantidade de ${item.name} tamanho ${item.size}`}>
                      <button
                        type="button"
                        className="qty-stepper__btn"
                        aria-label={`Diminuir quantidade de ${item.name} tamanho ${item.size}`}
                        onClick={() => onUpdateQuantity(item.variantKey, item.quantity - 1)}
                      >
                        <Minus size={14} aria-hidden="true" />
                      </button>
                      <span className="qty-stepper__value" aria-live="polite">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className="qty-stepper__btn"
                        aria-label={`Aumentar quantidade de ${item.name} tamanho ${item.size}`}
                        onClick={() => onUpdateQuantity(item.variantKey, item.quantity + 1)}
                      >
                        <Plus size={14} aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      className="cart-remove-btn"
                      onClick={() => onRemoveItem(item.variantKey)}
                    >
                      Remover
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          <div>
            <span className="spec-code" style={{ color: 'var(--text-muted)' }}>
              Prévia da mensagem para o WhatsApp
            </span>
            <pre className="cart-wa-preview">{orderMessage}</pre>
          </div>
        </div>
      )}
    </Dialog>
  );
}
