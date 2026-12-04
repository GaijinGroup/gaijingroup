import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import {
  DEMO_PROJECTS,
  PORTFOLIO_DISCIPLINES,
  type PortfolioDiscipline,
  type PortfolioProject,
} from '../../data/projects';
import { Container } from '../ui/Container';
import { DemoBadge } from '../ui/DemoBadge';
import { Dialog } from '../ui/Dialog';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import './group.css';

interface PortfolioProps {
  onInquireAboutWork: (subject: string) => void;
}

/**
 * Arte gráfica demonstrativa (sem falsos clientes ou fotos de terceiros).
 * Comunica cada disciplina com linguagem editorial papel/tinta/vermelho.
 */
function ProjectVisualPlate({ project }: { project: PortfolioProject }) {
  if (project.mediaType === 'photo') {
    return (
      <svg
        viewBox="0 0 640 400"
        width="100%"
        height="100%"
        role="img"
        aria-label={`Prévia demonstrativa de ${project.title}`}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      >
        <rect width="640" height="400" fill="#181716" />
        <rect x="44" y="40" width="552" height="320" fill="none" stroke="#F5F1E8" strokeOpacity="0.22" />
        {/* Viewfinder crop marks */}
        <path d="M90 86 V62 H114 M550 86 V62 H526 M90 314 V338 H114 M550 314 V338 H526" stroke="#AA0000" strokeWidth="3" fill="none" />
        <circle cx="320" cy="200" r="88" fill="#F5F1E8" fillOpacity="0.06" stroke="#F5F1E8" strokeOpacity="0.4" />
        <circle cx="320" cy="200" r="36" fill="#AA0000" fillOpacity="0.88" />
        <line x1="200" y1="200" x2="440" y2="200" stroke="#F5F1E8" strokeOpacity="0.3" strokeDasharray="4 6" />
        <line x1="320" y1="90" x2="320" y2="310" stroke="#F5F1E8" strokeOpacity="0.3" strokeDasharray="4 6" />
        <text x="64" y="348" fill="#F5F1E8" fillOpacity="0.72" fontSize="13" fontFamily="monospace">
          ENSAIO EDITORIAL · 50MM · PROJETO DEMONSTRATIVO
        </text>
      </svg>
    );
  }

  if (project.mediaType === 'identity') {
    return (
      <svg
        viewBox="0 0 560 390"
        width="100%"
        height="100%"
        role="img"
        aria-label={`Prévia demonstrativa de ${project.title}`}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      >
        <rect width="560" height="390" fill="#ECE6D8" />
        {/* Modular brand grid */}
        <g stroke="#141414" strokeOpacity="0.14" strokeWidth="1">
          <line x1="0" y1="98" x2="560" y2="98" />
          <line x1="0" y1="196" x2="560" y2="196" />
          <line x1="0" y1="294" x2="560" y2="294" />
          <line x1="140" y1="0" x2="140" y2="390" />
          <line x1="280" y1="0" x2="280" y2="390" />
          <line x1="420" y1="0" x2="420" y2="390" />
        </g>
        <rect x="48" y="88" width="160" height="196" fill="#AA0000" />
        <rect x="236" y="88" width="128" height="96" fill="#141414" />
        <rect x="380" y="88" width="128" height="96" fill="#FEB500" />
        <rect x="236" y="200" width="272" height="84" fill="#FFFFFF" stroke="#141414" />
        <text x="256" y="248" fill="#141414" fontSize="26" fontFamily="Georgia, serif">
          Aa · Sistema Visual
        </text>
        <text x="48" y="346" fill="#141414" fontSize="13" fontFamily="monospace">
          GUIA DE MARCA · GRADE MODULAR · DEMONSTRATIVO
        </text>
      </svg>
    );
  }

  if (project.mediaType === 'video') {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, #141414 0%, #241212 65%, #650000 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '14px',
          padding: '24px',
          color: '#F5F1E8',
        }}
      >
        <div
          style={{
            width: '68px',
            height: '68px',
            borderRadius: '2px',
            backgroundColor: '#AA0000',
            border: '1px solid #F5F1E8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
          }}
          aria-hidden="true"
        >
          <Play size={28} fill="currentColor" />
        </div>
        <span className="spec-code" style={{ color: '#DFDAD0', textAlign: 'center' }}>
          POSTER ESTÁTICO · SEM SOM AUTOMÁTICO · 16:9 / 9:16
        </span>
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 640 400"
      width="100%"
      height="100%"
      role="img"
      aria-label={`Prévia demonstrativa de ${project.title}`}
      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
    >
      <rect width="640" height="400" fill="#141414" />
      {/* Browser frame */}
      <rect x="44" y="44" width="552" height="312" fill="#F5F1E8" />
      <rect x="44" y="44" width="552" height="34" fill="#141414" />
      <circle cx="66" cy="61" r="4" fill="#AA0000" />
      <circle cx="82" cy="61" r="4" fill="#FEB500" />
      <circle cx="98" cy="61" r="4" fill="#F5F1E8" fillOpacity="0.4" />
      <rect x="76" y="108" width="248" height="22" fill="#141414" />
      <rect x="76" y="142" width="184" height="14" fill="#AA0000" />
      <rect x="76" y="176" width="210" height="8" fill="#77736D" />
      <rect x="76" y="194" width="176" height="8" fill="#77736D" />
      <rect x="76" y="232" width="118" height="34" fill="#AA0000" />
      <rect x="364" y="108" width="198" height="214" fill="#141414" />
      <rect x="380" y="124" width="166" height="120" fill="#650000" />
      <rect x="380" y="260" width="110" height="10" fill="#F5F1E8" />
      <rect x="380" y="280" width="84" height="8" fill="#FEB500" />
    </svg>
  );
}

export function Portfolio({ onInquireAboutWork }: PortfolioProps) {
  const [selectedDiscipline, setSelectedDiscipline] = useState<PortfolioDiscipline>('Todos');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  const visibleProjects =
    selectedDiscipline === 'Todos'
      ? DEMO_PROJECTS
      : DEMO_PROJECTS.filter((project) => project.discipline === selectedDiscipline);

  return (
    <section
      id="projetos"
      className="section-pad section-border-top"
      aria-labelledby="portfolio-heading"
    >
      <Container>
        <Reveal>
          <div className="section-header">
            <div className="section-header__left">
              <span className="eyebrow">01 · Portfólio</span>
              <h2 id="portfolio-heading" className="display-h2 section-header__title">
                Espaço preparado para projetos reais.
              </h2>
            </div>
            <div className="section-header__right">
              <p className="lead" style={{ margin: '0 0 12px' }}>
                Enquanto selecionamos e autorizamos os cases oficiais para publicação, abaixo está a
                estrutura editorial de cada frente — sinalizada como demonstrativa, sem clientes ou
                métricas inventadas.
              </p>
              <DemoBadge label="Vitrine demonstrativa · Fase 1" tone="gold" />
            </div>
          </div>
        </Reveal>

        <div className="portfolio-filters" role="group" aria-label="Filtrar projetos por frente">
          {PORTFOLIO_DISCIPLINES.map((discipline) => (
            <button
              key={discipline}
              type="button"
              className="portfolio-filter-btn"
              aria-pressed={selectedDiscipline === discipline}
              onClick={() => setSelectedDiscipline(discipline)}
            >
              {discipline}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {visibleProjects.map((project, idx) => (
            <Reveal
              key={project.id}
              variant="ink-mask"
              delayMs={idx * 70}
              className={`portfolio-card portfolio-card--${
                selectedDiscipline === 'Todos' ? project.aspect : 'wide'
              }`}
            >
              <div className="portfolio-card__media">
                <DemoBadge label="Demonstrativo" tone="gold" className="portfolio-card__badge" />
                <span className="portfolio-card__code">{project.code}</span>
                <ProjectVisualPlate project={project} />
              </div>

              <div className="portfolio-card__body">
                <h3 className="portfolio-card__title">{project.title}</h3>
                <p className="portfolio-card__summary">{project.summary}</p>

                <div className="portfolio-card__footer">
                  <span className="spec-code" style={{ color: 'var(--text-muted)' }}>
                    {project.discipline}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setActiveProject(project)}
                  >
                    Ver estrutura do case
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>

      <Dialog
        open={activeProject !== null}
        onClose={() => setActiveProject(null)}
        title={activeProject?.title ?? ''}
        subtitle={activeProject?.code}
        footer={
          activeProject ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'space-between', alignItems: 'center' }}>
              <DemoBadge label="Espaço demonstrativo" tone="gold" />
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  const discipline = activeProject.discipline;
                  setActiveProject(null);
                  onInquireAboutWork(`Projeto de ${discipline}`);
                }}
              >
                Conversar sobre {activeProject.discipline}
              </Button>
            </div>
          ) : null
        }
      >
        {activeProject && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ aspectRatio: '16 / 9', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
              <ProjectVisualPlate project={activeProject} />
            </div>

            <p style={{ margin: 0, color: 'var(--text-primary)' }}>{activeProject.summary}</p>

            <div>
              <h3 className="spec-code" style={{ margin: '0 0 8px', color: 'var(--brand-red)' }}>
                O que entra nesta frente
              </h3>
              <ul style={{ margin: 0, paddingLeft: '18px', color: 'var(--text-secondary)' }}>
                {activeProject.deliverables.map((item) => (
                  <li key={item} style={{ marginBottom: '4px' }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <p
              style={{
                margin: 0,
                padding: '12px 14px',
                backgroundColor: 'var(--bg-surface-subtle)',
                borderLeft: '3px solid var(--accent-gold)',
                fontSize: '0.875rem',
                color: 'var(--text-secondary)',
              }}
            >
              <strong>Aviso de transparência:</strong> {activeProject.placeholderNote}
            </p>
          </div>
        )}
      </Dialog>
    </section>
  );
}
