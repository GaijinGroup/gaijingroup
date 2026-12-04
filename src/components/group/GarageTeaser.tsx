import { ArrowUpRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Logo } from '../ui/Logo';
import { DemoBadge } from '../ui/DemoBadge';
import { Reveal } from '../ui/Reveal';
import './group.css';

export function GarageTeaser() {
  return (
    <section
      className="section-pad"
      style={{ paddingTop: 0 }}
      aria-labelledby="garage-teaser-heading"
    >
      <Container>
        <Reveal>
          <div className="garage-teaser">
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
                <span className="eyebrow" style={{ color: 'var(--accent-gold)' }}>
                  Braço de vestuário autoral
                </span>
                <DemoBadge label="Catálogo demonstrativo" tone="gold" />
              </div>

              <h2 id="garage-teaser-heading" className="garage-teaser__title">
                Vista aquilo que te representa.
              </h2>

              <p className="garage-teaser__desc">
                Enquanto a Gaijin Group ajuda outras marcas a expressarem suas identidades, a{' '}
                <strong style={{ color: '#FFFFFF' }}>Gaijin Garage</strong> expressa a nossa:
                vestuário autoral nascido da cultura automotiva japonesa, engenharia mecânica e
                estética urbana.
              </p>
            </div>

            <div className="garage-teaser__right">
              <Logo mark="garage" tone="white" height={54} />
              <Button variant="primary" size="lg" to="/garage">
                Ver coleção na Garage
                <ArrowUpRight size={18} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
