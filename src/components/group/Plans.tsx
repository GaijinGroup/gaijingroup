import { ArrowRight } from 'lucide-react';
import { COMMERCIAL_PLANS } from '../../data/plans';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { DemoBadge } from '../ui/DemoBadge';
import { Reveal } from '../ui/Reveal';
import './group.css';

interface PlansProps {
  onSelectPlan: (planLabel: string) => void;
}

export function Plans({ onSelectPlan }: PlansProps) {
  return (
    <section
      id="planos"
      className="section-pad section-border-top"
      aria-labelledby="plans-heading"
    >
      <Container>
        <Reveal>
          <div className="section-header">
            <div className="section-header__left">
              <span className="eyebrow">03 · Planos Progressivos</span>
              <h2 id="plans-heading" className="display-h2 section-header__title">
                Explore nossos planos.
              </h2>
            </div>
            <div className="section-header__right">
              <p className="lead" style={{ margin: '0 0 12px' }}>
                Cada nível organiza pontos de partida possíveis. Na conversa inicial, adaptamos o
                escopo à realidade e ao momento do seu negócio.
              </p>
              <DemoBadge label="Proposta MVP · valores sob consulta" tone="subtle" />
            </div>
          </div>
        </Reveal>

        <div className="plans-grid">
          {COMMERCIAL_PLANS.map((plan, idx) => (
            <Reveal key={plan.id} delayMs={idx * 65} className="plan-card">
              <div className="plan-card__top">
                <span className="plan-card__num">PLANO {plan.number}</span>
                <DemoBadge label="Sob consulta" tone="subtle" />
              </div>

              <h3 className="plan-card__title">{plan.name}</h3>
              <p className="plan-card__subtitle">{plan.subtitle}</p>
              <p className="plan-card__desc">{plan.description}</p>

              <ul className="plan-card__list">
                {plan.highlights.map((item) => (
                  <li key={item}>
                    <span className="plan-card__bullet" aria-hidden="true">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="plan-card__footer">
                <span className="plan-card__price">{plan.priceLabel}</span>
                <p className="plan-card__caveat">{plan.caveat}</p>
                <Button
                  variant={idx === 2 ? 'primary' : 'inverse'}
                  fullWidth
                  onClick={() => onSelectPlan(`Plano ${plan.number} · ${plan.name}`)}
                >
                  {plan.ctaLabel}
                  <ArrowRight size={16} aria-hidden="true" />
                </Button>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={120}>
          <div className="plans-custom-bar">
            <div>
              <span className="spec-code" style={{ color: 'var(--brand-red)', fontWeight: 700 }}>
                FORA DOS NÍVEIS ACIMA?
              </span>
              <h3 className="display-h3" style={{ marginTop: '4px' }}>
                Construímos algo que faça sentido para o seu negócio.
              </h3>
              <p style={{ margin: '6px 0 0', color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>
                Precisa de um formato específico ou demanda pontual? Montamos uma proposta
                personalizada após a descoberta.
              </p>
            </div>
            <Button
              variant="secondary"
              onClick={() => onSelectPlan('Proposta personalizada')}
            >
              Pedir proposta personalizada
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
