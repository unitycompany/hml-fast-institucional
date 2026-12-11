import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// Biblioteca com conteúdo desde 11/12/2026: indexada e no sitemap.
export const metadata = {
  ...metadataDaPagina({
    pathname: "/biblioteca",
    title: "Biblioteca Fast",
    description: "Biblioteca Fast: guias por tema, normas técnicas do drywall, referências do setor e perguntas técnicas sobre construção a seco.",
  }),
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
