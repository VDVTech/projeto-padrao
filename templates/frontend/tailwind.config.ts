import type { Config } from "tailwindcss";

// Tailwind CSS v4: a maior parte da configuração vive no globals.css
// (via @theme inline). Aqui só ligamos o dark mode por classe.
export default {
  darkMode: "class",
} satisfies Config;
