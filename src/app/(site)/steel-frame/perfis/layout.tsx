import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/steel-frame/perfis",
  title: "Perfil Steel Frame: Montante e Guia",
  description: "Perfis para steel frame em aço galvanizado: montante, guia, perfil estrutural e parafusos para a estrutura da sua construção. Compre na Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
