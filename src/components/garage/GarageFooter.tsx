import { Pause, Play } from 'lucide-react';
import { CONTACTS } from '../../data/contacts';
import { Container } from '../ui/Container';
import { Link } from '../ui/Link';
import { Logo } from '../ui/Logo';
import './garage.css';

interface GarageFooterProps {
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
}

export function GarageFooter({ reducedMotion, onToggleReducedMotion }: GarageFooterProps) {
  return (
    <footer className="garage-footer">
      <Container>
        <div className="garage-footer__inner">
          <div>
            <Logo mark="garage" tone="white" height={42} />
            <p className="spec-code" style={{ margin: '10px 0 0', color: 'var(--text-muted)' }}>
              {CONTACTS.location} · VESTUÁRIO AUTORAL · RUA &amp; MOTOR
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'center' }}>
            <Link href="#catalogo">Coleção</Link>
            <Link href="#sobre-garage">Sobre</Link>
            <Link to="/">Gaijin Group</Link>
          </div>
        </div>

        <div className="garage-footer__bottom">
          <span>
            © 2026 Gaijin Garage · Catálogo demonstrativo em validação interna · Pedido enviado
            manualmente via WhatsApp.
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
