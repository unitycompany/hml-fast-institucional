import { Suspense } from "react";
import LojasClient from "./LojasClient";
import { jsonLdLojas, lojasParaSeo } from "@/app/_seo/lojasSchema";

/* JSON-LD de cada loja (HardwareStore): endereço, telefone, horário e localização no HTML,
   para Google e IAs (ChatGPT, Perplexity, Gemini) encontrarem e citarem as lojas Fast. */
export default async function LojasPage() {
  const lojas = await lojasParaSeo();
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdLojas(lojas)) }}
      />
      <Suspense fallback={null}>
        <LojasClient />
      </Suspense>
    </>
  );
}
