import { BRAND_VALUES } from '../../data/team';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import './group.css';

export function Manifesto() {
  return (
    <section
      id="sobre"
      className="section-pad manifesto-section"
      aria-labelledby="manifesto-heading"
    >
      <Container>
        <div className="manifesto-grid">
          <Reveal className="manifesto-quote-col">
            <span className="eyebrow" style={{ color: 'var(--accent-gold)' }}>
              05 · Manifesto e Origem
            </span>

            <h2 id="manifesto-heading" className="sr-only">
              Manifesto e origem da Gaijin Group
            </h2>

            <blockquote className="manifesto-blockquote">
              “Somos de fora. E tudo bem. Aprendemos a linguagem do caminho, fazemos do estranhamento
              uma força e carregamos nossa paixão onde formos. Gaijin é quem não se encaixa, e por
              isso cria o próprio espaço.”
            </blockquote>

            <p className="manifesto-attribution">
              Leonardo Matsuda — Fundador, 2026
            </p>
          </Reveal>

          <Reveal delayMs={120} className="manifesto-origin-col">
            <div className="manifesto-origin-card">
              <div className="manifesto-kanji-header">
                <div>
                  <span className="spec-code" style={{ color: '#DFDAD0' }}>
                    ORIGEM DO NOME
                  </span>
                  <h3
                    className="display-h3"
                    style={{ color: '#FFFFFF', marginTop: '4px' }}
                  >
                    Gaijin
                  </h3>
                </div>
                <span
                  className="manifesto-kanji"
                  lang="ja"
                  aria-label="Ideogramas japoneses de Gaijin"
                >
                  外人
                </span>
              </div>

              <p style={{ margin: '0 0 12px', color: '#DFDAD0', fontSize: '0.9375rem' }}>
                <strong style={{ color: '#FFFFFF' }}>Gaijin (外人)</strong> é como os japoneses
                chamam o estrangeiro, aquele que vem de fora. A marca nasce da trajetória de
                Leonardo Matsuda, que nasceu no Japão e se mudou para Maringá ainda criança.
              </p>

              <p style={{ margin: 0, color: '#DFDAD0', fontSize: '0.9375rem' }}>
                A dificuldade de pertencimento, de comunicação e de adaptação virou motor criativo:
                não pretendemos combater o mundo, mas abrir espaço autêntico para pessoas e negócios
                que não se reconhecem em fórmulas prontas.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delayMs={160}>
          <div className="values-grid" aria-label="Valores da Gaijin">
            {BRAND_VALUES.map((value) => (
              <div key={value.name} className="value-item">
                <h3 className="value-item__name">{value.name}</h3>
                <p className="value-item__desc">{value.description}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
