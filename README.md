# 🧱 Projeto Padrão — Guia de Fundação para MVPs · VDV Group

Repositório de **referência** para construir MVPs na VDV Group. Não é uma
aplicação: é **documentação + templates de configuração** que refletem os mesmos
padrões do nosso hub (`VDVProjetoCentralizador` no frontend, `vdvsistema` no
backend).

> **A ideia:** clone este repositório, siga o guia e deixe o **Claude Code**
> construir o projeto seguindo estes padrões. Se o MVP "vingar", a base já estará
> correta e alinhada ao hub — tornando a integração simples e barata.

## 👤 Para quem é isto

Este guia foi feito para **pessoas que não programam** (a maioria usando
**Windows**). O trabalho da pessoa é, na primeira vez, **preparar o computador**
e **baixar este projeto**. A partir daí, ela **conversa em português com o Claude
Code**, que assume o desenvolvimento.

Os documentos da pasta `docs/` são, principalmente, para o **Claude seguir** —
não é leitura obrigatória para começar.

## 🚀 Por onde começar

1. **Abra o [`index.html`](index.html)** no navegador (clique duas vezes no
   arquivo). É uma página com o **passo a passo do zero**, em linguagem simples:
   instalar Git, Node.js e Claude Code, criar conta no GitHub, baixar este
   projeto e pedir para o Claude criar o sistema — com instruções para
   **Windows, macOS e Linux** (Windows como padrão).
2. Siga os passos na ordem. Cada comando tem um botão **Copiar**.
3. No fim, você descreve sua ideia para o Claude e ele constrói.

## 📚 Documentos

| Documento | Conteúdo |
| --------- | -------- |
| [`index.html`](index.html) | Landing page com o passo a passo do zero (para pessoas) |
| [`docs/seguranca-de-dados.md`](docs/seguranca-de-dados.md) | Regras de segurança: auth/JWT, RBAC, criptografia, segredos, validação, CORS, rate limit, logs |
| [`docs/arquitetura-e-estrutura.md`](docs/arquitetura-e-estrutura.md) | Estrutura de pastas, page pattern (front), module convention (back), data fetching, testes |
| [`docs/estilizacao-e-design-system.md`](docs/estilizacao-e-design-system.md) | Paleta da marca, tokens de tema, dark mode, shadcn/ui + CVA + `cn()` |
| [`docs/bibliotecas-e-tecnologias.md`](docs/bibliotecas-e-tecnologias.md) | Bibliotecas recomendadas (núcleo MVP vs. adicionar depois) |
| [`docs/git-commits-e-prs.md`](docs/git-commits-e-prs.md) | Conventional Commits, fluxo de branches, padrão de PRs |
| [`templates/`](templates/README.md) | Arquivos de config prontos (frontend e backend) |
| [`pacote-dados-padrao/`](pacote-dados-padrao/README.md) | Entidades de dados canônicas (schema + dicionário + mapeamento) p/ alinhar o MVP ao hub |
| [`CLAUDE.md`](CLAUDE.md) | Instruções para o Claude Code seguir os padrões automaticamente |

## 🧰 Stack de referência

- **Frontend:** Next.js 15 (App Router) + React 19 + TypeScript + Tailwind v4 + shadcn/ui
- **Backend:** NestJS 11 + TypeScript + Prisma + PostgreSQL
- **Validação:** Zod · **Auth:** JWT · **Node:** 20 LTS · **Deploy:** Docker

> **Filosofia MVP:** comece pelo núcleo essencial. Redis, filas, WebSocket e
> observabilidade entram **só quando houver necessidade** — a estrutura modular
> deixa isso fácil de adicionar depois.

## 🤖 Usando com o Claude Code

O [`CLAUDE.md`](CLAUDE.md) na raiz faz o Claude Code adotar estes padrões
automaticamente. Ao começar um projeto novo, copie esse arquivo (ou rode
`/init` e adapte) para a raiz do projeto. O passo a passo está no `index.html`,
seção **"Iniciar um projeto"**.

## 🗂️ Estrutura deste repositório

```
projeto-padrao/
├── index.html                      # Landing page / tutorial do zero
├── CLAUDE.md                       # Padrões para o Claude Code
├── README.md                       # Este arquivo
├── docs/
│   ├── seguranca-de-dados.md
│   ├── arquitetura-e-estrutura.md
│   ├── estilizacao-e-design-system.md
│   ├── bibliotecas-e-tecnologias.md
│   └── git-commits-e-prs.md
├── templates/
│   ├── README.md
│   ├── frontend/                   # .env.example, gitignore, tsconfig, globals.css, ...
│   └── backend/                    # .env.example, gitignore, tsconfig, eslint, ...
└── pacote-dados-padrao/            # Entidades de dados canônicas (estrutura; dados reais via rota)
    └── README.md
```

## 🤝 Contribuindo

Este guia é vivo. Melhorou um padrão, achou um passo desatualizado ou tem uma
sugestão? Abra um PR seguindo o [`docs/git-commits-e-prs.md`](docs/git-commits-e-prs.md).
