# 💗 Usando com o Lovable

> **Para quem é este documento:** pessoas da Pronix que preferem construir no
> [Lovable](https://lovable.dev) (uma IA que monta apps conversando no navegador)
> **e** para o Claude Code, quando estiver ajudando a preparar/configurar um
> projeto que vai viver no Lovable.

> **Resumo de uma linha:** o Lovable é ótimo para **protótipos e telas rápidas**;
> o **Claude Code continua sendo o caminho principal** para sistemas que vão
> crescer e se juntar ao hub Pronix. Os dois seguem os mesmos padrões de marca,
> segurança e dados — então um protótipo do Lovable não é trabalho jogado fora.

---

## Índice

- [💗 Usando com o Lovable](#-usando-com-o-lovable)
  - [Índice](#índice)
  - [1. Quando usar Lovable e quando usar Claude Code](#1-quando-usar-lovable-e-quando-usar-claude-code)
  - [2. O que o Lovable usa por baixo (e onde diverge do padrão Pronix)](#2-o-que-o-lovable-usa-por-baixo-e-onde-diverge-do-padrão-pronix)
  - [3. Passo a passo para começar no Lovable](#3-passo-a-passo-para-começar-no-lovable)
  - [4. Visual e marca no Lovable](#4-visual-e-marca-no-lovable)
  - [5. Segurança no Lovable + Supabase](#5-segurança-no-lovable--supabase)
  - [6. Dados: seguir o Pacote de Dados Padrão](#6-dados-seguir-o-pacote-de-dados-padrão)
  - [7. Quando o protótipo "vingar": migrar para o hub](#7-quando-o-protótipo-vingar-migrar-para-o-hub)
  - [8. Checklist do projeto Lovable](#8-checklist-do-projeto-lovable)
    - [Para o Claude Code](#para-o-claude-code)

---

## 1. Quando usar Lovable e quando usar Claude Code

As duas formas constroem aplicações conversando em português. A diferença está
no **objetivo** e no **alcance**.

| Use **Lovable** quando…                                       | Use **Claude Code** quando…                                                     |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Quer **validar uma ideia rápido** (protótipo, demo, landing). | Está construindo um **sistema para durar** e crescer.                           |
| Quer trabalhar **100% no navegador**, sem instalar nada.      | Pode preparar o computador uma vez (Git, Node, Claude Code).                    |
| As telas e um banco simples já resolvem.                      | Precisa do **backend padrão da Pronix** (NestJS + Prisma) para integrar ao hub. |
| Está testando com poucos usuários.                            | O projeto vai virar produto interno de verdade.                                 |

> **Não é "um melhor que o outro".** É a ferramenta certa para o momento. Comece
> no Lovable se isso te faz andar mais rápido — se o projeto "vingar", a seção 7
> explica como evoluir para o padrão principal sem perder o trabalho de dados.

---

## 2. O que o Lovable usa por baixo (e onde diverge do padrão Pronix)

O Lovable gera o app com uma tecnologia **diferente** da nossa em alguns pontos.
Vale saber onde elas batem e onde divergem — é isso que torna a migração futura
mais fácil ou mais cara.

| Camada             | Padrão Pronix (Claude Code) | Lovable                                    | Combina?                                            |
| ------------------ | --------------------------- | ------------------------------------------ | --------------------------------------------------- |
| Linguagem          | TypeScript                  | TypeScript                                 | ✅ Igual                                            |
| Estilo             | Tailwind + shadcn/ui        | Tailwind + shadcn/ui                       | ✅ **Igual** — aproveite os tokens da marca         |
| Framework do front | Next.js 15 (App Router)     | React + **Vite** (SPA) + React Router      | ⚠️ Diverge (o front teria que ser refeito p/ o hub) |
| Backend            | NestJS + Prisma             | **Supabase** (banco + auth + funções)      | ⚠️ Estrutura diferente                              |
| Banco de dados     | PostgreSQL                  | PostgreSQL (dentro do Supabase)            | ✅ **Igual por baixo**                              |
| Validação          | Zod                         | Zod (use nas Edge Functions e formulários) | ✅ Igual                                            |

**A leitura prática disso:**

- A **parte visual** (Tailwind + shadcn/ui + cores da marca) é praticamente
  idêntica — então dá para fazer o Lovable "parecer da Pronix" facilmente (seção 4).
- O **banco é PostgreSQL** nos dois casos. Se você usar os **mesmos nomes de
  campo/tipos** do Pacote de Dados Padrão (seção 6), trazer os **dados** para o
  hub depois fica fácil.
- O que **não** migra direto é a estrutura do código (Vite vs. Next, Supabase vs.
  NestJS). Por isso o Lovable é tratado como caminho de **protótipo**: as telas
  podem ser refeitas no padrão, mas os **dados e o aprendizado** seguem com você.

---

## 3. Passo a passo para começar no Lovable

> Tudo acontece no navegador. Você não instala nada.

1. **Crie sua conta** em [lovable.dev](https://lovable.dev) com o e-mail da
   empresa (`@Pronixgroup.com.br`). **Confirme com o time de Tecnologia** qual conta
   ou plano usar, para o uso cair no lugar certo.
2. **Crie um projeto novo.**
3. **Cole o "Conhecimento" (Knowledge) do projeto.** O Lovable tem uma área de
   instruções fixas — o equivalente ao nosso `CLAUDE.md`. Abra
   [`../templates/lovable/conhecimento-lovable.md`](../templates/lovable/conhecimento-lovable.md),
   **copie tudo** e cole na seção de **Knowledge / instruções** do projeto (em
   Settings/Configurações do projeto). Isso faz o Lovable seguir marca, segurança
   e nomes de dados da Pronix automaticamente.

   > A localização exata da área de "Knowledge" pode mudar conforme o Lovable
   > atualiza. Se não achar, procure por **"Knowledge"**, **"Instructions"** ou
   > **"Project settings"**.

4. **Descreva sua ideia.** Use como base o
   [`../templates/lovable/prompt-inicial.md`](../templates/lovable/prompt-inicial.md):
   cole no chat, trocando a parte entre colchetes pela sua ideia.
5. **Ative o banco de dados quando precisar guardar informações.** Peça ao
   Lovable para **conectar o Supabase** (ou ativar o **Lovable Cloud**, que é o
   Supabase por baixo) e para **criar as tabelas seguindo o Pacote de Dados
   Padrão** (seção 6).
6. **Conecte ao GitHub.** No editor do Lovable, use **"Connect to GitHub"**. Isso
   versiona o código (histórico, segurança) e é o que permite trazer o projeto
   para o padrão da empresa mais tarde. Combine com a Tecnologia o repositório
   certo dentro da organização **[VDVTech](https://github.com/VDVTech)** (o GitHub
   da Pronix).

---

## 4. Visual e marca no Lovable

Boa notícia: o Lovable já usa **Tailwind + shadcn/ui**, igual a nós. Então é só
dar a ele a **paleta da marca** e as regras de uso. Isso já vem embutido no
arquivo de Conhecimento (seção 3), mas aqui está o porquê e o conteúdo:

**Regras (as mesmas de [`estilizacao-e-design-system.md`](estilizacao-e-design-system.md)):**

- Use **tokens semânticos** (`bg-primary`, `text-foreground`, `bg-card`…), nunca
  cor fixa em hex/`style`. Assim o **dark mode** funciona sozinho.
- Componentes de **shadcn/ui**; ícones **lucide**; feedback com **toast** (sonner
  ou o toast do shadcn), nunca `alert()`.
- Marca: **Amarelo `#FFC600`** = ação principal (`primary`); **Roxo `#8249DA`** =
  ênfase (`accent`); **Preto quente `#17130D`** = texto.

Peça ao Lovable para colocar **estes tokens** no `src/index.css` (o Lovable usa
`index.css`, não `globals.css`, mas os tokens são os mesmos):

```css
:root {
  --background: oklch(0.95 0.01 65);
  --foreground: oklch(0.11 0.01 60);
  --card: oklch(0.99 0.005 65);
  --primary: oklch(0.85 0.17 95); /* #FFC600 Amarelo */
  --primary-foreground: oklch(0.11 0.01 60);
  --accent: oklch(0.55 0.22 285); /* #8249DA Roxo */
  --accent-foreground: oklch(0.99 0 0);
  --destructive: oklch(0.55 0.22 25);
  --border: oklch(0.8 0.01 65);
  --ring: oklch(0.85 0.17 95);
  --radius: 0.75rem;
}
.dark {
  --background: oklch(0.15 0.008 280);
  --foreground: oklch(0.93 0.005 280);
  --card: oklch(0.2 0.01 280);
  --primary: oklch(0.85 0.17 95);
  --primary-foreground: oklch(0.11 0.01 60);
  --accent: oklch(0.55 0.22 285);
  --border: oklch(0.3 0.008 280);
  --ring: oklch(0.85 0.17 95);
}
```

> A paleta completa (charts, sidebar, fontes) está em
> [`../templates/frontend/globals.css`](../templates/frontend/globals.css). Para um
> protótipo, os tokens acima já dão a "cara da Pronix".

---

## 5. Segurança no Lovable + Supabase

As regras de [`seguranca-de-dados.md`](seguranca-de-dados.md) continuam valendo —
só mudam **onde** você as aplica, porque o backend agora é o Supabase. Trate todo
dado vindo do navegador como **hostil** e proteja **no servidor (Supabase)**, não
só na tela.

**1. Segredos — nunca no navegador.**

- A `URL` e a **chave pública (anon key)** do Supabase **podem** aparecer no app
  (são públicas por design, como as `VITE_*`/`NEXT_PUBLIC_*`).
- A **`service_role key`** e qualquer token de terceiros (Google, Mercado Livre,
  Conta Azul…) são **segredos**: ficam **só** nas **Edge Functions** / nos
  **Secrets do Supabase**, **nunca** no código do front.
- ⚠️ Variáveis `VITE_*` viram texto público no navegador — **não** coloque
  segredo nelas. É a mesma armadilha do `NEXT_PUBLIC_*`.

**2. Autenticação — use o Supabase Auth.** Não invente login próprio nem guarde
senha você mesmo: o Supabase já faz o hash com segurança. Mensagem de erro de
login **genérica** ("credenciais inválidas").

**3. Autorização — ligue o RLS (a regra mais importante do Supabase).** O **Row
Level Security** é o equivalente ao nosso "guard global no backend": **ative RLS
em TODA tabela** e escreva políticas explícitas. Sem RLS, a chave pública deixa
**qualquer pessoa** ler/escrever sua tabela pelo navegador.

- _Seguro por padrão:_ RLS ligado = tudo negado até você liberar.
- Cada usuário só enxerga/edita **o que é dele** (políticas por `auth.uid()`),
  espelhando os escopos `SELF`/`DEPARTMENT`/`ALL` do hub.
- Esconder um botão na tela **não** é segurança — a regra que vale é a política
  RLS no banco.

**4. Validação.** Valide entrada nas **Edge Functions** com **Zod**; em
formulários, `react-hook-form` + `zodResolver`. Não confie na validação só da
tela.

**5. Lógica sensível fica em Edge Function**, não no front. Pagamento, envio de
e-mail, integração com API externa e qualquer coisa que use segredo roda no
servidor (Edge Function), nunca no navegador.

**6. Antes de publicar:** confira no painel do Supabase os **avisos do Security
Advisor** (ele aponta tabelas sem RLS) e resolva todos.

---

## 6. Dados: seguir o Pacote de Dados Padrão

Esta é a parte que **mais economiza trabalho** no futuro. O Supabase é
PostgreSQL — o mesmo banco do hub. Se as tabelas do Lovable usarem **os mesmos
nomes de campo, tipos e enums** do
[`../pacote-dados-padrao/`](../pacote-dados-padrao/README.md), trazer os dados
para o hub depois é quase um `INSERT ... SELECT`.

**Regras ao modelar dados de domínio** (usuário, mentorado, especialista, CS,
closer, produto, valor, jornada):

- Use os **nomes canônicos** do
  [`dicionario-de-dados.md`](../pacote-dados-padrao/dicionario-de-dados.md). Ex.:
  tabela `Mentorados` com `user_id`, `status_id`, `contrato_id`…; `Users` com
  `user_id`, `name`, `username`, `email`, `role_id`, `status`.
- Respeite os **enums e IDs canônicos**: ex. **role MENTORADO = 4**, colaborador
  **ATIVO = `collab_status_id` 8**, `regime_tributario` ∈ {`SIMPLES_NACIONAL`,
  `LUCRO_PRESUMIDO`, `LUCRO_REAL`, `MEI`, `ISENTO`, `PESSOA_FISICA`}.
- Prefira **IDs inteiros** (como no hub) a `uuid` para as entidades de domínio —
  facilita o casamento na migração.
- ⚠️ **Nunca** comite/suba dados reais da empresa para este repositório. No
  Lovable, dados reais ficam **só** no Supabase do projeto. A senha (`password`),
  tokens e 2FA **não** são dados que você modela à mão — auth é do Supabase.

> **Quer popular com dados reais?** O Pacote de Dados Padrão é baixado por uma
> **rota autenticada do backend do hub** (`GET /api/pacote-dados-padrao`), com uma
> chave que o time de Tecnologia fornece. O `seed.ts` daquele pacote pressupõe
> Prisma; no Supabase, peça ao Lovable para importar o mesmo JSON respeitando os
> nomes de tabela/campo. Combine o acesso com a Tecnologia.

---

## 7. Quando o protótipo "vingar": migrar para o hub

Como o protótipo do Lovable foi feito seguindo marca, segurança e **nomes de
dados** da Pronix, evoluí-lo custa pouco:

- **Dados (a parte fácil):** o banco é PostgreSQL com os nomes canônicos, então
  vale a mesma lógica de
  [`migracao-para-o-hub.md`](../pacote-dados-padrao/migracao-para-o-hub.md):
  registros que vieram do pacote já existem no hub; o trabalho é inserir os
  **novos** e remapear as FKs.
- **Telas (refazer no padrão):** o front do Lovable é Vite/React; o hub é
  Next.js. O Claude Code reconstrói as telas no padrão principal reaproveitando
  os componentes shadcn e os tokens da marca (que já são compatíveis).
- **Backend (do Supabase para o NestJS):** as regras (auth, RLS, validação)
  viram guards/serviços NestJS. As Edge Functions viram endpoints.

> **Antes de migrar, combine com a Tecnologia.** O importante: por ter nascido
> nos padrões certos, a conversa de "trazer pro hub" é viável — não um recomeço
> do zero.

---

## 8. Checklist do projeto Lovable

- [ ] Conta criada com e-mail da empresa (conta/plano confirmados com a Tecnologia).
- [ ] "Conhecimento" (Knowledge) colado no projeto.
- [ ] Tokens da marca aplicados (`#FFC600`, `#8249DA`) via tokens semânticos; testado em claro **e** escuro.
- [ ] Nenhum segredo no front (sem `service_role`/tokens em `VITE_*` ou no código).
- [ ] Login pelo **Supabase Auth** (sem senha gerenciada à mão).
- [ ] **RLS ativo em todas as tabelas**, com políticas explícitas; Security Advisor sem alertas.
- [ ] Entrada validada com Zod (Edge Functions e formulários).
- [ ] Tabelas de domínio com nomes/tipos/enums do Pacote de Dados Padrão.
- [ ] Sem dados reais commitados; dados reais só no Supabase do projeto.
- [ ] Projeto conectado ao GitHub na organização **VDVTech** (o GitHub da Pronix).

---

### Para o Claude Code

Se você (Claude) estiver ajudando a preparar um projeto que vai viver no Lovable:
gere o arquivo de **Conhecimento** e o **prompt inicial** a partir de
[`../templates/lovable/`](../templates/lovable/README.md), aplique a paleta da
marca via tokens semânticos, oriente a ligar **RLS** em todas as tabelas do
Supabase e a modelar dados de domínio com os **nomes canônicos** do Pacote de
Dados Padrão. Em conflito entre rápido e seguro/correto, escolha seguro e avise.
