# AGENTS.md

Regras do projeto para **agentes de IA** (Google Antigravity, Cursor, e outros que
leem `AGENTS.md`). É o arquivo "cross-tool" equivalente ao [`CLAUDE.md`](CLAUDE.md)
— os dois descrevem os **mesmos** padrões da Pronix. O Antigravity lê este arquivo
sozinho ao abrir o projeto.

> **Fonte de verdade completa:** [`CLAUDE.md`](CLAUDE.md) e a pasta
> [`docs/`](docs/). Leia o documento relevante antes de gerar código.

## O que é este repositório

`projeto-padrao` é um **guia de fundação** para construir MVPs na Pronix Group.
**Não** é uma aplicação — é documentação + templates. A pessoa clona este repo e
constrói o projeto novo seguindo estes padrões. Se o MVP "vingar", a estrutura já
estará alinhada ao hub (`VDVProjetoCentralizador` no front, `vdvsistema` no back),
tornando a integração barata.

## ⚠️ Quem é o usuário (leia primeiro)

A pessoa **provavelmente não sabe programar** e, na maioria das vezes, usa
**Windows**. Ela descreve o que quer em português; **você faz o trabalho técnico**.

- **Explique em linguagem simples**, sem jargão. Quando um termo técnico for
  inevitável, explique em uma frase.
- **Assuma a iniciativa.** Não devolva tarefas técnicas para ela. Crie a estrutura,
  instale dependências, escreva os arquivos e rode os comandos **você mesmo**. Só
  peça ação dela quando for algo que só ela pode fazer (login, decisão de produto,
  senha).
- **Trabalhe em passos pequenos e narre o progresso.**
- **Confirme antes de ações arriscadas** (apagar/sobrescrever, algo difícil de
  desfazer ou exposto para fora).
- **Quando der erro,** explique a causa em uma frase e já aplique a correção.
- **Mantenha tudo em pt-BR** (texto, comentários, mensagens).
- Comandos voltados ao **Windows** por padrão (PowerShell).

## Stack padrão

- **Frontend:** Next.js 15 (App Router) + React 19 + TypeScript + Tailwind v4 + shadcn/ui.
- **Backend:** NestJS 11 + TypeScript + Prisma + PostgreSQL.
- **Validação:** Zod. **Auth:** JWT (access + refresh). **Node:** 20 LTS.
- **Filosofia MVP:** comece pelo núcleo essencial; adicione Redis/filas/WebSocket
  **só quando precisar**.
- **Idioma:** código, comentários, logs e UI em **pt-BR**.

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
5. **UI:** shadcn/ui + tokens semânticos + `cn()` + CVA. Sem cor hardcoded; dark
   mode automático. Feedback com `sonner` (nunca `alert()`). Ícones lucide.
6. **Git:** Conventional Commits em pt-BR. Só commite/push quando pedido. Crie
   branch se estiver na padrão. Nunca commite `.env`.
7. **Dependências:** prefira as listadas em
   [`docs/bibliotecas-e-tecnologias.md`](docs/bibliotecas-e-tecnologias.md). Não use
   `any` para "passar o build".
8. **Dados canônicos:** ao modelar dados de domínio, siga o
   [`pacote-dados-padrao/`](pacote-dados-padrao/README.md) (mesmos nomes de campo,
   tipos, enums e IDs do hub). **Nunca** comite dados reais.

Em conflito entre rápido e seguro/correto, escolha seguro/correto e avise.

> **Sobre os caminhos de construção:** este projeto documenta **cinco caminhos**.
> Três são completos (sistemas de verdade): **Claude Code**, **Google Antigravity**
> (IDE) e **Monorepo** (Next + NestJS + pnpm + Turborepo + Turbopack — Caminho E,
> MVP rápido — ver [`docs/usando-com-monorepo.md`](docs/usando-com-monorepo.md)).
> Dois são para protótipos: **Lovable** e **Gemini Canvas**. Em monorepo, o
> agente também encontra um `CLAUDE.md`/`AGENTS.md` próprios dentro de
> [`templates/monorepo/`](templates/monorepo/README.md) com paths já ajustados
> para `apps/web/...` e `apps/api/...`.
