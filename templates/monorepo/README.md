# Template Monorepo — Caminho E (Pronix)

Template pronto de um **monorepo Next.js + NestJS** com **pnpm workspaces +
Turborepo + Turbopack** (dev), seguindo os padrões da Pronix. É o ponto de
partida do **Caminho E** — o mais rápido para criar um MVP completo com
back-end de verdade.

> O guia completo está em
> [`../../docs/usando-com-monorepo.md`](../../docs/usando-com-monorepo.md).

## ⚠️ Antes de começar (Windows)

Se você usa **Windows**, ative o **Modo de Desenvolvedor**:
**Configurações → Privacidade e segurança → Para desenvolvedores → "Modo de
desenvolvedor"**. Isso permite que o pnpm crie os symlinks dos workspaces.

Sem isso, `pnpm install` falha com erros de "symbolic link".

## Como usar

1. **Copie esta pasta** inteira para uma pasta nova (fora do `projeto-padrao`):

   **Windows (PowerShell):**
   ```powershell
   Copy-Item -Recurse templates/monorepo $HOME/meu-mvp
   cd $HOME/meu-mvp
   ```

   **macOS / Linux:**
   ```bash
   cp -r templates/monorepo ~/meu-mvp
   cd ~/meu-mvp
   ```

2. **Renomeie `gitignore` para `.gitignore`** (e `.env.example` dos apps para
   `.env` quando configurar segredos locais). O `gitignore` aqui está sem o
   ponto para continuar versionado no repo de referência.

3. **Inicie o Git** e instale dependências:
   ```bash
   git init
   pnpm install
   ```

4. **Crie o banco PostgreSQL** local (ou via Docker) e configure
   `apps/api/.env` com `DATABASE_URL=...`. Depois:
   ```bash
   pnpm --filter @pronix/api prisma migrate dev --name init
   ```

5. **Rode tudo:**
   ```bash
   pnpm dev
   ```
   - Web: <http://localhost:3000> (Turbopack)
   - API: <http://localhost:3333>

## O que tem aqui

| Arquivo | Para que serve |
| --- | --- |
| `package.json` (raiz) | Scripts orquestrados via Turborepo (`dev`, `build`, `lint`, `typecheck`, `test`). |
| `pnpm-workspace.yaml` | Diz ao pnpm onde estão os workspaces (`apps/*`, `packages/*`). |
| `turbo.json` | Pipeline do Turborepo (cache, dependências entre tarefas). |
| `.nvmrc` | Node 20. |
| `.npmrc` | Configurações do pnpm — **não** habilitar `shamefully-hoist`. |
| `gitignore` | Padrão (renomear para `.gitignore`). |
| `CLAUDE.md` | Padrões da Pronix para o Claude Code dentro deste monorepo. |
| `AGENTS.md` | Mesmos padrões em formato "cross-tool" (Antigravity, Cursor…). |
| `apps/web/` | App Next.js 15 (App Router) — front. |
| `apps/api/` | App NestJS 11 + Prisma — back. |
| `packages/schemas/` | **`@pronix/schemas`** — Zod compartilhado (a feature-chave). |
| `packages/tsconfig/` | **`@pronix/tsconfig`** — configs base de TypeScript. |

## O que **não** está aqui (intencional)

Para manter o template enxuto e fácil de entender, ele **não** inclui:

- `apps/web/src/` com toda a estrutura de pastas — o Claude Code/Antigravity
  cria isso seguindo [`../../docs/arquitetura-e-estrutura.md`](../../docs/arquitetura-e-estrutura.md).
  Copie [`../frontend/globals.css`](../frontend/globals.css), [`../frontend/utils.ts`](../frontend/utils.ts),
  [`../frontend/components.json`](../frontend/components.json) etc. para
  `apps/web/` conforme precisar.
- `apps/api/src/` completo — idem. Copie [`../backend/eslint.config.mjs`](../backend/eslint.config.mjs) para `apps/api/` se quiser.
- `packages/ui` (shadcn compartilhado) — **shadcn é "copia, não importa"**.
  Componentes ficam em `apps/web/src/components/ui/` (padrão). Só extraia para
  um pacote se aparecer um segundo app web.
- `prisma/schema.prisma` populado — o agente cria a partir do
  [`../../pacote-dados-padrao/schema.prisma`](../../pacote-dados-padrao/schema.prisma)
  ou do seu domínio.

## Próximo passo

Abra o terminal na pasta nova e peça ao Claude Code (ou Antigravity) para
construir a primeira feature. Ele vai ler o `CLAUDE.md` / `AGENTS.md` daqui
**e** os documentos do `projeto-padrao` automaticamente.
