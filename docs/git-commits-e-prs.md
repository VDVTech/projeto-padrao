# 🔀 Git, Commits e Pull Requests

> Convenções de versionamento do hub Pronix. Seguir isto mantém o histórico legível
> e facilita revisão e integração futura.

---

## Configuração inicial do Git

Antes do primeiro commit (uma vez por máquina):

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu.email@vdvgroup.com.br"
git config --global init.defaultBranch main
git config --global pull.rebase true   # histórico linear
```

O passo a passo completo (instalar Git, autenticar no GitHub, clonar) está na
landing page: [`../index.html`](../index.html).

---

## Fluxo de branches

```
main        → produção (estável; só recebe merge via PR)
develop     → integração (alvo padrão dos PRs)
staging     → homologação (quando existir)
feature/*   → novas funcionalidades
fix/*       → correções
chore/*     → manutenção (deps, config)
```

- **Nunca** commite direto em `main`. Trabalhe numa branch e abra PR.
- PRs têm como **alvo `develop`** (não `main`), salvo hotfix combinado.
- Nomeie a branch pelo que ela faz: `feature/cadastro-de-clientes`,
  `fix/erro-no-login`.

```bash
git checkout develop && git pull
git checkout -b feature/minha-funcionalidade
# ... trabalha, commita ...
git push -u origin feature/minha-funcionalidade
# abre o PR para develop
```

---

## Conventional Commits

Mensagens no formato `tipo: descrição` (imperativo, em pt-BR):

| Tipo       | Quando usar                                        |
| ---------- | -------------------------------------------------- |
| `feat`     | Nova funcionalidade                                |
| `fix`      | Correção de bug                                    |
| `docs`     | Só documentação                                    |
| `refactor` | Refatoração sem mudar comportamento                |
| `test`     | Adição/ajuste de testes                            |
| `chore`    | Build, deps, config, tarefas de manutenção         |
| `style`    | Formatação (sem mudar lógica)                      |
| `perf`     | Melhoria de performance                            |

**Exemplos:**

```
feat: adiciona cadastro de clientes com validação Zod
fix: corrige refresh de token expirado no proxy
docs: documenta variáveis de ambiente do backend
refactor: extrai queries de tarefas para o repository
chore: atualiza dependências do Next para 15.5
```

**Boas práticas:**

- Um commit = uma mudança coesa. Evite "commit gigante de tudo".
- Descrição curta na primeira linha (~50–72 chars); detalhes no corpo se preciso.
- Não commite código comentado, `console.log` de debug, nem `.env`.

---

## Pull Requests

Um bom PR:

- **Título** no padrão Conventional Commits (`feat: ...`).
- **Descrição** com: o que muda, por quê, como testar, prints se for UI.
- **Pequeno e focado** — mais fácil de revisar e menos arriscado.
- **Passa no CI** (lint + testes) antes de pedir review.
- Sem segredos, sem arquivo gerado (`dist/`, `.next/`), sem `node_modules`.

Modelo de descrição:

```markdown
## O que muda
Breve resumo da mudança.

## Por quê
Contexto / problema que resolve.

## Como testar
1. Passo a passo para validar localmente.

## Notas
Pontos de atenção, decisões, dúvidas para o revisor.
```

---

## Antes de abrir o PR (checklist)

- [ ] `npm run lint` sem erros.
- [ ] `npm test` passando.
- [ ] Build ok (`npm run build`).
- [ ] Sem `.env`/segredos no diff (`git diff --staged`).
- [ ] Branch atualizada com `develop` (sem conflito).
- [ ] Mensagens de commit no padrão.

---

## CI

O hub roda lint + testes em push/PR para `main`, `develop` e `staging`. Mantenha
um workflow equivalente no MVP (`.github/workflows/ci.yml`) desde cedo — barato
de criar e evita regressão.

---

### Para o Claude Code

Só faça commit/push quando o desenvolvedor pedir. Se estiver na branch padrão,
crie uma branch antes. Use Conventional Commits em pt-BR. Nunca commite `.env`
nem segredos.
