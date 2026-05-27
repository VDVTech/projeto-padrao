# 🎨 Estilização e Design System

> Padrão visual do hub Pronix. Seguir isto garante que telas de MVPs diferentes
> "pareçam da mesma casa" e que o dark mode funcione sem retrabalho.

---

## Stack de estilo

- **Tailwind CSS v4** — utilitários. A configuração principal vive no
  `globals.css` (via `@theme inline`), não num `tailwind.config.js` gigante.
- **shadcn/ui** (preset **New York**, base `zinc`, ícones **lucide**) —
  componentes acessíveis baseados em Radix. **Você é dono do código**: os
  componentes ficam em `src/components/ui/` e podem ser editados livremente.
- **`cn()`** (`clsx` + `tailwind-merge`) — para compor classes.
- **`class-variance-authority` (CVA)** — para variantes de componente.
- **`next-themes`** — dark mode por classe (`.dark` no `<html>`).

O `globals.css` pronto está em
[`../templates/frontend/globals.css`](../templates/frontend/globals.css).

---

## Paleta da marca

Cores em **OKLch** (melhor para gradações e contraste consistente entre claro/escuro):

| Token         | Cor             | Uso                                         |
| ------------- | --------------- | ------------------------------------------- |
| `primary`     | Amarelo #FFC600 | Ação principal, destaque, focus ring        |
| `accent`      | Roxo #8249DA    | Ação secundária, ênfase                     |
| `foreground`  | Preto #17130D   | Texto principal                             |
| `background`  | Bege #F3EFE9    | Fundo da página (claro)                     |
| `destructive` | Vermelho        | Ações destrutivas / erro                    |
| `success`     | Verde           | Sucesso                                     |
| `warning`     | Laranja         | Aviso                                       |

---

## Regra de ouro: use tokens semânticos

Nunca escreva cor fixa. Use os **tokens** mapeados para classes Tailwind. Eles
trocam de valor automaticamente entre claro/escuro.

```tsx
// ✅ certo — funciona em claro e escuro
<div className="bg-card text-card-foreground border border-border rounded-lg p-4">
  <button className="bg-primary text-primary-foreground hover:bg-primary/90">
    Salvar
  </button>
</div>

// ❌ errado — quebra o dark mode, foge da marca
<div style={{ background: "#fff", color: "#000" }}>
  <button className="bg-yellow-400 text-black">Salvar</button>
</div>
```

**Tokens disponíveis** (cada um tem o par `-foreground` para o texto sobre ele):

`background` · `foreground` · `card` · `popover` · `primary` · `secondary` ·
`muted` · `accent` · `destructive` · `border` · `input` · `ring` ·
`chart-1..5` · `sidebar*` · `success` · `warning`.

> **Cor de texto:** prefira `text-foreground` (principal) e
> `text-muted-foreground` (secundário/legendas). Fundos: `bg-background`
> (página) e `bg-card` (superfícies elevadas).

---

## Dark mode

Implementado com `next-themes`, atributo `class`. O `ThemeProvider` fica no
`_providers.tsx` da raiz:

```tsx
<ThemeProvider
  attribute="class"
  defaultTheme="system"
  enableSystem
  disableTransitionOnChange
>
  {children}
</ThemeProvider>
```

Como os componentes usam **só tokens semânticos**, eles se adaptam sozinhos — você
não escreve `dark:` na maioria dos casos. Os valores de cada token no escuro
estão no bloco `.dark { ... }` do `globals.css`.

---

## Componentes: shadcn/ui + CVA + cn()

Instale componentes pela CLI (eles entram em `src/components/ui/`):

```bash
npx shadcn@latest add button card dialog input
```

Padrão de um componente com variantes (ex.: `button.tsx`):

```tsx
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-all disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-white hover:bg-destructive/90",
        outline: "border bg-background hover:bg-accent",
        ghost: "hover:bg-accent hover:text-accent-foreground",
      },
      size: { default: "h-9 px-4 py-2", sm: "h-8 px-3", lg: "h-10 px-6", icon: "size-9" },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

function Button({ className, variant, size, ...props }: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants>) {
  return <button className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}
```

E `cn()` (já incluso em [`../templates/frontend/utils.ts`](../templates/frontend/utils.ts)):

```ts
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

---

## Tipografia, raio e sombra

- **Fontes:** sans (Plus Jakarta Sans), serif (Lora), mono (IBM Plex Mono) — via
  tokens `--font-sans/serif/mono`.
- **Raio:** base `--radius: 0.75rem`, com `rounded-sm/md/lg/xl` derivados.
- **Sombra:** use as classes utilitárias (`shadow-sm`...`shadow-2xl`); há também
  utilitários de marca: `.shadow-brand`, `.text-gradient-brand`,
  `.bg-gradient-brand`, `.glass-card`.

---

## Ícones, feedback e acessibilidade

- **Ícones:** `lucide-react`. Ícones de marca custom em `src/components/icons/`.
  Não cole SVG inline em páginas.
- **Feedback ao usuário:** `sonner` (`toast.success/error/info/warning`). Nunca
  `alert()`.
- **Acessibilidade:** componentes Radix já cuidam de teclado/foco/ARIA. Respeite
  `prefers-reduced-motion` (já tratado no `globals.css`). Garanta contraste
  suficiente — a paleta OKLch foi escolhida pensando nisso.

---

## Checklist de UI

- [ ] Usei só tokens semânticos (sem hex/`style` para cor).
- [ ] Testei a tela em claro **e** escuro.
- [ ] Variantes via CVA, classes compostas com `cn()`.
- [ ] Componentes base vieram do shadcn (não reinventei botão/input/dialog).
- [ ] Feedback com `sonner`; ícones com `lucide-react`.
- [ ] Sem layout shift óbvio; foco visível; navegável por teclado.

---

### Para o Claude Code

Ao criar UI neste projeto: use shadcn/ui + tokens semânticos + `cn()` + CVA;
nunca cores hardcoded; sempre considere o dark mode automaticamente. Mantenha o
texto da interface em **pt-BR**.
