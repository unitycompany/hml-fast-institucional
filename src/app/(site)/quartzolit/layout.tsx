import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (o head.tsx que existia aqui era ignorado pelo App Router)
export const metadata = metadataDaPagina({
  pathname: "/quartzolit",
  title: "Quartzolit: Argamassas e Rejuntes",
  description: "Produtos Quartzolit na Fast: argamassas, rejuntes e impermeabilizantes de alta qualidade para a sua obra, nas lojas Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
