# Supabase — setup do Estudito

Passo-a-passo para conectar o backend.

## 1. Criar projeto

1. Acesse [supabase.com](https://supabase.com) e crie um novo projeto.
2. Anote a **Project URL** e a **anon/public key** (Settings → API).

## 2. Configurar variáveis de ambiente

Na raiz do repositório, copie `.env.example` para `.env`:

```bash
cp .env.example .env
```

Preencha:

```
VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGci...
```

Ao conectar via Lovable, isso é feito automaticamente.

## 3. Aplicar o schema

No Supabase Dashboard → **SQL Editor** → cole o conteúdo de [`schema.sql`](./schema.sql) e execute.

O script é idempotente — pode rodar mais de uma vez sem erro.

Cria:
- 6 tabelas (`profiles`, `filhos`, `planos`, `materiais`, `familia_vinculos`, `assinaturas`)
- 3 enums (`tipo_usuario`, `ano_escolar`, `status_plano`)
- Triggers (auto-atualização de `atualizado_em`, criação automática de `profiles` ao criar `auth.users`)
- Row Level Security em todas as tabelas

## 4. Criar bucket de storage

No Dashboard → **Storage** → **New bucket**:

- Nome: **`materiais-prova`**
- Público: **NÃO** (privado)

Em seguida, aplique as duas policies que estão comentadas no final do `schema.sql` (veja a seção "STORAGE BUCKET").

## 5. (Fase 2) Edge Function `gerar-plano`

Esta é a função que processa as fotos do material e gera o plano via IA. Ainda não está implementada — é o próximo passo a ser feito pelo Lovable.

Local sugerido: `supabase/functions/gerar-plano/index.ts`.

A função é chamada em `src/pages/NovoPlano.tsx`:

```ts
await supabase.functions.invoke("gerar-plano", {
  body: { plano_id, paths, observacoes },
});
```

Veja [`../LOVABLE.md`](../LOVABLE.md) para o esqueleto e o prompt sugerido.

## 6. (Fase 2) Webhooks Mercado Pago

Quando integrar pagamentos, criar Edge Function `mp-webhook` para receber notificações do Mercado Pago e atualizar a tabela `assinaturas`.
