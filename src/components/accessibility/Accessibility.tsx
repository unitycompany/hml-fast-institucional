"use client";

import styled from "@emotion/styled";
import { useCallback, useEffect, useState } from "react";
import { useIdioma } from "@/i18n/useIdioma";

/**
 * SkipLink - Link para pular navegação (acessibilidade)
 * Invisível até receber foco, aparece para usuários de teclado/leitores de tela
 */
const SkipLinkStyled = styled.a`
  position: fixed;
  top: 0;
  left: 50%;
  z-index: 9999;
  padding: 16px 24px;
  background-color: var(--color-dark);
  color: var(--color-bg);
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  border-radius: 0 0 12px 12px;
  transform: translateX(-50%) translateY(-100%);
  transition: transform 0.2s ease;
  will-change: transform;
  
  &:focus {
    transform: translateX(-50%) translateY(0);
    outline: 2px solid var(--color-primary, #2563EB);
    outline-offset: 2px;
  }
`;

export function SkipLink({ href = "#main-content", children }: { 
  href?: string; 
  children?: React.ReactNode;
}) {
  const { t } = useIdioma();
  return (
    <SkipLinkStyled href={href}>
      {children ?? t("Pular para o conteúdo principal")}
    </SkipLinkStyled>
  );
}

/**
 * Anúncios para leitores de tela (live regions)
 */
const SROnly = styled.div`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;

export function ScreenReaderAnnounce({ message, politeness = "polite" }: { 
  message: string; 
  politeness?: "polite" | "assertive";
}) {
  const [announcement, setAnnouncement] = useState("");
  
  useEffect(() => {
    if (message) {
      // Limpa e anuncia novamente para garantir que seja lido
      setAnnouncement("");
      const timer = setTimeout(() => setAnnouncement(message), 100);
      return () => clearTimeout(timer);
    }
  }, [message]);
  
  return (
    <SROnly role="status" aria-live={politeness} aria-atomic="true">
      {announcement}
    </SROnly>
  );
}

/**
 * Hook para gerenciar foco em modais/dialogs
 */
export function useFocusTrap(isOpen: boolean) {
  const [containerRef, setContainerRef] = useState<HTMLElement | null>(null);
  
  useEffect(() => {
    if (!isOpen || !containerRef) return;
    
    const focusableElements = containerRef.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    // Foca no primeiro elemento
    firstElement?.focus();
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement?.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement?.focus();
        }
      }
    };
    
    containerRef.addEventListener("keydown", handleKeyDown);
    return () => containerRef.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, containerRef]);
  
  return setContainerRef;
}

/**
 * Hook para restaurar foco após fechar modal
 */
export function useRestoreFocus(isOpen: boolean) {
  const [previousActiveElement, setPreviousActiveElement] = useState<HTMLElement | null>(null);
  
  useEffect(() => {
    if (isOpen) {
      setPreviousActiveElement(document.activeElement as HTMLElement);
    } else if (previousActiveElement) {
      previousActiveElement.focus();
    }
  }, [isOpen]);
}

/**
 * Estilos globais de acessibilidade (adicionar ao globals.css ou importar)
 */
export const accessibilityStyles = `
  /* Focus visible melhorado */
  :focus-visible {
    outline: 2px solid var(--color-primary, #2563EB);
    outline-offset: 2px;
  }
  
  /* Remove outline padrão em favor do focus-visible */
  :focus:not(:focus-visible) {
    outline: none;
  }
  
  /* Texto visualmente oculto mas acessível para leitores de tela */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
  
  /* Para usuários que preferem movimento reduzido */
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
  
  /* Alto contraste */
  @media (prefers-contrast: high) {
    :root {
      --color-muted: var(--color-dark);
    }
    
    button, a {
      border: 2px solid currentColor !important;
    }
  }
`;

export default { SkipLink, ScreenReaderAnnounce, useFocusTrap, useRestoreFocus };
