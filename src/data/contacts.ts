export interface SocialChannel {
  id: string;
  label: string;
  handle: string;
  href: string;
  isDemo: boolean;
}

const envWhatsapp = import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined;
const envDemoFlag = import.meta.env.VITE_DEMO_MODE as string | undefined;

export const CONTACTS = {
  brandName: 'Gaijin Group',
  garageName: 'Gaijin Garage',
  midiasName: 'Gaijin Mídias',
  location: 'Maringá–PR, Brasil',
  /**
   * Número de WhatsApp configurável por variável pública VITE_WHATSAPP_NUMBER.
   * Enquanto não validado pela equipe, permanece em modo demonstrativo (Brand Book p. 08–10).
   */
  whatsappNumber: envWhatsapp?.replace(/\D/g, '') || '5544999990000',
  whatsappDisplay: envWhatsapp ? envWhatsapp : '+55 (44) 99999-0000 (demonstrativo)',
  email: 'contato@gaijingroup.com.br',
  isDemoMode: envDemoFlag !== 'false' && !envWhatsapp,
  socials: [
    {
      id: 'instagram-group',
      label: 'Instagram · Group',
      handle: '@gaijingroup (a confirmar)',
      href: '#contato',
      isDemo: true,
    },
    {
      id: 'instagram-garage',
      label: 'Instagram · Garage',
      handle: '@gaijingarage (a confirmar)',
      href: '#sobre-garage',
      isDemo: true,
    },
  ] satisfies SocialChannel[],
} as const;
