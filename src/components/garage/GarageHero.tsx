import type { CSSProperties } from 'react';
import { ArrowDown, ShoppingBag } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { DemoBadge } from '../ui/DemoBadge';
import { Logo } from '../ui/Logo';
import './garage.css';

interface GarageHeroProps {
  itemCount: number;
  onOpenCart: () => void;
}

const TICKER_TOKENS = [
  'GAIJIN GARAGE',
  'DROP 01 · DEMONSTRATIVO',
  'RUA & MOTOR',
  'CULTURA JDM',
  'MARINGÁ–PR',
  'VISTA AQUILO QUE TE REPRESENTA',
];

export function GarageHero({ itemCount, onOpenCart }: GarageHeroProps) {
  return (
    <>
      <section className="garage-hero" aria-labelledby="garage-hero-heading">
        <Container>
          <div className="garage-hero__grid">
            <div className="garage-hero__main">
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
                <span className="eyebrow">Gaijin Garage · Vestuário Autoral</span>
                <DemoBadge label="Drop 01 · Demonstrativo" tone="gold" />
              </div>

              <h1 id="garage-hero-heading" className="display-h1 garage-hero__title">
                <span className="kinetic-line">
                  <span style={{ '--line-delay': '40ms' } as CSSProperties}>Vista aquilo</span>
                </span>
                <span className="kinetic-line">
                  <span style={{ '--line-delay': '140ms' } as CSSProperties}>
                    <span className="garage-hero__title-bar">que te representa.</span>
                  </span>
                </span>
              </h1>

              <p className="lead garage-hero__desc">
                Espaço experimental da Gaijin: peças nascidas da cultura automotiva japonesa,
                engenharia mecânica, revistas de garagem e estética urbana — com preço pensado para
                ser acessível e identidade sem concessões.
              </p>

              <div className="garage-hero__actions">
                <Button variant="primary" size="lg" href="#catalogo">
                  Ver coleção
                  <ArrowDown size={18} aria-hidden="true" />
                </Button>

                <Button variant="secondary" size="lg" onClick={onOpenCart}>
                  <ShoppingBag size={18} aria-hidden="true" />
                  Ver carrinho ({itemCount})
                </Button>
              </div>
            </div>

            <aside className="garage-hero__plate seal-stamp" aria-label="Ficha técnica da coleção">
              <div className="garage-hero__plate-top">
                <span className="spec-code" style={{ color: 'var(--accent-gold)', fontWeight: 700 }}>
                  SPEC SHEET // GG-2026
                </span>
                <span
                  lang="ja"
                  style={{ fontWeight: 700, fontSize: '1.125rem', color: 'var(--paper)' }}
                  title="Gaijin: estrangeiro"
                >
                  外人
                </span>
              </div>

              <div className="garage-hero__plate-stage">
                <Logo mark="seal" tone="white" height={132} decorative />
              </div>

              <dl className="garage-hero__specs">
                <div className="garage-hero__spec-item">
                  <dt>Foco</dt>
                  <dd>Rua & Motor</dd>
                </div>
                <div className="garage-hero__spec-item">
                  <dt>Peças Demo</dt>
                  <dd>04 Modelos</dd>
                </div>
                <div className="garage-hero__spec-item">
                  <dt>Pedido</dt>
                  <dd>Via WhatsApp</dd>
                </div>
                <div className="garage-hero__spec-item">
                  <dt>Status</dt>
                  <dd>Em validação</dd>
                </div>
              </dl>
            </aside>
          </div>
        </Container>
      </section>

      <div className="jdm-ticker" aria-hidden="true">
        <div className="jdm-ticker-track">
          {[...TICKER_TOKENS, ...TICKER_TOKENS].map((token, idx) => (
            <span key={`${token}-${idx}`} className="jdm-ticker-item">
              {token}
              <span className="jdm-ticker-sep">//</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
