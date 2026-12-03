import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";

export const metadata = metadataDaPagina({
  pathname: "/es/quartzolit",
  idioma: "es",
  title: "Quartzolit: adhesivos cementicios y pastinas",
  description: "Productos Quartzolit en Fast: adhesivos cementicios, pastinas e impermeabilizantes de alta calidad para tu obra, en las tiendas Fast.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
