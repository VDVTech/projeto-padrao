# 📖 Dicionário de Dados — Pacote de Dados Padrão (v1)

Cada entidade abaixo é **fiel ao hub Pronix** (`vdvsistema/prisma/schema.prisma`):
mesmos nomes de campo, tipos, enums e IDs (`Int @id @default(autoincrement())`).

- **REFERÊNCIA** → vem **completa** no pacote (são lookups pequenos e estáveis;
  é o que carrega os **IDs canônicos**, ex.: role MENTORADO = 4).
- **OPERACIONAL** → vem por **amostra conectada** (ancorada em N mentorados de
  qualquer status + todo o conjunto referenciado por eles).

Coluna **Obrig.** = obrigatório ao inserir no MVP (campo `NOT NULL` sem default).
Segredos do hub (senha, tokens, 2FA, cPanel) **não** são transportados.

---

## 1. REFERÊNCIA (completa)

### `Roles` — RBAC (papéis)

| Campo | Tipo | Obrig. | Enum/valores | Origem hub |
|---|---|---|---|---|
| id | Int (PK) | sim | — | Roles.id |
| name | String(75) único | sim | ADMIN, DIRETORIA, COLABORADOR, MENTORADO… | Roles.name |
| description | String? | não | — | Roles.description |
| status | Boolean | não (def. true) | — | Roles.status |
| slug | String? | não | — | Roles.slug |
| created_at / updated_at | DateTime | sim | — | Roles |

> 🔑 **MENTORADO = role_id 4** (convenção do hub).

### `Departamento`

| Campo | Tipo | Obrig. | Enum/valores | Origem hub |
|---|---|---|---|---|
| id | Int (PK) | sim | — | Departamento.id |
| departament_name | String | sim | CS/CX, MENTORIA, COMERCIAL, ADMINISTRAÇÃO… | Departamento.departament_name |
| status | Boolean | sim | — | Departamento.status |
| created_at / updated_at | DateTime | sim | — | Departamento |

> 🔑 O **departamento** define o persona: **MENTORIA**→especialista, **CS/CX**→CS, **COMERCIAL**→closer.

### `Posicao` (cargo)

| Campo | Tipo | Obrig. | Enum/valores | Origem hub |
|---|---|---|---|---|
| id | Int (PK) | sim | — | Posicao.id |
| position_name | String | sim | ESPECIALISTA, LÍDER… | Posicao.position_name |
| status | Boolean | sim | — | Posicao.status |
| departament_id | Int (FK Departamento) | sim | — | Posicao.departament_id |
| created_at / updated_at | DateTime | sim | — | Posicao |

### `Squad`

| Campo | Tipo | Obrig. | Origem hub |
|---|---|---|---|
| id | Int (PK) | sim | Squad.id |
| name | String único | sim | Squad.name |
| description | String | sim | Squad.description |
| slug | String? | não | Squad.slug |
| departament_id | Int (FK, def. 3) | não | Squad.departament_id |
| created_at | DateTime | sim | Squad.created_at |
| updated_at | DateTime? | não | Squad.updated_at |

### `TiposStatus` — lookup de status

| Campo | Tipo | Obrig. | Enum/valores | Origem hub |
|---|---|---|---|---|
| id | Int (PK) | sim | — | TiposStatus.id |
| slug | String(50) único | sim | ATIVO, CANCELADO, STANDBY, AUSENTE, FINALIZADO, ONBOARDING, FINANCEIRO, ACTIVE, TERMINATED | TiposStatus.slug |
| label | String(100) | sim | — | TiposStatus.label |
| created_at / updated_at | DateTime | não (def. now) | — | TiposStatus |

> 🔑 **Colaborador ATIVO = collab_status_id 8** (slug `ACTIVE`). Mentorado ativo usa slug `ATIVO`.

### `Produtos` — catálogo da mentoria

| Campo | Tipo | Obrig. | Enum/valores | Origem hub |
|---|---|---|---|---|
| id | Int (PK) | sim | — | Produtos.id |
| product_name | String | sim | — | Produtos.product_name |
| product_id | String único | sim | — | Produtos.product_id |
| base_price | String | sim | — | Produtos.base_price |
| status | Boolean | não (def. true) | — | Produtos.status |
| full_price_threshold | Decimal(15,2)? | não | — | Produtos.full_price_threshold |
| tipo_produto | String(20) | não (def. "MENTORIA") | MENTORIA \| IMERSAO | Produtos.tipo_produto |
| updated_at | DateTime | sim | — | Produtos.updated_at |

### `CommissionPaymentTypes` — tipos de pagamento (FK de ProductValues)

| Campo | Tipo | Obrig. | Enum/valores | Origem hub |
|---|---|---|---|---|
| id | Int (PK) | sim | — | CommissionPaymentTypes.id |
| code | String único | sim | CASH, CARD_FULL, CARD_DISC… | CommissionPaymentTypes.code |
| name | String | sim | — | CommissionPaymentTypes.name |
| description | String? | não | — | CommissionPaymentTypes.description |
| order | Int | não (def. 0) | — | CommissionPaymentTypes.order |
| active | Boolean | não (def. true) | — | CommissionPaymentTypes.active |
| created_at / updated_at | DateTime | não/sim | — | CommissionPaymentTypes |

### `ProductValues` — faixas de valor do produto

| Campo | Tipo | Obrig. | Origem hub |
|---|---|---|---|
| id | Int (PK) | sim | ProductValues.id |
| product_id | Int (FK Produtos) | sim | ProductValues.product_id |
| payment_type_id | Int (FK CommissionPaymentTypes) | sim | ProductValues.payment_type_id |
| minimum_value / maximum_value | Decimal(15,2) | sim | ProductValues |
| effective_from | Date | sim | ProductValues.effective_from |
| effective_to | Date? | não | ProductValues.effective_to |
| active | Boolean | não (def. true) | ProductValues.active |

### `NichoVendas`, `PerfilExecucaoMentorado`, `Funil`, `Fontes`, `Campanhas`, `MotivoPerda`

| Entidade | Campos-chave | Origem hub |
|---|---|---|
| NichoVendas | id, nome (único), categoria?, created_at, updated_at | NichoVendas |
| PerfilExecucaoMentorado | id, nome (único), descricao? | PerfilExecucaoMentorado |
| Funil | id, pipeline_name, pipeline_id, **stage_id (único)**, stage_name, updated_at | Funil |
| Fontes | id, source_name, **source_id (único)**, updated_at | Fontes |
| Campanhas | id, campaign_name, **campaign_id (único)**, updated_at | Campanhas |
| MotivoPerda | id, lost_name, **lost_id (único)**, updated_at | MotivoPerda |

> Os campos `*_id` string únicos (stage_id, source_id, campaign_id, lost_id) são as chaves usadas por `Leads`.

---

## 2. OPERACIONAL (amostra conectada)

### `Users` — identidade (mentorados **e** colaboradores)

| Campo | Tipo | Obrig. | Origem hub |
|---|---|---|---|
| user_id | Int (PK) | sim | Users.user_id |
| name | String | sim | Users.name |
| username | String único | sim | Users.username |
| email | String único | sim | Users.email |
| password | String? | não | Users.password — ⚠️ **NÃO transportado** |
| role_id | Int (FK Roles) | sim | Users.role_id |
| status | String | sim | Users.status |
| description_status | String | sim | Users.description_status |
| created_at / updated_at | DateTime | sim | Users |
| last_access | DateTime? | não | Users.last_access |
| avatar | String? | não | Users.avatar |

### `Colaboradores` — perfil de especialista / CS / closer

| Campo | Tipo | Obrig. | Origem hub |
|---|---|---|---|
| id | Int (PK) | sim | Colaboradores.id |
| user_id | Int (FK Users, único) | sim | Colaboradores.user_id |
| position_id | Int (FK Posicao) | sim | Colaboradores.position_id |
| departament_id | Int (FK Departamento) | sim | Colaboradores.departament_id |
| squad_id | Int? (FK Squad) | não | Colaboradores.squad_id |
| cs_id | Int? | não | Colaboradores.cs_id |
| leader_id | Int? | não | Colaboradores.leader_id |
| collab_status_id | Int (FK TiposStatus) | sim | Colaboradores.collab_status_id |
| is_kickoff_owner | Boolean | não (def. false) | Colaboradores.is_kickoff_owner |
| google_active / digisac_active | Boolean | não (def. false) | Colaboradores |
| admission_date / demission_date | DateTime? | não | Colaboradores |
| atendimentos | Json? | não | Colaboradores.atendimentos |
| updated_at | DateTime | sim | Colaboradores.updated_at |

### `Mentorados` — cliente da mentoria

| Campo | Tipo | Obrig. | Enum/valores | Origem hub |
|---|---|---|---|---|
| id | Int (PK) | sim | — | Mentorados.id |
| user_id | Int (FK Users, único) | sim | — | Mentorados.user_id |
| status_id | Int? (FK TiposStatus) | não | ATIVO, CANCELADO… | Mentorados.status_id |
| especialista_id | Int? (user_id, loose) | não | — | Mentorados.especialista_id |
| analista_id | Int? (user_id, loose) | não | — | Mentorados.analista_id |
| closer | Int? (user_id, loose) | não | — | Mentorados.closer |
| contrato_id | Int? (FK Contratos, único) | não | — | Mentorados.contrato_id |
| nicho_id | Int? (FK NichoVendas) | não | — | Mentorados.nicho_id |
| perfil_execucao_id | Int? (FK PerfilExecucaoMentorado) | não | — | Mentorados.perfil_execucao_id |
| uuid_rd | String? (FK Leads.uuid_rd) | não | — | Mentorados.uuid_rd |
| company_name | String? | não | — | Mentorados.company_name |
| status | Boolean | não (def. false) | — | Mentorados.status |
| ml_active | Boolean | sim | — | Mentorados.ml_active |
| manual_created | Boolean | sim | — | Mentorados.manual_created |
| start_date / end_date | DateTime? | não | — | Mentorados |
| regime_tributario | RegimeTributario? | não | SIMPLES_NACIONAL, LUCRO_PRESUMIDO, LUCRO_REAL, MEI, ISENTO, PESSOA_FISICA | Mentorados.regime_tributario |
| aliquota | Decimal(5,2)? | não | — | Mentorados.aliquota |
| nps / secondary_contact | Json? | não | — | Mentorados |
| contact | String? | não | — | Mentorados.contact |
| do_not_activate | Boolean | não (def. false) | — | Mentorados.do_not_activate |
| renovation_date / last_contact_date / date_cancellation / date_recommendation | DateTime? | não | — | Mentorados |
| email_cpanel / cpanel_password | — | — | — | ⚠️ **NÃO transportados (segredos)** |

### `HistoricoEspecialista` / `HistoricoCs` / `HistoricoProduto` — vínculos do mentorado

| Entidade | Campos | Obrig. | Origem hub | Significado |
|---|---|---|---|---|
| HistoricoEspecialista | id, user_id, especialist_id, start_date, end_date? | start/end conforme | HistoricoEspecialista | Vínculo mentorado↔especialista. `end_date null` = ativo |
| HistoricoCs | id, user_id, cs_id, start_date, end_date? | start/end conforme | HistoricoCs | Vínculo mentorado↔CS. `end_date null` = ativo |
| HistoricoProduto | id, user_id, id_product, price (Decimal), start_date, end_date? | start/end conforme | HistoricoProduto | Produto/valor contratado pelo mentorado |

> `user_id` aqui referencia `Mentorados.user_id` (não `Users`).

### `Leads` — origem comercial (CRM / RD Station)

| Campo | Tipo | Obrig. | Origem hub |
|---|---|---|---|
| id | Int (PK) | sim | Leads.id |
| uuid_rd | String único | sim | Leads.uuid_rd |
| name / phone / email | String | sim | Leads |
| product_id | String? (FK Produtos.product_id) | não | Leads.product_id |
| stage_id | String? (FK Funil.stage_id) | não | Leads.stage_id |
| source_id | String? (FK Fontes.source_id) | não | Leads.source_id |
| campaign_id | String? (FK Campanhas.campaign_id) | não | Leads.campaign_id |
| deal_lost_reason_id | String? (FK MotivoPerda.lost_id) | não | Leads.deal_lost_reason_id |
| closer / gain | String | sim | Leads |
| pipeline_name / pipeline_id / stage_name | String | sim | Leads |
| created_user | Boolean | sim | Leads.created_user |
| (demais campos string opcionais: address, sdr, campaign, source, contact_id, id_closer, product_name, product_value, closed_at) | — | não | Leads |

### `Contratos` — valor / billing

| Campo | Tipo | Obrig. | Enum/valores | Origem hub |
|---|---|---|---|---|
| id | Int (PK) | sim | — | Contratos.id |
| lead_id | Int (FK Leads) | sim | — | Contratos.lead_id |
| created_by | Int (FK Users) | sim | — | Contratos.created_by |
| origin_user_id | Int? (FK Users) | não | — | Contratos.origin_user_id |
| tipo_pessoa | String | sim | FISICA \| JURIDICA | Contratos.tipo_pessoa |
| nome / email | String | sim | — | Contratos |
| cpf / cnpj / rg | String? | não | — | Contratos (PII real) |
| valor_bruto | Decimal(15,2) | sim | — | Contratos.valor_bruto |
| parcelas | Json | sim | `[{ data_vencimento, valor, descricao }]` | Contratos.parcelas |
| itens | Json | sim | — | Contratos.itens |
| tipo_pagamento | String | sim | CARTAO_CREDITO, BOLETO, PIX… | Contratos.tipo_pagamento |
| data_venda | Date | sim | — | Contratos.data_venda |
| status | String | não (def. "PENDENTE") | PENDENTE…CONTRATO_ASSINADO, ERRO | Contratos.status |
| origin | String(20) | não (def. "FINANCEIRO") | FINANCEIRO \| COMERCIAL | Contratos.origin |
| tipo | String(20) | não (def. "MENTORIA") | MENTORIA \| IMERSAO | Contratos.tipo |
| nome_produto / opcao_condicao_pagamento | String? | não | — | Contratos |
| (endereço, dados fiscais, IDs Conta Azul, rep2_*) | vários | não | — | Contratos |

### `Jornada` — jornada do mentorado

| Campo | Tipo | Obrig. | Enum/valores | Origem hub |
|---|---|---|---|---|
| id | Int (PK) | sim | — | Jornada.id |
| user_id | Int (FK Mentorados.user_id) | sim | — | Jornada.user_id |
| date | DateTime | sim | — | Jornada.date |
| action | String[] | sim | — | Jornada.action |
| description | String | sim | — | Jornada.description |
| status | String | sim | pendente, em_andamento, concluido, pausado, agendado | Jornada.status |
| type | String | sim | milestone, event, subtask | Jornada.type |
| metadata | Json? | não | — | Jornada.metadata |
| meet_link / doc_link / recording_link | String? | não | — | Jornada |
| updated_at | DateTime | sim | — | Jornada.updated_at |

### `JornadaReport` — comentários da jornada

| Campo | Tipo | Obrig. | Enum/valores | Origem hub |
|---|---|---|---|---|
| id | Int (PK) | sim | — | JornadaReport.id |
| jornada_id | Int (FK Jornada) | sim | — | JornadaReport.jornada_id |
| user_id | Int (FK Mentorados.user_id) | sim | — | JornadaReport.user_id |
| comentarista_id | Int (FK Users) | sim | — | JornadaReport.comentarista_id |
| texto | String | sim | — | JornadaReport.texto |
| tipo | String | sim | engajamento, alerta, observacao, bloqueio | JornadaReport.tipo |
| visivel_cliente | Boolean | não (def. false) | — | JornadaReport.visivel_cliente |
| created_at / updated_at | DateTime | não/sim | — | JornadaReport |

---

## Resumo da conectividade da amostra

```
Leads ──(uuid_rd)──► Mentorados ◄──(contrato_id)── Contratos ──(lead_id)──► Leads
                          │  ▲                            │
        especialista_id ──┘  │                            └──(created_by)──► Users
        (Users)              │
                   HistoricoEspecialista / HistoricoCs / HistoricoProduto (user_id)
                          │
                       Jornada ──► JornadaReport ──(comentarista_id)──► Users
Colaboradores ──(user_id)──► Users ──(role_id)──► Roles
        └─(departament_id/position_id/squad_id/collab_status_id)─► Departamento/Posicao/Squad/TiposStatus
```

Toda FK que aponta para uma tabela **operacional** está incluída no pacote
(fechamento relacional). FKs para tabelas de **referência** sempre resolvem,
pois a referência vem completa.
