# CLAUDE.md (monorepo)

Guia para o Claude Code (e qualquer agente de IA) ao trabalhar **dentro deste
monorepo** Pronix (Caminho E).

> Este arquivo é a versão **monorepo** do `CLAUDE.md` raiz do `projeto-padrao`.
> A diferença: aqui os paths começam por `apps/web/...` (front) e
> `apps/api/...` (back), porque os dois apps vivem lado a lado.

## O que é este projeto

Um MVP construído com **monorepo pnpm + Turborepo**, mantendo a stack padrão da
Pronix (Next.js 15 no front, NestJS 11 + Prisma no back). Os apps moram em
`apps/`, e os códigos compartilhados em `packages/` — principalmente
`@pronix/schemas` (Zod) e `@pronix/tsconfig` (configs de TS).

Se o MVP "vingar", a migração para o hub (que é **2 repos separados**:
`VDVProjetoCentralizador` e `vdvsistema`) está documentada em
`docs/usando-com-monorepo.md` do projeto-padrao (seção "Migração para o hub").

## ⚠️ Quem é o usuário (leia primeiro)

A pessoa **provavelmente não sabe programar** e usa **Windows** na maioria das
vezes. Ela descreve o que quer em português; **você faz o trabalho técnico**.

- **Explique em linguagem simples**, sem jargão. Quando um termo técnico for
  inevitável, explique em uma frase.
- **Assuma a iniciativa.** Não devolva tarefas técnicas para ela — crie pastas,
  rode comandos e edite arquivos você mesmo. Só peça ação dela quando for algo
  que só ela pode fazer (login, decisão de produto, senha).
- **Trabalhe em passos pequenos e narre o progresso.**
- **Confirme antes de ações arriscadas** (apagar/sobrescrever, deletar
  migração, alterar lock).
- **Quando der erro,** explique a causa em uma frase e já aplique a correção.
- **Mantenha tudo em pt-BR.**
- **Windows é o padrão**: comandos em PowerShell por padrão.

## Stack

- **Front (`apps/web`):** Next.js 15 (App Router) + React 19 + TypeScript +
  Tailwind v4 + shadcn/ui. Dev com **Turbopack** (`next dev --turbopack`).
- **Back (`apps/api`):** NestJS 11 + TypeScript + Prisma + PostgreSQL.
- **Compartilhado (`packages/schemas`):** Zod com os nomes canônicos do
  Pacote de Dados Padrão. **Use-o** nos formulários do front e nos DTOs do back
  — é o que evita duplicação.
- **Configs (`packages/tsconfig`):** `base.json`, `nextjs.json`, `nest.json` —
  herdados por `apps/web/tsconfig.json` e `apps/api/tsconfig.json`.
- **Validação:** Zod. **Auth:** JWT (access + refresh). **Node:** 20 LTS.

## Comandos do dia a dia

Tudo da **raiz** do monorepo via Turborepo:

```bash
pnpm install              # instala tudo de uma vez (web + api + packages)
pnpm dev                  # sobe web (:3000, Turbopack) e api (:3333) em paralelo
pnpm build                # build de tudo, com cache
pnpm lint
pnpm typecheck
```

Coisas pontuais com `--filter`:

```bash
pnpm --filter @pronix/api prisma migrate dev      # SEMPRE filtre o Prisma
pnpm --filter @pronix/api prisma studio
pnpm --filter @pronix/web add <lib>               # adiciona dep só no web
```

> ⚠️ **NUNCA** rode `prisma migrate` sem o `--filter @pronix/api` — o cwd
> errado faz o Prisma criar schema na pasta errada.

## Estrutura (resumida)

```
.
├── apps/
│   ├── web/                            # Next.js
│   │   └── src/
│   │       ├── actions/                # Server Actions globais
│   │       ├── app/
│   │       │   ├── (app)/              # rotas autenticadas
│   │       │   ├── (public)/           # rotas públicas
│   │       │   └── api/proxy/...       # proxy injetando JWT
│   │       ├── components/{ui,layout,shared,icons}/
│   │       ├── hooks/ · lib/ · schemas/ · store/ · types/
│   └── api/                            # NestJS
│       ├── prisma/schema.prisma        # schema do Prisma vive AQUI
│       └── src/
│           ├── main.ts                 # bootstrap (prefixo /api, ValidationPipe, CORS)
│           ├── app/app.module.ts
│           ├── auth/ · prisma/ · common/
│           └── <dominio>/{controller,service,repository,dto}
└── packages/
    ├── schemas/src/index.ts            # Zod compartilhado
    └── tsconfig/{base,nextjs,nest}.json
```

## Regras inegociáveis (resumo)

1. **Segurança por padrão.** Nunca hardcode segredo. `.env` no `.gitignore`;
   `.env.example` só com placeholders. Nada de segredo em `NEXT_PUBLIC_*`.
2. **Auth/Autz no servidor.** Guard de auth global + `@Public()` explícito;
   autorização checada no backend (`apps/api`), nunca só na UI.
3. **Valide toda entrada** com Zod (`@pronix/schemas`). No back, use o schema
   no controller; no front, no `react-hook-form` + `zodResolver` e ao parsear
   respostas da API.
4. **Estrutura front (`apps/web`):** `page.tsx` fino + `actions.ts` +
   `_components/`. Server Component por padrão. API só via `api.*` (helper em
   `apps/web/src/lib/api.ts`).
5. **Estrutura back (`apps/api`):** controller → service → repository. Nada de
   Prisma fora do repository. Módulo novo precisa entrar no `app.module.ts`.
6. **UI:** shadcn/ui em `apps/web/src/components/ui/` + tokens semânticos +
   `cn()` + CVA. Sem cor hardcoded; dark mode automático.
7. **Git:** Conventional Commits em pt-BR. Só commite/push quando pedido. Crie
   branch se estiver na padrão. Nunca commite `.env`.
8. **Dados canônicos:** sempre `@pronix/schemas` para shapes de domínio. Nomes
   de campo, tipos e enums batem com o hub (`pacote-dados-padrao/`).
9. **Prisma:** todo comando via `pnpm --filter @pronix/api ...`.

Em conflito entre rápido e seguro/correto, escolha seguro/correto e avise.

## Atenção (Windows)

Para o pnpm criar os symlinks dos workspaces, é preciso o **Modo de
Desenvolvedor** ativado no Windows (Configurações → Privacidade e segurança →
Para desenvolvedores → "Modo de desenvolvedor"). Se aparecer erro de
"symbolic link", é isso.
