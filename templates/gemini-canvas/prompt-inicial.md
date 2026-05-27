# Prompt inicial para o Gemini Canvas

> Depois de criar o **Gem** com o Conhecimento
> ([`conhecimento-gemini-canvas.md`](conhecimento-gemini-canvas.md)) — ou de colar
> esse texto no começo da conversa — **ligue o Canvas** e cole a mensagem abaixo,
> trocando a parte entre **[colchetes]** pela sua ideia.

```
Monte um protótipo VISUAL no Canvas de [descreva em uma frase a ideia / as telas].

Estou na Pronix e quero validar a aparência e o fluxo (sem backend, sem login de
verdade). Por favor:
1. Siga o Conhecimento da Pronix: marca (amarelo #FFC600 e roxo #8249DA via tokens),
   dark mode, componentes no estilo shadcn/ui, ícones lucide e textos em pt-BR.
2. Use dados de EXEMPLO fictícios, com os nomes de campo do hub (ex.: user_id,
   company_name, product_name). Nada de dado real.
3. Comece pelo essencial das telas; me mostre a pré-visualização.
4. Me explique, em linguagem simples, o que você montou.

Pode começar.
```

---

## Para iterar (peça uma coisa por vez)

```
Ajuste o protótipo:
- [ex.: troque o botão principal para roxo]
- [ex.: adicione uma tela de lista de clientes com busca]
- [ex.: deixe o cabeçalho fixo no topo]

Mantenha a marca e o dark mode. Me mostre a prévia depois.
```

## Quando a ideia "vingar"

- Precisa **guardar dados** ou ter **login de verdade**? Suba para o **Lovable** —
  veja [`../../docs/usando-com-lovable.md`](../../docs/usando-com-lovable.md).
- Vai virar um **sistema de verdade**? Vá para o **Claude Code** — veja
  [`../../docs/arquitetura-e-estrutura.md`](../../docs/arquitetura-e-estrutura.md).
- Em qualquer caso, leve o código do Canvas como **referência visual** e peça para
  reconstruir seguindo os padrões da Pronix.

---

## Dicas para pedir bem

- **Seja específico:** "uma tela de cadastro com nome, e-mail e telefone" é melhor
  que "um cadastro".
- **Um pedido por vez:** peça, veja a prévia, peça o próximo ajuste.
- **Não cole dado real nem segredo** — só exemplos fictícios.
