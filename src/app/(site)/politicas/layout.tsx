import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";
import PoliticasLayoutCliente from "./PoliticasLayoutCliente";

// título, descrição e canonical desta página (os mesmos dados que estavam no head.tsx, que o App Router ignora)
export const metadata = metadataDaPagina({
  pathname: "/politicas",
  title: "Políticas",
  description: "Acesse as políticas e documentos oficiais da Fast: privacidade, cookies, termos de uso, central LGPD e segurança.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return <PoliticasLayoutCliente>{children}</PoliticasLayoutCliente>;
}
