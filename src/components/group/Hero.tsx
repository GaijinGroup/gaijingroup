import type { CSSProperties } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Logo } from '../ui/Logo';
import './group.css';

interface HeroProps {
  onStartConversation: () => void;
}

const DISCIPLINES = [
  'Fotografia',
  'Vídeo',
  'Social Media',
  'Identidade Visual',
  'Desenvolvimento Web',
];

export function Hero({ onStartConversation }: HeroProps) {
  return (
    <section className="group-hero" aria-labelledby="hero-heading">
      <Container>
        <div className="group-hero__grid">
          <div className="group-hero__main">
            <span className="eyebrow">Agência criativa multidisciplinar · Maringá–PR</span>

            <h1 id="hero-heading" className="display-h1 group-hero__headline">
              <span className="kinetic-line">
                <span style={{ '--line-delay': '40ms' } as CSSProperties}>O mundo não</span>
              </span>
              <span className="kinetic-line">
                <span style={{ '--line-delay': '140ms' } as CSSProperties}>precisa de</span>
              </span>
              <span className="kinetic-line">
                <span style={{ '--line-delay': '240ms' } as CSSProperties}>
                  mais do mesmo<span className="group-hero__headline-accent">.</span>
                </span>
              </span>
            </h1>

            <p className="lead group-hero__subcopy">
              Unimos arte, comunicação e tecnologia para ajudar pessoas e marcas a criarem seu
              próprio espaço. Escutamos primeiro, construímos com intenção e entregamos presença
              digital que faça sentido para o seu negócio.
            </p>

            <ul className="group-hero__meta" aria-label="Frentes de atuação">
              {DISCIPLINES.map((item) => (
                <li key={item} className="group-hero__tag">
                  {item}
                </li>
              ))}
            </ul>

            <div className="group-hero__ctas">
              <Button variant="primary" size="lg" onClick={onStartConversation}>
                Vamos conversar?
                <ArrowRight size={18} aria-hidden="true" />
              </Button>
              <Button variant="secondary" size="lg" href="#projetos">
                Conheça nosso trabalho
                <ArrowDownRight size={18} aria-hidden="true" />
              </Button>
            </div>
          </div>

          <aside className="group-hero__aside" aria-label="Assinatura editorial Gaijin">
            <div className="hero-colophon seal-stamp">
              <div className="hero-colophon__top">
                <span className="spec-code">GAIJIN GROUP // 2026</span>
                <span className="hero-colophon__kanji" lang="ja" title="Gaijin: estrangeiro, aquele que vem de fora">
                  外人
                </span>
              </div>

              <div className="hero-colophon__seal-stage">
                {/* Subtle organic sumi ink brushstroke accent */}
                <svg
                  className="hero-colophon__ink-svg"
                  viewBox="0 0 320 260"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M-20 210 C 40 160, 120 175, 195 110 C 240 72, 285 48, 340 36"
                    stroke="#141414"
                    strokeWidth="22"
                    strokeLinecap="round"
                  />
                  <path
                    d="M-10 232 C 80 212, 165 188, 325 145"
                    stroke="#AA0000"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>

                <Logo mark="seal" tone="red" height={156} decorative />
              </div>

              <p className="hero-colophon__caption">
                <strong>Crie seu próprio espaço.</strong> Não impomos uma fórmula pronta — ajudamos
                sua marca a parecer cada vez mais com você.
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
