import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";
import PoliticasLayoutCliente from "@/app/(site)/politicas/PoliticasLayoutCliente";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/politicas",
  idioma: "es",
  title: "Políticas",
  description: "Consulta las políticas y documentos oficiales de Fast: privacidad, cookies, términos de uso, central LGPD y seguridad.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return <PoliticasLayoutCliente>{children}</PoliticasLayoutCliente>;
}
