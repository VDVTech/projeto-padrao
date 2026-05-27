# 🔁 Migração do MVP para o hub Pronix (v1)

Quando um MVP "vinga", queremos trazer os dados dele para dentro do hub
(`vdvsistema`). Como o MVP foi modelado com o `schema.prisma` **deste pacote** —
mesmos nomes de campo, tipos, enums e IDs do hub — a migração é quase um
`INSERT ... SELECT`.

> **Antes de migrar:** combine com o time de Tecnologia. Mexer no banco de
> produção do hub exige cuidado, janela e backup.

---

## 1. Princípio — mapeamento campo→campo é 1:1

Para todas as entidades do pacote, **MVP → hub é identidade** (mesmo nome de
tabela `@@map`, mesmo nome de coluna, mesmo tipo). Não há renomeação.

| Pacote (MVP) | Hub (`vdvsistema`) | Observação |
|---|---|---|
| `Users.*` | `Users.*` | `password` é **nulo no MVP** → no hub, gerar/definir (é segredo, não migra) |
| `Mentorados.*` | `Mentorados.*` | `email_cpanel` / `cpanel_password` ausentes no MVP → tratar no hub se necessário |
| `Colaboradores.*` | `Colaboradores.*` | 1:1 |
| `HistoricoEspecialista/Cs/Produto.*` | idem | 1:1 (`user_id` → `Mentorados.user_id`) |
| `Leads.*`, `Contratos.*` | idem | 1:1 (PII migra como está) |
| `Jornada.*`, `JornadaReport.*` | idem | 1:1 |
| `Roles / Departamento / Posicao / Squad / TiposStatus / Produtos / ProductValues / CommissionPaymentTypes / NichoVendas / PerfilExecucaoMentorado / Funil / Fontes / Campanhas / MotivoPerda` | idem | **Referência — já existe no hub com os mesmos IDs. Não reinserir.** |

### Os dois tipos de registro

1. **Registros que vieram do hub** (pelo pacote): já existem no hub com **o
   mesmo ID**. Reinseri-los é desnecessário (no máximo um `upsert` no-op).
2. **Registros NOVOS, criados dentro do MVP**: são os que realmente importam
   migrar. Como o hub usa `autoincrement`, eles vão ganhar **novos IDs** no hub
   e as FKs precisam ser **remapeadas** (ID antigo do MVP → ID novo do hub).

É por isso que o script abaixo mantém um **mapa de IDs** por entidade.

---

## 2. Como identificar o que é "novo"

Estratégia simples e segura: marque a fronteira. No momento do seed, anote o
**maior ID** recebido por entidade (ex.: `Mentorados.id <= 50000` veio do hub).
Tudo acima dessa fronteira foi criado no MVP e deve migrar.

Alternativas: uma coluna `origem` no MVP, ou comparar contra o conjunto de IDs
que o pacote trouxe (guardado em um JSON no momento do seed).

---

## 3. Esqueleto do script (TS + Prisma) — COMENTADO, é um template

```ts
/**
 * migrar-para-o-hub.ts  (ESQUELETO — revise antes de rodar contra produção)
 *
 * Lê o banco do MVP (origem) e insere no banco do hub (destino) apenas os
 * registros NOVOS, remapeando FKs. Usa dois PrismaClients.
 *
 * Pré-requisitos:
 *   - DATABASE_URL_MVP  → banco do MVP (origem)
 *   - DATABASE_URL_HUB  → banco do hub (destino) — use credencial de migração
 *   - Os dois bancos com schema compatível (este pacote ↔ hub).
 *
 * Rodar:  npx tsx migrar-para-o-hub.ts
 */

import { PrismaClient } from '@prisma/client';

const origem = new PrismaClient({
  datasources: { db: { url: process.env.DATABASE_URL_MVP! } },
});
const destino = new PrismaClient({
  datasources: { db: { url: process.env.DATABASE_URL_HUB! } },
});

// Fronteira: IDs <= a estes vieram do hub (não migrar). Ajuste por entidade.
const FRONTEIRA = {
  users: Number(process.env.FRONTEIRA_USERS ?? 0),
  mentorados: Number(process.env.FRONTEIRA_MENTORADOS ?? 0),
  leads: Number(process.env.FRONTEIRA_LEADS ?? 0),
  contratos: Number(process.env.FRONTEIRA_CONTRATOS ?? 0),
  // ... demais entidades operacionais
};

// Mapas ID-antigo(MVP) → ID-novo(hub), por entidade, para remapear FKs.
const mapUsers = new Map<number, number>();
const mapLeads = new Map<number, number>();
const mapContratos = new Map<number, number>();
// ... etc.

async function migrar() {
  // 1) REFERÊNCIA: NÃO migrar. Já existe no hub com os mesmos IDs.

  // 2) USERS novos (criados no MVP)
  const usersNovos = await origem.users.findMany({
    where: { user_id: { gt: FRONTEIRA.users } },
  });
  for (const u of usersNovos) {
    const { user_id, ...dados } = u; // descarta o ID antigo
    // password é nulo no MVP — defina uma senha/fluxo de credencial no hub:
    const criado = await destino.users.create({
      data: { ...dados /*, password: gerarSenhaTemporaria() */ },
    });
    mapUsers.set(user_id, criado.user_id); // guarda o remapeamento
  }

  // 3) LEADS novos (referência → Produtos/Funil/etc. já existe no hub por chave string)
  const leadsNovos = await origem.leads.findMany({
    where: { id: { gt: FRONTEIRA.leads } },
  });
  for (const l of leadsNovos) {
    const { id, ...dados } = l;
    const criado = await destino.leads.create({ data: dados });
    mapLeads.set(id, criado.id);
  }

  // 4) CONTRATOS novos — remapeia lead_id e created_by/origin_user_id
  const contratosNovos = await origem.contratos.findMany({
    where: { id: { gt: FRONTEIRA.contratos } },
  });
  for (const c of contratosNovos) {
    const { id, lead_id, created_by, origin_user_id, ...dados } = c;
    const criado = await destino.contratos.create({
      data: {
        ...dados,
        lead_id: mapLeads.get(lead_id) ?? lead_id, // ?? = veio do hub, ID já vale
        created_by: mapUsers.get(created_by) ?? created_by,
        origin_user_id:
          origin_user_id == null
            ? null
            : (mapUsers.get(origin_user_id) ?? origin_user_id),
      },
    });
    mapContratos.set(id, criado.id);
  }

  // 5) MENTORADOS novos — remapeia user_id, contrato_id, e os loose
  //    (especialista_id, analista_id, closer) que são user_ids.
  const mentoradosNovos = await origem.mentorados.findMany({
    where: { id: { gt: FRONTEIRA.mentorados } },
  });
  for (const m of mentoradosNovos) {
    const { id, user_id, contrato_id, especialista_id, analista_id, closer, ...dados } = m;
    await destino.mentorados.create({
      data: {
        ...dados,
        user_id: mapUsers.get(user_id) ?? user_id,
        contrato_id:
          contrato_id == null ? null : (mapContratos.get(contrato_id) ?? contrato_id),
        especialista_id:
          especialista_id == null ? null : (mapUsers.get(especialista_id) ?? especialista_id),
        analista_id:
          analista_id == null ? null : (mapUsers.get(analista_id) ?? analista_id),
        closer: closer == null ? null : (mapUsers.get(closer) ?? closer),
      },
    });
  }

  // 6) HISTÓRICOS / JORNADA / JORNADA_REPORT: mesmo padrão —
  //    remapear user_id (→ Mentorados.user_id no hub), especialist_id/cs_id,
  //    comentarista_id (→ Users), jornada_id, etc.
}

migrar()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await Promise.all([origem.$disconnect(), destino.$disconnect()]);
  });
```

---

## 4. Checklist de migração

- [ ] Backup do banco do hub.
- [ ] Definir as **fronteiras de ID** (o que é novo vs. veio do hub).
- [ ] Conferir entidades de **referência** que o MVP possa ter criado novas
      (ex.: um novo `NichoVendas`): criar primeiro no hub e remapear.
- [ ] Rodar em **dry-run** (transação com rollback) e conferir contagens.
- [ ] Tratar **segredos**: `Users.password` (gerar/forçar reset), cPanel etc.
- [ ] Rodar de verdade dentro de uma transação por bloco; validar FKs.
- [ ] Ressincronizar as **sequences** do Postgres se necessário.

> Como os shapes são idênticos, 90% do trabalho é **remapear FKs de registros
> novos**. Se o MVP não criou registros novos (só consumiu o pacote), não há o
> que migrar.
