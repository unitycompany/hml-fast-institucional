import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (os mesmos dados que estavam no head.tsx, que o App Router ignora)
export const metadata = metadataDaPagina({
  pathname: "/politicas/lgpd",
  title: "Central LGPD",
  description: "Central LGPD: direitos do titular, canais de atendimento e informações sobre o tratamento de dados pessoais pela Fast.",
  ogType: "article",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
