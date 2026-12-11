"use client";

/* Carrossel no celular (padrão do site): um card por vez, arrastando para o lado,
   com setas redondas nas laterais (mesmo visual do carrossel de Soluções da Home).
   No PC as setas somem e o container segue o grid/flex da seção (className).
   Estilos em src/app/globals.css (bloco "CARROSSEL NO CELULAR"). */

import { useRef, type CSSProperties, type ReactNode } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { useIdioma } from "@/i18n/useIdioma";

export default function CarrosselMobile({
    className,
    children,
    as: Tag = "div",
    ariaLabel,
    tambemNoPc = false,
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
}) {
    const { t } = useIdioma();
    const trilho = useRef<HTMLDivElement & HTMLUListElement & HTMLOListElement>(null);

    const mover = (dir: 1 | -1) => {
        const el = trilho.current;
        if (!el) return;
        const fim = el.scrollWidth - el.clientWidth;
        // nas pontas, volta para o outro lado (igual ao carrossel de Soluções)
        if (dir === 1 && el.scrollLeft >= fim - 4) el.scrollTo({ left: 0, behavior: "smooth" });
        else if (dir === -1 && el.scrollLeft <= 4) el.scrollTo({ left: fim, behavior: "smooth" });
        else el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
    };

    return (
        <div className={`carrossel-mobile-wrap${tambemNoPc ? " carrossel-sempre" : ""}`}>
            <Tag ref={trilho} className={`${className ?? ""} carrossel-mobile`.trim()} style={style} aria-label={ariaLabel}>
                {children}
            </Tag>
            <button type="button" className="carrossel-mobile__seta carrossel-mobile__seta--prev" aria-label={t("Item anterior")} onClick={() => mover(-1)}>
                <ArrowLeftIcon aria-hidden="true" />
            </button>
            <button type="button" className="carrossel-mobile__seta carrossel-mobile__seta--next" aria-label={t("Próximo item")} onClick={() => mover(1)}>
                <ArrowRightIcon aria-hidden="true" />
            </button>
        </div>
    );
}
