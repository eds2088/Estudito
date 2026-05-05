# Estudito

> **Cada criança no seu ritmo, a família ao lado.**
> *Cada niño a su ritmo, la familia al lado.*

EdTech para crianças do Ensino Fundamental I e início do Fundamental II (faixa-âncora 7–12 anos), com **pais no centro**. Geramos planos de estudo personalizados a partir do material real da escola da criança — sem substituir o professor.

---

## ✨ Principais funcionalidades

- 📸 **Plano de estudo a partir do material da escola** — fotografe o roteiro e a IA monta o plano
- 👨‍👩‍👧 **Painel da família** com semáforo semanal por filho
- 🏆 **Banco de questões de olimpíadas** (OBMEP, Canguru, OBA, OBI…) com gabarito
- 🧠 **Flashcards e exercícios** calibrados pela IA
- 🦊 **Mascote Ju** acompanhando a criança no ambiente lúdico
- 🔐 **Privacidade by-design** com cumprimento rigoroso da LGPD (Art. 14)

---

## 🛠️ Stack

| Camada | Tecnologia |
|---|---|
| Frontend | Vite + React 18 + TypeScript |
| Estilo | Tailwind CSS + shadcn/ui pattern |
| Tipografia | Quicksand (display) + Inter (corpo) |
| Roteamento | React Router v6 |
| Backend | Supabase (PostgreSQL, Auth, Storage, Edge Functions) |
| IA | Lovable AI Gateway (Gemini Vision + Flash) |
| Pagamentos (Fase 2) | Mercado Pago |
| Ícones | Lucide React |

---

## 🚀 Rodando localmente

```bash
# 1. Instalar dependências
npm install

# 2. Copiar variáveis de ambiente
cp .env.example .env
# Edite .env com suas chaves do Supabase

# 3. Rodar em dev
npm run dev
```

A aplicação roda em `http://localhost:8080`.

> **Nota:** sem `.env` configurado, o app entra em **modo demo** — todas as páginas públicas renderizam normalmente, mas auth e persistência ficam desabilitados. Útil para preview rápido.

---

## 📁 Estrutura

```
estudito/
├── public/                    # assets estáticos
├── src/
│   ├── components/            # componentes compartilhados
│   │   ├── ui/                # primitivas shadcn/ui
│   │   ├── Layout.tsx         # shell autenticado (sidebar + bottom nav mobile)
│   │   ├── Logo.tsx
│   │   ├── MascotJu.tsx       # ilustração SVG da raposinha
│   │   ├── Navbar.tsx         # navbar pública
│   │   ├── Footer.tsx
│   │   └── ProtectedRoute.tsx
│   ├── hooks/
│   │   └── useAuth.tsx        # AuthProvider + useAuth
│   ├── lib/
│   │   ├── supabase.ts        # cliente (com fallback para modo demo)
│   │   └── utils.ts           # cn helper, formatadores
│   ├── pages/
│   │   ├── Landing.tsx        # página pública principal
│   │   ├── Pricing.tsx
│   │   ├── Login.tsx
│   │   ├── Signup.tsx         # signup só para responsáveis legais (LGPD Art. 14)
│   │   ├── Onboarding.tsx     # wizard de cadastro de filhos
│   │   ├── Dashboard.tsx      # tela principal autenticada
│   │   ├── NovoPlano.tsx      # wizard de upload + geração
│   │   ├── PlanoView.tsx      # visualização do plano (sessões, flashcards, exercícios)
│   │   ├── PaiDashboard.tsx   # painel parental com semáforo
│   │   └── NotFound.tsx
│   ├── types/
│   │   └── index.ts           # tipos compartilhados (Profile, Filho, Plano…)
│   ├── App.tsx                # router
│   ├── main.tsx
│   └── index.css              # design tokens (HSL CSS vars)
├── supabase/
│   ├── README.md              # instruções de setup
│   └── schema.sql             # schema completo + RLS
├── components.json            # config shadcn/ui
├── tailwind.config.ts
├── tsconfig.json
├── vite.config.ts
├── LOVABLE.md                 # ⚠️ leia se for editar via Lovable
└── README.md
```

---

## 🎨 Design tokens

Cores principais (HSL CSS vars em `src/index.css`):

| Token | Valor | Uso |
|---|---|---|
| `--primary` | `205 67% 33%` (≈ #1E5F8C) | Brand — azul de confiança, painel dos pais |
| `--accent` / `--ju` | `36 91% 55%` (≈ #F5A623) | Ju, energia da criança |
| `--ju-soft` | `36 91% 92%` | Fundos suaves Ju |
| `--success` | `142 65% 42%` | Semáforo verde |
| `--warning` | `38 92% 50%` | Semáforo amarelo |

Typografia: **Quicksand** para títulos (`font-display`), **Inter** para corpo (`font-sans`).

---

## 🗄️ Supabase

O schema completo (tabelas, RLS, triggers e funções) está em `supabase/schema.sql`. Veja `supabase/README.md` para instruções de setup.

Tabelas principais:

- `profiles` — perfil do usuário (responsável)
- `filhos` — alunos vinculados ao responsável
- `planos` — planos de estudo gerados
- `familia_vinculos` — sistema de vinculação por código (Fase 2)
- `notificacoes_config` — preferências por usuário (Fase 2)

---

## 🤖 Edição via Lovable

Este repositório foi estruturado para ser **lido e estendido pelo Lovable** com o mínimo de fricção. Veja [LOVABLE.md](./LOVABLE.md) antes de editar via Lovable — explica o que está pronto, o que ainda precisa ser feito (Edge Functions, Mercado Pago, etc.) e onde mexer com segurança.

---

## 📄 Licença

Privado / proprietário. Todos os direitos reservados a Eduardo Antonietto e Yuki Antonietto.

---

## 👥 Time

- **Eduardo Antonietto** — operação, tecnologia, negócio. Executivo de mineração, MBA Executivo Fundação Dom Cabral.
- **Yuki Antonietto** — pedagogia, produto, voz da Ju. Letras + Pedagogia, pós em ensino bilíngue, 14 anos de sala de aula em escolas bilíngues e tradicionais paulistas.

São Paulo, Brasil.
