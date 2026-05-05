# Lovable — guia de continuação

Este repositório já foi estruturado fora do Lovable para **economizar créditos**. Use o Lovable apenas onde ele é realmente forte: integrações, refinamentos visuais e Edge Functions.

---

## ✅ O que JÁ está pronto neste repo

- Estrutura completa de pastas (Vite + React + TS + Tailwind + shadcn/ui pattern)
- Design tokens (HSL CSS vars em `src/index.css`) — paleta Estudito definida
- Tipografia Quicksand + Inter via Google Fonts
- Mascote Ju como SVG inline em `src/components/MascotJu.tsx` (poses: happy, wave, study)
- Logo, Navbar, Footer, Layout (com sidebar desktop + bottom nav mobile), ProtectedRoute
- Páginas públicas: Landing, Pricing, Login, Signup, NotFound
- Páginas autenticadas: Onboarding (wizard), Dashboard, NovoPlano (wizard de upload), PlanoView (com tabs Sessões/Flashcards/Exercícios), PaiDashboard (semáforo)
- AuthProvider + useAuth com fallback para "modo demo" quando Supabase não está configurado
- Tipos TypeScript compartilhados em `src/types/index.ts`
- Schema SQL completo em `supabase/schema.sql` com RLS

---

## 🚧 O que o Lovable PRECISA fazer

### 1. Conectar Supabase
- No Lovable, conectar projeto Supabase ou criar um novo
- Rodar o `supabase/schema.sql` no SQL editor
- Criar bucket de storage chamado **`materiais-prova`** (privado)
- Adicionar policy de storage permitindo INSERT/SELECT apenas para o responsável dono do plano

### 2. Edge Function `gerar-plano` (CRÍTICA)
Local sugerido: `supabase/functions/gerar-plano/index.ts`. Já é chamada em `src/pages/NovoPlano.tsx`:

```ts
await supabase.functions.invoke("gerar-plano", {
  body: { plano_id, paths, observacoes },
});
```

A função deve:
1. Receber `plano_id`, `paths` (caminhos das fotos no storage) e `observacoes`
2. Baixar as fotos do bucket `materiais-prova`
3. Chamar o **Lovable AI Gateway com Gemini Vision** (já configurado pelo Lovable via `LOVABLE_API_KEY`) passando as imagens + um prompt cuidadosamente construído com Yuki para gerar o plano
4. Validar o JSON retornado contra o tipo `PlanoConteudo` em `src/types/index.ts`
5. Atualizar o registro `planos` com `status="ativo"` e `conteudo_json` populado
6. Em caso de erro, marcar `status="erro"`

**Prompt da IA (sugestão inicial — refinar com Yuki):**
```
Você é a Ju, mascote pedagógica do Estudito, plataforma educacional brasileira para
crianças do Ensino Fundamental. Analise as imagens enviadas e gere um plano de estudo
no formato JSON correspondente ao tipo PlanoConteudo.

Contexto:
- Aluno está no {ano_escolar}, vai fazer prova de {disciplina} em {dias} dias.
- Observações dos pais: {observacoes}.
- Currículo BNCC.

Restrições obrigatórias:
- Gere entre 3 e 6 sessões de 15 a 30 minutos cada
- 8 a 12 flashcards no total
- 4 a 8 exercícios com gabarito comentado
- Linguagem amigável adequada para a idade da criança
- Sem conteúdo violento, adulto, comercial ou político
```

### 3. Mercado Pago (Fase 2)
- Adicionar variável `MP_ACCESS_TOKEN` nas Secrets do Supabase
- Criar Edge Function `criar-checkout` que retorna URL de assinatura
- Criar webhook `mp-webhook` para atualizar `assinaturas` na DB
- UI de pricing já está pronta em `src/pages/Pricing.tsx`, só falta conectar os botões

### 4. Refinamentos sugeridos
- Mascote Ju mais elaborada (substituir o SVG simples por uma ilustração ou Lottie)
- Animações de transição entre páginas (Motion)
- Onboarding gamificado para o pai (primeira sessão guiada)
- Notificações por e-mail/WhatsApp (Fase 2)
- App nativo iOS/Android via Capacitor (Fase 3)

---

## ⚠️ NÃO MEXA SEM CUIDADO

- **`src/types/index.ts`** — tipos compartilhados; mudanças quebram tudo
- **`src/index.css`** — design tokens; alterar HSL aqui propaga em todo o app
- **`tailwind.config.ts`** — extensões (cores `ju`, animações `wiggle`, `float`) referenciadas em vários componentes
- **`supabase/schema.sql`** — schema base; alterações em produção exigem migração

---

## 🎨 Diretrizes visuais

- **Tom misto:** sério-acolhedor para pais, lúdico-leve para crianças
- **Cores:** primary (#1E5F8C) é o brand — azul de confiança. Accent (#F5A623) é a Ju, energia da criança. Use accent com moderação.
- **Tipografia:** títulos com `font-display` (Quicksand). Corpo com `font-sans` (Inter, default)
- **Border radius:** `rounded-xl` (botões/inputs), `rounded-2xl` (cards), `rounded-3xl` (heroes/CTAs grandes)
- **Sombras:** sutis. `shadow-sm` para cards, `shadow-xl` apenas em CTA principal
- **NÃO USE:** roxo, gradientes pastéis genéricos, ícones infantilizados em excesso

---

## 📞 Contato

Eduardo Antonietto — São Paulo, Brasil.
