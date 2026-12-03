import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

// título, descrição, canonical e hreflang da versão em espanhol
export const metadata = metadataDaPagina({
  pathname: "/es/acustica/proyecto-acustico",
  idioma: "es",
  title: "Proyecto acústico personalizado",
  description: "Servicio de acústica de Fast: especialistas crean proyectos acústicos personalizados para cada ambiente, del diagnóstico a la solución ideal.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
