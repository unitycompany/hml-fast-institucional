"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/**
 * Rolagem "suave" do Lenis na roda do mouse: DESLIGADA (21/12/2026).
 * Com o Lenis, cada giro da roda vira uma animação feita em JavaScript, quadro a quadro; qualquer
 * trabalho da página no mesmo momento (imagens, carrosséis, React) faz a rolagem engasgar.
 * Com a rolagem nativa do navegador, o movimento roda fora do JavaScript e não trava.
 * O ScrollTrigger (GSAP) das páginas de serviço continua funcionando com a rolagem nativa.
 * Para religar: true.
 */
const ROLAGEM_SUAVE_LIGADA = false;

interface SmoothScrollProps {
  paused?: boolean;
}

export default function SmoothScroll({ paused = false }: SmoothScrollProps) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (!ROLAGEM_SUAVE_LIGADA || prefersReducedMotion || isCoarsePointer) return;

    const lenis = new Lenis({
      duration: 0.9,
      lerp: 0.1,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1,
    });

    lenisRef.current = lenis;

    // Conecta Lenis ao GSAP ScrollTrigger para evitar conflito/tremor
    let scrollTriggerConnected = false;
    (async () => {
      try {
        const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        gsap.registerPlugin(ScrollTrigger);

        // Lenis notifica o ScrollTrigger a cada frame
        lenis.on("scroll", ScrollTrigger.update);

        // GSAP ticker sincroniza o raf do Lenis
        gsap.ticker.add((time) => {
          lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);

        scrollTriggerConnected = true;
      } catch {
        // Se GSAP não estiver disponível, usa raf normal
      }
    })();

    // Fallback raf caso o GSAP não carregue a tempo
    let rafId = 0;
    const raf = (time: number) => {
      if (!scrollTriggerConnected) {
        lenis.raf(time);
      }
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [pathname]);

  // Pausa/retoma o Lenis conforme a prop
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (paused) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [paused]);

  return null;
}
