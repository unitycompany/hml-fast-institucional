import { useEffect, useState, useMemo, useCallback } from "react";
import { useReducedMotion } from "framer-motion";

const cubicEase = [0.22, 1, 0.36, 1] as const;

// Cached motion configs para evitar recriação de objetos
const MOTION_CONFIGS = {
  reduced: {},
  coarse: {
    initial: { opacity: 0, y: 16, scale: 0.99 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.5, ease: cubicEase },
    viewport: { amount: 0, once: true },
  },
  desktop: {
    initial: { opacity: 0, y: 20, scale: 0.99 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.6, ease: cubicEase },
    viewport: { amount: 0, once: true },
  },
  desktopOnce: {
    initial: { opacity: 0, y: 20, scale: 0.99 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.6, ease: cubicEase },
    viewport: { amount: 0, once: true },
  },
  microHover: {
    whileHover: { y: -2 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.2, ease: cubicEase },
  },
} as const;

// Cache global para pointer type
let cachedPointerType: boolean | null = null;

function usePointerIsCoarse() {
  const [isCoarse, setIsCoarse] = useState(() => cachedPointerType ?? false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    
    // Se já temos cache, usar
    if (cachedPointerType !== null) {
      setIsCoarse(cachedPointerType);
      return;
    }

    const media = window.matchMedia("(pointer: coarse)");
    const update = () => {
      cachedPointerType = media.matches;
      setIsCoarse(media.matches);
    };
    update();

    if (media.addEventListener) {
      media.addEventListener("change", update);
      return () => media.removeEventListener("change", update);
    }

    media.addListener(update);
    return () => media.removeListener(update);
  }, []);

  return isCoarse;
}

export function useSectionMotion() {
  const prefersReducedMotion = useReducedMotion();
  const isCoarse = usePointerIsCoarse();

  return useMemo(() => {
    if (prefersReducedMotion) return MOTION_CONFIGS.reduced;
    if (isCoarse) return MOTION_CONFIGS.coarse;
    return MOTION_CONFIGS.desktop;
  }, [prefersReducedMotion, isCoarse]);
}

export function useSectionMotionOnce() {
  const prefersReducedMotion = useReducedMotion();
  const isCoarse = usePointerIsCoarse();

  return useMemo(() => {
    if (prefersReducedMotion) return MOTION_CONFIGS.reduced;
    if (isCoarse) return MOTION_CONFIGS.coarse;
    return MOTION_CONFIGS.desktopOnce;
  }, [prefersReducedMotion, isCoarse]);
}

export function useMicroHover() {
  const prefersReducedMotion = useReducedMotion();
  const isCoarse = usePointerIsCoarse();

  return useMemo(() => {
    if (prefersReducedMotion || isCoarse) return MOTION_CONFIGS.reduced;
    return MOTION_CONFIGS.microHover;
  }, [prefersReducedMotion, isCoarse]);
}

// Lightweight fade-in apenas para elementos simples
export const simpleFadeIn = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  transition: { duration: 0.4 },
  viewport: { once: true },
};

