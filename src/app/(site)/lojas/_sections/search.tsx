"use client";
import Input from "@/components/forms/Input";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { CrosshairIcon, MagnifyingGlassIcon, Spinner } from "@phosphor-icons/react/dist/ssr";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import STORE_UNITS_STATIC, { type StoreUnit } from "../_data/storesDb";
import CardSearch from "../_components/CardSearch";
import { useIdioma } from "@/i18n/useIdioma";
import { LOJAS_ES } from "../es";

const SearchSectionContainer = styled.section`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    flex-direction: column;

    /* Cabeçalho da busca: deixa claro que aqui se acha a loja mais próxima */
    & .search__topo {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin-bottom: 16px;

        & h2 {
            font-family: var(--font-display);
            font-size: 26px;
            font-weight: 500;
            letter-spacing: -0.6px;
            color: var(--color-dark);

            @media (max-width: 768px) { font-size: 22px; }
        }

        & p {
            font-family: var(--font-body);
            font-size: 15px;
            line-height: 1.5;
            color: var(--color-muted);
        }
    }

    /* Barra única: lupa + campo + botão Buscar dentro da barra */
    & .search__bar {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 62px;
        padding: 6px 6px 6px 18px;
        border: 1.5px solid #C9CED4;
        border-radius: var(--radius-field);
        background: #FFFFFF;
        box-shadow: 0 2px 10px rgba(16, 24, 40, 0.05);
        transition: border-color 160ms ease, box-shadow 160ms ease;

        &:focus-within {
            border-color: var(--btn-grafite, #2E3338);
            box-shadow: 0 0 0 4px rgba(46, 51, 56, 0.1);
        }

        @media (max-width: 520px) {
            min-height: 56px;
            padding: 5px 5px 5px 14px;
        }
    }

    /* o Input tem borda e padding próprios: aqui ele fica "limpo" dentro da barra */
    & .search__bar-input {
        flex: 1;
        min-width: 0;
        width: auto;
        padding: 8px 4px;
        border: none;
        border-radius: 0;
        background: transparent;

        & > input {
            min-width: 0;
            font-size: 16px;
            font-weight: 500;
        }
    }

    /* botão Buscar: só a lupa grafite, sem fundo, dentro da barra */
    & .search__buscar {
        flex-shrink: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 48px;
        height: 48px;
        padding: 0;
        border: none;
        border-radius: 10px;
        background: transparent;
        color: var(--btn-grafite, #2E3338);
        cursor: pointer;
        transition: background-color 120ms ease;

        &:hover { background: #EEF0F2; }
        &:focus-visible { outline: 2px solid var(--btn-grafite, #2E3338); outline-offset: 2px; }

        & svg { width: 22px; height: 22px; }

        @media (max-width: 520px) {
            width: 44px;
            height: 44px;

            & svg { width: 20px; height: 20px; }
        }
    }

    /* PC: barra + "Usar minha localização" na mesma linha; celular: um embaixo do outro */
    & .search__linha {
        width: 100%;
        display: flex;
        align-items: stretch;
        gap: 12px;

        @media (max-width: 768px) {
            flex-direction: column;
            gap: 0;
        }
    }

    & .search__linha > .search__bar { flex: 1; }

    /* opção secundária: link discreto abaixo da barra (celular) */
    & .search__local {
        align-self: flex-start;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        margin-top: 12px;
        padding: 4px 2px;
        border: none;
        background: none;
        cursor: pointer;
        font-family: var(--font-body);
        font-size: 14px;
        font-weight: 500;
        color: var(--color-dark);
        text-decoration: underline;
        text-decoration-color: rgba(46, 51, 56, 0.3);
        text-underline-offset: 4px;
        transition: text-decoration-color 160ms ease;

        & svg { width: 17px; height: 17px; flex-shrink: 0; color: #C71920; }

        &:hover { text-decoration-color: currentColor; }
        &:focus-visible { outline: 2px solid var(--color-dark); outline-offset: 3px; border-radius: 4px; }

        /* PC: vira uma caixa ao lado da barra, com o mesmo estilo dela */
        @media (min-width: 769px) {
            align-self: stretch;
            flex-shrink: 0;
            gap: 8px;
            margin-top: 0;
            padding: 0 22px;
            border: 1.5px solid #C9CED4;
            border-radius: 14px;
            background: #FFFFFF;
            box-shadow: 0 2px 10px rgba(16, 24, 40, 0.05);
            text-decoration: none;
            white-space: nowrap;
            transition: border-color 160ms ease, background-color 160ms ease;

            & svg { width: 19px; height: 19px; }

            &:hover {
                border-color: var(--btn-grafite, #2E3338);
                background: #F7F8F9;
            }
        }
    }

    & .search__result {
        margin-top: 10px;
    }

    & .search__result {
        border: 1px solid var(--color-border);
        border-radius: 12px;
        width: 100%;
        padding: 20px 20px;
        align-items: center;
        justify-content: center;
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 18px;
        transition: opacity 180ms ease;

        @media (max-width: 768px) {
            grid-template-columns: repeat(1, minmax(0, 1fr));
            padding: 12px;
        }
    }

    & .search__result.is-hidden {
        display: none;
    }

    & .search__loading {
        grid-column: 1 / -1;
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: 28px 16px 32px;
        min-height: 140px;
        gap: 6px;
        border-radius: 10px;
    }

    & .search__loading-icon {
        width: 32px;
        height: 32px;
        color: var(--color-muted);
        animation: loadingSpin 0.9s linear infinite;
        margin-bottom: 6px;
    }

    @keyframes loadingSpin {
        to {
            transform: rotate(360deg);
        }
    }
`

type Coords = { lat: number; lon: number };

/** Remove acentos e converte para minúsculas para comparação textual */
function normalizeText(raw: string) {
    return raw
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function normalizeCep(raw: string) {
    return raw.replace(/\D/g, "");
}

function isCep(raw: string) {
    const digits = normalizeCep(raw);
    return digits.length === 8;
}

/** Distância entre dois pontos usando fórmula de Haversine */
function haversineKm(a: Coords, b: Coords) {
    const R = 6371;
    const toRad = (v: number) => (v * Math.PI) / 180;
    const dLat = toRad(b.lat - a.lat);
    const dLon = toRad(b.lon - a.lon);
    const lat1 = toRad(a.lat);
    const lat2 = toRad(b.lat);
    const sinDLat = Math.sin(dLat / 2);
    const sinDLon = Math.sin(dLon / 2);
    const h = sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLon * sinDLon;
    return 2 * R * Math.asin(Math.sqrt(h));
}

/** Geocodifica um endereço/CEP usando Nominatim (OpenStreetMap) */
async function geocodeToCoords(query: string): Promise<Coords | null> {
    const url = new URL("https://nominatim.openstreetmap.org/search");
    url.searchParams.set("format", "jsonv2");
    url.searchParams.set("limit", "1");
    url.searchParams.set("countrycodes", "br");
    url.searchParams.set("accept-language", "pt-BR");
    url.searchParams.set("q", query);

    try {
        const res = await fetch(url.toString(), { method: "GET" });
        if (!res.ok) return null;
        const data = (await res.json()) as Array<any>;
        const first = data?.[0];
        if (!first?.lat || !first?.lon) return null;
        return { lat: Number(first.lat), lon: Number(first.lon) };
    } catch {
        return null;
    }
}

/** Consulta ViaCEP para resolver endereço a partir do CEP */
async function viaCepToLocation(
    cepDigits: string
): Promise<{ query: string; state: string; city: string } | null> {
    if (cepDigits.length !== 8) return null;
    try {
        const res = await fetch(`https://viacep.com.br/ws/${cepDigits}/json/`, { method: "GET" });
        if (!res.ok) return null;
        const data = (await res.json()) as any;
        if (data?.erro) return null;
        const state = typeof data?.uf === "string" ? data.uf.trim().toUpperCase() : "";
        const city = typeof data?.localidade === "string" ? data.localidade.trim() : "";
        const parts = [data?.logradouro, data?.bairro, data?.localidade, data?.uf]
            .map((v) => (typeof v === "string" ? v.trim() : ""))
            .filter(Boolean);
        if (parts.length === 0) return null;
        return { query: `${parts.join(", ")}, Brasil`, state, city };
    } catch {
        return null;
    }
}

/**
 * Calcula score de proximidade de CEP por prefixo compartilhado.
 * CEPs no Brasil são geográficos: quanto mais dígitos do prefixo coincidem,
 * mais próximos fisicamente os endereços estão.
 *
 * - 5 dígitos iguais = mesma sub-região (~0-10km)
 * - 3 dígitos iguais = mesma mesorregião (~50-200km)
 * - 2 dígitos iguais = mesmo estado/região
 * - 1 dígito igual  = mesma macrorregião
 */
function cepPrefixScore(cepA: string, cepB: string): number {
    const a = normalizeCep(cepA);
    const b = normalizeCep(cepB);
    if (a.length < 5 || b.length < 5) return 0;
    let matching = 0;
    for (let i = 0; i < Math.min(a.length, b.length, 8); i++) {
        if (a[i] === b[i]) matching++;
        else break;
    }
    return matching;
}

/* ── Fuzzy helpers (tolerância a erros de digitação) ── */

function bigrams(str: string): Set<string> {
    const set = new Set<string>();
    for (let i = 0; i < str.length - 1; i++) set.add(str.slice(i, i + 2));
    return set;
}

/** Coeficiente de Dice — retorna 0-1, quanto maior, mais similar */
function diceCoefficient(a: string, b: string): number {
    if (a === b) return 1;
    if (a.length < 2 || b.length < 2) return 0;
    const biA = bigrams(a);
    const biB = bigrams(b);
    let intersection = 0;
    for (const bg of biA) if (biB.has(bg)) intersection++;
    return (2 * intersection) / (biA.size + biB.size);
}

/**
 * Melhor score fuzzy de uma palavra da query contra as palavras dos campos.
 * Retorna 0-1: 1 = match exato, 0.8+ = prefixo, 0.5+ = fuzzy aceitável.
 */
function bestFuzzyWordScore(queryWord: string, fieldWords: string[]): number {
    let best = 0;
    for (const fw of fieldWords) {
        if (fw === queryWord) return 1;
        if (fw.includes(queryWord)) { best = Math.max(best, 0.95); continue; }
        if (fw.startsWith(queryWord) || queryWord.startsWith(fw)) {
            best = Math.max(best, 0.85);
            continue;
        }
        const dice = diceCoefficient(queryWord, fw);
        if (dice > best) best = dice;
    }
    return best;
}

/** Busca textual: pontuação de relevância da loja para uma query de texto */
function textMatchScore(store: StoreUnit, queryNorm: string): number {
    const fields = [
        store.name,
        store.city,
        store.state,
        store.neighborhood ?? "",
        store.addressLine1 ?? "",
    ].map(normalizeText);

    const allText = fields.join(" ");
    const allWords = allText.split(/\s+/).filter(w => w.length >= 2);
    let score = 0;

    // ── Match exato por substring (sinais fortes) ──
    if (fields[1].includes(queryNorm)) score += 100; // cidade
    if (fields[2] === queryNorm) score += 80;         // estado (sigla)
    if (fields[0].includes(queryNorm)) score += 60;   // nome da loja
    if (fields[3].includes(queryNorm)) score += 40;   // bairro
    if (fields[4].includes(queryNorm)) score += 20;   // endereço

    // ── Match por palavras individuais (ex: "rio janeiro") ──
    const queryWords = queryNorm.split(/\s+/).filter(w => w.length >= 2);
    if (queryWords.length > 1) {
        const matchedWords = queryWords.filter(w => allText.includes(w)).length;
        score += matchedWords * 15;
    }

    // ── Fuzzy matching — captura erros de digitação ──
    if (score === 0) {
        const words = queryWords.length > 0 ? queryWords : [queryNorm];
        let fuzzyTotal = 0;
        let fuzzyMatches = 0;

        for (const qw of words) {
            if (qw.length < 2) continue;
            const best = bestFuzzyWordScore(qw, allWords);
            if (best >= 0.45) {
                fuzzyTotal += best;
                fuzzyMatches++;
            }
        }

        if (fuzzyMatches > 0) {
            // Pontuação proporcional à qualidade dos matches fuzzy
            const avgQuality = fuzzyTotal / fuzzyMatches;
            const coverage = fuzzyMatches / words.length;
            score += Math.round(avgQuality * coverage * 60);
        }
    }

    // ── Bonus por prefixo em campos-chave (ex: "bel" → "belem") ──
    if (score === 0 && queryNorm.length >= 3) {
        const fieldWeights = [60, 100, 80, 40, 20]; // name, city, state, neighborhood, address
        for (let i = 0; i < fields.length; i++) {
            const fieldW = fields[i].split(/\s+/);
            for (const fw of fieldW) {
                if (fw.startsWith(queryNorm)) {
                    score += Math.round(fieldWeights[i] * 0.7);
                    break;
                }
            }
            if (score > 0) break;
        }
    }

    return score;
}

/** Tabela de estados vizinhos para expandir busca regional */
const STATE_NEIGHBORS: Record<string, string[]> = {
    AC: ["AM", "RO"],
    AL: ["PE", "SE", "BA"],
    AM: ["AC", "RO", "MT", "PA", "RR"],
    AP: ["PA"],
    BA: ["SE", "AL", "PE", "PI", "TO", "GO", "MG", "ES"],
    CE: ["PI", "PE", "PB", "RN"],
    DF: ["GO"],
    ES: ["BA", "MG", "RJ"],
    GO: ["DF", "MT", "MS", "MG", "BA", "TO"],
    MA: ["PA", "TO", "PI"],
    MG: ["BA", "ES", "RJ", "SP", "MS", "GO"],
    MS: ["MT", "GO", "MG", "SP", "PR"],
    MT: ["RO", "AM", "PA", "TO", "GO", "MS"],
    PA: ["AP", "AM", "MT", "TO", "MA"],
    PB: ["RN", "CE", "PE"],
    PE: ["PB", "CE", "BA", "AL"],
    PI: ["MA", "TO", "BA", "PE", "CE"],
    PR: ["SP", "MS", "SC"],
    RJ: ["ES", "MG", "SP"],
    RN: ["CE", "PB"],
    RO: ["AC", "AM", "MT"],
    RR: ["AM", "PA"],
    RS: ["SC"],
    SC: ["PR", "RS"],
    SE: ["AL", "BA"],
    SP: ["RJ", "MG", "PR", "MS"],
    TO: ["PA", "MA", "PI", "BA", "GO", "MT"],
};

type SearchSectionProps = {
    onSelectStore?: (storeId: string) => void;
    storeUnits?: StoreUnit[];
};

export default function SearchSection({ onSelectStore, storeUnits }: SearchSectionProps) {
  const { t } = useIdioma(LOJAS_ES);
    const STORE_UNITS = storeUnits ?? STORE_UNITS_STATIC;
    const [query, setQuery] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState<string>("");
    const [error, setError] = useState<string>("");
    const [ranked, setRanked] = useState<Array<{ store: StoreUnit; km: number }>>([]);
    const searchNonceRef = useRef(0);

    const maxResults = 3;

    const formatCepMask = useCallback((raw: string) => {
        const digits = normalizeCep(raw).slice(0, 8);
        if (digits.length <= 5) return digits;
        return `${digits.slice(0, 5)}-${digits.slice(5)}`;
    }, []);

    const cancelSearch = useCallback(() => {
        searchNonceRef.current += 1;
        setError("");
        setRanked([]);
        setIsLoading(false);
        setLoadingMessage("");
    }, []);

    /**
     * Ranking com coordenadas pré-armazenadas:
     * calcula distância instantaneamente usando lat/lon já presentes na loja.
     */
    const rankByDistance = useCallback((origin: Coords, stores: StoreUnit[]) => {
        return stores
            .map((store) => {
                const km = store.lat != null && store.lon != null
                    ? haversineKm(origin, { lat: store.lat, lon: store.lon })
                    : Number.POSITIVE_INFINITY;
                return { store, km };
            })
            .sort((a, b) => a.km - b.km);
    }, []);

    /**
     * Estratégia principal de busca:
     * 1. Se CEP → resolve via ViaCEP + Nominatim para coords → Haversine instantâneo
     * 2. Se texto → busca textual local instantânea + geocode para refino por distância
     * 3. Geolocalização → coords diretas → Haversine instantâneo
     */
    const runQuerySearch = useCallback(async () => {
        const q = query.trim();
        if (!q) {
            cancelSearch();
            return;
        }

        const nonce = ++searchNonceRef.current;
        const isCepQuery = isCep(q);

        if (!isCepQuery && q.length < 2) {
            setError("Digite pelo menos 2 caracteres ou um CEP válido.");
            setRanked([]);
            setIsLoading(false);
            return;
        }

        // ── ETAPA 1: Resultados instantâneos (texto ou prefixo CEP) ──
        if (!isCepQuery) {
            const queryNorm = normalizeText(q);
            const textResults = STORE_UNITS
                .map((store) => ({ store, score: textMatchScore(store, queryNorm) }))
                .filter((r) => r.score > 0)
                .sort((a, b) => b.score - a.score);

            if (textResults.length > 0) {
                // Mostra resultados textuais imediatamente
                setRanked(textResults.map(r => ({ store: r.store, km: -1 })));
                setError("");

                // Em paralelo, tenta geocodificar para refinar com distância
                setIsLoading(true);
                setLoadingMessage("Refinando busca por proximidade...");

                const coords = await geocodeToCoords(`${q}, Brasil`);
                if (nonce !== searchNonceRef.current) return;

                if (coords) {
                    const distRanked = rankByDistance(coords, STORE_UNITS);
                    setRanked(distRanked);
                }
                setIsLoading(false);
                setLoadingMessage("");
                return;
            }
        }

        // ── ETAPA 2: Busca por CEP ou texto sem match local ──
        setIsLoading(true);
        setLoadingMessage("Buscando a localização informada...");
        setRanked([]);
        setError("");

        if (isCepQuery) {
            const cepDigits = normalizeCep(q);

            // 2a. Resultado instantâneo por prefixo de CEP enquanto geocodifica
            const cepPreRanked = STORE_UNITS
                .map((store) => ({
                    store,
                    prefixScore: store.zipCode ? cepPrefixScore(cepDigits, store.zipCode) : 0,
                }))
                .filter((r) => r.prefixScore >= 1)
                .sort((a, b) => b.prefixScore - a.prefixScore);

            if (cepPreRanked.length > 0) {
                setRanked(cepPreRanked.map(r => ({ store: r.store, km: -1 })));
                setLoadingMessage("Calculando distâncias exatas...");
            }

            // 2b. Resolve CEP via ViaCEP + geocodificação
            let coords: Coords | null = null;
            const cepLocation = await viaCepToLocation(cepDigits);
            if (nonce !== searchNonceRef.current) return;

            if (cepLocation?.query) {
                const lookupCandidates = [
                    cepLocation.query,
                    `${cepLocation.city}, ${cepLocation.state}, Brasil`,
                    `${cepLocation.state}, Brasil`,
                    `${cepDigits}, Brasil`,
                ].filter((value, index, self) => value && self.indexOf(value) === index);

                for (const candidate of lookupCandidates) {
                    coords = await geocodeToCoords(candidate);
                    if (nonce !== searchNonceRef.current) return;
                    if (coords) break;
                }
            } else {
                coords = await geocodeToCoords(`${cepDigits}, Brasil`);
                if (nonce !== searchNonceRef.current) return;
            }

            if (coords) {
                // Filtra por estado + vizinhos para priorizar região
                const uf = cepLocation?.state?.toUpperCase();
                let candidates = STORE_UNITS;
                if (uf) {
                    const sameState = STORE_UNITS.filter(s => s.state.toUpperCase() === uf);
                    if (sameState.length > 0) {
                        const neighbors = STATE_NEIGHBORS[uf] ?? [];
                        const nearby = STORE_UNITS.filter(s =>
                            s.state.toUpperCase() === uf || neighbors.includes(s.state.toUpperCase())
                        );
                        candidates = nearby.length > 0 ? nearby : STORE_UNITS;
                    }
                }

                const distRanked = rankByDistance(coords, candidates);

                // Se a filtragem regional cortou demais, completa com todas as lojas
                if (distRanked.length < maxResults) {
                    const allRanked = rankByDistance(coords, STORE_UNITS);
                    const existingIds = new Set(distRanked.map(r => r.store.id));
                    for (const item of allRanked) {
                        if (!existingIds.has(item.store.id)) distRanked.push(item);
                    }
                }

                setRanked(distRanked);
                setIsLoading(false);
                setLoadingMessage("");
                return;
            }

            // Se não conseguiu geocodificar mas tem resultado por prefixo, mantém
            if (cepPreRanked.length > 0) {
                setIsLoading(false);
                setLoadingMessage("");
                return;
            }

            setIsLoading(false);
            setLoadingMessage("");
            setError("Não encontramos essa localização. Tente outro CEP ou nome de cidade.");
            return;
        }

        // Texto sem match local: tenta geocodificar
        const coords = await geocodeToCoords(`${q}, Brasil`);
        if (nonce !== searchNonceRef.current) return;

        if (coords) {
            const distRanked = rankByDistance(coords, STORE_UNITS);
            setRanked(distRanked);
            setIsLoading(false);
            setLoadingMessage("");
        } else {
            setIsLoading(false);
            setLoadingMessage("");
            setError("Não encontramos essa localização. Tente um CEP ou nome de cidade.");
        }
    }, [cancelSearch, query, rankByDistance]);

    /** Busca por geolocalização do navegador */
    const requestGeolocation = useCallback(() => {
        const nonce = ++searchNonceRef.current;
        setError("");
        setRanked([]);
        setIsLoading(true);
        setLoadingMessage("Obtendo sua localização...");

        if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
            setError("Geolocalização não está disponível neste navegador.");
            setIsLoading(false);
            setLoadingMessage("");
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (pos) => {
                if (nonce !== searchNonceRef.current) return;
                const origin = { lat: pos.coords.latitude, lon: pos.coords.longitude };
                const distRanked = rankByDistance(origin, STORE_UNITS);
                setRanked(distRanked);
                setIsLoading(false);
                setLoadingMessage("");
            },
            () => {
                if (nonce !== searchNonceRef.current) return;
                setIsLoading(false);
                setLoadingMessage("");
                setError("Não foi possível obter sua localização.");
            },
            { enableHighAccuracy: true, timeout: 15000, maximumAge: 30000 }
        );
    }, [rankByDistance]);

    // CEP completo (8 dígitos): busca sozinha, sem precisar apertar Enter ou a lupa
    useEffect(() => {
        if (normalizeCep(query).length !== 8) return;
        const timer = window.setTimeout(() => { runQuerySearch(); }, 350);
        return () => window.clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [query]);

    const visible = useMemo(() => ranked.slice(0, maxResults), [ranked]);
    const hasSearch = isLoading || !!error || visible.length > 0;

    return (
        <SearchSectionContainer role="search" aria-label={t("Buscar lojas próximas")}>
            <div className="search__topo">
                <h2 className="fast-section-title">{t("Encontre a loja Fast mais próxima")}</h2>
                <p>{t("Digite seu CEP ou o nome da sua cidade e veja as lojas mais perto de você, com a distância.")}</p>
            </div>
            <div className="search__linha">
            <div className="search__bar" role="group" aria-label={t("Campo de busca")}>
                <Input
                    type="text"
                    placeholder={t("Seu CEP ou cidade (ex.: 01310-100 ou Recife)")}
                    className="search__bar-input"
                    aria-label={t("Campo de busca por localização ou CEP")}
                    inputMode="search"
                    autoComplete="postal-code"
                    value={query}
                    onChange={(e) => {
                        const next = e.currentTarget.value;
                        cancelSearch();
                        if (/^[0-9-]*$/.test(next)) {
                            setQuery(formatCepMask(next));
                            return;
                        }
                        setQuery(next);
                    }}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            e.preventDefault();
                            runQuerySearch();
                        }
                    }}
                />
                <button type="button" className="search__buscar" onClick={runQuerySearch} data-cta="lojas_buscar" aria-label={t("Buscar")} title={t("Buscar")}>
                    <MagnifyingGlassIcon weight="bold" aria-hidden="true" />
                </button>
            </div>
            <button type="button" className="search__local" onClick={requestGeolocation} data-cta="lojas_minha_localizacao">
                <CrosshairIcon aria-hidden="true" />{t("Usar minha localização")}
            </button>
            </div>
            <section className={`search__result${hasSearch ? "" : " is-hidden"}`} aria-label={t("Resultados da busca")} aria-live="polite">
                {isLoading && visible.length === 0 ? (
                    <div className="search__loading" role="status" aria-live="polite">
                        <Spinner className="search__loading-icon" aria-hidden="true" />
                        <span className="sr-only">{t("Carregando lojas próximas...")}</span>
                    </div>
                ) : error ? (
                    <Text as="p" role="alert">{t(error)}</Text>
                ) : (
                    visible.map(({ store, km }, index) => (
                        <CardSearch
                            maisProxima={index === 0 && km >= 0 && isFinite(km)}
                            key={store.id}
                            id={store.id}
                            nome={store.name}
                            adress={store.addressLine1 || store.visitNote || ""}
                            imageUrl={store.imageUrl ?? ""}
                            km={km >= 0 ? km : undefined}
                            hours={store.hours}
                            weekendHours={store.hoursWeekend}
                            comingSoon={store.comingSoon}
                            onSelect={onSelectStore}
                        />
                    ))
                )}
            </section>
        </SearchSectionContainer>
    );
}
