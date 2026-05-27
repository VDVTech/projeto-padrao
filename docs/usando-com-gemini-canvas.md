# ✨ Usando com o Gemini Canvas

> **Para quem é este documento:** pessoas da Pronix que querem **prototipar a
> parte visual** de uma ideia bem rápido, usando o [Gemini
> Canvas](https://gemini.google/overview/canvas/) (o espaço do app do Gemini que
> escreve e pré-visualiza apps no navegador) **e** para o Claude Code, quando
> estiver ajudando a preparar/orientar um protótipo feito lá.

> **Resumo de uma linha:** o Gemini Canvas é o caminho mais **leve e visual** —
> ótimo para ver uma ideia "de pé" em minutos. Ele **não tem backend, banco de
> dados nem login de verdade**. Use-o para validar a aparência e o fluxo de telas;
> quando precisar guardar dados, suba para o **Lovable**, e quando virar sistema
> de verdade, para o **Claude Code**.

---

## Índice

1. [Os três caminhos (onde o Gemini Canvas entra)](#1-os-três-caminhos-onde-o-gemini-canvas-entra)
2. [O que o Gemini Canvas é — e o que ele não é](#2-o-que-o-gemini-canvas-é--e-o-que-ele-não-é)
3. [Passo a passo para começar](#3-passo-a-passo-para-começar)
4. [Visual e marca no Gemini Canvas](#4-visual-e-marca-no-gemini-canvas)
5. [Privacidade e "segurança" (a regra mais importante aqui)](#5-privacidade-e-segurança-a-regra-mais-importante-aqui)
6. [Dados de mentira com nomes de verdade](#6-dados-de-mentira-com-nomes-de-verdade)
7. [Quando "graduar" para o Lovable ou o Claude Code](#7-quando-graduar-para-o-lovable-ou-o-claude-code)
8. [Checklist do protótipo no Gemini Canvas](#8-checklist-do-protótipo-no-gemini-canvas)

---

## 1. Os três caminhos (onde o Gemini Canvas entra)

Pense nos caminhos como uma **escada** — comece simples e suba conforme a ideia
cresce. Os três seguem a marca e as boas práticas da Pronix.

| | **Caminho C · Gemini Canvas** | **Caminho B · Lovable** | **Caminho A · Claude Code** |
| --- | --- | --- | --- |
| Para quê | Protótipo **visual** rápido | Protótipo com **dados** | **Sistema** para durar |
| Onde | Navegador | Navegador | Computador |
| Backend / banco | ❌ Não tem | ✅ Supabase | ✅ NestJS + Prisma |
| Login de verdade | ❌ Só aparência | ✅ Supabase Auth | ✅ JWT |
| Integra ao hub | Só a ideia/visual | Dados, com retrabalho de front | Sim (caminho natural) |

> **Gemini Canvas = ponto de partida.** Validou a cara e o fluxo? Leve a ideia
> para o Lovable (se precisar de banco/login) ou para o Claude Code (se for virar
> produto). Veja a seção 7.

---

## 2. O que o Gemini Canvas é — e o que ele não é

O **Canvas** é uma área do app do Gemini onde a IA escreve o código e mostra uma
**pré-visualização ao vivo** ao lado. Você descreve em português, ele monta as
telas, e você vai ajustando pela conversa.

**É bom para:**

- Landing pages, telas de demonstração, mockups navegáveis.
- Mostrar uma ideia para alguém decidir ("é mais ou menos assim que vai ser").
- Explorar layout, cores e fluxo **antes** de investir em algo maior.

**O que ele NÃO faz (e por isso é "só protótipo"):**

- ❌ **Não tem backend nem banco de dados.** O que parece "salvo" some quando a
  página recarrega (no máximo fica na memória do navegador).
- ❌ **Não tem login de verdade.** Uma tela de "login" ali é só aparência — não
  protege nada.
- ❌ **Não guarda dados reais com segurança.** É uma ferramenta externa (Google);
  trate tudo como público e descartável.

Tecnicamente ele gera **front-end** (HTML/React + Tailwind) — a mesma família do
nosso padrão de estilo, o que ajuda a manter a "cara da Pronix" (seção 4).

---

## 3. Passo a passo para começar

> Tudo no navegador, com uma conta Google. Você não instala nada.

1. **Acesse o Gemini** em [gemini.google.com](https://gemini.google.com) e entre
   com sua conta. **Confirme com o time de Tecnologia** qual conta usar (uma conta
   Pro/Ultra dá acesso ao modelo mais capaz e a projetos maiores).
2. **(Recomendado) Crie um "Gem" com o Conhecimento da Pronix.** Um *Gem* é uma
   versão do Gemini com **instruções fixas salvas na sua conta** — o equivalente
   ao "Conhecimento" do Lovable. Em **"Explorar Gems" → "Novo Gem"**, cole o
   conteúdo de
   [`../templates/gemini-canvas/conhecimento-gemini-canvas.md`](../templates/gemini-canvas/conhecimento-gemini-canvas.md)
   no campo de instruções e salve. Assim, todo protótipo já nasce com a marca, as
   boas práticas e os nomes de dados certos.

   > **Sem Gem?** Tudo bem: cole esse mesmo texto **no começo da conversa**, antes
   > de descrever a ideia. Só lembre de recolá-lo se abrir uma conversa nova.

3. **Abra o Canvas e descreva sua ideia.** Ligue o **Canvas** e cole o
   [`../templates/gemini-canvas/prompt-inicial.md`](../templates/gemini-canvas/prompt-inicial.md),
   trocando a parte entre colchetes. O Gemini monta as telas e mostra a
   pré-visualização ao lado.
4. **Ajuste pela conversa.** Peça mudanças com suas palavras ("deixe o botão
   roxo", "adicione uma tela de lista"). Veja o resultado na hora.
5. **Compartilhe ou exporte.** Use as opções do Canvas para **compartilhar** a
   pré-visualização ou **copiar o código** — útil para mostrar para o time ou para
   levar a ideia adiante (seção 7).

---

## 4. Visual e marca no Gemini Canvas

O Canvas usa **Tailwind**, então dá para deixar com a cara da Pronix facilmente.
Isso já vem no Conhecimento (seção 3), mas aqui está o essencial — as mesmas
regras de [`estilizacao-e-design-system.md`](estilizacao-e-design-system.md):

- **Cores da marca:** **Amarelo `#FFC600`** = ação principal/destaque;
  **Roxo `#8249DA`** = ênfase; **Preto quente `#17130D`** = texto.
- Use **variáveis de cor (tokens)** e classes do Tailwind, não cores soltas
  espalhadas — assim o **dark mode** funciona e fica fácil de ajustar.
- **Componentes reutilizáveis** (um botão, um card) em vez de repetir o mesmo
  bloco; visual no estilo **shadcn/ui** (cantos arredondados, sombras suaves).
- Ícones no estilo **lucide**; textos em **pt-BR**; contraste e foco visível
  (acessibilidade).

> Você não precisa decorar nada disso: está tudo no
> [`conhecimento-gemini-canvas.md`](../templates/gemini-canvas/conhecimento-gemini-canvas.md).
> A paleta completa (com dark mode) está em
> [`../templates/frontend/globals.css`](../templates/frontend/globals.css).

---

## 5. Privacidade e "segurança" (a regra mais importante aqui)

Como **não há backend**, não existe "segurança de servidor" para configurar. A
preocupação aqui é **privacidade**: o Gemini Canvas é uma ferramenta **externa** e
o protótipo é **visual e descartável**. Então:

- 🚫 **Nunca cole dados reais da empresa** (clientes, mentorados, contratos,
  valores, e-mails reais). Use **dados de exemplo/fictícios** (seção 6).
- 🚫 **Nunca cole segredos** (senhas, chaves de API, tokens). Não há onde guardá-los
  com segurança, e é uma ferramenta de terceiros.
- ⚠️ **Login ali é só aparência.** Não trate nenhuma tela do Canvas como se
  protegesse informação de verdade.
- ✅ Trate tudo como **público**: imagine que qualquer pessoa poderia ver. Se isso
  não pode acontecer com a informação, ela não entra no Canvas.

> Resumo: a regra de ouro da Pronix ("seguro por padrão, nunca exponha dado
> sensível") aqui vira **"protótipo visual com dados de mentira"**. Dados reais e
> login de verdade só nos Caminhos B e A.

---

## 6. Dados de mentira com nomes de verdade

Mesmo sendo só visual, vale um truque que torna a evolução futura mais barata:
**use dados de exemplo com os mesmos nomes de campo do hub**. Assim, quando a
ideia subir para o Lovable ou o Claude Code, as telas já "falam a língua certa".

Siga os nomes canônicos do
[`../pacote-dados-padrao/dicionario-de-dados.md`](../pacote-dados-padrao/dicionario-de-dados.md).
Por exemplo, uma lista de mentorados de mentira pode usar:

```ts
// dados de EXEMPLO (fictícios) — mesmos nomes de campo do hub
const mentorados = [
  { id: 1, user_id: 101, company_name: "Loja Exemplo", status_id: 1 },
  { id: 2, user_id: 102, company_name: "Padaria Demo",  status_id: 1 },
];
```

- Use os nomes como `user_id`, `company_name`, `status_id`, `role_id`,
  `product_name` — não invente `nomeEmpresa` ou `idCliente`.
- Respeite os enums (ex.: `tipo_produto` ∈ {`MENTORIA`, `IMERSAO`}).
- **Tudo fictício.** Nada de gente, e-mail ou valor real (ver seção 5).

---

## 7. Quando "graduar" para o Lovable ou o Claude Code

O Gemini Canvas é o **degrau 1**. Suba quando a ideia pedir:

- **Precisa guardar dados ou ter login de verdade?** → vá para o **Lovable**
  ([`usando-com-lovable.md`](usando-com-lovable.md)). Ele tem banco (Supabase) e
  autenticação.
- **Vai virar um sistema interno de verdade, que um dia se junta ao hub?** → vá
  para o **Claude Code** ([`arquitetura-e-estrutura.md`](arquitetura-e-estrutura.md)).

**O que se aproveita do protótipo do Canvas:**

- ✅ A **direção visual** (cores, layout, fluxo de telas) — já alinhada à marca.
- ✅ O **código de front-end** como referência para reconstruir no padrão.
- ✅ A **ideia validada** e os nomes de dados (se você seguiu a seção 6).
- ⚠️ O código do Canvas **não** vira o sistema final direto — é ponto de partida,
  não fundação. Front e back de verdade são feitos nos Caminhos B/A.

> Dica: ao migrar, leve o código do Canvas e diga ao Lovable/Claude "use isto como
> referência visual, mas siga os padrões da Pronix".

---

## 8. Checklist do protótipo no Gemini Canvas

- [ ] Conta confirmada com a Tecnologia.
- [ ] Conhecimento aplicado (via **Gem** ou colado no início da conversa).
- [ ] Cores da marca (`#FFC600`, `#8249DA`) via tokens; testado claro **e** escuro.
- [ ] Componentes reutilizáveis; ícones lucide; textos em pt-BR.
- [ ] **Nenhum dado real** e **nenhum segredo** colados (tudo fictício).
- [ ] Dados de exemplo usando os **nomes canônicos** do Pacote de Dados Padrão.
- [ ] Ciente de que login/“dados salvos” ali são só aparência.
- [ ] Decidi o próximo degrau (Lovable ou Claude Code) se a ideia "vingar".

---

### Para o Claude Code

Se você (Claude) estiver ajudando alguém que prototipou no Gemini Canvas: trate o
código dele como **referência visual**, não como base do sistema. Reconstrua no
padrão (Caminho A/B), aplique a marca via tokens semânticos, e reaproveite os
**nomes de dados canônicos** se o protótipo os usou. Reforce a regra: dados reais e
login de verdade **nunca** no Canvas. Em conflito entre rápido e seguro/correto,
escolha seguro e avise.
