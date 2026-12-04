import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { Container } from '../ui/Container';
import { Link } from '../ui/Link';
import { Logo } from '../ui/Logo';
import { CONTACTS } from '../../data/contacts';
import './garage.css';

interface GarageHeaderProps {
  itemCount: number;
  onOpenCart: () => void;
}

export function GarageHeader({ itemCount, onOpenCart }: GarageHeaderProps) {
  return (
    <>
      <div className="brand-top-ribbon" aria-hidden="true" />
      {CONTACTS.isDemoMode && (
        <div className="garage-demo-bar" role="status">
          LOJA EM MODO DEMONSTRATIVO — Catálogo, valores e atendimento em validação interna (nenhum pedido real é processado).
        </div>
      )}
      <header className="garage-header">
        <Container className="garage-header__inner">
          <div className="garage-header__left">
            <RouterLink to="/garage" aria-label="Gaijin Garage — Topo">
              <Logo mark="garage" tone="white" height={40} />
            </RouterLink>

            <RouterLink to="/" className="garage-header__back" aria-label="Voltar para Gaijin Group">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Gaijin Group</span>
            </RouterLink>
          </div>

          <nav className="garage-header__nav" aria-label="Navegação da Gaijin Garage">
            <ul className="garage-header__links">
              <li>
                <Link href="#catalogo">Coleção</Link>
              </li>
              <li>
                <Link href="#sobre-garage">Sobre a Garage</Link>
              </li>
            </ul>

            <button
              type="button"
              className="garage-cart-trigger"
              onClick={onOpenCart}
              aria-label={`Abrir carrinho com ${itemCount} ${itemCount === 1 ? 'item' : 'itens'}`}
            >
              <ShoppingBag size={18} aria-hidden="true" />
              <span>Carrinho</span>
              <span className="garage-cart-count" aria-live="polite">
                {itemCount}
              </span>
            </button>
          </nav>
        </Container>
      </header>
    </>
  );
}
