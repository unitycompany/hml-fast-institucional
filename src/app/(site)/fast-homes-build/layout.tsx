import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/fast-homes-build",
  idioma: "pt",
  title: "Fast Homes & Build: projetos e obras em Steel Frame",
  description: "Conheça a atuação do Grupo Fast em projetos e obras de casas, chalés e espaços corporativos.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
