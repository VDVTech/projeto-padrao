# Conhecimento do projeto — Padrões Pronix Group

> Cole **todo** este texto na área de **Knowledge / Project instructions** do seu
> projeto no Lovable. Ele faz o Lovable seguir a marca, a segurança e os nomes de
> dados da Pronix automaticamente. É o equivalente, no Lovable, ao `CLAUDE.md`.

---

Você está construindo um MVP/protótipo para a **Pronix Group**. Siga estas regras
em tudo que gerar. Em conflito entre "fazer rápido" e "fazer seguro/correto",
escolha **seguro/correto** e me avise.

## Idioma

- Todo o texto da interface, comentários, mensagens e nomes voltados ao usuário
  em **português do Brasil (pt-BR)**.

## Marca e visual

- Use **Tailwind + shadcn/ui** (você já usa) com **tokens semânticos**
  (`bg-primary`, `text-foreground`, `bg-card`, `text-muted-foreground`…).
  **Nunca** use cor fixa em hex ou `style` inline — isso quebra o dark mode.
- Paleta da marca:
  - **Amarelo `#FFC600`** → ação principal / destaque (`primary`, `ring`).
  - **Roxo `#8249DA`** → ênfase / ação secundária (`accent`).
  - **Preto quente `#17130D`** → texto principal (`foreground`).
- Coloque estes tokens no `src/index.css` (claro e escuro):

```css
:root {
  --background: oklch(0.95 0.01 65);
  --foreground: oklch(0.11 0.01 60);
  --card: oklch(0.99 0.005 65);
  --card-foreground: oklch(0.11 0.01 60);
  --primary: oklch(0.85 0.17 95); /* #FFC600 */
  --primary-foreground: oklch(0.11 0.01 60);
  --accent: oklch(0.55 0.22 285); /* #8249DA */
  --accent-foreground: oklch(0.99 0 0);
  --muted: oklch(0.9 0.01 65);
  --muted-foreground: oklch(0.4 0.01 60);
  --destructive: oklch(0.55 0.22 25);
  --border: oklch(0.8 0.01 65);
  --input: oklch(0.97 0.005 65);
  --ring: oklch(0.85 0.17 95);
  --radius: 0.75rem;
}
.dark {
  --background: oklch(0.15 0.008 280);
  --foreground: oklch(0.93 0.005 280);
  --card: oklch(0.2 0.01 280);
  --card-foreground: oklch(0.93 0.005 280);
  --primary: oklch(0.85 0.17 95);
  --primary-foreground: oklch(0.11 0.01 60);
  --accent: oklch(0.55 0.22 285);
  --accent-foreground: oklch(0.97 0 0);
  --muted: oklch(0.26 0.008 280);
  --muted-foreground: oklch(0.58 0.008 280);
  --destructive: oklch(0.6 0.22 25);
  --border: oklch(0.3 0.008 280);
  --input: oklch(0.2 0.01 280);
  --ring: oklch(0.85 0.17 95);
}
```

- Suporte a **dark mode** por classe `.dark` no `<html>`. Como tudo usa tokens,
  as telas se adaptam sozinhas — evite escrever `dark:` em todo lugar.
- Ícones: **lucide-react**. Componentes: **shadcn/ui** (não reinvente
  botão/input/dialog). Feedback ao usuário: **toast** (nunca `alert()`).
- Garanta contraste, foco visível e navegação por teclado.

## Segurança (regras rígidas — backend é o Supabase)

- **Segredos nunca no navegador.** A URL e a **anon key** do Supabase podem
  aparecer no app; a **`service_role key`** e qualquer token de terceiros ficam
  **só** em **Edge Functions / Secrets do Supabase**. Variáveis `VITE_*` são
  públicas — não coloque segredo nelas.
- **Autenticação:** use o **Supabase Auth**. Não crie login próprio nem gerencie
  senha manualmente. Erro de login **genérico** ("credenciais inválidas").
- **Autorização:** **ative Row Level Security (RLS) em TODAS as tabelas** e
  escreva políticas explícitas (seguro por padrão: tudo negado até liberar). Cada
  usuário só acessa o que é dele (`auth.uid()`). Esconder botão na tela **não** é
  segurança — a regra que vale é a política RLS no banco.
- **Validação:** valide toda entrada com **Zod** (Edge Functions e formulários
  com `react-hook-form` + `zodResolver`). Trate dado do cliente como hostil.
- **Lógica sensível** (pagamento, e-mail, integrações com API/segredo) roda em
  **Edge Function**, nunca no front.
- Antes de publicar, resolva todos os alertas do **Security Advisor** do Supabase.

## Dados de domínio — nomes canônicos do hub Pronix

Ao modelar entidades de negócio (usuário, mentorado, especialista, CS, closer,
produto, valor/contrato, jornada), use **exatamente** estes nomes/tipos/enums —
é o que torna a migração futura para o sistema central barata:

- **Users**: `user_id` (int, PK), `name`, `username` (único), `email` (único),
  `role_id` (int), `status` (string). _Senha é do Supabase Auth — não modele._
- **Mentorados**: `id` (int, PK), `user_id` (int, único), `status_id` (int),
  `especialista_id`, `analista_id`, `closer`, `contrato_id`, `nicho_id`,
  `company_name`, `regime_tributario` ∈ {`SIMPLES_NACIONAL`, `LUCRO_PRESUMIDO`,
  `LUCRO_REAL`, `MEI`, `ISENTO`, `PESSOA_FISICA`}.
- **Colaboradores**: `id`, `user_id` (único), `position_id`, `departament_id`,
  `squad_id`, `collab_status_id`.
- **Produtos**: `id`, `product_name`, `product_id` (string única), `base_price`,
  `tipo_produto` ∈ {`MENTORIA`, `IMERSAO`}.
- **Contratos / Leads / Jornada**: sigam os mesmos nomes do dicionário de dados
  do projeto-padrao quando forem usados.
- **IDs canônicos importantes:** role **MENTORADO = 4**; colaborador
  **ATIVO = `collab_status_id` 8**. Prefira **IDs inteiros** (não `uuid`) para
  entidades de domínio.
- **Nunca** invente dados pessoais reais. Dados reais só entram via importação
  combinada com o time de Tecnologia.

## Filosofia MVP

- Comece pelo **núcleo essencial**. Adicione complexidade (tempo real, filas,
  integrações) **só quando precisar**.
- Não adicione biblioteca redundante. Não use `any` só para "passar o build".
