# Gaijin Group + Gaijin Garage — Web (Protótipo v0.1)

Implementação em **React + TypeScript + Vite** baseada no documento `docs/Gaijin_Brand_Book_v0.1.pdf` e no manual original `docs/GAIJIN IV.pdf`.

## Rotas

- `/` — **Gaijin Group** (base clara *papel e tinta* `#F5F1E8`, tipografia `Abril Fatface` + `Open Sans`, portfólio demonstrativo, frente Gaijin Mídias, planos sob consulta, método, manifesto, equipe, teaser da Garage e contato contextualizado via WhatsApp).
- `/garage` — **Gaijin Garage** (base escura *rua e motor*, tipografia `Anton` + `Open Sans`, catálogo demonstrativo, seleção obrigatória de tamanho, carrinho com cálculo em centavos e resumo para WhatsApp).
- `*` — Página 404 com retorno para `/` e `/garage`.

## Como executar localmente

```bash
npm install
npm run dev
```

Para validar tipos e gerar o build de produção:

```bash
npm run typecheck
npm run build
npm run preview
```

## Configuração de ambiente (variáveis públicas)

Copie `.env.example` para `.env.local` quando houver número oficial validado pela equipe:

```env
VITE_WHATSAPP_NUMBER=5544999990000
VITE_DEMO_MODE=true
```

> Enquanto `VITE_DEMO_MODE` estiver ativo (ou sem número configurado), a interface sinaliza claramente o modo demonstrativo e não apresenta dados provisórios como reais.

## Estrutura do projeto

```text
public/brand/              Logotipos oficiais extraídos de docs/GAIJIN IV.pdf
src/
  app/                     Rotas (App.tsx) e gerenciamento de rolagem
  pages/                   Home, Garage e NotFound
  components/
    ui/                    Button, Link, Dialog (Modal/Drawer acessível), Container, Logo, DemoBadge, Reveal
    group/                 Header, Hero, Portfolio, Services, Plans, Method, Manifesto, Team, GarageTeaser, Contact, Footer
    garage/                GarageHeader, GarageHero, ProductArtwork, SizeSelector, ProductCard, CartDrawer, GarageAbout, GarageFooter
  data/                    Dados tipados centralizados (projects, services, plans, team, products, contacts)
  lib/                     whatsapp, currency (centavos -> BRL), cart, useInView, useReducedMotion
  styles/                  tokens, themes, typography, motion, global
```

## Checklist para Fase 2 (Revisão interna) e Fase 3 (Publicação)

1. Substituir os itens demonstrativos em `src/data/projects.ts` por projetos reais autorizados.
2. Revisar e aprovar os planos em `src/data/plans.ts` e serviços em `src/data/services.ts`.
3. Validar catálogo, fotos reais, tamanhos disponíveis, valores e operação de atendimento em `src/data/products.ts`.
4. Confirmar nome da quarta integrante em `src/data/team.ts` e canais oficiais em `src/data/contacts.ts`.
5. Configurar `VITE_WHATSAPP_NUMBER` e `VITE_DEMO_MODE=false` antes do lançamento oficial.
