"use client";

import { LazyMotion, domAnimation } from "framer-motion";
import type { ReactNode } from "react";

/**
 * MotionProvider - Wrapper para LazyMotion do Framer Motion
 * 
 * Benefícios:
 * - Carrega o motor de animação apenas quando necessário
 * - Reduz o bundle inicial em ~15-20kb
 * - domAnimation inclui apenas recursos essenciais (transform, opacity, etc)
 * 
 * Nota: strict={false} permite usar tanto `motion` quanto `m` components
 * Para tree-shaking completo, migre todos os `motion` para `m`
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation}>
      {children}
    </LazyMotion>
  );
}
