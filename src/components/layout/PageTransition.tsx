"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useCallback } from "react";
import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";

/* ═══════════════════════════════════════════════════════════
   Public API — dispatch before navigation
   ═══════════════════════════════════════════════════════════ */

export const PAGE_TRANSITION_EVENT = "page-transition:start";

export function triggerPageTransition() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(PAGE_TRANSITION_EVENT));
}

/* ═══════════════════════════════════════════════════════════
   Timing
   ═══════════════════════════════════════════════════════════ */

const ANIM_MS = 1400;                     // duração da animação do logo (HTML + CSS)
const SHOW_MS = ANIM_MS;                  // tempo mínimo na troca de página, contado a partir do clique
const MIN_APOS_ROTA_MS = 200;             // depois que a página nova chega, fica no máximo mais isso se a animação já acabou
const INITIAL_SHOW_MS = ANIM_MS;          // mesmo tempo na primeira abertura do site
const FADE_MS = 300;                      // fade-out duration
const SAFETY_MS = 6000;                   // loader nunca fica mais que isso sem troca de rota

/* ═══════════════════════════════════════════════════════════
   Keyframes
   ═══════════════════════════════════════════════════════════ */

const fadeOut = keyframes`
  from { opacity: 1; }
  to   { opacity: 0; }
`;

/* Animação do logo (recriada a partir de animacao-fast.mp4):
   1) setas ">>>" deslizam para a direita e somem;
   2) o símbolo (losango) aparece;
   3) "FAST" é revelado da esquerda para a direita;
   4) "SISTEMAS CONSTRUTIVOS" aparece embaixo. */
const setasPassam = keyframes`
  0%   { opacity: 0; transform: translate(-50%, -50%) translateX(-56px); }
  18%  { opacity: 1; }
  70%  { opacity: 1; }
  100% { opacity: 0; transform: translate(-50%, -50%) translateX(56px); }
`;

const setaPulsa = keyframes`
  0%, 100% { opacity: 0.35; }
  50%      { opacity: 1; }
`;

const simboloEntra = keyframes`
  from { opacity: 0; transform: scale(0.86); }
  to   { opacity: 1; transform: scale(1); }
`;

const fastRevela = keyframes`
  from { clip-path: inset(0 71.8% 0 0); }
  to   { clip-path: inset(0 0 0 0); }
`;

const subtituloEntra = keyframes`
  from { opacity: 0; transform: translateY(6px); }
  to   { opacity: 1; transform: none; }
`;

const LogoAnimado = styled.div`
  position: relative;
  width: min(320px, 72vw);
  aspect-ratio: 920 / 240;

  & .camada {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    user-select: none;
    -webkit-user-drag: none;
    pointer-events: none;
  }

  & .camada--simbolo {
    opacity: 0;
    transform-origin: 14% 50%;
    animation: ${simboloEntra} 250ms cubic-bezier(0.2, 0.8, 0.2, 1) 250ms forwards;
  }

  & .camada--fast {
    clip-path: inset(0 71.8% 0 0);
    animation: ${fastRevela} 470ms cubic-bezier(0.65, 0, 0.35, 1) 450ms forwards;
  }

  & .camada--subtitulo {
    opacity: 0;
    animation: ${subtituloEntra} 250ms ease-out 875ms forwards;
  }

  /* Setas ">>>" no centro, antes do logo */
  & .setas {
    position: absolute;
    top: 50%;
    left: 50%;
    display: flex;
    gap: 6px;
    opacity: 0;
    animation: ${setasPassam} 400ms ease-in-out forwards;

    & svg {
      width: 14px;
      height: 22px;
      animation: ${setaPulsa} 270ms ease-in-out infinite;
    }
    & svg:nth-of-type(1) { color: #8E1B1B; }
    & svg:nth-of-type(2) { color: #C9575B; animation-delay: 80ms; }
    & svg:nth-of-type(3) { color: #E3A6A8; animation-delay: 160ms; }
  }

  /* Quem pediu menos movimento: logo completo, parado */
  @media (prefers-reduced-motion: reduce) {
    & .setas { display: none; }
    & .camada--simbolo,
    & .camada--fast,
    & .camada--subtitulo {
      animation: none;
      opacity: 1;
      clip-path: none;
      transform: none;
    }
  }
`;

function Seta() {
  return (
    <svg viewBox="0 0 14 22" fill="none" aria-hidden="true">
      <path d="M3 3l8 8-8 8" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════
   Styled overlay
   ═══════════════════════════════════════════════════════════ */

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 999999;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #F8F8F8;
  pointer-events: all;

  @media (prefers-reduced-motion: reduce) {
    transition: opacity 0.15s ease;
  }

  &.is-fading {
    animation: ${fadeOut} ${FADE_MS}ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
    pointer-events: none;
  }
`;

/* ═══════════════════════════════════════════════════════════
   Component
   ═══════════════════════════════════════════════════════════ */

type Phase = "visible" | "fading" | "hidden";

export default function PageTransition() {
  const pathname = usePathname();
  const prevPath = useRef(pathname);
  const isInitialLoad = useRef(true);

  // Start visible on initial site load
  const [phase, setPhase] = useState<Phase>("visible");
  const [gifKey, setGifKey] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inicio = useRef(0); // quando a animação começou (clique no link)

  const clear = useCallback(() => {
    if (timer.current) { clearTimeout(timer.current); timer.current = null; }
  }, []);

  /** Fade out then hide */
  const fadeAndHide = useCallback(() => {
    setPhase("fading");
    timer.current = setTimeout(() => setPhase("hidden"), FADE_MS + 50);
  }, []);

  /* ── Initial site load: show loader, then fade out ── */
  useEffect(() => {
    if (!isInitialLoad.current) return;
    isInitialLoad.current = false;

    timer.current = setTimeout(() => {
      fadeAndHide();
    }, INITIAL_SHOW_MS);

    return () => clear();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ── Pre-trigger: show loader on link click ── */
  useEffect(() => {
    const handle = () => {
      clear();
      inicio.current = Date.now();
      setGifKey((k) => k + 1);
      setPhase("visible");
      // Rede de segurança: se a rota não mudar (link para a própria página,
      // navegação cancelada ou que virou carregamento completo), o loader
      // sai sozinho em vez de ficar na tela para sempre.
      timer.current = setTimeout(() => fadeAndHide(), SAFETY_MS);
    };

    window.addEventListener(PAGE_TRANSITION_EVENT, handle);
    return () => window.removeEventListener(PAGE_TRANSITION_EVENT, handle);
  }, [clear, fadeAndHide]);

  /* ── Voltar/avançar do navegador com a página restaurada do cache (bfcache) ──
     A página volta congelada como estava ao sair: se o loader tinha sido ligado
     pelo clique, ele voltava ligado e sem timer, e o carregamento ficava infinito. */
  useEffect(() => {
    const onPageShow = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      clear();
      setPhase("hidden");
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, [clear]);

  /* ── Route change: wait minimum time, then fade out ── */
  useEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;

    // If we're not in "visible" phase (e.g. browser back/forward without pre-trigger)
    // show the loader briefly too
    if (phase === "hidden") {
      inicio.current = Date.now();
      setGifKey((k) => k + 1);
      setPhase("visible");
    }

    // O tempo conta desde o clique: o carregamento da página acontece "dentro" da
    // animação em vez de somar a ela (no celular isso era o que mais atrasava).
    const decorrido = Date.now() - inicio.current;
    const restante = Math.max(MIN_APOS_ROTA_MS, SHOW_MS - decorrido);

    clear();
    timer.current = setTimeout(() => {
      fadeAndHide();
    }, restante);

    return () => clear();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Cleanup on unmount
  useEffect(() => () => clear(), [clear]);

  if (phase === "hidden") return null;

  return (
    <Overlay className={phase === "fading" ? "is-fading" : ""} aria-hidden="true">
      {/* key reinicia a animação a cada troca de página */}
      <LogoAnimado key={gifKey}>
        <span className="setas"><Seta /><Seta /><Seta /></span>
        {/* eslint-disable @next/next/no-img-element */}
        <img className="camada camada--simbolo" src="/carregando/logo-simbolo.webp" alt="" draggable={false} />
        <img className="camada camada--fast" src="/carregando/logo-fast.webp" alt="" draggable={false} />
        <img className="camada camada--subtitulo" src="/carregando/logo-subtitulo.webp" alt="" draggable={false} />
        {/* eslint-enable @next/next/no-img-element */}
      </LogoAnimado>
    </Overlay>
  );
}
