// src/lib/utils.ts
// Helper padrão para combinar classes do Tailwind sem conflito.
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * cn() — combina classes condicionais (clsx) e resolve conflitos do
 * Tailwind (twMerge). Use SEMPRE que montar className dinâmico.
 *
 * @example
 * <div className={cn("p-4", isActive && "bg-primary", className)} />
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
