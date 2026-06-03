/**
 * @pronix/schemas — Schemas Zod canônicos.
 *
 * Compartilhados entre `apps/web` (validação de formulário + validação de
 * resposta da API) e `apps/api` (validação de DTO no controller).
 *
 * Nomes de campo, tipos e enums seguem o `pacote-dados-padrao/dicionario-de-dados.md`
 * do projeto-padrão — é o que torna a migração futura para o hub Pronix barata
 * (mesmos shapes do hub).
 */
import { z } from "zod";

// ---------- Lookups / enums canônicos ----------

/** `Produtos.tipo_produto` */
export const tipoProdutoEnum = z.enum(["MENTORIA", "IMERSAO"]);
export type TipoProduto = z.infer<typeof tipoProdutoEnum>;

/** `Mentorados.regime_tributario` */
export const regimeTributarioEnum = z.enum([
  "SIMPLES_NACIONAL",
  "LUCRO_PRESUMIDO",
  "LUCRO_REAL",
  "MEI",
  "ISENTO",
  "PESSOA_FISICA",
]);
export type RegimeTributario = z.infer<typeof regimeTributarioEnum>;

// ---------- Entidades de domínio ----------

/** Usuário (Users) — identidade de mentorados e colaboradores. */
export const userSchema = z.object({
  user_id: z.number().int().positive(),
  name: z.string().min(1),
  username: z.string().min(1),
  email: z.string().email(),
  role_id: z.number().int().positive(),
  status: z.string(),
  description_status: z.string(),
  last_access: z.coerce.date().nullable().optional(),
  avatar: z.string().nullable().optional(),
});
export type User = z.infer<typeof userSchema>;

/** Mentorado — cliente da mentoria. */
export const mentoradoSchema = z.object({
  id: z.number().int().positive(),
  user_id: z.number().int().positive(),
  status_id: z.number().int().positive().nullable().optional(),
  especialista_id: z.number().int().positive().nullable().optional(),
  analista_id: z.number().int().positive().nullable().optional(),
  closer: z.number().int().positive().nullable().optional(),
  contrato_id: z.number().int().positive().nullable().optional(),
  nicho_id: z.number().int().positive().nullable().optional(),
  company_name: z.string().nullable().optional(),
  regime_tributario: regimeTributarioEnum.nullable().optional(),
  start_date: z.coerce.date().nullable().optional(),
  end_date: z.coerce.date().nullable().optional(),
});
export type Mentorado = z.infer<typeof mentoradoSchema>;

/** Produto — catálogo da mentoria. */
export const produtoSchema = z.object({
  id: z.number().int().positive(),
  product_name: z.string(),
  product_id: z.string(),
  base_price: z.string(),
  status: z.boolean().default(true),
  tipo_produto: tipoProdutoEnum.default("MENTORIA"),
});
export type Produto = z.infer<typeof produtoSchema>;

// ---------- Inputs (criação/edição) ----------

/** Input para criar um Mentorado novo (sem `id`, `start_date` opcional). */
export const mentoradoCreateInputSchema = mentoradoSchema
  .omit({ id: true })
  .extend({
    user_id: z.number().int().positive(),
  });
export type MentoradoCreateInput = z.infer<typeof mentoradoCreateInputSchema>;
