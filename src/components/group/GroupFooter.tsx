import { Pause, Play } from 'lucide-react';
import { CONTACTS } from '../../data/contacts';
import { Container } from '../ui/Container';
import { Link } from '../ui/Link';
import { Logo } from '../ui/Logo';
import './group.css';

interface GroupFooterProps {
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
}

export function GroupFooter({ reducedMotion, onToggleReducedMotion }: GroupFooterProps) {
  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__grid">
          <div>
            <Logo mark="group" tone="red" height={46} />
            <p
              style={{
                margin: '14px 0 8px',
                maxWidth: '34ch',
                fontSize: '0.875rem',
                color: 'var(--text-secondary)',
              }}
            >
              Crie seu próprio espaço. Agência criativa multidisciplinar unindo arte, comunicação e
              tecnologia.
            </p>
            <p className="spec-code" style={{ margin: 0, color: 'var(--text-muted)' }}>
              {CONTACTS.location}
            </p>
          </div>

          <div>
            <h3 className="site-footer__heading">Navegação</h3>
            <ul className="site-footer__list">
              <li>
                <Link href="#projetos">Projetos</Link>
              </li>
              <li>
                <Link href="#servicos">Serviços (Mídias)</Link>
              </li>
              <li>
                <Link href="#planos">Planos</Link>
              </li>
              <li>
                <Link href="#sobre">Manifesto e Equipe</Link>
              </li>
              <li>
                <Link href="#contato">Contato</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="site-footer__heading">Ecossistema</h3>
            <ul className="site-footer__list">
              <li>
                <Link to="/">Gaijin Group</Link>
              </li>
              <li>
                <Link to="/garage">Gaijin Garage (Vestuário)</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="site-footer__heading">Canais</h3>
            <ul className="site-footer__list">
              {CONTACTS.socials.map((social) => (
                <li key={social.id}>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    {social.label}: <strong>{social.handle}</strong>
                  </span>
                </li>
              ))}
              <li style={{ color: 'var(--text-muted)', fontSize: '0.8125rem' }}>
                WhatsApp: {CONTACTS.whatsappDisplay}
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>
            © 2026 Gaijin Group · Protótipo v0.1 para validação interna · Nenhum dado fictício é
            apresentado como projeto real.
          </span>

          <button
            type="button"
            className="motion-toggle-btn"
            aria-pressed={reducedMotion}
            onClick={onToggleReducedMotion}
          >
            {reducedMotion ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
            {reducedMotion ? 'Ativar animações' : 'Modo estático (menos movimento)'}
          </button>
        </div>
      </Container>
    </footer>
  );
}
