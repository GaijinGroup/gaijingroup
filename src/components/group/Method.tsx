import { PROCESS_STEPS } from '../../data/team';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import './group.css';

export function Method() {
  return (
    <section
      id="metodo"
      className="section-pad section-border-top"
      aria-labelledby="method-heading"
    >
      <Container>
        <Reveal>
          <div className="section-header">
            <div className="section-header__left">
              <span className="eyebrow">04 · Como Trabalhamos</span>
              <h2 id="method-heading" className="display-h2 section-header__title">
                Escuta antes da execução.
              </h2>
            </div>
            <div className="section-header__right">
              <p className="lead" style={{ margin: 0 }}>
                Padronizamos o caminho de descoberta para manter previsibilidade e cuidado — sem
                nunca padronizar a identidade do cliente.
              </p>
            </div>
          </div>
        </Reveal>

        <ol
          className="process-grid"
          style={{ listStyle: 'none', margin: 0, padding: 0 }}
        >
          {PROCESS_STEPS.map((step, idx) => (
            <li key={step.number}>
              <Reveal delayMs={idx * 65} className="process-step">
                <span className="process-step__num">ETAPA {step.number}</span>
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__desc">{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
