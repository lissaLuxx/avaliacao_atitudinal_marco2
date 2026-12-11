# Sistema de Avaliação Atitudinal

Sistema web para acompanhamento atitudinal de estudantes, integrando avaliação formativa contínua por docentes, autoavaliação estudantil, monitoramento preventivo de clima escolar (níveis MTSS) e diálogo pedagógico entre coordenação, professores e alunos.

**Escopo deste marco:** listagem e detalhe de estudantes, em modo somente leitura, com dados em um banco PostgreSQL (Supabase) e aplicação Next.js hospedada na Vercel.

**URL pública:** https://avaliacao-atitudinal-marco2-wheat.vercel.app

## Integrantes da Equipe

- Maria Cecília Campos Freire
- Elise Welazkez
- Samir Marques Souza
- Tayná Ferreira Nascimento

## Stack

Node.js, Next.js 16, React 19, TypeScript, Tailwind CSS 4, Supabase (PostgreSQL + `@supabase/ssr`), Vercel.

## Pré-requisitos

- Node.js e npm
- Docker (somente para rodar o Supabase localmente)
- Conta no [Supabase](https://supabase.com) e na [Vercel](https://vercel.com)

## Execução local

```bash
npm install
cp .env.example .env.local
npx supabase start      # sobe o banco local no Docker; mostra a URL e a chave pública
```

Edite o `.env.local` com a URL e a chave que o `supabase start` exibiu. Depois:

```bash
npx supabase db reset   # aplica as migrações e executa o seed
npm run dev
```

Acesse `http://localhost:3000` (redireciona para `/students`). O Supabase Studio local fica em `http://localhost:54323`.

Outros comandos:

```bash
npm run build           # build de produção
npm run types           # regenera src/types/database.types.ts (exige o Supabase local rodando)
```

> Rode `npm run types` apenas com o Supabase local ativo. Sem ele, o comando esvazia o arquivo de tipos e o build quebra.

## Como usar o sistema

1. Abra a raiz do site: ela leva à lista de estudantes (`/students`).
2. A lista mostra matrícula, nome e status de cada estudante.
3. Clique em um estudante para ver o detalhe (nome, matrícula, status, nº de chamada, e-mail institucional, turma e datas).
4. Use "← Voltar" para retornar à lista.
5. Um endereço inexistente, ou um estudante que não existe, mostra a página 404.
6. Se a consulta ao banco falhar, a tela de erro aparece com o botão "Tentar novamente".

## Banco de dados (Supabase)

Migrações em `supabase/migrations/` e seed em `supabase/seeds/seed.sql`.

**Remoto:**

```bash
npx supabase login
npx supabase link --project-ref <ref>
npx supabase db push
```

O `db push` não executa o seed. Para popular o projeto remoto, cole o conteúdo de `supabase/seeds/seed.sql` no SQL Editor do painel do Supabase e execute.

## Deploy (Vercel)

1. Envie o código para um repositório público no GitHub.
2. Na Vercel, importe o repositório (**Add New → Project**). O Next.js é detectado automaticamente.
3. Em **Environment Variables**, adicione para Production, Preview e Development:
   - `NEXT_PUBLIC_SUPABASE_URL`: URL do projeto Supabase remoto (Settings → API).
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: chave publishable (ou anon) do projeto remoto.
4. Faça o deploy. A cada push na branch de produção, a Vercel faz um novo deploy.
5. Depois de alterar variáveis de ambiente, faça um novo deploy.

Nunca use a chave `service_role` / secret nessas variáveis.

## Estrutura de arquivos

```text
├── public/
│   ├── uml.png                      # Diagrama de classes (UML)
│   └── der.png                      # Diagrama entidade-relacionamento
├── supabase/
│   ├── config.jsonc                 # Configuração do Supabase local
│   ├── migrations/
│   │   └── 20260101000000_initial_schema.sql   # pgcrypto + tabela students
│   └── seeds/seed.sql               # 15 estudantes fictícios
├── src/
│   ├── app/
│   │   ├── layout.tsx               # Layout raiz
│   │   ├── page.tsx                 # Redireciona "/" para "/students"
│   │   ├── not-found.tsx            # Página 404 personalizada
│   │   └── students/
│   │       ├── layout.tsx           # Layout das rotas de estudantes
│   │       ├── page.tsx             # Listagem (Server Component)
│   │       ├── loading.tsx          # Estado de carregamento
│   │       ├── error.tsx            # Estado de erro (Client Component)
│   │       └── [studentId]/
│   │           ├── layout.tsx       # Layout do detalhe, com botão voltar
│   │           └── page.tsx         # Detalhe do estudante (Server Component)
│   ├── components/
│   │   ├── ui/                      # button.tsx, text-field.tsx, status-badge.tsx (variantes com CVA)
│   │   ├── theme/                   # theme-provider.tsx, theme-toggle.tsx, theme-script.tsx (anti-FOUC)
│   │   └── students/student-card.tsx   # Cartão de estudante (não usado nas rotas atuais)
│   ├── lib/
│   │   ├── utils/cn.ts              # Composição de classes (clsx + tailwind-merge)
│   │   ├── data/index.ts            # listStudents e getStudent (consultam o Supabase)
│   │   └── supabase/
│   │       ├── client.ts            # Cliente Supabase para o navegador
│   │       └── server.ts            # Cliente Supabase para o servidor
│   └── types/
│       ├── domain.ts                # Tipos de domínio
│       └── database.types.ts        # Tipos gerados a partir do schema
└── .env.example                     # Variáveis de ambiente (placeholders)
```

## Decisões de modelagem

- **`students`:** guarda o estudante como entidade central. Os campos são `id` (UUID gerado pelo banco), `turma_id`, `name`, `registration`, `call_number`, `institutional_email`, `status`, `created_at` e `updated_at`.
- **`registration` é `UNIQUE`:** a matrícula identifica o estudante na escola e não pode se repetir.
- **`status` tem `CHECK`:** só aceita `active`, `inactive` ou `transferred`, o que evita valores fora do domínio.
- **`name` tem `CHECK` de tamanho:** entre 2 e 120 caracteres.
- **`turma_id` sem chave estrangeira:** a tabela de turmas ainda não existe neste marco.
- **Sem RLS:** este marco é só de leitura, com dados fictícios e acesso público pela chave anon. O RLS definitivo será configurado quando a autenticação estiver pronta.
- **Leitura no servidor:** as páginas são Server Components e consultam o Supabase no servidor; `loading.tsx` e `error.tsx` tratam espera e falha.

## Decisões de design

- **Tokens:** cores, raio de borda, largura máxima e fontes são variáveis CSS em `src/app/globals.css`, expostas ao Tailwind com `@theme inline`. Os componentes usam classes como `bg-surface`, `text-muted` e `rounded-card`, sem cores literais nem valores arbitrários no JSX.
- **Paleta:** base neutra (azul-acinzentado) com índigo como cor primária; verde, âmbar e vermelho para sucesso, atenção e erro. Pares de texto e fundo escolhidos para contraste mínimo de 4,5:1 nos dois temas.
- **Tema claro/escuro:** alternável com o botão do cabeçalho. O tema fica em `data-theme` no `<html>`, é guardado em `localStorage` e, na primeira visita, segue a preferência do sistema. Um script inline no `<head>` define o tema antes da primeira pintura, evitando o flash (FOUC).
- **Componentes:** `Button`, `TextField` e `StatusBadge` usam CVA com `variant` e `size` tipados; `cn()` resolve conflitos de classes.
- **Acessibilidade:** `focus-visible` com contorno de 2 px em todos os links, botões e campos; rótulo associado ao campo de busca; estados de carregamento e erro com `role` adequado.
- **Breakpoints:** mobile primeiro. A lista tem 1 coluna no mobile (375 px), 2 colunas a partir de `md` (768 px) e 3 a partir de `lg` (1280 px). O cabeçalho e a busca empilham abaixo de `sm`.

## Limitações conhecidas

Dados fictícios, sem autenticação, sem RLS, operações apenas de leitura.
