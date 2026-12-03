import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/fidelidade-fast",
  title: "Fidelidade Fast: Compre e Ganhe Pontos",
  description: "Programa Fidelidade Fast: cadastre-se, compre nas lojas Fast e ganhe pontos para trocar por benefícios e prêmios exclusivos.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
