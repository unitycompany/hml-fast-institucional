import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/sobre",
  title: "Quem Somos: Rede de Construção a Seco",
  description: "Conheça a Fast Sistemas Construtivos, a maior rede de construção a seco do Brasil, com mais de 45 lojas: nossa história, missão e valores.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
