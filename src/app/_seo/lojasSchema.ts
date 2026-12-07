/* Lojas Fast para buscadores e IAs (Google, ChatGPT, Perplexity, Gemini, Claude).
   - lojasParaSeo(): lista de lojas em operação (banco no build; se falhar, cadastro local).
   - jsonLdLojas(): cada loja como HardwareStore (schema.org) com endereço, geo, telefone e horário.
   Usado na página /lojas (JSON-LD) e no /llms.txt. Só usa dados já cadastrados das lojas. */

import STORE_UNITS, { getStoreUnitsAsync, type StoreUnit } from "@/app/(site)/lojas/_data/storesDb";
import { ORG_ID, SITE_NAME, absoluteUrl } from "@/app/seo";

export async function lojasParaSeo(): Promise<StoreUnit[]> {
    let lojas: StoreUnit[] = STORE_UNITS;
    try {
        const db = await getStoreUnitsAsync();
        if (db.length) lojas = db;
    } catch {
        // sem acesso ao banco no build: usa o cadastro local
    }
    return lojas
        .filter((l) => !l.comingSoon && l.addressLine1)
        .sort((a, b) => a.state.localeCompare(b.state) || a.name.localeCompare(b.name, "pt-BR"));
}

/* "08h às 18h" -> "08:00-18:00" (null se o texto não estiver nesse formato) */
function faixaHorario(texto?: string): string | null {
    const m = texto?.match(/(\d{1,2})h(\d{2})?\s*(?:às|as|-)\s*(\d{1,2})h(\d{2})?/i);
    if (!m) return null;
    const hh = (h: string, mm?: string) => `${h.padStart(2, "0")}:${mm ?? "00"}`;
    return `${hh(m[1], m[2])}-${hh(m[3], m[4])}`;
}

/* Endereço cadastrado: "R. Vitória, 251 - Alterosas, Serra - ES, CEP 29167-027" -> rua e número */
function ruaENumero(endereco?: string) {
    return endereco ? endereco.split(" - ")[0].trim() : undefined;
}

export function telefoneE164(tel: string | number) {
    const d = String(tel).replace(/\D/g, "");
    return d.startsWith("55") ? `+${d}` : `+55${d}`;
}

export function linkDaLoja(loja: StoreUnit) {
    return absoluteUrl(`/lojas/?store=${encodeURIComponent(loja.id)}`);
}

export function jsonLdLojas(lojas: StoreUnit[]) {
    return lojas.map((l) => {
        const semana = faixaHorario(l.hours);
        const sabado = faixaHorario(l.hoursWeekend);
        const horarios = [semana ? `Mo-Fr ${semana}` : null, sabado ? `Sa ${sabado}` : null].filter(Boolean);
        const imagem = l.imageUrl ? (l.imageUrl.startsWith("http") ? l.imageUrl : absoluteUrl(l.imageUrl)) : undefined;

        return {
            "@context": "https://schema.org",
            "@type": "HardwareStore",
            "@id": `${linkDaLoja(l)}#loja`,
            name: `${SITE_NAME} - ${l.name}`,
            description: `Loja Fast Sistemas Construtivos em ${l.city} - ${l.state}: drywall, steel frame, forros, acústica e materiais para construção a seco.`,
            url: linkDaLoja(l),
            parentOrganization: { "@id": ORG_ID },
            brand: { "@type": "Brand", name: SITE_NAME },
            ...(imagem ? { image: imagem } : {}),
            telephone: telefoneE164(l.phone),
            ...(l.email ? { email: l.email } : {}),
            address: {
                "@type": "PostalAddress",
                ...(ruaENumero(l.addressLine1) ? { streetAddress: ruaENumero(l.addressLine1) } : {}),
                addressLocality: l.city,
                addressRegion: l.state,
                ...(l.zipCode ? { postalCode: l.zipCode } : {}),
                addressCountry: "BR",
            },
            ...(typeof l.lat === "number" && typeof l.lon === "number"
                ? { geo: { "@type": "GeoCoordinates", latitude: l.lat, longitude: l.lon } }
                : {}),
            ...(horarios.length ? { openingHours: horarios } : {}),
            ...(l.mapUrl ? { hasMap: l.mapUrl } : {}),
            areaServed: { "@type": "State", name: l.state },
        };
    });
}
