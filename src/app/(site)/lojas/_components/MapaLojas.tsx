"use client";

/* Mapa do Brasil com um ponto em cada loja Fast.
   - Contorno dos estados: malha oficial do IBGE (_data/mapaBrasil.ts).
   - Pontos posicionados pela latitude/longitude de cada loja (storesDb).
   - Clique no ponto: rola até o card da loja na lista (onSelectStore). */

import styled from "@emotion/styled";
import { useMemo, useState } from "react";
import { useIdioma } from "@/i18n/useIdioma";
import { LOJAS_ES } from "../es";
import { STORES_DEFAULT_IMAGE, type StoreUnit } from "../_data/storesDb";
import {
    ESTADOS_BRASIL,
    MAPA_BRASIL_ALTURA,
    MAPA_BRASIL_LARGURA,
    MAPA_BRASIL_VIEWBOX,
    projetarNoMapa,
} from "../_data/mapaBrasil";

const Secao = styled.section`
    width: 100%;
    display: grid;
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    align-items: center;
    gap: 48px;
    padding: 32px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-imagem);
    background: var(--color-gray-surface, #F4F5F7);

    @media (max-width: 900px) {
        grid-template-columns: 1fr;
        gap: 20px;
        padding: 24px 16px 16px;
    }

    & .mapa__textos {
        display: flex;
        flex-direction: column;
        gap: 14px;

        & h2 {
            font-family: var(--font-display);
            font-size: 32px;
            font-weight: 500;
            line-height: 1.1;
            letter-spacing: -0.8px;
            color: var(--color-dark);

            @media (max-width: 768px) { font-size: 24px; }
        }

        & p {
            font-family: var(--font-body);
            font-size: 16px;
            line-height: 1.5;
            color: var(--color-muted);
        }
    }

    & .mapa__numeros {
        display: flex;
        gap: 28px;
        margin-top: 6px;

        & div { display: flex; flex-direction: column; gap: 2px; }

        & strong {
            font-family: var(--font-display);
            font-size: 40px;
            font-weight: 500;
            line-height: 1;
            letter-spacing: -1px;
            color: var(--color-dark);

            @media (max-width: 768px) { font-size: 32px; }
        }

        & span {
            font-family: var(--font-body);
            font-size: 13px;
            color: var(--color-muted);
        }
    }

    & .mapa__legenda {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-family: var(--font-body);
        font-size: 13px;
        color: var(--color-muted);

        & i {
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background: var(--btn-grafite, #2E3338);
            box-shadow: 0 0 0 2px #fff;
        }
    }

    & .mapa__faixas {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 14px;
        margin: 0;
        padding: 0;
        list-style: none;
        font-family: var(--font-body);
        font-size: 13px;
        color: var(--color-muted);

        & li { display: inline-flex; align-items: center; gap: 6px; }
        & b {
            width: 14px;
            height: 14px;
            border-radius: 3px;
            border: 1px solid rgba(0, 0, 0, 0.06);
        }
    }

    /* Área do mapa: SVG dos estados + pontos (botões) por cima */
    & .mapa__area {
        position: relative;
        width: 100%;
        max-width: 560px;
        justify-self: center;
        aspect-ratio: ${MAPA_BRASIL_LARGURA} / ${MAPA_BRASIL_ALTURA};
    }

    & .mapa__svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        overflow: visible;

        & path {
            fill: #E2E5E9;
            stroke: #FFFFFF;
            stroke-width: 1.6;
            stroke-linejoin: round;
            transition: fill 200ms ease;
        }

        & path.ativo { filter: brightness(0.88); }
    }

    & .mapa__ponto {
        position: absolute;
        width: 22px;
        height: 22px;
        margin: -11px 0 0 -11px;
        padding: 0;
        border: 0;
        background: transparent;
        cursor: pointer;
        z-index: 1;

        /* ponto */
        &::before {
            content: "";
            position: absolute;
            inset: 6px;
            border-radius: 50%;
            background: var(--btn-grafite, #2E3338);
            box-shadow: 0 0 0 2px #fff, 0 2px 6px rgba(0, 0, 0, 0.3);
            transition: transform 160ms ease;
        }

        /* pulso */
        &::after {
            content: "";
            position: absolute;
            inset: 6px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.55);
            animation: mapa-pulso 2.4s ease-out infinite;
            animation-delay: var(--atraso, 0s);
        }

        &:hover, &:focus-visible, &.ativo { z-index: 3; }
        &:hover::before, &:focus-visible::before, &.ativo::before { transform: scale(1.45); }
        &:focus-visible { outline: 2px solid var(--color-dark); outline-offset: 2px; border-radius: 50%; }

        &.em-breve::before { background: #8A9098; }
        &.em-breve::after { display: none; }
    }

    /* Balão com a foto da loja (ao passar o mouse / focar no ponto) */
    & .mapa__balao {
        position: absolute;
        z-index: 4;
        width: 210px;
        transform: translate(var(--desloc-x, -50%), calc(-100% - 16px));
        border-radius: 12px;
        background: #fff;
        box-shadow: 0 14px 32px -8px rgba(16, 24, 40, 0.35);
        pointer-events: none;
        animation: mapa-balao 160ms ease-out;

        & img {
            display: block;
            width: 100%;
            height: 118px;
            object-fit: cover;
            border-radius: 12px 12px 0 0;
            background: #E2E5E9;
        }

        & .mapa__balao-texto {
            display: flex;
            flex-direction: column;
            gap: 2px;
            padding: 10px 12px 12px;
        }

        & strong {
            font-family: var(--font-body);
            font-size: 14px;
            font-weight: 600;
            color: var(--color-dark);
        }

        & small {
            font-family: var(--font-body);
            font-size: 12px;
            color: var(--color-muted);
        }

        & em {
            align-self: flex-start;
            margin-top: 4px;
            padding: 2px 8px;
            border-radius: 99px;
            background: #EEF0F2;
            font-style: normal;
            font-size: 11px;
            font-weight: 600;
            color: var(--color-dark);
        }

        /* seta apontando para o ponto */
        &::after {
            content: "";
            position: absolute;
            left: var(--seta-x, 50%);
            bottom: -6px;
            width: 12px;
            height: 12px;
            background: #fff;
            transform: translateX(-50%) rotate(45deg);
        }

        @media (max-width: 768px) { width: 180px; & img { height: 100px; } }
    }

    @keyframes mapa-balao {
        from { opacity: 0; transform: translate(var(--desloc-x, -50%), calc(-100% - 8px)); }
        to   { opacity: 1; transform: translate(var(--desloc-x, -50%), calc(-100% - 16px)); }
    }

    @keyframes mapa-pulso {
        0%   { transform: scale(1); opacity: 0.9; }
        80%  { transform: scale(3.2); opacity: 0; }
        100% { transform: scale(3.2); opacity: 0; }
    }

    @media (prefers-reduced-motion: reduce) {
        & .mapa__ponto::after { animation: none; display: none; }
        & .mapa__ponto::before, & .mapa__svg path { transition: none; }
        & .mapa__balao { animation: none; }
    }
`;

/* Faixas de cor por quantidade de lojas no estado (tons da marca) */
const SEM_LOJA = "#E2E5E9";
const FAIXAS = [
    { min: 10, cor: "#8E1B1B", rotulo: "10 ou mais lojas" },
    { min: 4, cor: "#C71920", rotulo: "4 a 9 lojas" },
    { min: 2, cor: "#E06A6F", rotulo: "2 a 3 lojas" },
    { min: 1, cor: "#F2B8BA", rotulo: "1 loja" },
] as const;

// Cobertura da rede informada pela Fast, além das unidades com endereço no mapa.
const TOTAL_UNIDADES_EM_OPERACAO = "+45";
const TOTAL_ESTADOS_ATENDIDOS = 16;

function corDoEstado(qtd: number) {
    return FAIXAS.find((f) => qtd >= f.min)?.cor ?? SEM_LOJA;
}

type Props = {
    lojas: StoreUnit[];
    onSelectStore: (id: string) => void;
};

export default function MapaLojas({ lojas, onSelectStore }: Props) {
    const { t } = useIdioma(LOJAS_ES);
    const [ativa, setAtiva] = useState<string | null>(null);

    const pontos = useMemo(
        () =>
            lojas
                .filter((l) => typeof l.lat === "number" && typeof l.lon === "number")
                .map((l) => {
                    const { x, y } = projetarNoMapa(l.lat as number, l.lon as number);
                    return {
                        loja: l,
                        left: (x / MAPA_BRASIL_LARGURA) * 100,
                        top: (y / MAPA_BRASIL_ALTURA) * 100,
                    };
                }),
        [lojas]
    );

    const lojasPorUf = useMemo(() => {
        const m = new Map<string, number>();
        lojas.filter((l) => !l.comingSoon && l.addressLine1).forEach((l) => {
            const uf = l.state.toUpperCase();
            m.set(uf, (m.get(uf) ?? 0) + 1);
        });
        return m;
    }, [lojas]);
    const lojaAtiva = pontos.find((p) => p.loja.id === ativa);

    return (
        <Secao aria-labelledby="mapa-lojas-titulo">
            <div className="mapa__textos">
                <h2 className="fast-section-title" id="mapa-lojas-titulo">{t("A Fast em todo o Brasil")}</h2>
                <p>{t("O mapa mostra as lojas Fast com localização cadastrada. Clique em um ponto para ver os dados da unidade.")}</p>
                <div className="mapa__numeros">
                    <div>
                        <strong>{TOTAL_UNIDADES_EM_OPERACAO}</strong>
                        <span>{t("unidades em operação")}</span>
                    </div>
                    <div>
                        <strong>{TOTAL_ESTADOS_ATENDIDOS}</strong>
                        <span>{t("estados atendidos")}</span>
                    </div>
                </div>
                <ul className="mapa__faixas" aria-label={t("Lojas por estado")}>
                    {[...FAIXAS].reverse().map((f) => (
                        <li key={f.min}><b style={{ background: f.cor }} aria-hidden="true" />{t(f.rotulo)}</li>
                    ))}
                </ul>
                <span className="mapa__legenda"><i aria-hidden="true" />{t("Loja Fast")}</span>
            </div>

            <div className="mapa__area" role="group" aria-label={t("Mapa das lojas Fast no Brasil")}>
                <svg className="mapa__svg" viewBox={MAPA_BRASIL_VIEWBOX} aria-hidden="true" focusable="false">
                    {ESTADOS_BRASIL.map((e) => (
                        <path
                            key={e.uf}
                            d={e.d}
                            style={{ fill: corDoEstado(lojasPorUf.get(e.uf) ?? 0) }}
                            className={lojaAtiva && lojaAtiva.loja.state.toUpperCase() === e.uf ? "ativo" : undefined}
                        />
                    ))}
                </svg>

                {pontos.map(({ loja, left, top }, i) => (
                    <button
                        key={loja.id}
                        type="button"
                        className={`mapa__ponto${loja.comingSoon ? " em-breve" : ""}${ativa === loja.id ? " ativo" : ""}`}
                        style={{ left: `${left}%`, top: `${top}%`, ["--atraso" as string]: `${(i % 8) * 0.3}s` }}
                        aria-label={`${t("Ver loja")} ${loja.name}${loja.comingSoon ? ` (${t("Em implantação")})` : ""}`}
                        onMouseEnter={() => setAtiva(loja.id)}
                        onMouseLeave={() => setAtiva((a) => (a === loja.id ? null : a))}
                        onFocus={() => setAtiva(loja.id)}
                        onBlur={() => setAtiva((a) => (a === loja.id ? null : a))}
                        onClick={() => onSelectStore(loja.id)}
                    />
                ))}

                {lojaAtiva ? (() => {
                    // perto das bordas, o balão desliza para dentro do mapa
                    const perto = lojaAtiva.left > 72 ? "direita" : lojaAtiva.left < 28 ? "esquerda" : "centro";
                    const desloc = perto === "direita" ? "-86%" : perto === "esquerda" ? "-14%" : "-50%";
                    const seta = perto === "direita" ? "86%" : perto === "esquerda" ? "14%" : "50%";
                    const l = lojaAtiva.loja;
                    return (
                        <span
                            className="mapa__balao"
                            style={{ left: `${lojaAtiva.left}%`, top: `${lojaAtiva.top}%`, ["--desloc-x" as string]: desloc, ["--seta-x" as string]: seta }}
                            aria-hidden="true"
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={l.imageUrl || STORES_DEFAULT_IMAGE} alt="" loading="eager" decoding="async" />
                            <span className="mapa__balao-texto">
                                <strong>{l.name}</strong>
                                {l.addressLine1 && !l.comingSoon ? <small>{l.addressLine1.split(" - ")[0]}</small> : null}
                                {l.comingSoon ? <em>{t("Em implantação")}</em> : null}
                            </span>
                        </span>
                    );
                })() : null}
            </div>
        </Secao>
    );
}
