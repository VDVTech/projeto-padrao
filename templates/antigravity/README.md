# Templates do Google Antigravity

Arquivos para quem vai desenvolver no [Google Antigravity](https://antigravity.google)
— a IDE agêntica do Google, um caminho **completo** (como o Claude Code), o
"Caminho D".

> O guia completo (instalar, entrar, clonar, desenvolvimento contínuo) está em
> [`../../docs/usando-com-antigravity.md`](../../docs/usando-com-antigravity.md).

## Como ele segue os padrões da Pronix

Diferente do Lovable e do Gemini Canvas (onde você **cola** um "Conhecimento"), o
Antigravity lê **sozinho** o arquivo [`../../AGENTS.md`](../../AGENTS.md) na raiz do
projeto ao abri-lo. Esse arquivo tem os mesmos padrões do `CLAUDE.md`. **Você não
precisa configurar nada.**

| Arquivo | Para que serve | O que fazer com ele |
| --- | --- | --- |
| [`../../AGENTS.md`](../../AGENTS.md) | Padrões do projeto (lido automaticamente). | Nada — já vem no projeto e o Antigravity lê sozinho. |
| [`prompt-inicial.md`](prompt-inicial.md) | Primeira tarefa + pedidos do dia a dia. | Copie, troque o que está entre `[colchetes]` e cole no painel do agente. |

## Ordem de uso

1. Instale o Git e o Node.js 20 (passos 1 e 2 do Caminho A), se ainda não tiver.
2. Baixe e instale o Antigravity em [antigravity.google](https://antigravity.google);
   entre com a conta combinada com a Tecnologia.
3. Clone/abra o `projeto-padrao` no Antigravity.
4. Cole o **`prompt-inicial.md`** no painel do agente e descreva sua ideia.

> ⚠️ Caminho completo: valem as regras de segurança e Git de sempre. Commits só
> quando você pedir; dados reais só via Pacote de Dados Padrão; nunca commite `.env`.
