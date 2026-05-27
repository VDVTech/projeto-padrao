# 🏗️ Arquitetura e Estrutura de Pastas

> Como organizar um projeto novo para que ele cresça bem e possa ser absorvido
> pelo hub Pronix depois. Espelha `VDVProjetoCentralizador` (front) e `vdvsistema`
> (back).

---

## Frontend (Next.js — App Router)

### Estrutura de pastas

```
src/
├── actions/          # Server Actions globais ("use server") — 1 arquivo por domínio
│   └── auth/         # logout.ts, refresh.ts
├── app/
│   ├── (app)/        # Páginas AUTENTICADAS (têm sidebar/header)
│   │   ├── layout.tsx            # requireAuth() + layout
│   │   └── <rota>/
│   │       ├── page.tsx          # Server Component fino (sem lógica de UI)
│   │       ├── actions.ts        # "use server" — chamadas de API desta rota
│   │       └── _components/      # Client Components locais (prefixo _)
│   ├── (public)/     # Páginas PÚBLICAS (login, callbacks OAuth, legal)
│   ├── api/
│   │   └── proxy/[...path]/route.ts   # Proxy que injeta JWT (evita CORS)
│   ├── layout.tsx    # Layout raiz (fontes, metadata)
│   ├── _providers.tsx# Providers de cliente (QueryClient, ThemeProvider)
│   └── globals.css   # Design system (tokens)
├── components/
│   ├── ui/           # shadcn/ui (edite à vontade)
│   ├── layout/       # Sidebar, MainLayout
│   ├── shared/       # PermissionGuard, paginação, etc.
│   └── icons/        # Ícones de marca
├── config/           # route-permissions.ts, etc.
├── hooks/            # Hooks reutilizáveis (use-user, use-permissions, ...)
├── lib/              # api.ts, env.ts, env.server.ts, react-query.ts, utils.ts
├── schemas/          # Schemas Zod (1 arquivo por domínio)
├── store/            # Zustand stores
└── types/            # Tipos TS que não vêm de Zod
```

### Padrão de página (sempre igual)

```
src/app/(app)/<rota>/
├── page.tsx       # Server Component: lê cookies/params, NÃO usa hooks/estado
├── actions.ts     # "use server": todas as chamadas de API desta rota (valida com Zod)
└── _components/   # Client Components ("use client"): toda a interatividade
```

**Regra:** `page.tsx` é Server Component fino. Estado, efeitos e eventos vivem em
`_components/`. Só adicione `"use client"` quando realmente precisar (hook,
estado, evento, API de browser). Server Component é o padrão (mais barato).

### Cliente de API (dual-base)

Use **sempre** o helper `api` de `src/lib/api.ts` — nunca `fetch` cru para o
backend:

- **No navegador** → chama `/api/proxy` (route handler injeta o JWT, sem CORS).
- **No servidor** (RSC/Server Action) → chama `NEXT_PUBLIC_API_BASE_URL` direto,
  lendo o JWT do cookie via `next/headers`.
- Em `401` no navegador, ele tenta `refresh` uma vez antes de mandar para
  `/login`.

```ts
// Server Action típica
"use server";
import { api } from "@/lib/api";
import { revalidateTag } from "next/cache";
import { tarefaSchema } from "@/schemas/tarefa";

export async function getTarefa(id: string) {
  const data = await api.get<unknown>(`/tarefas/${id}`);
  return tarefaSchema.parse(data); // sempre valide com Zod
}

export async function updateTarefa(id: string, body: TarefaInput) {
  await api.put(`/tarefas/${id}`, body);
  revalidateTag("tarefas"); // invalida cache
}
```

### Data fetching e estado

- **Servidor:** Server Components + Server Actions (mutações) + `revalidateTag`.
- **Cliente:** `@tanstack/react-query` para cache de dados de servidor;
  `invalidateQueries` após mutação.
- **Estado de UI global:** Zustand (com `persist` quando precisar sobreviver a
  refresh). Use seletores finos para evitar re-render.
- **Formulários:** `react-hook-form` + `zodResolver`; schema em `src/schemas/`.

### Teste (frontend)

`vitest` + `@testing-library/react` + `jsdom`. Arquivos `*.test.ts(x)` ao lado
do código. Para hooks que usam React Query, envolva num `QueryClientProvider`.

```ts
// vitest.setup.ts
import "@testing-library/jest-dom/vitest";
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";
afterEach(() => { cleanup(); vi.clearAllMocks(); });
```

---

## Backend (NestJS — monolito modular)

### Convenção de módulo

Cada domínio é um módulo com responsabilidades separadas:

```
<modulo>/
├── <modulo>.module.ts       # Declara controller, service, repository
├── <modulo>.controller.ts   # Endpoints HTTP (+ @Public() quando público)
├── <modulo>.service.ts      # Regra de negócio
├── <modulo>.repository.ts   # TODAS as queries Prisma ficam aqui
├── dto/                     # Schemas Zod + tipos inferidos
├── events/                  # (opcional) payloads de EventEmitter2
└── listeners/               # (opcional) efeitos colaterais entre módulos
```

**Camadas:**

- **Controller** recebe a request, valida (DTO/Zod) e chama o service. Não tem
  regra de negócio.
- **Service** tem a regra de negócio. Consome repositories.
- **Repository** isola o Prisma. Controllers e services **não** chamam
  `PrismaService` direto.

> Comunicação entre domínios diferentes: prefira eventos (`@nestjs/event-emitter`)
> a injetar um service de outro domínio.

### Estrutura sugerida

```
src/
├── main.ts            # Bootstrap (prefixo /api, ValidationPipe, CORS, Swagger)
├── app/
│   └── app.module.ts  # Importa todos os módulos (NÃO há auto-discovery)
├── auth/              # JwtAccessGuard (APP_GUARD), @Public(), token.service
├── prisma/            # PrismaService (@Global)
├── common/            # pipes (zod), encryption.service, logger, decorators
└── <dominio>/         # módulos de negócio (agrupe relacionados em pastas)
```

Domínios relacionados ficam juntos numa pasta (ex.: `finance/`, `crm/`,
`operations/`). Adicione submódulos dentro do domínio, não na raiz.

### Bootstrap (main.ts) — o essencial

```ts
const app = await NestFactory.create(AppModule, { bufferLogs: true });
app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
app.enableCors({ origin: [...], credentials: true });
app.setGlobalPrefix("api", { exclude: ["health"] });
// Swagger em /api-docs ; health em /health (público)
await app.listen(process.env.PORT ?? 3333, "0.0.0.0");
```

### Auth: seguro por padrão

- `JwtAccessGuard` registrado como `APP_GUARD` → **todo endpoint exige JWT**.
- Libere o que for público com `@Public()` (login, health, webhooks).
- Veja [`seguranca-de-dados.md`](./seguranca-de-dados.md) para o detalhe.

### Banco (Prisma)

- Schema único em `prisma/schema.prisma`.
- Migrations: `npx prisma migrate dev --name <slug>` (nunca edite SQL à mão).
- `prisma generate` roda no `postinstall`.

### Teste (backend)

`jest` + `@nestjs/testing`. Mocke o `PrismaService` nos testes de unidade:

```ts
const prisma = { tarefas: { findFirst: jest.fn(), update: jest.fn() } };
const moduleRef = await Test.createTestingModule({
  providers: [TarefasService, { provide: PrismaService, useValue: prisma }],
}).compile();
```

---

## Como nasce um projeto novo (resumo)

1. Crie o esqueleto (`create-next-app` / `nest new`) — veja a landing page
   (`../index.html`).
2. Copie os arquivos de [`../templates/`](../templates/README.md).
3. Adote os padrões deste documento desde o primeiro commit.
4. Comece pelo **núcleo essencial** das bibliotecas; adicione o resto sob demanda.
5. Se o MVP "vingar", a estrutura já está alinhada ao hub → integração barata.

---

### Para o Claude Code

Siga estes padrões de estrutura ao criar arquivos. No front: `page.tsx` fino +
`actions.ts` + `_components/`; Server Component por padrão; API só via `api.*`.
No back: controller → service → repository; nada de Prisma no controller; módulo
novo precisa ser importado no `app.module.ts`.
