# 📦 Usando com Monorepo (Next + NestJS + pnpm + Turborepo)

> **Para quem é este documento:** pessoas da Pronix que querem **acelerar a
> criação de um MVP completo** colocando o front (Next.js) e o back (NestJS) no
> mesmo repositório, com pacotes compartilhados — **e** para o Claude Code /
> Antigravity, que devem seguir esta estrutura quando o projeto for um monorepo.

> **Resumo de uma linha:** o monorepo é um **acelerador** para MVPs — você
> aproveita Zod schemas e configs de TS em um único `pnpm install` e `pnpm dev`.
> A stack continua a mesma da Pronix (Next + NestJS + Prisma); o que muda é a
> **organização**.

> ⚠️ **Não é para todo mundo.** Se você não sabe o que significam `apps/` e
> `packages/`, comece pelo [**Caminho A · Claude Code**](../index.html#git). Ele
> é mais simples e segue o mesmo padrão da empresa.

---

## Índice

1. [Onde o monorepo entra entre os caminhos](#1-onde-o-monorepo-entra-entre-os-caminhos)
2. [O que muda em relação ao Caminho A](#2-o-que-muda-em-relação-ao-caminho-a)
3. [Estrutura recomendada](#3-estrutura-recomendada)
4. [Passo a passo do zero](#4-passo-a-passo-do-zero)
5. [Comandos do dia a dia](#5-comandos-do-dia-a-dia)
6. [Pacotes compartilhados (o que vale e o que não vale)](#6-pacotes-compartilhados-o-que-vale-e-o-que-não-vale)
7. [Segurança, dados e libs — segue tudo igual](#7-segurança-dados-e-libs--segue-tudo-igual)
8. [Como Claude Code e Antigravity se encaixam](#8-como-claude-code-e-antigravity-se-encaixam)
9. [Migração para o hub (importante)](#9-migração-para-o-hub-importante)
10. [Atenção: Windows + pnpm](#10-atenção-windows--pnpm)
11. [Checklist](#11-checklist)

---

## 1. Onde o monorepo entra entre os caminhos

O Caminho E **não substitui** o Caminho A — é uma **alternativa completa** para
quem quer ir mais rápido e tem confiança técnica (ou um bom agente de IA
ajudando).

| | **Caminho A · Claude Code** | **Caminho E · Monorepo** | **Caminho D · Antigravity** |
| --- | --- | --- | --- |
| Estrutura | 2 projetos separados | **1 repo único** (apps + packages) | 2 projetos separados (ou monorepo) |
| Stack | Next + NestJS | **Mesma:** Next + NestJS | Next + NestJS |
| Gerenciador | npm | **pnpm workspaces + Turborepo** | npm ou pnpm |
| Bundler do front (dev) | webpack | **Turbopack** | webpack ou Turbopack |
| Validação compartilhada | ❌ Duplicada | ✅ **`@pronix/schemas` (Zod)** | ❌ Duplicada |
| Peso conceitual | Baixo | **Médio-alto** | Médio |
| Integra ao hub | ✅ Direto | ✅ Após "dividir" (seção 9) | ✅ Direto |

**Vá de Caminho E se:** o MVP vai ter front **e** back e você quer reutilizar
Zod entre os dois, com setup mais rápido (`pnpm install` instala tudo).

---

## 2. O que muda em relação ao Caminho A

**Continua igual:**

- Stack: **Next.js 15 (App Router) + NestJS 11 + Prisma + PostgreSQL**.
- Padrões: tudo de [`arquitetura-e-estrutura.md`](arquitetura-e-estrutura.md),
  [`seguranca-de-dados.md`](seguranca-de-dados.md),
  [`estilizacao-e-design-system.md`](estilizacao-e-design-system.md) e
  [`bibliotecas-e-tecnologias.md`](bibliotecas-e-tecnologias.md).
- Idioma pt-BR, dados canônicos do
  [`pacote-dados-padrao/`](../pacote-dados-padrao/README.md).

**Muda:**

- **Estrutura:** `apps/web/...` e `apps/api/...` no lugar de dois repos.
- **Comandos:** rodar tudo da raiz com `pnpm dev` (Turborepo) em vez de dois
  terminais com `npm run dev`.
- **Imports compartilhados:** `import { mentoradoSchema } from "@pronix/schemas"`.
- **Bundler do dev:** Turbopack (`next dev --turbopack`) — bem mais rápido no
  hot-reload do que webpack.

---

## 3. Estrutura recomendada

```
meu-mvp/
├── package.json                       # scripts orquestrados via turbo
├── pnpm-workspace.yaml                # apps/* e packages/*
├── turbo.json                         # pipeline com cache
├── .nvmrc                             # 20
├── .gitignore                         # node_modules, .next, .turbo, dist, .env
├── .npmrc                             # sem shamefully-hoist
├── CLAUDE.md                          # padrões da Pronix dentro do monorepo
├── AGENTS.md                          # espelho cross-tool
├── apps/
│   ├── web/                           # Next.js 15 + Turbopack (dev)
│   │   ├── package.json               # @pronix/web
│   │   ├── next.config.ts             # transpilePackages: ["@pronix/schemas"]
│   │   ├── tsconfig.json              # estende @pronix/tsconfig/nextjs.json
│   │   └── src/                       # mesmo page pattern de arquitetura-e-estrutura.md
│   └── api/                           # NestJS 11 + Prisma
│       ├── package.json               # @pronix/api; postinstall: prisma generate
│       ├── nest-cli.json
│       ├── tsconfig.json              # estende @pronix/tsconfig/nest.json
│       ├── prisma/schema.prisma       # 🔑 schema vive aqui
│       └── src/                       # mesmo module convention de arquitetura-e-estrutura.md
└── packages/
    ├── schemas/                       # @pronix/schemas — Zod compartilhado
    │   └── src/index.ts               # ex.: userSchema, mentoradoSchema, produtoSchema
    └── tsconfig/                      # @pronix/tsconfig — base.json, nextjs.json, nest.json
```

**Decisões importantes:**

- **Schema do Prisma fica em `apps/api/prisma/`**, não em um `packages/db/`.
  Razão: o CLI do Prisma é previsível assim, e o `postinstall: prisma generate`
  vive no `apps/api/package.json`.
- **Sem `packages/ui`** no MVP. O **shadcn** segue a filosofia "copia, não
  importa" — componentes ficam em `apps/web/src/components/ui/`. Só extraia
  para um pacote quando aparecer um segundo app web.
- **Pacotes compartilhados são "source-first"** (`main: ./src/index.ts`, sem
  build step). O TypeScript resolve direto pela `paths` da config raiz.

---

## 4. Passo a passo do zero

> Antes: instale **Node 20** e o **Git** (passos 1 e 2 do Caminho A na
> [landing page](../index.html)). No **Windows**, ative o **Modo de
> Desenvolvedor** (seção 10).

1. **Instale o pnpm** (uma vez):
   ```bash
   npm install -g pnpm@9
   pnpm --version
   ```

2. **Clone o projeto-padrao** (se ainda não tem):
   ```bash
   gh repo clone VDVTech/projeto-padrao
   ```

3. **Copie a pasta `templates/monorepo/`** para uma pasta nova:

   **Windows (PowerShell):**
   ```powershell
   Copy-Item -Recurse projeto-padrao/templates/monorepo $HOME/meu-mvp
   cd $HOME/meu-mvp
   ```

   **macOS / Linux:**
   ```bash
   cp -r projeto-padrao/templates/monorepo ~/meu-mvp
   cd ~/meu-mvp
   ```

4. **Renomeie `gitignore` para `.gitignore`** e inicialize o Git:
   ```bash
   mv gitignore .gitignore     # Windows: Rename-Item gitignore .gitignore
   git init
   ```

5. **Instale as dependências** (sobe `apps/web`, `apps/api` e os `packages/*`):
   ```bash
   pnpm install
   ```

6. **Suba o banco** (PostgreSQL local ou Docker), crie `apps/api/.env` com
   `DATABASE_URL=...` e rode a 1ª migração:
   ```bash
   pnpm --filter @pronix/api prisma migrate dev --name init
   ```

7. **Rode tudo** (Turborepo sobe os dois em paralelo):
   ```bash
   pnpm dev
   ```
   - Web em <http://localhost:3000> (com Turbopack no hot-reload).
   - API em <http://localhost:3333>.

> **Próximo passo natural:** abra o Claude Code ou o Antigravity nessa pasta e
> peça _"leia o `CLAUDE.md` e os documentos do projeto-padrao e construa a
> primeira feature"_. O agente já está alinhado.

---

## 5. Comandos do dia a dia

**Da raiz (orquestrados pelo Turborepo):**

```bash
pnpm dev          # sobe web + api em paralelo
pnpm build        # build de tudo, com cache (rode 2x e veja "FULL TURBO")
pnpm lint         # lint em tudo
pnpm typecheck    # checagem de tipos em tudo
pnpm test         # testes em tudo
```

**Pontuais com `--filter`:**

```bash
pnpm --filter @pronix/web add <lib>                # instala lib só no web
pnpm --filter @pronix/api add <lib>                # idem no api
pnpm --filter @pronix/api prisma migrate dev       # 🔑 SEMPRE filtre o Prisma
pnpm --filter @pronix/api prisma studio
pnpm --filter @pronix/web dev                      # roda só o web (sem o api)
```

> ⚠️ **NUNCA** rode `prisma migrate` sem `--filter @pronix/api` — o cwd errado
> faz o Prisma criar arquivos no lugar errado.

---

## 6. Pacotes compartilhados (o que vale e o que não vale)

**Use no MVP (2 pacotes):**

- **`@pronix/schemas` — esta é a *killer feature*.** Zod schemas dos shapes
  canônicos (Users, Mentorados, Produtos…) usados pelos dois lados:
  ```ts
  // apps/web/src/app/(app)/mentorados/_components/form.tsx
  import { mentoradoCreateInputSchema } from "@pronix/schemas";
  const form = useForm({ resolver: zodResolver(mentoradoCreateInputSchema) });
  ```
  ```ts
  // apps/api/src/mentorados/dto/create.dto.ts
  import { mentoradoCreateInputSchema } from "@pronix/schemas";
  // valide com ZodValidationPipe no controller
  ```
  Mesmo schema, dos dois lados. Sem duplicação, sem drift.

- **`@pronix/tsconfig`** — `base.json`, `nextjs.json`, `nest.json`. Garante
  que `apps/web` e `apps/api` tenham as mesmas opções de TS críticas
  (`strict`, `noUncheckedIndexedAccess`, etc.).

**Adicione depois (se precisar):**

- **`@pronix/ui`** — só quando aparecer um **segundo** app web (ex.: um
  admin separado). Antes disso, não vale a complexidade do Tailwind v4
  `@source` para puxar componentes de fora.
- **`@pronix/eslint-config`** — quando houver divergência real de regras
  entre os apps. No MVP, deixe cada app com seu `eslint.config.mjs`.
- **`@pronix/db`** — só se mais de um app precisar do client Prisma.

---

## 7. Segurança, dados e libs — segue tudo igual

O monorepo **não afrouxa nada** dos padrões. Continua valendo, sem exceção:

- [`seguranca-de-dados.md`](seguranca-de-dados.md): guard de auth global em
  `apps/api`, `@Public()` explícito, JWT em cookie no front, Zod no servidor,
  bcrypt para senha, AES-256-GCM para tokens, CORS allowlist, rate limit,
  logs sem segredo. **Tudo igual.**
- [`arquitetura-e-estrutura.md`](arquitetura-e-estrutura.md): page pattern
  (`page.tsx` fino + `actions.ts` + `_components/`), Server Component default,
  cliente de API via `api.*`, controller→service→repository no back, Prisma só
  no repository. **Tudo igual** — só os paths começam por `apps/web/` ou
  `apps/api/`.
- [`pacote-dados-padrao/`](../pacote-dados-padrao/README.md): use os nomes
  canônicos em `@pronix/schemas` e no `apps/api/prisma/schema.prisma`. Para
  popular com dados reais, a rota autenticada continua sendo a forma — chave
  com a Tecnologia.
- [`bibliotecas-e-tecnologias.md`](bibliotecas-e-tecnologias.md) e
  [`estilizacao-e-design-system.md`](estilizacao-e-design-system.md): valem
  iguais. Tokens semânticos, dark mode, shadcn em `apps/web/src/components/ui/`,
  ícones lucide, feedback com `sonner`.

---

## 8. Como Claude Code e Antigravity se encaixam

A estrutura do projeto muda; o agente continua sendo o mesmo.

- O **Claude Code** lê o
  [`CLAUDE.md`](../templates/monorepo/CLAUDE.md) do template (que já vem com
  paths `apps/web/...` e `apps/api/...`). Ele segue os mesmos padrões da Pronix.
- O **Antigravity** lê o
  [`AGENTS.md`](../templates/monorepo/AGENTS.md) do template (mesmas regras).
- Os dois conseguem usar `pnpm --filter` e o Turborepo sem problema. Quando
  pedir para criar uma feature, eles colocam o front em `apps/web/` e o back em
  `apps/api/`, importam Zod de `@pronix/schemas`, e rodam Prisma via filter.

---

## 9. Migração para o hub (importante)

O **hub** da Pronix é composto por **dois repos separados**
(`VDVProjetoCentralizador` e `vdvsistema`) — **não** é um monorepo. Quando o
MVP "vingar", você precisa "dividir" o monorepo nesses dois destinos.

A boa notícia: como você seguiu nomes canônicos (`@pronix/schemas` casa com
[`pacote-dados-padrao/dicionario-de-dados.md`](../pacote-dados-padrao/dicionario-de-dados.md))
e a stack é a mesma do hub, o trabalho é mecânico.

**Princípio:** o monorepo é **andaime**, não destino.

### Mapeamento físico

| Origem (monorepo) | Destino (hub) | Observação |
| --- | --- | --- |
| `apps/web/` | `VDVProjetoCentralizador` | Conteúdo migra direto (ou para um fork/pasta acordada). |
| `apps/api/` | `vdvsistema` | Idem. |
| `packages/schemas/` | **Copiado** para ambos | Vira `src/schemas-canonicos/` em cada repo (sem monorepo no hub). |
| `packages/tsconfig/` | Descartado | Cada repo do hub já tem seu tsconfig. |
| `turbo.json`, `pnpm-workspace.yaml`, raiz | Descartado | — |

### Passo a passo

1. **Preserve o histórico** com `git subtree split`:
   ```bash
   # extrai apps/web em uma branch dedicada (com histórico)
   git subtree split --prefix=apps/web -b web-only
   git subtree split --prefix=apps/api -b api-only
   ```
2. **Faça push** de `web-only` para o destino do front (combinado com a
   Tecnologia) e de `api-only` para o destino do back.
3. **Copie `packages/schemas/src/`** para `src/schemas-canonicos/` em cada um
   dos dois repos (ou publique como pacote npm interno se preferir).
4. **Refactor de imports** (search-replace simples):
   ```
   from "@pronix/schemas"  →  from "@/schemas-canonicos"
   ```
5. **Limpe** `package.json` dos dois apps: tire as entradas `workspace:*` e
   ajuste para as versões reais. Remova `transpilePackages: ["@pronix/schemas"]`
   do `next.config.ts` do front.
6. **Sincronize** `.env`, rode `prisma migrate deploy` na nova casa da API e
   smoke-test.

> Esse processo é análogo ao
> [`pacote-dados-padrao/migracao-para-o-hub.md`](../pacote-dados-padrao/migracao-para-o-hub.md):
> mesma filosofia (nomes canônicos = migração barata).

---

## 10. Atenção: Windows + pnpm

O pnpm usa **symlinks** para conectar os workspaces. No Windows, é preciso
permissão extra para criar symlinks:

- Ative o **Modo de Desenvolvedor**: **Configurações → Privacidade e segurança
  → Para desenvolvedores → "Modo de desenvolvedor"**.
- Se aparecer erro com a palavra **"symbolic link"** durante `pnpm install`, é
  isso.
- Alternativa: rodar o PowerShell como administrador.
- ⚠️ **Não** habilite `shamefully-hoist=true` no `.npmrc` — quebra a
  previsibilidade dos workspaces.

Pegadinhas conhecidas:

- **`nest start --watch`** às vezes "perde" watchers em pnpm. Se acontecer,
  rode `nodemon` ou `tsc-watch` como fallback.
- **`pnpm-lock.yaml`** é grande e gera conflitos em PR. Em conflito, **delete o
  arquivo, rode `pnpm install` de novo** e commite o novo lock — é mais seguro
  que tentar resolver manualmente.

---

## 11. Checklist

- [ ] Node 20 + Git + pnpm 9 instalados.
- [ ] (Windows) Modo de Desenvolvedor ativado.
- [ ] `templates/monorepo/` copiado para uma pasta nova; `gitignore` renomeado
      para `.gitignore`.
- [ ] `pnpm install` rodou sem erro.
- [ ] `apps/api/.env` configurado; `prisma migrate dev` rodou (via `--filter`).
- [ ] `pnpm dev` sobe web em `:3000` (Turbopack) e api em `:3333`.
- [ ] Importou `@pronix/schemas` no front E no back — sem duplicar Zod.
- [ ] CLAUDE.md / AGENTS.md do monorepo conferidos.
- [ ] Plano de migração para o hub anotado quando a ideia "vingar".

---

### Para o Claude Code

Você está num monorepo Pronix (Caminho E). **Leia o `CLAUDE.md` da raiz do
monorepo e os documentos da pasta `docs/` do `projeto-padrao` e siga aqueles
padrões à risca.** Lembretes:

- Front em `apps/web/` (Next + Turbopack); back em `apps/api/` (Nest + Prisma).
- Use **`@pronix/schemas`** (Zod) nos dois lados — não duplique schemas.
- Prisma SEMPRE via `pnpm --filter @pronix/api ...`.
- Comandos da **raiz** com `pnpm dev`/`pnpm build`/etc.
- Em conflito entre rápido e seguro/correto, escolha seguro e avise.
