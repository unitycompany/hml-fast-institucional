import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (os mesmos dados que estavam no head.tsx, que o App Router ignora)
export const metadata = metadataDaPagina({
  pathname: "/politicas/seguranca",
  title: "Política de Segurança",
  description: "Conheça práticas e medidas de segurança adotadas para proteger informações e reduzir riscos no uso do site.",
  ogType: "article",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
