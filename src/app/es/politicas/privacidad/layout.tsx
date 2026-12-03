import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/politicas/privacidad",
  idioma: "es",
  title: "Política de Privacidad",
  description: "Conoce cómo Fast Sistemas Construtivos recopila, utiliza y protege datos personales en el sitio, en conformidad con la LGPD.",
  ogType: "article",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
