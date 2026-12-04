import { useState } from 'react';
import { ArrowUpRight, Menu } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Link } from '../ui/Link';
import { Logo } from '../ui/Logo';
import { Dialog } from '../ui/Dialog';
import './group.css';

interface GroupHeaderProps {
  onOpenContact: (preset?: string) => void;
}

const NAV_ITEMS = [
  { href: '#projetos', label: 'Projetos' },
  { href: '#servicos', label: 'Serviços e Planos' },
  { href: '#sobre', label: 'Sobre' },
];

export function GroupHeader({ onOpenContact }: GroupHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="brand-top-ribbon" aria-hidden="true" />
      <header className="group-header">
        <Container className="group-header__inner">
          <RouterLink to="/" className="group-header__brand" aria-label="Gaijin Group — Página inicial">
            <Logo mark="group" tone="red" height={42} />
          </RouterLink>

          <nav className="group-header__nav" aria-label="Navegação principal">
            <ul className="group-header__links">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>

            <div className="group-header__actions">
              <RouterLink to="/garage" className="group-header__garage-pill">
                Gaijin Garage
                <ArrowUpRight size={16} aria-hidden="true" />
              </RouterLink>

              <Button
                variant="primary"
                size="sm"
                onClick={() => onOpenContact('Contato geral')}
              >
                Vamos conversar?
              </Button>
            </div>
          </nav>

          <button
            type="button"
            className="group-header__menu-btn"
            aria-label="Abrir menu de navegação"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </Container>
      </header>

      <Dialog
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        title="Navegação"
        subtitle="Gaijin Group · Maringá–PR"
        variant="drawer"
      >
        <nav aria-label="Menu mobile">
          <ul className="mobile-nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="mobile-nav-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <RouterLink
                to="/garage"
                className="mobile-nav-link"
                onClick={() => setMenuOpen(false)}
              >
                Gaijin Garage →
              </RouterLink>
            </li>
          </ul>

          <Button
            variant="primary"
            fullWidth
            onClick={() => {
              setMenuOpen(false);
              onOpenContact('Contato geral');
            }}
          >
            Vamos conversar?
          </Button>
        </nav>
      </Dialog>
    </>
  );
}
