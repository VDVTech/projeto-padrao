# 🔐 Segurança de Dados — Boas Práticas

> **Para quem é este documento:** desenvolvedores construindo um MVP a partir
> deste repositório **e** para o Claude Code, que deve tratar estas regras como
> obrigatórias ao gerar ou revisar código. Os padrões abaixo são os mesmos
> adotados no hub Pronix (`vdvsistema` / `VDVProjetoCentralizador`).

> **Regra de ouro:** _seguro por padrão_. Tudo é negado/protegido até que se
> abra explicitamente. Nunca o contrário.

---

## Índice

1. [Segredos e variáveis de ambiente](#1-segredos-e-variáveis-de-ambiente)
2. [Autenticação (JWT)](#2-autenticação-jwt)
3. [Autorização (RBAC / permissões)](#3-autorização-rbac--permissões)
4. [Senhas e dados sensíveis](#4-senhas-e-dados-sensíveis)
5. [Validação e sanitização de entrada](#5-validação-e-sanitização-de-entrada)
6. [CORS, proxy e exposição de API](#6-cors-proxy-e-exposição-de-api)
7. [Rate limiting](#7-rate-limiting)
8. [Logs e observabilidade](#8-logs-e-observabilidade)
9. [Dependências e atualizações](#9-dependências-e-atualizações)
10. [Checklist final](#10-checklist-de-segurança)

---

## 1. Segredos e variáveis de ambiente

**Regras inegociáveis:**

- ✅ Todo segredo (senha de banco, chave JWT, chave de criptografia, token de
  API de terceiros) vive **apenas** no `.env`, **nunca** no código.
- ✅ O `.env` está no `.gitignore`. Confirme antes do primeiro commit:
  `git check-ignore .env` deve retornar `.env`.
- ✅ Versione apenas um `.env.example` com **placeholders** — jamais valores
  reais. _Um `.example` com segredo de verdade é um vazamento._
- ✅ Gere segredos fortes e únicos por ambiente:
  ```bash
  openssl rand -hex 32      # JWT secrets, ENCRYPTION_KEY (32 bytes)
  openssl rand -base64 32   # NEXT_SERVER_ACTIONS_ENCRYPTION_KEY
  ```
- ❌ Nunca reaproveite o mesmo segredo entre dev, staging e produção.
- ❌ Nunca logue o conteúdo de variáveis de ambiente.

**Valide o ambiente no boot.** No frontend, use um schema Zod que falha cedo se
faltar variável (veja `src/lib/env.ts` / `env.server.ts`):

```ts
// src/lib/env.ts — valida NEXT_PUBLIC_* no carregamento do módulo
const schema = z.object({
  NEXT_PUBLIC_API_BASE_URL: z.string().url(),
  NEXT_PUBLIC_WS_ENABLED: z.enum(["0", "1"]).default("0"),
});
export const env = schema.parse({ /* ...process.env */ });
```

```ts
// src/lib/env.server.ts — segredos do servidor (com "server-only")
import "server-only"; // garante que nunca vá para o bundle do cliente
```

> ⚠️ **Next.js:** variáveis `NEXT_PUBLIC_*` são embutidas no bundle do navegador
> em tempo de build — **qualquer pessoa consegue lê-las**. Nunca coloque segredo
> em `NEXT_PUBLIC_*`. Segredo é variável **sem** esse prefixo, lida só no
> servidor. Em Docker, passe `NEXT_PUBLIC_*` como `--build-arg` e segredos de
> runtime como secret/secret-mount, não como `ENV`.

---

## 2. Autenticação (JWT)

O padrão do hub: **guard global** que exige JWT válido em **todos** os
endpoints, com opt-out explícito.

### Backend (NestJS)

```ts
// app.module.ts — protege tudo por padrão
providers: [{ provide: APP_GUARD, useClass: JwtAccessGuard }];
```

```ts
// public.decorator.ts — único jeito de liberar uma rota
export const Public = () => SetMetadata("isPublic", true);

// uso: só no que REALMENTE é público (login, health, webhooks com assinatura)
@Public()
@Post("login")
login(@Body() dto: LoginDto) { ... }
```

**Padrões de token:**

- Access token curto (`JWT_ACCESS_TTL=15m`) + refresh token longo
  (`JWT_REFRESH_TTL=30d`), com **segredos diferentes** para cada um.
- O contexto do usuário (role, departamento, posição) é resolvido uma vez e
  cacheado no Redis (`jwt:user:<id>`, TTL 15 min) para não bater no banco a cada
  request. **Ao alterar role/permissões de um usuário, invalide essa chave** —
  senão o RBAC fica desatualizado por até 15 min.
- Bloqueie roles ainda não liberadas **no guard**, antes de chegar no handler.

### Frontend (Next.js)

- O JWT fica em **cookie**, não em `localStorage` (reduz superfície de XSS).
- O navegador **nunca** chama o backend direto: passa por um proxy interno
  (`/api/proxy`) que injeta o token e evita CORS. Veja `src/lib/api.ts`.
- Em `401`, o cliente tenta `refresh` uma vez e, se falhar, redireciona para
  `/login`. Não reinvente esse fluxo com `fetch` cru.
- O `middleware.ts` valida o token em toda requisição de página e redireciona
  para login quando ausente/expirado.

---

## 3. Autorização (RBAC / permissões)

Autenticado **≠** autorizado. Sempre cheque permissão **no backend** — o guard
de UI é só conveniência visual, nunca a fonte de verdade.

**Duas camadas no hub:**

1. **Rota** — um mapa central (`route-permissions.ts` no front; guards no back)
   liga cada rota a `{ resource, permission }`. Toda rota protegida nova precisa
   de entrada aqui — não basta esconder o botão.
2. **UI** — componentes como `<PermissionGuard resource="x" permission="view">`
   apenas escondem elementos para quem não pode vê-los.

```tsx
// Esconde o botão de quem não pode editar (UX) ...
<PermissionGuard resource="team" permission="edit">
  <EditButton />
</PermissionGuard>
```

```ts
// ... mas a checagem que IMPORTA é no backend, no endpoint de edição.
```

- Princípio do menor privilégio: dê só o necessário para a função.
- Escopo de dados (`ALL` / `DEPARTMENT` / `SELF`): garanta que o usuário só
  leia/edite o que lhe pertence. Filtre por `userId`/`departmentId` na query, não
  no cliente.

---

## 4. Senhas e dados sensíveis

**Senhas:**

- ✅ Hash com **bcrypt**, custo configurável (`BCRYPT_ROUNDS=12`).
- ✅ Compare com `bcrypt.compare()` (timing-safe). Nunca compare hash com `===`.
- ❌ Nunca armazene senha em texto puro, nem a logue, nem a devolva em respostas.
- ✅ Mensagem de erro de login **genérica** ("credenciais inválidas") — não
  revele se o e-mail existe.

**Tokens de terceiros e dados sensíveis em repouso** (OAuth do Google, Mercado
Livre, Conta Azul, etc.): cifre **antes** de gravar no banco com **AES-256-GCM**
(autenticado), guardando `iv:authTag:cifrado`:

```ts
// padrão do hub (src/common/encryption.service.ts)
const iv = crypto.randomBytes(16);
const cipher = crypto.createCipheriv("aes-256-gcm", key, iv); // key = ENCRYPTION_KEY (32 bytes)
const enc = cipher.update(text, "utf8", "hex") + cipher.final("hex");
const tag = cipher.getAuthTag();
return `${iv.toString("hex")}:${tag.toString("hex")}:${enc}`;
```

- ✅ A `ENCRYPTION_KEY` mora no `.env`, nunca no código.
- ✅ Use **2FA/OTP** (`otplib`) para contas administrativas quando fizer sentido.
- ✅ **2FA/OTP** e segredos de OTP também são dados sensíveis: cifre-os.

---

## 5. Validação e sanitização de entrada

**Nunca confie em dado vindo do cliente.** Valide **toda** entrada no servidor.

### Backend (NestJS)

```ts
// main.ts — ValidationPipe global
app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true, // remove campos não declarados no DTO
    transform: true, // converte tipos (string→number, etc.)
    transformOptions: { enableImplicitConversion: true },
  })
);
```

- Use **Zod** (`nestjs-zod` + `ZodValidationPipe`) com schemas colocados em
  `dto/*.dto.ts`. Padronize em **um** stack de validação por projeto — não
  misture três.
- `whitelist: true` evita _mass assignment_ (cliente injetando campos como
  `isAdmin: true`).

### Frontend (Next.js)

- Valide respostas da API com Zod antes de usar (`schema.parse(resposta)`).
  Trate `unknown` como hostil até validar.
- Em formulários, `react-hook-form` + `zodResolver` — o mesmo schema valida no
  cliente (UX) e deve ser revalidado no servidor (segurança).

### Sempre

- **SQL/NoSQL injection:** use o ORM (Prisma) com queries parametrizadas. Nunca
  concatene input em SQL cru. Se precisar de `$queryRaw`, use a forma com
  placeholders.
- **XSS:** o React já escapa por padrão. Evite `dangerouslySetInnerHTML`; se for
  inevitável, sanitize o HTML antes.
- **Upload de arquivos:** valide tipo e tamanho; gere nome aleatório; sirva de um
  storage dedicado (ex.: MinIO/S3), não da raiz da aplicação.

---

## 6. CORS, proxy e exposição de API

```ts
// main.ts — allowlist explícita; "*" só em dev
const knownOrigins = ["https://seudominio.com.br"];
const envOrigins = (process.env.CORS_ORIGIN ?? "").split(",").map(s => s.trim()).filter(Boolean);
app.enableCors({ origin: [...knownOrigins, ...envOrigins], credentials: true });
```

- ✅ Em produção, **liste** as origens permitidas. `*` com `credentials: true`
  é proibido pelo browser e perigoso — use só em dev local.
- ✅ No frontend, exponha o backend via **proxy** (`/api/proxy`) em vez de bater
  direto do navegador: o token não trafega em código cliente e some o CORS.
- ✅ Endpoints de cron/integração que não têm usuário: proteja com **API key**
  em header próprio + comparação _timing-safe_, e mantenha `@Public()` só neles.
- ✅ Sirva tudo sobre **HTTPS** em produção; cookies de auth com `Secure`,
  `HttpOnly` e `SameSite` apropriado.
- 💡 Considere **helmet** (`@nestjs/helmet`) para headers de segurança
  (`X-Frame-Options`, `Content-Security-Policy`, etc.) — recomendado ao ir para
  produção.

---

## 7. Rate limiting

- Use `@nestjs/throttler` para limitar requisições por IP/usuário, especialmente
  em **login**, **endpoints de IA/custosos** e **APIs públicas**.

```ts
@Throttle({ default: { limit: 10, ttl: 60_000 } }) // 10 req/min
@Post("login")
login() { ... }
```

- Aplique limites mais agressivos em rotas de autenticação para frear
  brute-force.

---

## 8. Logs e observabilidade

- ✅ Use logger estruturado (`pino`/`nestjs-pino` no back; `devLog` no front) —
  **nunca** `console.log` espalhado em produção.
- ✅ **Redija** dados sensíveis nos logs. O hub redige automaticamente:
  ```ts
  redact: {
    paths: ['req.headers.authorization', 'req.headers.cookie', 'res.headers["set-cookie"]'],
    censor: "[REDACTED]",
  }
  ```
- ❌ Nunca logue: senhas, tokens, JWTs, cookies, corpos com dados pessoais,
  números de cartão/documento.
- ✅ Erros sempre aparecem (não engula exceção em silêncio), mas sem vazar
  _stack trace_ nem detalhe interno para o cliente final — devolva mensagem
  genérica e logue o detalhe no servidor.
- ✅ Logue eventos de segurança (login falho, acesso negado) para auditoria.

---

## 9. Dependências e atualizações

- ✅ Rode `npm audit` periodicamente e antes de subir para produção.
- ✅ Fixe versões via `package-lock.json` (commitado).
- ✅ Prefira bibliotecas mantidas e populares (veja
  [`bibliotecas-e-tecnologias.md`](./bibliotecas-e-tecnologias.md)) — menos
  superfície de _supply chain_.
- ❌ Não instale pacote aleatório só para resolver algo trivial.

---

## 10. Checklist de segurança

Antes de considerar um MVP "pronto":

- [ ] `.env` está no `.gitignore` e **não** foi commitado (`git log -- .env` vazio).
- [ ] `.env.example` só tem placeholders.
- [ ] Segredos fortes, únicos por ambiente, gerados com `openssl`.
- [ ] Nenhum segredo em variável `NEXT_PUBLIC_*`.
- [ ] Guard de auth global ativo; rotas públicas marcadas com `@Public()` de propósito.
- [ ] Autorização checada **no backend**, não só na UI.
- [ ] Senhas com bcrypt; comparação timing-safe; erro de login genérico.
- [ ] Tokens de terceiros cifrados em repouso (AES-256-GCM).
- [ ] Toda entrada validada no servidor (Zod/class-validator, `whitelist`).
- [ ] Queries via ORM parametrizado (sem SQL concatenado).
- [ ] CORS com allowlist em produção; HTTPS; cookies `HttpOnly`/`Secure`.
- [ ] Rate limit em login e endpoints custosos.
- [ ] Logs sem segredos (redaction ativa).
- [ ] `npm audit` sem vulnerabilidades críticas/altas pendentes.

---

### Para o Claude Code

Ao gerar ou revisar código neste projeto, **aplique este documento como
restrição rígida**. Em caso de conflito entre "fazer rápido" e "fazer seguro",
escolha seguro e avise o desenvolvedor. Nunca escreva segredo hardcoded, nunca
desabilite validação para "passar o build", e sempre cheque autorização no
servidor.
