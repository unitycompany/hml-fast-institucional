"use client";
import PublicImage from "@/components/ui/PublicImage";
import { publicAsset } from "@/utils/publicAssets";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useSectionMotionOnce } from "@/utils/motion";

const RangeContainer = styled(motion.section)`
  width: 100vw;
  margin-inline: calc(50% - 50vw);
  padding: 48px 0;
  position: relative;
  overflow: hidden;
  cursor: grab;

  @media (max-width: 768px) {
    width: 100%;
    margin-inline: 0;
    padding: 24px 0;
  }

  &:active {
    cursor: grabbing;
  }

  .marquee {
    position: relative;
    z-index: 1;
    width: 100%;
    user-select: none;
    touch-action: pan-y;
  }

  .track {
    display: flex;
    width: max-content;
    will-change: transform;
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
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const [groupWidth, setGroupWidth] = useState(0);
  const [groupCount, setGroupCount] = useState(3);

  const offsetRef = useRef(0);
  const isDraggingRef = useRef(false);
  const lastPointerXRef = useRef(0);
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
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !groupWidth) return;

    let raf = 0;
    let lastTs = performance.now();
    // só anima enquanto a faixa está na tela (fora dela, nenhum trabalho a cada quadro)
    let visivel = true;
    const io = new IntersectionObserver(([entry]) => {
      const estava = visivel;
      visivel = entry.isIntersecting;
      if (visivel && !estava) {
        lastTs = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    if (marqueeRef.current) io.observe(marqueeRef.current);

    const tick = (ts: number) => {
      if (!visivel) return;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      if (!isDraggingRef.current) {
        offsetRef.current += baseSpeedPxPerSec * dt;
      }

      if (offsetRef.current >= groupWidth) {
        offsetRef.current = offsetRef.current % groupWidth;
      } else if (offsetRef.current < 0) {
        offsetRef.current = ((offsetRef.current % groupWidth) + groupWidth) % groupWidth;
      }

      track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [groupWidth]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
    isDraggingRef.current = true;
    lastPointerXRef.current = e.clientX;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastPointerXRef.current;
    lastPointerXRef.current = e.clientX;
    offsetRef.current -= dx;
  };

  const onPointerUp = () => {
    isDraggingRef.current = false;
  };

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
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerUp}
        role="marquee"
        aria-label={t("Carrossel de destaques: Suporte Técnico Especializado, Garantia de Menor Preço Global, Compra 100% Segura, Direto da Fábrica, Atendimento em Todo o Brasil")}
      >
        <div className="track" ref={trackRef}>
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
