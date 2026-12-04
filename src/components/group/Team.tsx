import { TEAM_MEMBERS } from '../../data/team';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import './group.css';

export function Team() {
  return (
    <section
      id="equipe"
      className="section-pad section-border-top"
      aria-labelledby="team-heading"
    >
      <Container>
        <Reveal>
          <div className="section-header">
            <div className="section-header__left">
              <span className="eyebrow">06 · Quem Constrói</span>
              <h2 id="team-heading" className="display-h2 section-header__title">
                Uma iniciativa criativa feita por pessoas reais.
              </h2>
            </div>
            <div className="section-header__right">
              <p className="lead" style={{ margin: 0 }}>
                Um grupo independente em Maringá–PR que reúne direção artística, comunicação,
                tecnologia e gestão — crescendo a partir de demanda real e responsabilidade em cada
                entrega.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="team-grid">
          {TEAM_MEMBERS.map((member, idx) => (
            <Reveal key={member.id} delayMs={idx * 65} className="team-card">
              <span className="team-card__index">0{idx + 1}</span>
              <h3 className="team-card__name">{member.name}</h3>
              <p className="team-card__focus">{member.focus}</p>
              {member.note && <p className="team-card__note">{member.note}</p>}
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
