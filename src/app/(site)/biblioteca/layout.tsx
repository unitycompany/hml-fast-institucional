import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// Em preparação: noindex até o conteúdo entrar (depois tirar o `robots` e incluir no sitemap).
export const metadata = {
  ...metadataDaPagina({
    pathname: "/biblioteca",
    title: "Biblioteca Fast",
    description: "Biblioteca Fast: materiais técnicos sobre construção a seco, drywall e steel frame.",
  }),
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
