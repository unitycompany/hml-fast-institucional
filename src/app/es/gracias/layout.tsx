import type { Metadata } from "next";
import type { ReactNode } from "react";
import { metadataDaPagina } from "@/app/_seo/metadata";
import { absoluteUrl } from "@/app/seo";

// confirmação depois do envio de formulário: fora do Google, como /obrigado (e, como lá, sem hreflang)
export const metadata: Metadata = {
  ...metadataDaPagina({
    pathname: "/es/gracias",
    idioma: "es",
    title: "Gracias",
    description: "Confirmación de envío del formulario en el sitio de Fast Sistemas Construtivos. Pronto nuestro equipo se pondrá en contacto contigo.",
  }),
  alternates: { canonical: absoluteUrl("/es/gracias/") },
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
