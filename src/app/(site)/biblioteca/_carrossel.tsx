"use client";

/* Carrossel só no celular (até 768px), no padrão dos carrosséis do site (Swiper + botões redondos).
   No desktop os itens ficam na grade da própria seção (classe recebida em `classeDaGrade`). */

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import styled from "@emotion/styled";
import { A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import PontosSwiper from "@/components/ui/PontosSwiper";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react/dist/ssr";

const CELULAR = "(max-width: 768px)";

const Caixa = styled.div`
    width: 100%;

    /* um cartão por vez, na largura do conteúdo: nada sai pelas laterais */
    & .swiper { overflow: hidden; }
    & .swiper-slide { height: auto; display: flex; }
    & .swiper-slide > * { width: 100%; }

    & .controles {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        gap: 14px;
        margin-top: 16px;
    }

    & .contagem { font-size: 13px; font-weight: 600; color: var(--color-muted); }

    & .botoes { display: flex; align-items: center; gap: 12px; }
    & .contagem { min-width: 48px; text-align: center; }

    & .controle {
        width: 42px;
        height: 42px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 99px;
        border: 1px solid var(--color-border);
        background: var(--color-bg);
        color: var(--color-dark);
        cursor: pointer;

        & > svg { width: 20px; height: 20px; }
        &:disabled { opacity: 0.35; cursor: default; }
    }
`;

export function Carrossel({
    children,
    classeDaGrade,
    rotulo,
    t,
}: {
    children: ReactNode;
    classeDaGrade: string;
    rotulo: string;
    t: (frase: string) => string;
}) {
    const [celular, setCelular] = useState(false);
    const [atual, setAtual] = useState(0);
    const swiperRef = useRef<SwiperType | null>(null);
    const itens = Children.toArray(children);

    // Decide depois de montar: o HTML gerado na publicação sai com a grade (o mesmo do desktop).
    useEffect(() => {
        const mql = window.matchMedia(CELULAR);
        const mudar = () => setCelular(mql.matches);
        mudar();
        mql.addEventListener("change", mudar);
        return () => mql.removeEventListener("change", mudar);
    }, []);

    if (!celular) return <div className={classeDaGrade}>{children}</div>;

    return (
        <Caixa role="region" aria-roledescription="carousel" aria-label={rotulo}>
            <Swiper
                modules={[A11y]}
                slidesPerView={1}
                spaceBetween={12}
                onSwiper={(s) => { swiperRef.current = s; }}
                onSlideChange={(s) => setAtual(s.activeIndex)}
                a11y={{ enabled: true, prevSlideMessage: t("Anterior"), nextSlideMessage: t("Próximo") }}
            >
                {itens.map((item, i) => <SwiperSlide key={i}>{item}</SwiperSlide>)}
              <PontosSwiper />
            </Swiper>
            <div className="controles">
                <div className="botoes">
                    <button
                        type="button"
                        className="controle seta-carrossel"
                        aria-label={t("Anterior")}
                        disabled={atual === 0}
                        onClick={() => swiperRef.current?.slidePrev()}
                    >
                        <CaretLeftIcon aria-hidden="true" />
                    </button>
                    <span className="contagem" aria-live="polite">
                        {t("{atual} de {total}").replace("{atual}", String(atual + 1)).replace("{total}", String(itens.length))}
                    </span>
                    <button
                        type="button"
                        className="controle seta-carrossel"
                        aria-label={t("Próximo")}
                        disabled={atual >= itens.length - 1}
                        onClick={() => swiperRef.current?.slideNext()}
                    >
                        <CaretRightIcon aria-hidden="true" />
                    </button>
                </div>
            </div>
        </Caixa>
    );
}

/* Carrossel automático em todas as telas (normas técnicas): 1 ficha no celular, 2 no tablet, 4 no computador.
   Passa sozinho a cada 4,5 s, para quando o mouse está em cima e volta ao início no fim. */
export function CarrosselAutomatico({
    children,
    rotulo,
    t,
}: {
    children: ReactNode;
    rotulo: string;
    t: (frase: string) => string;
}) {
    const [atual, setAtual] = useState(0);
    const swiperRef = useRef<SwiperType | null>(null);
    const itens = Children.toArray(children);
    const [reduzir, setReduzir] = useState(false);

    useEffect(() => {
        setReduzir(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }, []);

    return (
        <Caixa role="region" aria-roledescription="carousel" aria-label={rotulo} className="carrossel-automatico">
            <Swiper
                modules={[A11y, Autoplay]}
                slidesPerView={1}
                spaceBetween={12}
                loop={itens.length > 4}
                speed={700}
                autoplay={reduzir ? false : { delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
                breakpoints={{
                    600: { slidesPerView: 2, spaceBetween: 16 },
                    1100: { slidesPerView: 4, spaceBetween: 16 },
                }}
                onSwiper={(s) => { swiperRef.current = s; }}
                onSlideChange={(s) => setAtual(s.realIndex)}
                a11y={{ enabled: true, prevSlideMessage: t("Anterior"), nextSlideMessage: t("Próximo") }}
            >
                {itens.map((item, i) => <SwiperSlide key={i}>{item}</SwiperSlide>)}
              <PontosSwiper />
            </Swiper>
            <div className="controles">
                <div className="botoes">
                    <button type="button" className="controle seta-carrossel" aria-label={t("Anterior")} onClick={() => swiperRef.current?.slidePrev()}>
                        <CaretLeftIcon aria-hidden="true" />
                    </button>
                    <span className="contagem" aria-live="polite">
                        {t("{atual} de {total}").replace("{atual}", String(atual + 1)).replace("{total}", String(itens.length))}
                    </span>
                    <button type="button" className="controle seta-carrossel" aria-label={t("Próximo")} onClick={() => swiperRef.current?.slideNext()}>
                        <CaretRightIcon aria-hidden="true" />
                    </button>
                </div>
            </div>
        </Caixa>
    );
}
