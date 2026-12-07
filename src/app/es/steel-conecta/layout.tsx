import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/es/steel-conecta",
  idioma: "es",
  title: "Steel Conecta: mano de obra calificada para obras",
  description: "Conoce la red Steel Conecta para obras en Steel Frame, reformas en Drywall y fachadas, y habla con Fast sobre tu proyecto.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
