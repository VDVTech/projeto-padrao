/**
 * =============================================================================
 * Pacote de Dados Padrão — seed.ts (v1)
 * =============================================================================
 * Baixa o "Pacote de Dados Padrão" pela ROTA AUTENTICADA do backend (hub Pronix)
 * e popula o banco do SEU MVP com estruturas idênticas às do hub.
 *
 * É IDEMPOTENTE: roda quantas vezes quiser (usa `upsert` por chave primária,
 * preservando os IDs canônicos do hub).
 *
 * ── Pré-requisitos ───────────────────────────────────────────────────────────
 *  1. Ter copiado `schema.prisma` deste pacote para o `prisma/schema.prisma` do
 *     MVP e rodado `npx prisma migrate dev` (banco criado e client gerado).
 *  2. Variáveis de ambiente no `.env` do MVP:
 *       PACOTE_BACKEND_URL   → base da API do hub (ex.: https://vdvhub.com.br/api)
 *       PACOTE_DADOS_API_KEY → a chave combinada com o time de Tecnologia
 *       PACOTE_AMOSTRA       → (opcional) nº de mentorados âncora. Default 20.
 *
 * ── Como rodar ───────────────────────────────────────────────────────────────
 *     npx tsx pacote-dados-padrao/seed.ts
 *     # ou configure em package.json:  "prisma": { "seed": "tsx pacote-dados-padrao/seed.ts" }
 *     #   e rode:  npx prisma db seed
 *
 * ⚠️ Segredos (senha, tokens, 2FA, cPanel) NÃO vêm no pacote — por isso
 *    `Users.password` fica nulo. Configure a autenticação do MVP como preferir.
 * =============================================================================
 */

import { PrismaClient } from '@prisma/client';

// Carrega variáveis de um `.env` na pasta atual (Node >= 20.6), se existir —
// assim o seed "já vem com a chave" sem precisar exportar nada na mão.
// O `.env` é git-ignored; o segredo nunca entra no repositório.
try {
  const proc = process as NodeJS.Process & {
    loadEnvFile?: (path?: string) => void;
  };
  proc.loadEnvFile?.('.env');
} catch {
  // .env ausente ou Node antigo — segue lendo de process.env normalmente.
}

const prisma = new PrismaClient();

const BACKEND_URL = (
  process.env.PACOTE_BACKEND_URL || 'http://localhost:3000/api'
).replace(/\/$/, '');
const API_KEY = process.env.PACOTE_DADOS_API_KEY || '';
const AMOSTRA = process.env.PACOTE_AMOSTRA || '20';

type Linha = Record<string, unknown>;

/** Baixa o pacote pela rota autenticada. */
async function baixarPacote(): Promise<{
  versao: string;
  referencia: Record<string, Linha[]>;
  amostra: Record<string, Linha[]>;
}> {
  if (!API_KEY) {
    throw new Error(
      'PACOTE_DADOS_API_KEY não definida. Peça a chave ao time de Tecnologia e coloque no .env.',
    );
  }

  const url = `${BACKEND_URL}/pacote-dados-padrao?amostra=${encodeURIComponent(AMOSTRA)}`;
  console.log(`⬇️  Baixando pacote de ${url} ...`);

  const resp = await fetch(url, {
    headers: { 'x-pacote-api-key': API_KEY },
  });

  if (!resp.ok) {
    const texto = await resp.text().catch(() => '');
    throw new Error(
      `Falha ao baixar o pacote (HTTP ${resp.status}). ${texto.slice(0, 300)}`,
    );
  }

  return resp.json() as Promise<{
    versao: string;
    referencia: Record<string, Linha[]>;
    amostra: Record<string, Linha[]>;
  }>;
}

/**
 * Faz upsert de todas as linhas de uma entidade preservando o ID do hub.
 * `pk` é o nome da chave primária (id ou user_id).
 */
async function upsertTodos(
  delegate: { upsert: (args: unknown) => Promise<unknown> } | undefined,
  nome: string,
  pk: string,
  linhas: Linha[] | undefined,
): Promise<void> {
  if (!delegate) {
    console.warn(`⚠️  Modelo "${nome}" não existe no schema do MVP — pulando.`);
    return;
  }
  const rows = linhas ?? [];
  for (const row of rows) {
    const idValue = row[pk];
    const semPk: Linha = { ...row };
    delete semPk[pk]; // não atualizamos a própria PK
    await delegate.upsert({
      where: { [pk]: idValue },
      update: semPk,
      create: row,
    });
  }
  console.log(`✅ ${nome}: ${rows.length}`);
}

async function main() {
  const pacote = await baixarPacote();
  console.log(`📦 Pacote versão ${pacote.versao} baixado. Populando banco...\n`);

  const ref = pacote.referencia;
  const am = pacote.amostra;
  const p = prisma as unknown as Record<
    string,
    { upsert: (args: unknown) => Promise<unknown> }
  >;

  // ── REFERÊNCIA — ordem respeita as FKs ────────────────────────────────────
  console.log('— Referência —');
  await upsertTodos(p.roles, 'roles', 'id', ref.roles);
  await upsertTodos(p.departamento, 'departamentos', 'id', ref.departamentos);
  await upsertTodos(p.posicao, 'posicoes', 'id', ref.posicoes); // depende de departamento
  await upsertTodos(p.squad, 'squads', 'id', ref.squads); // depende de departamento
  await upsertTodos(p.tiposStatus, 'tiposStatus', 'id', ref.tiposStatus);
  await upsertTodos(
    p.commissionPaymentTypes,
    'commissionPaymentTypes',
    'id',
    ref.commissionPaymentTypes,
  );
  await upsertTodos(p.produtos, 'produtos', 'id', ref.produtos);
  await upsertTodos(p.productValues, 'productValues', 'id', ref.productValues); // depende de produtos + paymentTypes
  await upsertTodos(p.nichoVendas, 'nichosVendas', 'id', ref.nichosVendas);
  await upsertTodos(
    p.perfilExecucaoMentorado,
    'perfisExecucao',
    'id',
    ref.perfisExecucao,
  );
  await upsertTodos(p.funil, 'funis', 'id', ref.funis);
  await upsertTodos(p.fontes, 'fontes', 'id', ref.fontes);
  await upsertTodos(p.campanhas, 'campanhas', 'id', ref.campanhas);
  await upsertTodos(p.motivoPerda, 'motivosPerda', 'id', ref.motivosPerda);

  // ── OPERACIONAL — ordem respeita as FKs ───────────────────────────────────
  console.log('\n— Amostra operacional —');
  await upsertTodos(p.users, 'users', 'user_id', am.users); // depende de roles
  await upsertTodos(p.colaboradores, 'colaboradores', 'id', am.colaboradores); // depende de users/dept/pos/squad/tiposStatus
  await upsertTodos(p.leads, 'leads', 'id', am.leads); // depende de produtos/funil/fontes/campanhas/motivoPerda (opcionais)
  await upsertTodos(p.contratos, 'contratos', 'id', am.contratos); // depende de leads + users
  await upsertTodos(p.mentorados, 'mentorados', 'id', am.mentorados); // depende de users/tiposStatus/contratos/nichos/perfis/leads
  await upsertTodos(
    p.historicoEspecialista,
    'historicoEspecialista',
    'id',
    am.historicoEspecialista,
  );
  await upsertTodos(p.historicoCs, 'historicoCs', 'id', am.historicoCs);
  await upsertTodos(
    p.historicoProduto,
    'historicoProduto',
    'id',
    am.historicoProduto,
  );
  await upsertTodos(p.jornada, 'jornada', 'id', am.jornada); // depende de mentorados
  await upsertTodos(p.jornadaReport, 'jornadaReport', 'id', am.jornadaReport); // depende de jornada/mentorados/users

  console.log('\n🎉 Seed concluído com sucesso.');
  console.log(
    'ℹ️  Como inserimos IDs explícitos, as sequences de autoincrement do Postgres\n' +
      '   podem ficar atrás. Se for criar NOVOS registros no MVP, ressincronize, ex.:\n' +
      "   SELECT setval(pg_get_serial_sequence('\"Users\"','user_id'), (SELECT MAX(user_id) FROM \"Users\"));",
  );
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e instanceof Error ? e.message : e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
