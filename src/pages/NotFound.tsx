import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Logo } from '../components/ui/Logo';

export function NotFound() {
  useEffect(() => {
    document.title = 'Página não encontrada — Gaijin Group';
  }, []);

  return (
    <div
      data-theme="group"
      className="paper-texture"
      style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}
    >
      <div className="brand-top-ribbon" aria-hidden="true" />
      <main
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          paddingBlock: '64px',
        }}
      >
        <Container>
          <div style={{ maxWidth: '640px' }}>
            <Logo mark="group" tone="red" height={48} />

            <p className="eyebrow" style={{ marginTop: '36px' }}>
              Erro 404
            </p>

            <h1 className="display-h1" style={{ marginTop: '12px' }}>
              Fora da rota<span style={{ color: 'var(--brand-red)' }}>.</span>
            </h1>

            <p className="lead" style={{ marginTop: '20px' }}>
              A página que você tentou acessar não existe ou mudou de endereço. Escolha para qual
              frente da Gaijin deseja seguir:
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginTop: '32px' }}>
              <Button variant="primary" size="lg" to="/">
                <ArrowLeft size={18} aria-hidden="true" />
                Ir para Gaijin Group
              </Button>
              <Button variant="secondary" size="lg" to="/garage">
                Ir para Gaijin Garage
                <ArrowUpRight size={18} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Container>
      </main>
    </div>
  );
}
