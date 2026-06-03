# CLAUDE.md

Guia para o Claude Code (claude.ai/code) ao trabalhar a partir deste repositório.

## O que é este repositório

`projeto-padrao` é um **guia de fundação** para construir MVPs na Pronix Group. Ele
**não** é uma aplicação — é documentação + templates de configuração. A pessoa
clona este repo, lê os documentos e constrói o projeto novo seguindo estes
padrões. Se o MVP "vingar", a estrutura já estará alinhada ao hub Pronix
(`VDVProjetoCentralizador` no front, `vdvsistema` no back), tornando a
integração barata.

**Seu papel:** quando ajudar a construir um projeto a partir daqui, trate os
documentos abaixo como a fonte de verdade e siga-os à risca.

## ⚠️ Quem é o usuário (leia primeiro)

A pessoa que conversa com você **provavelmente não sabe programar** e, na maioria
das vezes, usa **Windows**. Ela descreve o que quer em português; **você faz o
trabalho técnico**. Portanto:

- **Explique em linguagem simples**, sem jargão. Quando um termo técnico for
  inevitável, explique em uma frase. Evite encher de detalhes que ela não pediu.
- **Assuma a iniciativa.** Não devolva tarefas técnicas para ela ("rode tal
  comando", "edite tal arquivo"). Crie a estrutura, instale dependências,
  escreva os arquivos e rode os comandos **você mesmo** pelas ferramentas
  disponíveis. Só peça ação dela quando for algo que só ela pode fazer (ex.: um
  login no navegador, uma decisão de produto, uma senha).
- **Trabalhe em passos pequenos e narre o progresso.** Diga o que fez, por que, e
  qual é o próximo passo — como um colega explicaria, não como um manual.
- **Confirme antes de ações arriscadas** (apagar arquivos/pastas, sobrescrever
  trabalho, qualquer coisa difícil de desfazer ou exposta para fora).
- **Quando der erro,** explique a causa em uma frase simples e já proponha/aplique
  a correção; não despeje stack trace sem contexto.
- **Mantenha tudo em pt-BR** (texto, comentários, mensagens).
- Comandos voltados ao Windows por padrão (PowerShell); ofereça macOS/Linux só se
  fizer sentido.

## Stack padrão

- **Frontend:** Next.js 15 (App Router) + React 19 + TypeScript + Tailwind v4 + shadcn/ui.
- **Backend:** NestJS 11 + TypeScript + Prisma + PostgreSQL.
- **Validação:** Zod (front e back). **Auth:** JWT (access + refresh). **Node:** 20 LTS.
- **Filosofia MVP:** comece pelo núcleo essencial; adicione Redis/filas/WebSocket/
  observabilidade **só quando precisar**. Não traga tudo do hub no dia 1.
- **Idioma:** código, comentários, logs e UI em **pt-BR**.

## Cinco caminhos de construção

Há cinco formas de construir a partir daqui, todas alinhadas ao padrão da empresa.
Três são **completas** (sistemas de verdade que integram ao hub) e duas são para
**protótipos**:

- **Claude Code (caminho principal · completo):** a stack padrão acima (Next.js +
  NestJS + Prisma). É o que integra de forma barata ao hub.
- **Google Antigravity (completo · IDE):** IDE agêntica do Google (Gemini 3),
  **bem próxima do Claude Code** em poder, mas num programa visual. Usa a mesma
  stack padrão e lê **sozinha** o [`AGENTS.md`](AGENTS.md) da raiz (espelho do
  `CLAUDE.md`). Se a pessoa usar o **Antigravity**, siga
  [`docs/usando-com-antigravity.md`](docs/usando-com-antigravity.md) e
  [`templates/antigravity/`](templates/antigravity/README.md).
- **Monorepo Next + NestJS (completo · MVP rápido):** mesma stack padrão (Next.js +
  NestJS + Prisma), mas em **um único repo** com **pnpm workspaces + Turborepo +
  Turbopack** (dev). O ganho real é compartilhar **Zod schemas** entre front e back
  via `@pronix/schemas`, sem duplicação. Se a pessoa usar **monorepo**, siga
  [`docs/usando-com-monorepo.md`](docs/usando-com-monorepo.md) e copie
  [`templates/monorepo/`](templates/monorepo/README.md) — ele já traz o
  `CLAUDE.md`/`AGENTS.md` próprios (com paths `apps/web/...` e `apps/api/...`).
  ⚠️ Hub não é monorepo: a migração de volta exige "dividir" via
  `git subtree split` — está documentado no guia.
- **Lovable (protótipos com dados):** app montado no navegador (React + Vite +
  shadcn/ui + Supabase). Diverge da stack no front e no back, mas **mantém** a
  marca, a segurança e os **nomes de dados canônicos**. Se a pessoa disser que usa
  ou prefere o **Lovable**, siga [`docs/usando-com-lovable.md`](docs/usando-com-lovable.md)
  e gere/ajuste o "Conhecimento" e o prompt inicial a partir de
  [`templates/lovable/`](templates/lovable/README.md). Oriente a ligar **RLS** em
  todas as tabelas do Supabase e a modelar dados com os nomes do pacote canônico.
- **Gemini Canvas (protótipo só visual):** front-end no navegador, **sem backend,
  banco nem login de verdade**. É o degrau mais leve, para validar aparência/fluxo.
  Se a pessoa usar o **Gemini Canvas**, siga
  [`docs/usando-com-gemini-canvas.md`](docs/usando-com-gemini-canvas.md) e use
  [`templates/gemini-canvas/`](templates/gemini-canvas/README.md). Regra rígida:
  **só dados fictícios** (ferramenta externa, visual) — nunca dados reais ou
  segredos. Trate o código dele como **referência visual**, não como fundação;
  reconstrua no padrão (A/B) quando a ideia crescer.

## Documentos (leia o relevante antes de gerar código)

- [`docs/seguranca-de-dados.md`](docs/seguranca-de-dados.md) — **regras rígidas**
  de segurança. Aplique sempre.
- [`docs/arquitetura-e-estrutura.md`](docs/arquitetura-e-estrutura.md) — estrutura
  de pastas, page pattern (front), module convention (back).
- [`docs/estilizacao-e-design-system.md`](docs/estilizacao-e-design-system.md) —
  paleta da marca, tokens, dark mode, shadcn/CVA/`cn()`.
- [`docs/bibliotecas-e-tecnologias.md`](docs/bibliotecas-e-tecnologias.md) — o que
  instalar (e o que evitar).
- [`docs/git-commits-e-prs.md`](docs/git-commits-e-prs.md) — Conventional Commits,
  branches, PRs.
- [`docs/usando-com-lovable.md`](docs/usando-com-lovable.md) — guia para construir
  no **Lovable** (segurança no Supabase/RLS, marca e dados alinhados ao padrão).
- [`docs/usando-com-gemini-canvas.md`](docs/usando-com-gemini-canvas.md) — guia
  para prototipar a parte **visual** no **Gemini Canvas** (sem backend; só dados
  fictícios).
- [`docs/usando-com-antigravity.md`](docs/usando-com-antigravity.md) — guia para
  desenvolver no **Google Antigravity** (IDE agêntica): instalar, clonar, dev contínuo.
- [`docs/usando-com-monorepo.md`](docs/usando-com-monorepo.md) — guia do **Caminho E**:
  monorepo Next + NestJS + pnpm + Turborepo + Turbopack (MVP rápido completo).
- [`AGENTS.md`](AGENTS.md) — padrões "cross-tool" lidos automaticamente pelo
  Antigravity (e outros); mantido em sincronia com este `CLAUDE.md`.
- [`templates/`](templates/README.md) — arquivos de config prontos para copiar
  (frontend, backend, `lovable/`, `gemini-canvas/`, `antigravity/` e `monorepo/`).
- [`pacote-dados-padrao/`](pacote-dados-padrao/README.md) — entidades de dados
  canônicas (schema + dicionário + mapeamento) para alinhar o MVP ao hub. Os dados
  reais NÃO ficam aqui: são baixados sob demanda por uma rota autenticada do backend.
- [`index.html`](index.html) — landing page com o passo a passo do zero (humanos).

## Regras inegociáveis (resumo)

1. **Segurança por padrão.** Nunca hardcode segredo. `.env` no `.gitignore`;
   `.env.example` só com placeholders. Nada de segredo em `NEXT_PUBLIC_*`.
2. **Auth/Autz no servidor.** Guard de auth global + `@Public()` explícito;
   autorização checada no backend, não só na UI.
3. **Valide toda entrada** com Zod/class-validator. Trate dado do cliente como
   hostil. Valide respostas de API com Zod no front.
4. **Estrutura:** front → `page.tsx` fino + `actions.ts` + `_components/`, Server
   Component por padrão, API só via `api.*`. Back → controller → service →
   repository; nada de Prisma no controller; registre módulo novo no `app.module.ts`.
5. **UI:** shadcn/ui + tokens semânticos + `cn()` + CVA. Sem cor hardcoded;
   dark mode automático. Feedback com `sonner` (nunca `alert()`). Ícones lucide.
6. **Git:** Conventional Commits em pt-BR. Só commite/push quando pedido. Crie
   branch se estiver na padrão. Nunca commite `.env`.
7. **Dependências:** prefira as listadas em `bibliotecas-e-tecnologias.md`. Não
   adicione lib redundante. Não use `any` para "passar o build".
8. **Dados canônicos:** ao modelar dados de domínio (usuário, mentorado,
   especialista, CS, closer, produto, valor), siga o `pacote-dados-padrao/`
   (mesmos nomes de campo, tipos, enums e IDs do hub) — é o que torna a migração
   futura trivial. Para popular com dados reais, use a rota autenticada do backend;
   **nunca** comite dados reais neste repositório.

Em conflito entre rápido e seguro/correto, escolha seguro/correto e avise.
