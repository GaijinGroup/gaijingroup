import { ArrowLeft } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import './garage.css';

export function GarageAbout() {
  return (
    <section
      id="sobre-garage"
      className="section-pad section-border-top"
      aria-labelledby="garage-about-heading"
    >
      <Container>
        <div className="garage-about-grid">
          <Reveal className="garage-about__left">
            <span className="eyebrow">Sobre a Gaijin Garage</span>
            <h2 id="garage-about-heading" className="display-h2" style={{ marginTop: '12px' }}>
              A expressão própria da Gaijin.
            </h2>
            <p className="lead" style={{ marginTop: '16px' }}>
              A Gaijin Group ajuda outras marcas a encontrarem sua própria voz. Já a{' '}
              <strong style={{ color: '#FFFFFF' }}>Gaijin Garage</strong> é o espaço experimental
              onde colocamos para fora a nossa própria estética: carros, engenharia mecânica,
              cultura automotiva japonesa e roupa urbana feita para usar no dia a dia.
            </p>
            <p style={{ margin: '12px 0 0', color: 'var(--text-muted)', maxWidth: '58ch' }}>
              Nesta primeira etapa (protótipo v0.1), o catálogo apresenta os quatro modelos
              demonstrativos enquanto finalizamos fornecedores, fotos reais das peças, política de
              trocas e operação de atendimento.
            </p>
          </Reveal>

          <Reveal delayMs={100} className="garage-about__right">
            <span className="spec-code" style={{ color: 'var(--accent-gold)', fontWeight: 700 }}>
              PRECISA DE MARCA, SITE OU CONTEÚDO?
            </span>
            <h3 className="display-h3" style={{ marginTop: '10px', color: '#FFFFFF' }}>
              Conheça a agência Gaijin Group.
            </h3>
            <p style={{ margin: '10px 0 20px', fontSize: '0.9375rem', color: 'var(--text-secondary)' }}>
              Fotografia, vídeo, social media, identidade visual e desenvolvimento web em
              Maringá–PR.
            </p>
            <Button variant="secondary" to="/">
              <ArrowLeft size={16} aria-hidden="true" />
              Voltar para Gaijin Group
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
