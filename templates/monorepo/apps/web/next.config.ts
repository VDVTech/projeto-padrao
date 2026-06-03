import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // Pacotes do monorepo que o Next precisa "transpilar" (são TS source-first,
  // sem build step). Mantenha sincronizado com `pnpm-workspace.yaml`.
  transpilePackages: ["@pronix/schemas"],

  // Turbopack já é o default em `next dev --turbopack` (Next 15.4+).
  // Para `next build`, o webpack continua sendo a opção estável.
};

export default nextConfig;
