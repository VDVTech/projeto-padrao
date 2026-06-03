# 🧱 Projeto Padrão — Guia de Fundação para MVPs · Pronix Group

Repositório de **referência** para construir MVPs na Pronix Group. Não é uma
aplicação: é **documentação + templates de configuração** que refletem os mesmos
padrões do nosso hub (`VDVProjetoCentralizador` no frontend, `vdvsistema` no
backend).

> **Repositório no GitHub:** <https://github.com/VDVTech/projeto-padrao>
> · Para clonar: `gh repo clone VDVTech/projeto-padrao`
> · `VDVTech` é a organização da Pronix no GitHub.

> **A ideia:** clone este repositório, siga o guia e deixe o **Claude Code**
> construir o projeto seguindo estes padrões. Se o MVP "vingar", a base já estará
> correta e alinhada ao hub — tornando a integração simples e barata.

## 👤 Para quem é isto

Este guia foi feito para **pessoas que não programam** (a maioria usando
**Windows**). O trabalho da pessoa é, na primeira vez, **preparar o computador**
e **baixar este projeto**. A partir daí, ela **conversa em português com o Claude
Code**, que assume o desenvolvimento.

Os documentos da pasta `docs/` são, principalmente, para o **Claude seguir** —
não é leitura obrigatória para começar.

## 🚀 Por onde começar

1. **Abra o [`index.html`](index.html)** no navegador (clique duas vezes no
   arquivo). É uma página com o **passo a passo do zero**, em linguagem simples:
   instalar Git, Node.js e Claude Code, criar conta no GitHub, baixar este
   projeto e pedir para o Claude criar o sistema — com instruções para
   **Windows, macOS e Linux** (Windows como padrão).
2. Siga os passos na ordem. Cada comando tem um botão **Copiar**.
3. No fim, você descreve sua ideia para o Claude e ele constrói.

## 📚 Documentos

| Documento | Conteúdo |
| --------- | -------- |
| [`index.html`](index.html) | Landing page com o passo a passo do zero (para pessoas) |
| [`docs/seguranca-de-dados.md`](docs/seguranca-de-dados.md) | Regras de segurança: auth/JWT, RBAC, criptografia, segredos, validação, CORS, rate limit, logs |
| [`docs/arquitetura-e-estrutura.md`](docs/arquitetura-e-estrutura.md) | Estrutura de pastas, page pattern (front), module convention (back), data fetching, testes |
| [`docs/estilizacao-e-design-system.md`](docs/estilizacao-e-design-system.md) | Paleta da marca, tokens de tema, dark mode, shadcn/ui + CVA + `cn()` |
| [`docs/bibliotecas-e-tecnologias.md`](docs/bibliotecas-e-tecnologias.md) | Bibliotecas recomendadas (núcleo MVP vs. adicionar depois) |
| [`docs/git-commits-e-prs.md`](docs/git-commits-e-prs.md) | Conventional Commits, fluxo de branches, padrão de PRs |
| [`docs/usando-com-lovable.md`](docs/usando-com-lovable.md) | Como construir no **Lovable** alinhado ao padrão Pronix (segurança no Supabase, dados, migração) |
| [`docs/usando-com-gemini-canvas.md`](docs/usando-com-gemini-canvas.md) | Como prototipar a parte **visual** no **Gemini Canvas** (sem backend) seguindo boas práticas |
| [`docs/usando-com-antigravity.md`](docs/usando-com-antigravity.md) | Como desenvolver no **Google Antigravity** (IDE agêntica): instalar, clonar e desenvolvimento contínuo |
| [`docs/usando-com-monorepo.md`](docs/usando-com-monorepo.md) | Caminho E: **monorepo Next + NestJS + pnpm + Turborepo + Turbopack** (MVP completo rápido) |
| [`AGENTS.md`](AGENTS.md) | Padrões para agentes "cross-tool" (Antigravity, Cursor…); espelha o `CLAUDE.md` |
| [`templates/`](templates/README.md) | Arquivos de config prontos (frontend, backend, Lovable, Gemini Canvas, Antigravity e Monorepo) |
| [`pacote-dados-padrao/`](pacote-dados-padrao/README.md) | Entidades de dados canônicas (schema + dicionário + mapeamento) p/ alinhar o MVP ao hub |
| [`CLAUDE.md`](CLAUDE.md) | Instruções para o Claude Code seguir os padrões automaticamente |

## 🧰 Stack de referência

- **Frontend:** Next.js 15 (App Router) + React 19 + TypeScript + Tailwind v4 + shadcn/ui
- **Backend:** NestJS 11 + TypeScript + Prisma + PostgreSQL
- **Validação:** Zod · **Auth:** JWT · **Node:** 20 LTS · **Deploy:** Docker

> **Filosofia MVP:** comece pelo núcleo essencial. Redis, filas, WebSocket e
> observabilidade entram **só quando houver necessidade** — a estrutura modular
> deixa isso fácil de adicionar depois.

## 🤖 Usando com o Claude Code

O [`CLAUDE.md`](CLAUDE.md) na raiz faz o Claude Code adotar estes padrões
automaticamente. Ao começar um projeto novo, copie esse arquivo (ou rode
`/init` e adapte) para a raiz do projeto. O passo a passo está no `index.html`,
seção **"Iniciar um projeto"**.

## 💗 Usando com o Lovable

Prefere construir no [Lovable](https://lovable.dev) (uma IA que monta apps
conversando no **navegador**)? Dá para seguir os mesmos padrões da Pronix. O Lovable
é indicado para **protótipos e telas rápidas**; o Claude Code segue como caminho
principal para sistemas que vão crescer e se juntar ao hub.

- Guia completo: [`docs/usando-com-lovable.md`](docs/usando-com-lovable.md).
- Arquivos prontos para colar no Lovable (Conhecimento + prompt inicial):
  [`templates/lovable/`](templates/lovable/README.md).
- Passo a passo simples na landing page ([`index.html`](index.html), seção
  **"Caminho B · Lovable"**).

## ✨ Usando com o Gemini Canvas

Só quer **validar a aparência** de uma ideia bem rápido? O
[Gemini Canvas](https://gemini.google/overview/canvas/) monta protótipos
**visuais** no navegador (sem backend). É o caminho mais leve — o "Caminho C" —,
ótimo como ponto de partida antes de subir para o Lovable ou o Claude Code.

- Guia completo: [`docs/usando-com-gemini-canvas.md`](docs/usando-com-gemini-canvas.md).
- Arquivos prontos (Conhecimento p/ um *Gem* + prompt inicial):
  [`templates/gemini-canvas/`](templates/gemini-canvas/README.md).
- Passo a passo na landing page ([`index.html`](index.html), seção
  **"Caminho C · Gemini Canvas"**).

> ⚠️ Por ser uma ferramenta externa e só visual, no Gemini Canvas use **apenas
> dados fictícios** — nunca dados reais da empresa nem segredos.

## 🪐 Usando com o Google Antigravity

Prefere um **programa visual** (uma IDE) em vez do terminal, mas com o mesmo poder
do Claude Code? O [Google Antigravity](https://antigravity.google) é uma IDE com
agentes de IA (Gemini 3) que constrói **sistemas de verdade** seguindo a stack
padrão — é o "Caminho D", irmão do Claude Code.

- Guia completo (instalar → clonar → desenvolvimento contínuo):
  [`docs/usando-com-antigravity.md`](docs/usando-com-antigravity.md).
- Padrões lidos **automaticamente** pelo Antigravity: [`AGENTS.md`](AGENTS.md)
  (espelha o `CLAUDE.md`). Prompt inicial em
  [`templates/antigravity/`](templates/antigravity/README.md).
- Passo a passo na landing page ([`index.html`](index.html), seção
  **"Caminho D · Google Antigravity"**).

## 📦 Usando com Monorepo (Next + NestJS + pnpm + Turborepo + Turbopack)

Quer **acelerar a criação de um MVP completo**? O **Caminho E** mantém a stack
padrão da Pronix (Next.js + NestJS + Prisma) mas em **um único repositório**, com
**pnpm workspaces + Turborepo** e **Turbopack** no `next dev`. O ganho real é
compartilhar **Zod schemas** entre front e back via `@pronix/schemas`, sem
duplicação — um `pnpm install` cuida de tudo, um `pnpm dev` sobe os dois apps.

- Guia completo (do zero, com migração de volta para o hub):
  [`docs/usando-com-monorepo.md`](docs/usando-com-monorepo.md).
- Template pronto para copiar (apps + packages + `CLAUDE.md`/`AGENTS.md` próprios):
  [`templates/monorepo/`](templates/monorepo/README.md).
- Passo a passo na landing page ([`index.html`](index.html), seção
  **"Caminho E · Monorepo"**).

> ⚠️ **Não é para todo mundo.** Workspaces, pacotes compartilhados e `--filter`
> são conceitos a mais. Se você não sabe o que são `apps/` e `packages/`,
> **comece pelo Caminho A**. No Windows, ative o **Modo de Desenvolvedor** antes
> do `pnpm install`.

## 🗂️ Estrutura deste repositório

```
projeto-padrao/
├── index.html                      # Landing page / tutorial do zero
├── CLAUDE.md                       # Padrões para o Claude Code
├── AGENTS.md                       # Padrões "cross-tool" (Antigravity, Cursor…) — espelha o CLAUDE.md
├── README.md                       # Este arquivo
├── docs/
│   ├── seguranca-de-dados.md
│   ├── arquitetura-e-estrutura.md
│   ├── estilizacao-e-design-system.md
│   ├── bibliotecas-e-tecnologias.md
│   ├── git-commits-e-prs.md
│   ├── usando-com-lovable.md        # Guia para construir no Lovable
│   ├── usando-com-gemini-canvas.md  # Guia para prototipar no Gemini Canvas
│   ├── usando-com-antigravity.md    # Guia para desenvolver no Google Antigravity
│   └── usando-com-monorepo.md       # Caminho E: monorepo Next + NestJS + pnpm + Turborepo
├── templates/
│   ├── README.md
│   ├── frontend/                   # .env.example, gitignore, tsconfig, globals.css, ...
│   ├── backend/                    # .env.example, gitignore, tsconfig, eslint, ...
│   ├── lovable/                    # Conhecimento (Knowledge) + prompt inicial p/ o Lovable
│   ├── gemini-canvas/              # Conhecimento (Gem) + prompt inicial p/ o Gemini Canvas
│   ├── antigravity/                # Prompt inicial p/ o Antigravity (padrões via AGENTS.md)
│   └── monorepo/                   # Template pronto do Caminho E (apps/web + apps/api + packages/*)
└── pacote-dados-padrao/            # Entidades de dados canônicas (estrutura; dados reais via rota)
    └── README.md
```

## 🤝 Contribuindo

Este guia é vivo. Melhorou um padrão, achou um passo desatualizado ou tem uma
sugestão? Abra um PR seguindo o [`docs/git-commits-e-prs.md`](docs/git-commits-e-prs.md).
