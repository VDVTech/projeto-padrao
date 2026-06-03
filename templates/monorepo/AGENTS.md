# AGENTS.md (monorepo)

Regras do projeto para **agentes de IA** (Google Antigravity, Cursor e outros
que leem `AGENTS.md`). É o arquivo "cross-tool" equivalente ao
[`CLAUDE.md`](CLAUDE.md) — os dois descrevem os **mesmos** padrões para este
monorepo Pronix.

> Fonte de verdade completa: [`CLAUDE.md`](CLAUDE.md) deste monorepo + a pasta
> `docs/` do `projeto-padrao` (padrões da Pronix: segurança, arquitetura,
> estilo, dados, libs, git).

## Resumo essencial

- **Stack:** Next.js 15 (App Router, Turbopack em dev) em `apps/web/`; NestJS 11
  + Prisma em `apps/api/`; **Zod compartilhado** em `packages/schemas/`
  (`@pronix/schemas`); configs base em `packages/tsconfig/` (`@pronix/tsconfig`).
- **Gerência:** pnpm workspaces + Turborepo. Sempre rode os comandos da **raiz**
  com `pnpm dev`/`pnpm build`/etc.
- **Prisma:** sempre via `pnpm --filter @pronix/api ...` (nunca da raiz sem
  filter).
- **Validação:** importe schemas de `@pronix/schemas` no front E no back —
  zero duplicação.
- **Idioma:** tudo em **pt-BR**.
- **Usuário:** provavelmente não-técnico, no Windows. Explique simples, assuma
  a iniciativa, confirme antes de ações arriscadas.

## Regras inegociáveis (resumo)

1. **Segurança por padrão.** Sem segredo no código; `.env` ignorado; nada em
   `NEXT_PUBLIC_*`. Auth/autz no servidor (`apps/api`), não só na UI.
2. **Valide tudo com Zod** (`@pronix/schemas`).
3. **Front (`apps/web`):** `page.tsx` fino + `actions.ts` + `_components/`;
   Server Component default; API só via `api.*`.
4. **Back (`apps/api`):** controller → service → repository; nada de Prisma no
   controller; módulo novo registrado no `app.module.ts`.
5. **UI:** shadcn/ui em `apps/web/src/components/ui/`; tokens semânticos;
   `cn()` + CVA; sem cor hardcoded; dark mode automático.
6. **Git:** Conventional Commits em pt-BR; commit/push só quando pedido.
7. **Dados canônicos:** nomes/tipos/enums do hub (via `@pronix/schemas`).

Em conflito entre rápido e seguro/correto, escolha seguro/correto e avise.

## Windows + pnpm

Ative o **Modo de Desenvolvedor** no Windows antes de rodar `pnpm install` —
o pnpm cria symlinks dos workspaces e precisa dessa permissão.
