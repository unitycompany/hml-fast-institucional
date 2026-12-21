"use client";

import type { ReactNode } from "react";
import { useCallback, useEffect, useState } from "react";
import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import PolicySidebar from "./_components/PolicySidebar";
import { ListIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import Text from "@/components/ui/Text";
import { useIdioma } from "@/i18n/useIdioma";
import { POLITICAS_ES } from "./es";

const PolicyLayoutContainer = styled.div`
  width: 100%;
  padding: var(--fast-top) 0 var(--fast-section-space);
  position: relative;
  display: grid;
  grid-template-columns: minmax(220px, 250px) 1fr;
  column-gap: 48px;
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    row-gap: 24px;
  }

  & .policy__sidebar-rail {
    align-self: stretch;

    @media (max-width: 768px) {
      display: none;
    }
  }

  & .policy__sidebar {
    position: sticky;
    top: 96px;
    height: fit-content;
    width: 250px;
    max-width: 100%;
  }

  & .policy__content {
    min-width: 0;
  }
`;

/* ── Animações do FAB (igual WhatsApp) ── */

const fabPulseInner = keyframes`
  0%   { box-shadow: 0 0 0 0 rgba(5, 5, 5, 0.4); }
  70%  { box-shadow: 0 0 0 8px rgba(5, 5, 5, 0); }
  100% { box-shadow: 0 0 0 0 rgba(5, 5, 5, 0); }
`;

const fabPulseRing1 = keyframes`
  0%   { transform: scale(1); opacity: 0.45; }
  100% { transform: scale(1.55); opacity: 0; }
`;

const fabPulseRing2 = keyframes`
  0%   { transform: scale(1); opacity: 0.3; }
  100% { transform: scale(1.9); opacity: 0; }
`;

const fabPulseRing3 = keyframes`
  0%   { transform: scale(1); opacity: 0.18; }
  100% { transform: scale(2.3); opacity: 0; }
`;

const fabBreathe = keyframes`
  0%, 100% { transform: scale(1); }
  50%      { transform: scale(1.05); }
`;

const fabSheen = keyframes`
  0%   { left: -50%; }
  100% { left: 150%; }
`;

/* ── Mobile FAB wrapper (anéis de pulso) ── */

const FabWrapper = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: block;
  }

  position: fixed;
  bottom: 80px;
  left: 16px;
  z-index: 1100;
  width: 50px;
  height: 50px;

  /* Anel 1 */
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px solid rgba(5, 5, 5, 0.3);
    animation: ${fabPulseRing1} 2.4s ease-out infinite;
    pointer-events: none;
  }

  /* Anel 2 */
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 1.5px solid rgba(5, 5, 5, 0.2);
    animation: ${fabPulseRing2} 2.8s ease-out 0.3s infinite;
    pointer-events: none;
  }
`;

const FabRing3 = styled.span`
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 1px solid rgba(5, 5, 5, 0.12);
  animation: ${fabPulseRing3} 3.2s ease-out 0.6s infinite;
  pointer-events: none;
`;

const MobileFab = styled.button`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: none;
  background-color: var(--color-dark);
  color: #fff;
  cursor: pointer;
  overflow: hidden;
  transition:
    transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.35s ease;
  animation:
    ${fabPulseInner} 2.2s cubic-bezier(0.4, 0, 0.2, 1) infinite,
    ${fabBreathe} 3s ease-in-out infinite;

  /* Feixe de luz */
  &::after {
    content: "";
    position: absolute;
    top: -50%;
    left: -50%;
    width: 35%;
    height: 200%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.25),
      transparent
    );
    transform: rotate(25deg);
    animation: ${fabSheen} 3.5s ease-in-out infinite;
    animation-delay: 1.5s;
    pointer-events: none;
  }

  &:hover {
    transform: scale(1.1) translateY(-2px);
    box-shadow: 0 10px 28px rgba(5, 5, 5, 0.3);
    animation-play-state: paused;

    &::after {
      animation: none;
      opacity: 0;
    }
  }

  &:active {
    transform: scale(0.95);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  }

  & > svg {
    width: 22px;
    height: 22px;
    position: relative;
    z-index: 1;
  }
`;

/* ── Mobile backdrop ── */

const MobileBackdrop = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 1100;
  background: rgba(0, 0, 0, 0.45);
`;

/* ── Mobile modal (centro da tela) ── */

const MobileModal = styled(motion.aside)`
  display: none;

  @media (max-width: 768px) {
    display: flex;
  }

  position: fixed;
  top: 50%;
  left: 50%;
  z-index: 1200;
  width: calc(100vw - 48px);
  max-width: 360px;
  max-height: 80dvh;

  background-color: var(--color-bg);
  border-radius: 24px;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.2);
  overflow: hidden;
  flex-direction: column;
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px 0 24px;
`;

const ModalClose = styled.button`
  border: 4px solid #f5f5f5;
  background: var(--color-bg);
  color: var(--color-dark);
  border-radius: var(--radius-all);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  cursor: pointer;

  & > svg {
    width: 16px;
    height: 16px;
  }
`;

const ModalBody = styled.div`
  padding: 24px 24px 32px 24px;
  overflow-y: auto;
`;

const PageMotion = styled(motion.div)`
  min-width: 0;
`;

export default function PoliticasLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { t } = useIdioma(POLITICAS_ES);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const openMenu = useCallback(() => setIsMenuOpen(true), []);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen, closeMenu]);

  return (
    <PolicyLayoutContainer>
      <div className="policy__sidebar-rail">
        <aside className="policy__sidebar">
          <PolicySidebar />
        </aside>
      </div>

      <main className="policy__content">
        <AnimatePresence mode="wait" initial={false}>
          <PageMotion
            key={pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
          >
            {children}
          </PageMotion>
        </AnimatePresence>
      </main>

      {/* Bolinha flutuante — só mobile */}
      <FabWrapper className="fab-hide-on-sidebar">
        <FabRing3 aria-hidden="true" />
        <MobileFab
          type="button"
          onClick={openMenu}
          aria-label={t("Abrir menu de políticas")}
        >
          <ListIcon />
        </MobileFab>
      </FabWrapper>

      {/* Backdrop + Modal central — só mobile */}
      <AnimatePresence>
        {isMenuOpen ? (
          <>
            <MobileBackdrop
              key="policy-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMenu}
            />
            <MobileModal
              key="policy-modal"
              role="dialog"
              aria-modal
              aria-label={t("Menu de políticas")}
              initial={{ opacity: 0, scale: 0.92, x: "-50%", y: "-50%" }}
              animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
              exit={{ opacity: 0, scale: 0.92, x: "-50%", y: "-50%" }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            >
              <ModalHeader>
                <Text as="span" style={{ fontSize: 16, fontWeight: 500, letterSpacing: "-0.4px", fontFamily: "var(--font-body)" }}>
                  {t("Selecionar política")}
                </Text>
                <ModalClose type="button" onClick={closeMenu} aria-label={t("Fechar menu")}>
                  <XIcon />
                </ModalClose>
              </ModalHeader>
              <ModalBody>
                <PolicySidebar onNavigate={closeMenu} />
              </ModalBody>
            </MobileModal>
          </>
        ) : null}
      </AnimatePresence>
    </PolicyLayoutContainer>
  );
}
