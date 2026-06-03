# Templates de configuração

Arquivos de configuração prontos para copiar ao iniciar um projeto novo. Eles
refletem as mesmas escolhas do hub Pronix (frontend `VDVProjetoCentralizador` e
backend `vdvsistema`), para que um MVP nasça já alinhado e seja fácil de trazer
para dentro do hub depois.

> ⚠️ **Os arquivos `gitignore` aqui estão SEM o ponto inicial de propósito**
> (para continuarem versionados neste repositório de referência). Ao copiar para
> o seu projeto, **renomeie para `.gitignore`**.
>
> ⚠️ **Os `.env.example` contêm apenas PLACEHOLDERS.** Nunca coloque segredos
> reais em arquivos `.example` — eles são versionados. Veja
> [`../docs/seguranca-de-dados.md`](../docs/seguranca-de-dados.md).

## Frontend (Next.js 15 + React 19 + Tailwind v4 + shadcn/ui)

| Arquivo              | Destino no projeto      | Para que serve                                  |
| -------------------- | ----------------------- | ----------------------------------------------- |
| `.env.example`       | `./.env.example`        | Modelo de variáveis de ambiente                 |
| `gitignore`          | `./.gitignore`          | Ignora `node_modules`, `.next`, `.env`, etc.    |
| `tsconfig.json`      | `./tsconfig.json`       | TypeScript estrito + alias `@/*` → `src/*`      |
| `components.json`    | `./components.json`     | Config do shadcn/ui (preset New York, lucide)   |
| `postcss.config.mjs` | `./postcss.config.mjs`  | Plugin do Tailwind v4                           |
| `tailwind.config.ts` | `./tailwind.config.ts`  | `darkMode: "class"`                             |
| `globals.css`        | `./src/app/globals.css` | Design system: paleta da marca + tokens de tema |
| `utils.ts`           | `./src/lib/utils.ts`    | Helper `cn()`                                   |
| `.prettierrc`        | `./.prettierrc`         | Formatação                                      |

## Backend (NestJS 11 + Prisma + PostgreSQL)

| Arquivo             | Destino no projeto    | Para que serve                              |
| ------------------- | --------------------- | ------------------------------------------- |
| `.env.example`      | `./.env.example`      | Modelo de variáveis (DB, JWT, criptografia) |
| `gitignore`         | `./.gitignore`        | Ignora `dist`, `node_modules`, `.env`, etc. |
| `tsconfig.json`     | `./tsconfig.json`     | Config TS do NestJS                         |
| `.prettierrc`       | `./.prettierrc`       | Formatação (aspas simples, trailing comma)  |
| `eslint.config.mjs` | `./eslint.config.mjs` | ESLint flat config + Prettier               |

## Lovable (protótipos no navegador)

Vai construir no [Lovable](https://lovable.dev) em vez do Claude Code? A pasta
[`lovable/`](lovable/README.md) tem o **Conhecimento** (instruções fixas para
colar no projeto) e um **prompt inicial** prontos, já com a marca, as regras de
segurança e os nomes de dados da Pronix. O guia completo está em
[`../docs/usando-com-lovable.md`](../docs/usando-com-lovable.md).

## Gemini Canvas (protótipo visual no navegador)

Só quer validar a **aparência** bem rápido, sem backend? A pasta
[`gemini-canvas/`](gemini-canvas/README.md) tem o **Conhecimento** (para criar um
*Gem* ou colar no início da conversa) e um **prompt inicial**, já com a marca e a
regra de usar só dados fictícios. É o caminho mais leve. O guia completo está em
[`../docs/usando-com-gemini-canvas.md`](../docs/usando-com-gemini-canvas.md).

## Google Antigravity (IDE agêntica — caminho completo)

Prefere um **programa visual** parecido com o Claude Code, que constrói sistema de
verdade? O [Google Antigravity](https://antigravity.google) lê **sozinho** o
[`../AGENTS.md`](../AGENTS.md) da raiz (os mesmos padrões do `CLAUDE.md`), então não
precisa colar nada. A pasta [`antigravity/`](antigravity/README.md) traz um **prompt
inicial** pronto. Guia completo (instalar → clonar → desenvolver) em
[`../docs/usando-com-antigravity.md`](../docs/usando-com-antigravity.md).

## Monorepo (pnpm + Turborepo — MVP rápido completo)

O **Caminho E** mantém a stack padrão (Next.js + NestJS + Prisma) num **único repo**
com **pnpm workspaces + Turborepo + Turbopack** (dev), e um pacote `@pronix/schemas`
compartilhando Zod entre front e back. A pasta [`monorepo/`](monorepo/README.md)
traz `package.json` raiz, `pnpm-workspace.yaml`, `turbo.json`, `apps/web` + `apps/api`,
`packages/schemas` + `packages/tsconfig`, e um `CLAUDE.md`/`AGENTS.md` próprios (com
paths `apps/web/...` e `apps/api/...`). Guia completo em
[`../docs/usando-com-monorepo.md`](../docs/usando-com-monorepo.md).

> ⚠️ Windows: ative o **Modo de Desenvolvedor** antes de `pnpm install` (symlinks).

## Como começar

A forma mais rápida de criar o esqueleto e depois aplicar estes arquivos está no
passo a passo da landing page (`../index.html`, seção **"Iniciando um projeto"**)
e em [`../docs/arquitetura-e-estrutura.md`](../docs/arquitetura-e-estrutura.md).

Resumo:

```bash
# Frontend
npx create-next-app@latest meu-app --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
# depois: copie os arquivos de templates/frontend/ por cima

# Backend
npm i -g @nestjs/cli && nest new meu-api
# depois: copie os arquivos de templates/backend/ por cima e configure o Prisma
```
