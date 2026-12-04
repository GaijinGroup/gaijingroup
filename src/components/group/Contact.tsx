import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, MessageSquare } from 'lucide-react';
import { COMMERCIAL_PLANS } from '../../data/plans';
import { CONTACTS } from '../../data/contacts';
import { buildGroupWhatsAppMessage, buildWhatsAppUrl } from '../../lib/whatsapp';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { DemoBadge } from '../ui/DemoBadge';
import { Reveal } from '../ui/Reveal';
import './group.css';

interface ContactProps {
  selectedPlan: string;
  onPlanChange: (plan: string) => void;
}

const PLAN_OPTIONS = [
  'Contato geral',
  ...COMMERCIAL_PLANS.map((p) => `Plano ${p.number} · ${p.name}`),
  'Proposta personalizada',
];

export function Contact({ selectedPlan, onPlanChange }: ContactProps) {
  const [contactName, setContactName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const normalizedOptions = PLAN_OPTIONS.includes(selectedPlan)
    ? PLAN_OPTIONS
    : [...PLAN_OPTIONS, selectedPlan];

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const message = buildGroupWhatsAppMessage({
    planName: selectedPlan,
    contactName,
    companyName,
    notes,
  });

  const whatsappUrl = buildWhatsAppUrl(CONTACTS.whatsappNumber, message);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      id="contato"
      className="section-pad section-border-top"
      aria-labelledby="contact-heading"
    >
      <Container>
        <div className="contact-grid">
          <Reveal className="contact-info">
            <span className="eyebrow">07 · Contato Comercial</span>
            <h2 id="contact-heading" className="display-h2" style={{ marginTop: '12px' }}>
              Vamos criar algo juntos?
            </h2>
            <p className="lead" style={{ marginTop: '16px' }}>
              Escolha um ponto de partida ao lado ou escreva em poucas linhas o que você precisa. A
              conversa continua direto no WhatsApp — onde fazemos a descoberta e montamos um
              orçamento alinhado à sua realidade.
            </p>

            <div
              style={{
                marginTop: '24px',
                paddingTop: '20px',
                borderTop: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                fontSize: '0.9375rem',
                color: 'var(--text-secondary)',
              }}
            >
              <div>
                <strong style={{ color: 'var(--ink)' }}>Base:</strong> {CONTACTS.location}
              </div>
              <div>
                <strong style={{ color: 'var(--ink)' }}>WhatsApp:</strong> {CONTACTS.whatsappDisplay}
              </div>
              {CONTACTS.isDemoMode && (
                <div style={{ marginTop: '8px' }}>
                  <DemoBadge label="Número demonstrativo · configurável via ambiente" tone="gold" />
                </div>
              )}
            </div>
          </Reveal>

          <Reveal delayMs={100} className="contact-composer">
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
                marginBottom: '20px',
                paddingBottom: '12px',
                borderBottom: '1px solid var(--border-color)',
              }}
            >
              <span className="spec-code" style={{ fontWeight: 700, color: 'var(--brand-red)' }}>
                MENSAGEM CONTEXTUALIZADA · WHATSAPP
              </span>
              {CONTACTS.isDemoMode && <DemoBadge label="Modo demonstração" tone="subtle" />}
            </div>

            <div className="form-grid">
              <div className="form-field form-field--full">
                <label htmlFor="contact-plan" className="form-label">
                  Assunto / Plano de interesse
                </label>
                <select
                  id="contact-plan"
                  className="form-control"
                  value={selectedPlan}
                  onChange={(event) => onPlanChange(event.target.value)}
                >
                  {normalizedOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="contact-name" className="form-label">
                  Seu nome (opcional)
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className="form-control"
                  placeholder="Ex.: Ana Souza"
                  value={contactName}
                  onChange={(event) => setContactName(event.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-company" className="form-label">
                  Marca ou empresa (opcional)
                </label>
                <input
                  id="contact-company"
                  type="text"
                  className="form-control"
                  placeholder="Ex.: Cafeteria Local"
                  value={companyName}
                  onChange={(event) => setCompanyName(event.target.value)}
                />
              </div>

              <div className="form-field form-field--full">
                <label htmlFor="contact-notes" className="form-label">
                  Conte brevemente o que você busca (opcional)
                </label>
                <textarea
                  id="contact-notes"
                  className="form-control"
                  placeholder="Ex.: Precisamos renovar fotos dos produtos e estruturar um site institucional."
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                />
              </div>
            </div>

            <div>
              <span className="form-label" style={{ display: 'block', marginBottom: '6px' }}>
                Prévia da mensagem
              </span>
              <pre className="whatsapp-preview" aria-live="polite">
                {message}
              </pre>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
              <Button
                variant="primary"
                size="lg"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageSquare size={18} aria-hidden="true" />
                Abrir conversa no WhatsApp
                <ExternalLink size={16} aria-hidden="true" />
              </Button>

              <Button variant="secondary" size="lg" onClick={handleCopy}>
                {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
                {copied ? 'Mensagem copiada' : 'Copiar texto'}
              </Button>
            </div>

            <p style={{ margin: '12px 0 0', fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
              Ao clicar, o WhatsApp abre com o texto preenchido — você revisa e envia quando quiser.
              {CONTACTS.isDemoMode
                ? ' Este protótipo usa um telefone demonstrativo até a validação oficial da equipe.'
                : ''}
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
