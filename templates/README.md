# Templates de configuração

Arquivos de configuração prontos para copiar ao iniciar um projeto novo. Eles
refletem as mesmas escolhas do hub VDV (frontend `VDVProjetoCentralizador` e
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

| Arquivo            | Destino no projeto         | Para que serve                                  |
| ------------------ | -------------------------- | ----------------------------------------------- |
| `.env.example`     | `./.env.example`           | Modelo de variáveis de ambiente                 |
| `gitignore`        | `./.gitignore`             | Ignora `node_modules`, `.next`, `.env`, etc.    |
| `tsconfig.json`    | `./tsconfig.json`          | TypeScript estrito + alias `@/*` → `src/*`      |
| `components.json`  | `./components.json`        | Config do shadcn/ui (preset New York, lucide)   |
| `postcss.config.mjs` | `./postcss.config.mjs`   | Plugin do Tailwind v4                            |
| `tailwind.config.ts` | `./tailwind.config.ts`   | `darkMode: "class"`                              |
| `globals.css`      | `./src/app/globals.css`    | Design system: paleta da marca + tokens de tema |
| `utils.ts`         | `./src/lib/utils.ts`       | Helper `cn()`                                    |
| `.prettierrc`      | `./.prettierrc`            | Formatação                                       |

## Backend (NestJS 11 + Prisma + PostgreSQL)

| Arquivo            | Destino no projeto      | Para que serve                                |
| ------------------ | ----------------------- | --------------------------------------------- |
| `.env.example`     | `./.env.example`        | Modelo de variáveis (DB, JWT, criptografia)   |
| `gitignore`        | `./.gitignore`          | Ignora `dist`, `node_modules`, `.env`, etc.   |
| `tsconfig.json`    | `./tsconfig.json`       | Config TS do NestJS                            |
| `.prettierrc`      | `./.prettierrc`         | Formatação (aspas simples, trailing comma)    |
| `eslint.config.mjs`| `./eslint.config.mjs`   | ESLint flat config + Prettier                 |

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
