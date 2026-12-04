import { SERVICES } from '../../data/services';
import { Container } from '../ui/Container';
import { Logo } from '../ui/Logo';
import { DemoBadge } from '../ui/DemoBadge';
import { Reveal } from '../ui/Reveal';
import './group.css';

export function Services() {
  return (
    <section
      id="servicos"
      className="section-pad section-border-top"
      aria-labelledby="services-heading"
    >
      <Container>
        <div className="services-layout">
          <Reveal className="services-intro">
            <span className="eyebrow">02 · Frente de Serviços</span>

            <div style={{ marginTop: '16px', marginBottom: '12px' }}>
              <Logo mark="midias" tone="red" height={54} />
            </div>

            <h2 id="services-heading" className="display-h2" style={{ marginTop: '8px' }}>
              Construa sua presença digital.
            </h2>

            <blockquote className="services-quote">
              “Não queremos que sua marca pareça com a nossa. Queremos que ela pareça cada vez mais
              com você.”
            </blockquote>

            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
              Gaijin Mídias é a frente de serviços da Gaijin Group. Padronizamos nosso processo
              interno para trabalhar com clareza, sem padronizar a expressão criativa do seu
              negócio.
            </p>
          </Reveal>

          <ul className="services-list" aria-label="Serviços oferecidos pela Gaijin Mídias">
            {SERVICES.map((service, idx) => (
              <li key={service.id}>
                <Reveal delayMs={idx * 55}>
                  <div className="service-row">
                    <span className="service-row__num">{service.index}</span>
                    <div>
                      <div className="service-row__head">
                        <h3 className="service-row__name">{service.name}</h3>
                        {service.status === 'to_confirm' && service.statusNote && (
                          <DemoBadge label={service.statusNote} tone="subtle" />
                        )}
                      </div>
                      <p className="service-row__desc">{service.description}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
