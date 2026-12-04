import { useEffect, useState } from 'react';
import { GroupHeader } from '../components/group/GroupHeader';
import { Hero } from '../components/group/Hero';
import { Portfolio } from '../components/group/Portfolio';
import { Services } from '../components/group/Services';
import { Plans } from '../components/group/Plans';
import { Method } from '../components/group/Method';
import { Manifesto } from '../components/group/Manifesto';
import { Team } from '../components/group/Team';
import { GarageTeaser } from '../components/group/GarageTeaser';
import { Contact } from '../components/group/Contact';
import { GroupFooter } from '../components/group/GroupFooter';

interface HomeProps {
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
}

export function Home({ reducedMotion, onToggleReducedMotion }: HomeProps) {
  const [selectedPlan, setSelectedPlan] = useState<string>('Contato geral');

  useEffect(() => {
    document.title = 'Gaijin Group — Agência Criativa em Maringá';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'O mundo não precisa de mais do mesmo. Unimos arte, comunicação e tecnologia em Maringá para ajudar pessoas e marcas a criarem seu próprio espaço.'
      );
    }
  }, []);

  const handleSelectPlanAndScroll = (planLabel = 'Contato geral') => {
    setSelectedPlan(planLabel);
    const contactEl = document.getElementById('contato');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      const selectEl = document.getElementById('contact-plan') as HTMLSelectElement | null;
      window.setTimeout(() => selectEl?.focus({ preventScroll: true }), 400);
    }
  };

  return (
    <div data-theme="group" className="paper-texture">
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <GroupHeader onOpenContact={handleSelectPlanAndScroll} />

      <main id="conteudo-principal">
        <Hero onStartConversation={() => handleSelectPlanAndScroll('Contato geral')} />
        <Portfolio onInquireAboutWork={handleSelectPlanAndScroll} />
        <Services />
        <Plans onSelectPlan={handleSelectPlanAndScroll} />
        <Method />
        <Manifesto />
        <Team />
        <GarageTeaser />
        <Contact selectedPlan={selectedPlan} onPlanChange={setSelectedPlan} />
      </main>

      <GroupFooter
        reducedMotion={reducedMotion}
        onToggleReducedMotion={onToggleReducedMotion}
      />
    </div>
  );
}
