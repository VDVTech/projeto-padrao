# 📚 Bibliotecas e Tecnologias Recomendadas

> Stack de referência baseado no que o hub Pronix usa hoje
> (`VDVProjetoCentralizador` no frontend, `vdvsistema` no backend).
>
> **Filosofia para MVP:** comece com o **núcleo essencial** (marcado com ⭐) e
> adicione o resto **quando a necessidade aparecer**. A estrutura é a mesma do
> hub, então crescer depois é barato — e trazer o MVP para dentro do hub também.

---

## Visão geral do stack

| Camada        | Tecnologia                                  |
| ------------- | ------------------------------------------- |
| Frontend      | Next.js 15 (App Router) + React 19 + TypeScript |
| Estilo        | Tailwind CSS v4 + shadcn/ui                 |
| Backend       | NestJS 11 + TypeScript                      |
| Banco         | PostgreSQL + Prisma (ORM)                   |
| Validação     | Zod (front e back)                          |
| Auth          | JWT (access + refresh)                      |
| Runtime       | Node.js 20 LTS                              |
| Deploy        | Docker (multi-stage)                        |

**Idioma do código:** comentários, logs e identificadores de domínio em
**pt-BR**, para casar com o hub.

---

## Frontend (Next.js)

### ⭐ Núcleo essencial (todo MVP)

| Biblioteca                    | Para quê                                              |
| ----------------------------- | ----------------------------------------------------- |
| `next` (15)                   | Framework (App Router, Server Components, RSC)        |
| `react` / `react-dom` (19)    | UI                                                    |
| `typescript`                  | Tipagem estática (modo `strict`)                      |
| `tailwindcss` (v4)            | Estilização utilitária                                |
| `shadcn/ui` (via CLI)         | Componentes acessíveis (Radix + Tailwind), você é dono do código |
| `@radix-ui/*`                 | Primitivos acessíveis (vêm com os componentes shadcn) |
| `class-variance-authority`    | Variantes de componente (`buttonVariants`, etc.)      |
| `clsx` + `tailwind-merge`     | Helper `cn()` para combinar classes                   |
| `lucide-react`                | Ícones (padrão do shadcn)                             |
| `zod`                         | Validação de schemas e respostas de API               |
| `react-hook-form` + `@hookform/resolvers` | Formulários performáticos + Zod          |
| `sonner`                      | Toasts (feedback ao usuário) — **nunca** `alert()`    |
| `next-themes`                 | Dark mode por classe                                  |

### Estado e dados

| Biblioteca               | Para quê                                                   |
| ------------------------ | ---------------------------------------------------------- |
| `@tanstack/react-query`  | Cache de dados de servidor no cliente (queries/mutations)  |
| `zustand`                | Estado global no cliente (leve; com `persist` p/ localStorage) |

> **Quando usar o quê:** dados que vêm do backend → React Query (ou Server
> Components + Server Actions). Estado puramente de UI/cliente (tema, filtros,
> permissões carregadas no login) → Zustand. Form local → react-hook-form.

### Adicione quando precisar

| Necessidade                | Biblioteca                                              |
| -------------------------- | ------------------------------------------------------- |
| Gráficos                   | `recharts` (simples) ou `echarts`/`@mui/x-charts` (avançado) |
| Datas                      | `date-fns`                                              |
| Drag & drop                | `@dnd-kit/*`                                            |
| Realtime                   | `socket.io-client`                                      |
| Markdown                   | `react-markdown` + `remark-gfm`                         |
| Animação                   | `motion` (Framer Motion)                                |
| Planilhas (import/export)  | `xlsx`                                                  |
| Crop de imagem             | `react-easy-crop`                                       |
| Onboarding/tour            | `nextstepjs`                                            |

### Testes (frontend)

`vitest` + `@testing-library/react` + `jsdom`. Veja
[`arquitetura-e-estrutura.md`](./arquitetura-e-estrutura.md) para o padrão de teste.

---

## Backend (NestJS)

### ⭐ Núcleo essencial (todo MVP)

| Biblioteca                       | Para quê                                          |
| -------------------------------- | ------------------------------------------------- |
| `@nestjs/common` / `core`        | Framework modular                                 |
| `@nestjs/platform-express`       | HTTP (Express)                                    |
| `@nestjs/config`                 | Carregamento de `.env` (global)                   |
| `@nestjs/jwt`                    | Emissão/validação de JWT                          |
| `@prisma/client` + `prisma`      | ORM + migrations (PostgreSQL)                     |
| `zod` + `nestjs-zod`             | Validação de DTOs                                 |
| `class-validator` + `class-transformer` | `ValidationPipe` global               |
| `bcrypt`                         | Hash de senha                                     |
| `@nestjs/swagger`                | Documentação OpenAPI automática                   |

### Segurança / robustez (fortemente recomendado)

| Biblioteca                | Para quê                                                 |
| ------------------------- | -------------------------------------------------------- |
| `@nestjs/throttler`       | Rate limiting                                            |
| `otplib`                  | 2FA / OTP                                                |
| `nestjs-pino` + `pino`    | Logs estruturados com redaction                          |
| `@nestjs/helmet` (opc.)   | Headers de segurança HTTP                                |

### Adicione quando precisar

| Necessidade                  | Biblioteca                                            |
| ---------------------------- | ----------------------------------------------------- |
| Cache / sessões              | `ioredis` (Redis)                                     |
| Filas / jobs assíncronos     | `bullmq` + `@nestjs/bullmq` (+ Bull Board p/ painel)  |
| WebSocket / realtime         | `@nestjs/websockets` + `socket.io` (+ Redis adapter)  |
| Agendamento (cron)           | `@nestjs/schedule`                                    |
| Eventos entre módulos        | `@nestjs/event-emitter`                               |
| Object storage (arquivos)    | `minio` (ou SDK S3)                                   |
| E-mail                       | `resend`                                              |
| Geração de PDF/DOCX/XLSX     | `pdf-lib`/`pdfkit`, `docxtemplater`, `exceljs`        |
| HTTP client                  | `axios` (`@nestjs/axios`)                             |
| Observabilidade (traces/metrics) | OpenTelemetry + Prometheus + Grafana/Loki/Tempo   |
| Scraping/headless            | `puppeteer`                                           |

> ⚠️ **Não traga Redis, filas, WebSocket e observabilidade no dia 1 de um MVP.**
> Eles existem no hub porque o hub precisa. Adicione só quando houver demanda
> real — a estrutura modular do NestJS deixa isso plug-and-play depois.

### Testes (backend)

`jest` + `@nestjs/testing` (+ `supertest` para e2e). Mocke o `PrismaService` nos
testes de unidade.

---

## Convenções de versão e ambiente

- **Node.js 20 LTS** (casa com `node:20-alpine` nos Dockerfiles).
- **Gerenciador de pacotes:** `npm` (commite o `package-lock.json`).
- **TypeScript:** front em `strict: true`; back segue o `tsconfig` do NestJS
  (não-estrito em alguns pontos — não use `any` para mascarar erro real).
- **Prisma:** schema único em `prisma/schema.prisma`; nunca edite migration à
  mão — gere com `npx prisma migrate dev --name <slug>`.

---

## O que NÃO usar

- ❌ `alert()` / `confirm()` para feedback → use `sonner` (toasts) e modais.
- ❌ `console.log` solto em produção → use `devLog` (front) / `pino` (back).
- ❌ `any` para "fazer compilar" → tipe de verdade ou use `unknown` + validação.
- ❌ Estilo inline `style={{ color: ... }}` para cores → use tokens do tema
  (quebra o dark mode). Veja [`estilizacao-e-design-system.md`](./estilizacao-e-design-system.md).
- ❌ Misturar três libs que fazem a mesma coisa (ex.: três libs de gráfico).
  Escolha uma por necessidade e padronize.

---

### Para o Claude Code

Ao adicionar uma dependência, prefira as listadas aqui. Se precisar de algo
fora da lista, escolha uma biblioteca **mantida e popular**, justifique a
escolha para o desenvolvedor e atualize este documento.
