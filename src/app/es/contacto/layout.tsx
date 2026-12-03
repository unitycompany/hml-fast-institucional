import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/es/contacto",
  idioma: "es",
  title: "Contacto y presupuesto",
  description: "Habla con Fast: solicita presupuesto de drywall, steel frame, cielorrasos y acústica, resuelve tus dudas y encuentra la tienda más cercana a ti.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
