import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição e canonical desta página (os mesmos dados que estavam no head.tsx, que o App Router ignora)
export const metadata = metadataDaPagina({
  pathname: "/politicas/privacidade",
  title: "Política de Privacidade",
  description: "Entenda como a Fast Sistemas Construtivos coleta, utiliza e protege dados pessoais no site, em conformidade com a LGPD.",
  ogType: "article",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
