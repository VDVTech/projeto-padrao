# Prompt inicial para o Lovable

> Depois de criar o projeto e colar o **Conhecimento**
> ([`conhecimento-lovable.md`](conhecimento-lovable.md)) nas instruções do
> projeto, cole a mensagem abaixo no chat do Lovable. Troque a parte entre
> **[colchetes]** pela sua ideia.

```
Quero criar um [site / sistema / protótipo] que [descreva em uma frase o que ele faz].

Estou na Pronix Group e já colei o Conhecimento do projeto nas instruções. Por favor:
1. Siga aquele Conhecimento: marca (amarelo #FFC600 e roxo #8249DA via tokens
   semânticos), dark mode automático, shadcn/ui, ícones lucide e textos em pt-BR.
2. Comece pelo núcleo essencial das telas. Sem complexidade que eu não pedi.
3. Me explique, em linguagem simples, o que você fez e o que vem a seguir.

Pode começar.
```

---

## Quando for guardar dados (banco)

Quando o protótipo precisar **salvar informações**, peça:

```
Agora preciso guardar dados. Conecte o Supabase (ou ative o Lovable Cloud) e:
1. Crie as tabelas seguindo os nomes/tipos/enums do Conhecimento (padrão de dados
   da Pronix) — ex.: Users(user_id, name, username, email, role_id, status),
   Mentorados(id, user_id, status_id, ...), com IDs inteiros.
2. Ative Row Level Security (RLS) em TODAS as tabelas, com políticas explícitas
   (cada usuário só acessa o que é dele).
3. Use o Supabase Auth para login. Não gerencie senha manualmente.
4. Valide as entradas com Zod.

Me mostre quais tabelas e políticas você criou.
```

## Quando for publicar / versionar

```
Quero versionar e publicar:
1. Conecte este projeto ao GitHub (vou indicar o repositório dentro da organização VDVTech — o GitHub da Pronix).
2. Antes de publicar, verifique o Security Advisor do Supabase e resolva os
   alertas (principalmente tabelas sem RLS).
```

---

## Dicas para pedir bem (igual ao Claude Code)

- **Seja específico:** "uma tela de cadastro de clientes com nome, e-mail e
  telefone" é melhor que "um cadastro".
- **Um pedido por vez:** peça uma coisa, veja o resultado, peça a próxima.
- **Deu erro?** Copie a mensagem inteira e cole pro Lovable pedindo a correção.
- **Quer trazer pro padrão principal depois?** Veja
  [`../../docs/usando-com-lovable.md`](../../docs/usando-com-lovable.md), seção 7.
