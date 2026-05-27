# 📦 Pacote de Dados Padrão — v1

Entidades **canônicas de domínio** do hub Pronix (usuário, mentorado, especialista,
CS, closer, produto, valor/contrato, jornada) — descritas como **estrutura** aqui,
e servidas com **dados reais** sob demanda por uma rota autenticada do backend.

O objetivo: se o seu MVP usar estas mesmas estruturas, trazer os dados dele para
dentro do hub depois é quase um `INSERT ... SELECT` — porque nomes de campo,
tipos, enums e IDs são **idênticos** aos do hub.

## ⚠️ Esta pasta guarda só ESTRUTURA — nunca dados reais

Este repositório (`projeto-padrao`) é clonado por muita gente. **Não comite
dados reais aqui.** Os dados reais ficam no backend e são baixados pela rota.

## O que tem aqui

| Arquivo | Conteúdo |
|---|---|
| `README.md` | Este arquivo |
| `schema.prisma` | Subconjunto **canônico** (models + enums do núcleo), fiel ao hub e **válido isolado** |
| `formato-do-pacote.json` | Exemplo do **formato** da resposta da rota (valores fictícios, mas consistentes) |
| `seed.ts` | Script Prisma **idempotente** que baixa o JSON pela rota e popula o banco do MVP |
| `dicionario-de-dados.md` | Cada entidade/campo: tipo, obrigatório?, enum, referência/operacional, origem no hub |
| `migracao-para-o-hub.md` | Mapeamento campo→campo (pacote → hub) + esqueleto do script de migração |

## O que entra no pacote

- **Referência (completa):** `Roles`, `Departamento`, `Posicao`, `Squad`,
  `TiposStatus`, `Produtos`, `ProductValues`, `CommissionPaymentTypes`,
  `NichoVendas`, `PerfilExecucaoMentorado`, `Funil`, `Fontes`, `Campanhas`,
  `MotivoPerda`. São os lookups que carregam os **IDs canônicos** (ex.: role
  MENTORADO = 4, colaborador ATIVO = `collab_status_id` 8).
- **Operacional (amostra conectada):** `Users`, `Colaboradores`, `Mentorados`,
  `HistoricoEspecialista`, `HistoricoCs`, `HistoricoProduto`, `Leads`,
  `Contratos`, `Jornada`, `JornadaReport`. A amostra é ancorada em N mentorados
  (de qualquer status) e traz **todo o conjunto referenciado por eles** — sem FK
  quebrada.

> 🔒 Segredos **nunca** viajam no pacote: `Users.password`, tokens, 2FA,
> `email_cpanel`/`cpanel_password`. PII de domínio (nomes, e-mails, CPF/CNPJ,
> valores) vem real — são projetos internos autorizados.

## Como o MVP baixa e usa (passo a passo)

A rota fica no backend do hub: **`GET /api/pacote-dados-padrao`**.

1. **Suba o banco do MVP** com este schema:
   - copie `schema.prisma` para `prisma/schema.prisma` do MVP;
   - defina `DATABASE_URL` no `.env` do MVP;
   - rode `npx prisma migrate dev` (cria tabelas e gera o Prisma Client).
2. **Configure o acesso à rota** no `.env` do MVP:
   ```env
   PACOTE_BACKEND_URL=https://vdvhub.com.br/api
   PACOTE_DADOS_API_KEY=<chave combinada com o time de Tecnologia>
   PACOTE_AMOSTRA=20   # opcional (1–200), default 20
   ```
3. **Instale o `tsx`** (uma vez) e **rode o seed**, que baixa o pacote e popula o banco:
   ```bash
   npm i -D tsx
   npx tsx pacote-dados-padrao/seed.ts
   ```
   O seed é idempotente — pode rodar de novo sem duplicar. (Alternativa: configurar
   `"prisma": { "seed": "tsx pacote-dados-padrao/seed.ts" }` no `package.json` e rodar
   `npx prisma db seed`.)

### Como autenticar na rota

A rota aceita **uma** das duas formas:

- **API key (automação / seed):** header `x-pacote-api-key` com a
  `PACOTE_DADOS_API_KEY`. É o que o `seed.ts` usa.
- **JWT (uso humano):** `Authorization: Bearer <token>` de um usuário com role
  **ADMIN/DIRETOR/DIRETORIA**. Útil para inspecionar pelo navegador/Swagger.

Todo acesso é **auditado** no backend (quem baixou, quando, quanto) — sem
registrar o conteúdo.

## Como migrar pro hub depois

Veja `migracao-para-o-hub.md`. Resumo: como os shapes são idênticos, registros
que vieram do hub já existem lá (mesmo ID); o trabalho real é inserir os
registros **novos** criados no MVP, remapeando as FKs. Há um esqueleto de script
pronto para adaptar.

---

**Versão do pacote:** `v1` · O `versao` na resposta da rota e no `schema.prisma`
deve bater com esta. Ao evoluir o núcleo, suba a versão nos três lugares.
