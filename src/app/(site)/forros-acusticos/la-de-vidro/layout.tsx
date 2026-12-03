import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/forros-acusticos/la-de-vidro",
  title: "Forro de Lã de Vidro",
  description: "Forro de lã de vidro modular: forro termoacústico leve e removível, com alta absorção sonora para escritórios, lojas e galpões. Na Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
