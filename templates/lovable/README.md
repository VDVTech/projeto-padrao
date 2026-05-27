# Templates do Lovable

Arquivos prontos para quem vai construir um protótipo/MVP no
[Lovable](https://lovable.dev) seguindo os padrões da Pronix. São o equivalente, no
mundo do Lovable, ao `CLAUDE.md` e ao prompt inicial usados com o Claude Code.

> O guia completo (quando usar, segurança no Supabase, dados, migração) está em
> [`../../docs/usando-com-lovable.md`](../../docs/usando-com-lovable.md).

| Arquivo                                              | Para que serve                                                  | O que fazer com ele                                                                       |
| ---------------------------------------------------- | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| [`conhecimento-lovable.md`](conhecimento-lovable.md) | Instruções fixas do projeto (marca, segurança, nomes de dados). | Copie **tudo** e cole na área **Knowledge / Project instructions** do projeto no Lovable. |
| [`prompt-inicial.md`](prompt-inicial.md)             | Primeira mensagem (e mensagens de banco/publicação).            | Copie, troque o que está entre `[colchetes]` pela sua ideia e cole no chat do Lovable.    |

## Ordem de uso

1. Crie a conta e o projeto no Lovable.
2. Cole o **`conhecimento-lovable.md`** nas instruções do projeto.
3. Cole o **`prompt-inicial.md`** no chat e descreva sua ideia.
4. Quando precisar guardar dados, conecte o Supabase e siga o
   [Pacote de Dados Padrão](../../pacote-dados-padrao/README.md).
5. Conecte ao GitHub para versionar e permitir a migração futura.

> ⚠️ **Nunca** suba dados reais da empresa para este repositório. No Lovable, os
> dados reais ficam **só** no Supabase do projeto.
