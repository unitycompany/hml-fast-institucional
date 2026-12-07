import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/virar-franqueado-fast",
  title: "Franquia Fast: Seja um Franqueado",
  description: "Conheça os dois modelos de franquia do Grupo Fast: loja de materiais de construção com a Fast Loja ou prestação de serviços com a Steel Conecta.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
