import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/virar-franqueado-fast/empresario",
  title: "Franquia de construção a seco para empresários",
  description:
    "Franquia Fast para quem já opera um negócio: investimento de R$ 300.000 aberto linha por linha, 12 meses sem royalties e fundo de propaganda e a maior rede de construção a seco do Brasil.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
