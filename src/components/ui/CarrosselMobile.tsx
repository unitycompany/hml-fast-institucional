"use client";

/* Carrossel no celular (padrão do site): um card por vez, arrastando para o lado,
   com as setas redondas nas laterais e pontinhos embaixo mostrando em qual card a pessoa está
   (no lugar dos pontinhos, "1 de 41" + barra quando mostrarContagem).
   No PC as setas somem e o container segue o grid/flex da seção (className).
   Estilos em src/app/globals.css (bloco "CARROSSEL NO CELULAR"). */

import { Children, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react/dist/ssr";
import { useIdioma } from "@/i18n/useIdioma";

export default function CarrosselMobile({
    className,
    children,
    as: Tag = "div",
    ariaLabel,
    tambemNoPc = false,
    mostrarContagem = false,
    style,
}: {
    className?: string;
    style?: CSSProperties;
    children: ReactNode;
    /** "ul"/"ol" quando os itens são <li> */
    as?: "div" | "ul" | "ol";
    ariaLabel?: string;
    /** true: também é carrossel no PC (vários cards por vez, com setas) */
    tambemNoPc?: boolean;
    /** true: mostra "1 de 41" e uma barra de progresso abaixo (no celular) */
    mostrarContagem?: boolean;
}) {
    const { t } = useIdioma();
    const trilho = useRef<HTMLDivElement & HTMLUListElement & HTMLOListElement>(null);
    const total = Children.count(children);
    const [atual, setAtual] = useState(0);

    // posição atual = card mais à esquerda visível; recalcula ao rolar e quando a lista muda (filtros)
    useEffect(() => {
        const el = trilho.current;
        if (!el) return;
        const medir = () => {
            const primeiro = el.firstElementChild as HTMLElement | null;
            const passo = primeiro ? primeiro.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || "0") : el.clientWidth;
            setAtual(Math.min(total - 1, Math.max(0, Math.round(el.scrollLeft / (passo || 1)))));
        };
        medir();
        el.addEventListener("scroll", medir, { passive: true });
        return () => el.removeEventListener("scroll", medir);
    }, [total]);

    const mover = (dir: 1 | -1) => {
        const el = trilho.current;
        if (!el) return;
        const fim = el.scrollWidth - el.clientWidth;
        // nas pontas, volta para o outro lado (igual ao carrossel de Soluções)
        if (dir === 1 && el.scrollLeft >= fim - 4) el.scrollTo({ left: 0, behavior: "smooth" });
        else if (dir === -1 && el.scrollLeft <= 4) el.scrollTo({ left: fim, behavior: "smooth" });
        else el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
    };

    const carrossel = (
        <div className={`carrossel-mobile-wrap${tambemNoPc ? " carrossel-sempre" : ""}`}>
            {total > 1 && (
                <div className="carrossel-mobile__setas">
                    <button type="button" className="seta-carrossel carrossel-mobile__seta carrossel-mobile__seta--prev" aria-label={t("Item anterior")} onClick={() => mover(-1)}>
                        <CaretLeftIcon aria-hidden="true" />
                    </button>
                    <button type="button" className="seta-carrossel carrossel-mobile__seta carrossel-mobile__seta--next" aria-label={t("Próximo item")} onClick={() => mover(1)}>
                        <CaretRightIcon aria-hidden="true" />
                    </button>
                </div>
            )}
            <Tag ref={trilho} className={`${className ?? ""} carrossel-mobile`.trim()} style={style} aria-label={ariaLabel}>
                {children}
            </Tag>
            {!mostrarContagem && total > 1 && <Pontos total={total} atual={atual} />}
        </div>
    );

    if (!mostrarContagem || total < 2) return carrossel;

    return (
        <>
            {carrossel}
            <div className="carrossel-mobile__contagem">
                <span aria-live="polite">
                    <strong>{atual + 1}</strong> {t("de")} {total}
                </span>
                <span className="carrossel-mobile__progresso" aria-hidden="true">
                    <span style={{ width: `${((atual + 1) / total) * 100}%` }} />
                </span>
            </div>
        </>
    );
}

/* Pontinhos (como nas fotos do Instagram): no máximo 7 visíveis, os das pontas menores quando há mais */
const MAX_PONTOS = 7;
export function Pontos({ total, atual }: { total: number; atual: number }) {
    const inicio = total <= MAX_PONTOS ? 0 : Math.min(Math.max(atual - 3, 0), total - MAX_PONTOS);
    const fim = Math.min(total, inicio + MAX_PONTOS);
    const pontos = [];
    for (let i = inicio; i < fim; i++) {
        const ponta = (i === inicio && inicio > 0) || (i === fim - 1 && fim < total);
        pontos.push(<span key={i} className={`${i === atual ? "ativo" : ""}${ponta ? " pequeno" : ""}`.trim() || undefined} />);
    }
    return <div className="carrossel-pontos" aria-hidden="true">{pontos}</div>;
}
