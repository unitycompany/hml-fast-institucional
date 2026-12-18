"use client";

/* Pontinhos (padrão do site, só no celular) para carrosséis feitos com Swiper.
   Uso: colocar <PontosSwiper /> dentro do <Swiper>, depois dos <SwiperSlide>.
   Mesmo visual do CarrosselMobile (classe "carrossel-pontos" em src/app/globals.css). */

import { useEffect, useState } from "react";
import { useSwiper } from "swiper/react";
import { Pontos } from "./CarrosselMobile";

export default function PontosSwiper() {
    const swiper = useSwiper();
    const [, atualizar] = useState(0);

    useEffect(() => {
        if (!swiper) return;
        const redesenhar = () => atualizar((n) => n + 1);
        const eventos = ["slideChange", "snapGridLengthChange", "slidesLengthChange", "resize", "breakpoint"] as const;
        eventos.forEach((e) => swiper.on(e, redesenhar));
        redesenhar();
        return () => {
            if (!swiper.destroyed) eventos.forEach((e) => swiper.off(e, redesenhar));
        };
    }, [swiper]);

    if (!swiper || swiper.destroyed) return null;

    // com loop, cada slide é uma posição; sem loop, conta as paradas (snapGrid), que já consideram vários cards por vez
    const total = swiper.params.loop ? swiper.slides.length : swiper.snapGrid.length;
    const atual = swiper.params.loop ? swiper.realIndex : swiper.snapIndex;
    if (total < 2) return null;

    return <Pontos total={total} atual={Math.min(atual, total - 1)} />;
}
