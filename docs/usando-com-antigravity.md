# 🪐 Usando com o Google Antigravity

> **Para quem é este documento:** pessoas da Pronix que querem construir um
> **sistema de verdade** (com backend, banco e login), mas preferem um **programa
> visual** (uma IDE) em vez do terminal do Claude Code — **e** para o próprio
> agente do Antigravity, que deve seguir os padrões da Pronix.

> **Resumo de uma linha:** o [Google Antigravity](https://antigravity.google) é uma
> **IDE com agentes de IA** (powered by Gemini 3) — bem **próximo do Claude Code**
> em poder, mas dentro de um app visual. É um caminho **completo** (Caminho D),
> não um protótipo: serve para sistemas que vão crescer e se juntar ao hub.

---

## Índice

1. [O que é, e onde entra entre os caminhos](#1-o-que-é-e-onde-entra-entre-os-caminhos)
2. [Antes de começar](#2-antes-de-começar)
3. [Passo a passo: instalar, entrar e clonar](#3-passo-a-passo-instalar-entrar-e-clonar)
4. [Como ele segue os padrões da Pronix (AGENTS.md)](#4-como-ele-segue-os-padrões-da-pronix-agentsmd)
5. [Desenvolvimento contínuo](#5-desenvolvimento-contínuo)
6. [Git e integração com o hub](#6-git-e-integração-com-o-hub)
7. [Checklist](#7-checklist)

---

## 1. O que é, e onde entra entre os caminhos

O Antigravity é uma **IDE agêntica**: um programa de computador (parecido com um
editor de código) onde **agentes de IA planejam, executam e verificam** tarefas
sozinhos — escrevendo código, rodando comandos no terminal e até abrindo o
navegador para testar. Você conversa em português e acompanha.

| | **Caminho A · Claude Code** | **Caminho D · Google Antigravity** |
| --- | --- | --- |
| O que é | Assistente no **terminal** | **IDE** (programa visual) com agentes |
| Motor de IA | Claude | Gemini 3 (e pode usar outros) |
| Para quê | Sistemas de verdade | Sistemas de verdade |
| Stack | Padrão Pronix (Next.js + NestJS + Prisma) | A mesma stack padrão |
| Integra ao hub | Sim | Sim |

> **A e D são "irmãos".** Os dois constroem sistemas completos seguindo a stack
> padrão. Escolha pelo conforto: terminal (A) ou um programa visual (D). Para
> protótipos rápidos, veja os Caminhos **B** ([Lovable](usando-com-lovable.md)) e
> **C** ([Gemini Canvas](usando-com-gemini-canvas.md)).

---

## 2. Antes de começar

O Antigravity é o programa que escreve o código, mas ele ainda precisa de duas
ferramentas-base no computador (as mesmas dos passos 1 e 2 do Caminho A):

- **Git** — para baixar (clonar) e versionar projetos.
- **Node.js 20** — a "base" que faz os sistemas rodarem.

> Se você ainda não instalou esses dois, siga os **passos 1 e 2** da landing page
> ([`../index.html`](../index.html), "Caminho A · Claude Code"). Depois volte para
> cá. O Antigravity tem um terminal embutido, então dá para rodar tudo dentro dele.

---

## 3. Passo a passo: instalar, entrar e clonar

1. **Baixe o Antigravity.** Acesse [antigravity.google](https://antigravity.google)
   e baixe a versão do seu sistema (**Windows**, macOS ou Linux). É gratuito durante
   o preview.
2. **Instale.** Abra o arquivo baixado e siga o instalador (no Windows, vá clicando
   em "Próximo/Next"; no macOS, arraste para a pasta Aplicativos).
3. **Abra o Antigravity e entre com sua conta Google.** **Confirme com o time de
   Tecnologia** qual conta usar, para o uso cair no lugar certo.
4. **Baixe (clone) o projeto-base.** Duas formas:
   - **Pela tela inicial do Antigravity:** procure por **"Clone repository"** /
     "Clonar repositório" e informe o endereço do `projeto-padrao` (confirme com a
     Tecnologia). Ele baixa e abre a pasta.
   - **Pelo terminal embutido:** abra o terminal dentro do Antigravity e cole:
     ```bash
     gh repo clone Pronix-Group/projeto-padrao
     ```
     Depois use **"Open Folder"** / "Abrir Pasta" e escolha a pasta `projeto-padrao`.

   > Já tinha clonado o projeto antes (no Caminho A)? É só usar **"Open Folder"** e
   > apontar para a pasta `projeto-padrao` que já está no seu computador.

5. **Pronto para conversar.** Com o projeto aberto, abra o painel do agente e
   descreva o que você quer (veja a seção 5). O Antigravity já vai seguir os padrões
   da Pronix automaticamente — explicado a seguir.

---

## 4. Como ele segue os padrões da Pronix (AGENTS.md)

O Antigravity lê **sozinho**, ao abrir o projeto, o arquivo
[`../AGENTS.md`](../AGENTS.md) na raiz. Esse arquivo contém os **mesmos padrões**
do [`CLAUDE.md`](../CLAUDE.md): quem é o usuário, a stack, as regras de segurança e
de dados. Ou seja: você **não precisa configurar nada** — os padrões já entram.

- O `AGENTS.md` é o padrão "cross-tool" (também usado por outras ferramentas), e o
  `CLAUDE.md` é a versão do Claude Code. Os dois são mantidos **em sincronia**.
- Para detalhe de qualquer assunto (arquitetura, estilo, segurança, dados), o agente
  e você consultam a pasta [`../docs/`](../docs/) — que é a fonte de verdade.
- Se quiser dar uma instrução só para o Antigravity, dá para criar um `GEMINI.md`
  (tem prioridade sobre o `AGENTS.md`), mas para começar **não precisa**.

> Na primeira tarefa, vale reforçar no pedido: _"leia o AGENTS.md e os documentos da
> pasta docs/ e siga aqueles padrões"_ — assim você garante o alinhamento.

---

## 5. Desenvolvimento contínuo

Aqui está a parte boa: você descreve, o agente faz, e isso se repete.

**Sua primeira tarefa.** Use como base o
[`../templates/antigravity/prompt-inicial.md`](../templates/antigravity/README.md):
descreva sua ideia em uma frase e peça para o agente ler os padrões, criar a
estrutura e ir explicando.

**Como o agente trabalha.** Ele costuma **planejar** antes (mostra uma lista de
passos), depois **executa** (escreve arquivos, roda comandos) e **verifica** (testa,
tira prints). Ele vai gerando "Artefatos" (listas de tarefas, capturas de tela) para
você acompanhar e aprovar. Você pode pausar, corrigir o rumo e aprovar passos.

**Dicas para o dia a dia (iguais às do Claude Code):**

- **Seja específico:** "uma tela de cadastro de clientes com nome, e-mail e
  telefone" é melhor que "um cadastro".
- **Um pedido por vez:** peça, veja o resultado, peça o próximo.
- **Deu erro?** Copie a mensagem (ou só aponte para ela) e peça a correção.
- **Quer ver rodando?** Peça: "como eu vejo isso no navegador?" — ele te guia (e
  muitas vezes abre sozinho).
- **Revise antes de aprovar** mudanças grandes, especialmente as que apagam ou
  sobrescrevem coisas.

**Precisa dos dados da empresa?** Igual ao Claude Code: peça _"use o Pacote de Dados
Padrão para popular o banco"_. Você vai precisar de uma chave de acesso — peça à
Tecnologia. Os dados reais **nunca** ficam no repositório.

---

## 6. Git e integração com o hub

Como é um caminho completo, valem as mesmas regras de
[`git-commits-e-prs.md`](git-commits-e-prs.md): Conventional Commits em pt-BR, criar
branch antes de mexer, e **commitar/enviar só quando você pedir**. O Antigravity tem
os controles de Git na lateral e um terminal embutido — peça ao agente para
"salvar o trabalho no Git" quando quiser.

E, como o projeto nasce na **stack padrão** (Next.js + NestJS + Prisma), se o MVP
"vingar", trazê-lo para o hub é simples — exatamente como no Caminho A. Combine com
a Tecnologia quando chegar a hora.

---

## 7. Checklist

- [ ] Git e Node.js 20 instalados (passos 1 e 2 do Caminho A).
- [ ] Antigravity instalado e login feito com a conta combinada com a Tecnologia.
- [ ] Projeto `projeto-padrao` clonado e aberto no Antigravity.
- [ ] Confirmado que ele segue o `AGENTS.md` (padrões da Pronix).
- [ ] Primeira tarefa descrita pedindo para ler os padrões e ir explicando.
- [ ] Revisão antes de aprovar mudanças grandes; commits só quando você pedir.
- [ ] Dados reais só via Pacote de Dados Padrão (chave com a Tecnologia); nada de
      dado real ou segredo no repositório.

---

### Para o agente (Antigravity)

Você está num projeto da Pronix. **Leia o [`../AGENTS.md`](../AGENTS.md) e a pasta
[`../docs/`](../docs/) e siga aqueles padrões à risca**: stack padrão (Next.js +
NestJS + Prisma), segurança por padrão (auth/autz no servidor, valide toda entrada,
nunca hardcode segredo), estrutura de pastas e nomes de dados canônicos. Trabalhe em
passos pequenos, explique em linguagem simples (pt-BR) e confirme antes de ações
arriscadas. Em conflito entre rápido e seguro/correto, escolha seguro e avise.
