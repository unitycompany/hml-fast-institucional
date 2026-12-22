"use client";
import PublicImage from "@/components/ui/PublicImage";
import { publicAsset } from "@/utils/publicAssets";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useSectionMotionOnce } from "@/utils/motion";

const RangeContainer = styled(motion.section)`
  width: 100vw;
  margin-inline: calc(50% - 50vw);
  padding: 48px 0;
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100%;
    margin-inline: 0;
    padding: 24px 0;
  }

  .marquee {
    position: relative;
    z-index: 1;
    width: 100%;
    user-select: none;
  }

  /* Faixa contínua só em CSS (transform no compositor): nenhum JavaScript a cada quadro, então não
     disputa com a rolagem. Anda exatamente a largura de um grupo e recomeça sem emenda.
     Para quando sai da tela (classe "parada") e ao passar o mouse. */
  .track {
    display: flex;
    width: max-content;
    animation: rangeAnda var(--range-dur, 40s) linear infinite;
  }
  .marquee:hover .track,
  .marquee.parada .track { animation-play-state: paused; }

  @keyframes rangeAnda {
    from { transform: translate3d(0, 0, 0); }
    to { transform: translate3d(calc(-1 * var(--range-desloc, 0px)), 0, 0); }
  }

  @media (prefers-reduced-motion: reduce) {
    .track { animation: none; }
  }

  .track__group {
    --range-gap: 18px;
    display: flex;
    flex: none;
    align-items: center;
    gap: var(--range-gap);
    padding-inline-end: var(--range-gap);
  }

  .item {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    white-space: nowrap;
    flex: 0 0 auto;
  }

  .range__text {
    font-family: var(--font-body);
    font-size: 42px;
    font-weight: 200;
    letter-spacing: -3px;
    color: var(--color-muted);
    text-transform: uppercase;

    @media (max-width: 768px) {
      font-size: 28px;
      letter-spacing: -2px;
    }
  }

  .range__icon {
    width: 32px;
    height: 32px;

    @media (max-width: 768px) {
      width: 24px;
      height: 24px;
    }
  }
`

export default function Range() {
  const { t } = useIdioma();
  const sectionMotion = useSectionMotionOnce();
  const initial = "initial" in sectionMotion && sectionMotion.initial && typeof sectionMotion.initial === "object"
    ? { ...sectionMotion.initial, scale: 1 }
    : undefined;

  const items = useMemo(
    () => [
      { type: "text" as const, value: "Suporte Técnico Especializado" },
      { type: "icon" as const },
      { type: "text" as const, value: "Garantia de Menor Preço Global" },
      { type: "icon" as const },
      { type: "text" as const, value: "Compra 100% Segura" },
      { type: "icon" as const },
      { type: "text" as const, value: "Direto da Fábrica" },
      { type: "icon" as const },
      { type: "text" as const, value: "Atendimento em Todo o Brasil" },
      { type: "icon" as const }
    ],
    []
  );

  const marqueeRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const [groupWidth, setGroupWidth] = useState(0);
  const [groupCount, setGroupCount] = useState(3);

  const baseSpeedPxPerSec = 80;

  useEffect(() => {
    const marquee = marqueeRef.current;
    const group = groupRef.current;
    if (!marquee || !group) return;

    const measure = () => {
      const width = Number.parseFloat(getComputedStyle(group).width);
      if (!width) return;

      setGroupWidth(width);
      // O grupo extra cobre a saída do primeiro durante o ciclo.
      setGroupCount(Math.ceil(marquee.clientWidth / width) + 1);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(marquee);
    observer.observe(group);

    // fora da tela a animação para (nenhum trabalho de pintura)
    const io = new IntersectionObserver(([entry]) => {
      marquee.classList.toggle("parada", !entry.isIntersecting);
    });
    io.observe(marquee);

    return () => {
      observer.disconnect();
      io.disconnect();
    };
  }, []);

  const renderItem = (item: (typeof items)[number], key: string) => {
    return (
      <span className="item" key={key}>
        {item.type === "icon" ? (
          <PublicImage
            src={publicAsset("icon-fast-sistemas-construtivos.svg")}
            alt={t("Ícone Fast Sistemas Construtivos")}
            width={32}
            height={32}
            className="range__icon"
            draggable={false}
          />
        ) : (
          <span className="range__text">{t(item.value)}</span>
        )}
      </span>
    );
  };

  return (
    <RangeContainer
      {...sectionMotion}
      initial={initial}
      aria-label={t("Destaques da Fast Sistemas Construtivos")}
      role="region"
    >
      <div
        className="marquee"
        ref={marqueeRef}
        role="marquee"
        aria-label={t("Carrossel de destaques: Suporte Técnico Especializado, Garantia de Menor Preço Global, Compra 100% Segura, Direto da Fábrica, Atendimento em Todo o Brasil")}
      >
        <div
          className="track"
          style={{
            ["--range-desloc" as string]: `${groupWidth}px`,
            ["--range-dur" as string]: `${groupWidth ? groupWidth / baseSpeedPxPerSec : 40}s`,
          }}
        >
          {Array.from({ length: groupCount }, (_, index) => (
            <div
              className="track__group"
              key={index}
              ref={index === 0 ? groupRef : undefined}
              aria-hidden={index !== 0 || undefined}
            >
              {items.map((item, itemIndex) => renderItem(item, String(itemIndex)))}
            </div>
          ))}
        </div>
      </div>
    </RangeContainer>
  );
}
