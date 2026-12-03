import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/virar-franqueado-fast/do-setor",
  title: "Franquia de drywall e steel frame para quem é do setor",
  description:
    "Franquia Fast para quem já trabalha com construção a seco: transforme sua experiência em negócio próprio, com marca, fornecedores, treinamento e 12 meses sem royalties e fundo de propaganda.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
