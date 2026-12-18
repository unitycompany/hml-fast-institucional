"use client";
import ContextualCta from "@/components/ui/ContextualCta";

import Text from "@/components/ui/Text";
import STORE_UNITS_STATIC, { type StoreUnit, getStoreUnitsAsync } from "./_data/storesDb";
import styled from "@emotion/styled";
import SearchSection from "./_sections/search";
import Card from "./_components/Card";
import MapaLojas from "./_components/MapaLojas";
import CarrosselMobile from "@/components/ui/CarrosselMobile";

/* Regiões do IBGE por estado */
const REGIAO_POR_UF: Record<string, string> = {
    AC: "Norte", AM: "Norte", AP: "Norte", PA: "Norte", RO: "Norte", RR: "Norte", TO: "Norte",
    AL: "Nordeste", BA: "Nordeste", CE: "Nordeste", MA: "Nordeste", PB: "Nordeste", PE: "Nordeste", PI: "Nordeste", RN: "Nordeste", SE: "Nordeste",
    DF: "Centro-Oeste", GO: "Centro-Oeste", MS: "Centro-Oeste", MT: "Centro-Oeste",
    ES: "Sudeste", MG: "Sudeste", RJ: "Sudeste", SP: "Sudeste",
    PR: "Sul", RS: "Sul", SC: "Sul",
};
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useIdioma } from "@/i18n/useIdioma";
import { LOJAS_ES } from "./es";

const LojasContent = styled.main`
    padding: 96px 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 48px;

    @media (max-width: 768px) {
        padding: 24px 0 80px 0;
    }

    & .lojas__texts {
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
        gap: 48px;
        width: 100%;

        @media (max-width: 768px) {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
        }

        & > h1 {
            font-size: 38px;
            line-height: 100%;
            font-weight: 500;
            letter-spacing: -1px;
            color: var(--color-dark);
            font-family: var(--font-display);
            text-align: center;
            width: 50%;

            /* símbolo da Fast ao lado do título (decorativo) */
            &::before {
                content: "";
                display: inline-block;
                vertical-align: -0.1em;
                width: 0.9em;
                height: 0.9em;
                margin-right: 0.3em;
                background: url("/icon-fast-sistemas-construtivos.svg") center / contain no-repeat;
            }

            @media (max-width: 768px) {
                font-size: 28px;
                width: 100%;
            }
        }

        & > p {
            font-size: 16px;
            line-height: 120%;
            font-weight: 400;
            letter-spacing: -0.5px;
            color: var(--color-muted);
            font-family: var(--font-display);
            display: inline-flex;
            align-items: center;
            gap: 6px;

            @media (max-width: 768px) {
                font-size: 16px;

            }
        }
    }

    /* Lojas agrupadas por região: cada região é um carrossel (PC e celular) */
    & .lojas__regioes {
        display: flex;
        flex-direction: column;
        gap: 48px;
        width: 100%;
        margin-top: -16px;

        @media (max-width: 768px) {
            gap: 36px;
            margin-top: -24px;
        }
    }

    & .lojas__regiao-topo {
        display: flex;
        align-items: baseline;
        gap: 10px;
        margin-bottom: 18px;

        & h2 {
            font-family: var(--font-display);
            font-size: 26px;
            font-weight: 500;
            letter-spacing: -0.6px;
            color: var(--color-dark);

            @media (max-width: 768px) { font-size: 22px; }
        }

        & span {
            font-family: var(--font-body);
            font-size: 14px;
            color: var(--color-muted);
        }
    }

    /* setas na altura da foto do card (no meio do texto atrapalhariam a leitura) */
    & .lojas__regiao .carrossel-mobile__seta { top: 116px; }
`;

export default function LojasClient() {
  const { t } = useIdioma(LOJAS_ES);
    const [selectedStoreId, setSelectedStoreId] = useState<string | null>(null);
    const autoSelectedRef = useRef<string | null>(null);
    const [storeUnits, setStoreUnits] = useState<StoreUnit[]>(STORE_UNITS_STATIC);

    useEffect(() => {
        getStoreUnitsAsync().then((db) => { if (db.length) setStoreUnits(db); });
    }, []);

    // Lojas agrupadas por região (da que tem mais lojas para a que tem menos)
    const regioes = useMemo(() => {
        const grupos = new Map<string, StoreUnit[]>();
        storeUnits.forEach((loja) => {
            const regiao = REGIAO_POR_UF[loja.state.toUpperCase()] ?? "Outras";
            grupos.set(regiao, [...(grupos.get(regiao) ?? []), loja]);
        });
        return [...grupos.entries()]
            .map(([nome, lojas]) => ({
                nome,
                // dentro da região, lojas em ordem alfabética (ignora acento e maiúscula)
                lojas: [...lojas].sort((a, b) => a.name.localeCompare(b.name, "pt-BR", { sensitivity: "base" })),
            }))
            .sort((a, b) => b.lojas.length - a.lojas.length);
    }, [storeUnits]);

    const scrollToStore = useCallback((storeId: string, attempts = 0) => {
        if (typeof window === "undefined") return;
        const target = document.getElementById(`store-card-${storeId}`);
        if (!target) {
            if (attempts < 6) {
                window.setTimeout(() => scrollToStore(storeId, attempts + 1), 80);
            }
            return;
        }
        target.scrollIntoView({ behavior: "smooth", block: "center" });
        if ("focus" in target) {
            (target as HTMLElement).focus({ preventScroll: true });
        }
    }, []);

    const handleSelectStore = useCallback(
        (storeId: string) => {
            setSelectedStoreId(storeId);
            // rola a página até a região e o carrossel até o card da loja
            scrollToStore(storeId);
        },
        [scrollToStore]
    );

    useEffect(() => {
        // lido direto da URL (sem useSearchParams): assim a página inteira, com o H1 e as lojas,
        // sai pronta no HTML do export estático em vez de aparecer só depois do JavaScript
        const fromQuery = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("store") : null;
        const fromHash = typeof window !== "undefined"
            ? (window.location.hash?.match(/^#store-card-(.+)$/)?.[1] ?? null)
            : null;

        const storeId = fromQuery || fromHash;
        if (!storeId) return;
        if (autoSelectedRef.current === storeId) return;
        autoSelectedRef.current = storeId;
        handleSelectStore(storeId);
    }, [handleSelectStore]);

    return (
        <LojasContent>
            <aside className="lojas__texts">
                <Text as="h1">
                    {t("Conheça todas as nossas unidades")}
                </Text>
            </aside>
            <MapaLojas lojas={storeUnits} onSelectStore={handleSelectStore} />
            <SearchSection onSelectStore={handleSelectStore} storeUnits={storeUnits} />
<ContextualCta kind="shop" slot="after-search" />
            <div className="lojas__regioes">
                {regioes.map((regiao) => (
                    <section key={regiao.nome} className="lojas__regiao" aria-labelledby={`regiao-${regiao.nome}`}>
                        <div className="lojas__regiao-topo">
                            <h2 id={`regiao-${regiao.nome}`}>{t(regiao.nome)}</h2>
                            <span>
                                {regiao.lojas.length} {t(regiao.lojas.length === 1 ? "unidade" : "unidades")}
                            </span>
                        </div>
                        <CarrosselMobile tambemNoPc>
                            {regiao.lojas.map((store, index) => (
                                <Card
                                    key={store.id}
                                    imageUrl={store.imageUrl}
                                    id={store.id}
                                    mapUrl={store.mapUrl}
                                    name={store.name}
                                    address={store.addressLine1 || store.visitNote}
                                    email={store.email}
                                    phone={store.phone}
                                    hours={store.hours}
                                    weekendHours={store.hoursWeekend}
                                    isSelected={selectedStoreId === store.id}
                                    enterDelayMs={Math.min(index, 4) * 60}
                                    comingSoon={store.comingSoon}
                                />
                            ))}
                        </CarrosselMobile>
                    </section>
                ))}
            </div>
        </LojasContent>
    );
}
