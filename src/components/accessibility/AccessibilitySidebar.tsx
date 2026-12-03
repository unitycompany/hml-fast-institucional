"use client";

import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  WheelchairIcon,
  XIcon,
  SunIcon,
  MoonIcon,
  EyeIcon,
  TextTIcon,
  LinkSimpleIcon,
  ArrowsOutIcon,
  TextAaIcon,
  ArrowCounterClockwiseIcon,
  CheckIcon,
} from "@phosphor-icons/react/dist/ssr";
import Text from "../ui/Text";
import {
  useAccessibility,
  type ThemeMode,
  type FontSize,
  type AccessibilitySettings,
} from "./AccessibilityContext";
import { useIdioma } from "@/i18n/useIdioma";

/* ─── Animations ──────────────────────────────────────────────────── */
const fadeIn = keyframes`
  from { opacity: 0; transform: scale(0.95); }
  to   { opacity: 1; transform: scale(1); }
`;

const fadeOut = keyframes`
  from { opacity: 1; transform: scale(1); }
  to   { opacity: 0; transform: scale(0.95); }
`;

/* ─── Styled Components ─────────────────────────────────────────── */

/* Button that lives inside the sidebar – looks like a SidebarLink */
const TriggerButton = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 0;
  border: none;
  border-left: 2px solid transparent;
  background: transparent;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-left-color: var(--color-dark);
    padding-left: 6px;
  }

  & .a11y-trigger__icon {
    display: flex;
    align-items: center;
    justify-content: center;

    & > svg {
      width: 22px;
      height: 22px;
      color: var(--color-dark);

      @media (max-width: 768px) {
        width: 28px;
        height: 28px;
      }
    }
  }

  & .a11y-trigger__content {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
  }

  & .a11y-trigger__title {
    font-weight: 400;
    font-size: 13px;
    color: var(--color-dark);
    font-family: var(--font-display);
    letter-spacing: -0.3px;
    line-height: 1;

    @media (max-width: 768px) {
      font-size: 16px;
      letter-spacing: -0.4px;
    }
  }

  & .a11y-trigger__description {
    font-weight: 400;
    font-size: 11px;
    color: var(--color-muted);
    font-family: var(--font-body);
    line-height: 1.1;
    letter-spacing: -0.2px;
    text-align: left;

    @media (max-width: 768px) {
      font-size: 12px;
    }
  }
`;

/* Overlay behind modal */
const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 10000;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  overscroll-behavior: contain;

  @media (max-width: 768px) {
    padding: 16px;
    align-items: center;
  }
`;

/* Modal panel */
const Modal = styled.div<{ $closing: boolean }>`
  position: relative;
  width: 400px;
  max-width: 100%;
  /* em tela baixa com fonte maior o painel passaria da tela e o botão Aplicar ficaria inalcançável */
  max-height: calc(100vh / var(--a11y-zoom, 1) - 48px);
  max-height: calc(100dvh / var(--a11y-zoom, 1) - 48px);
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: 0 16px 64px rgba(0, 0, 0, 0.2);
  animation: ${(props) => (props.$closing ? fadeOut : fadeIn)} 0.2s ease forwards;

  @media (max-width: 768px) {
    width: 100%;
    max-width: 360px;
    max-height: calc(100vh / var(--a11y-zoom, 1) - 32px);
    max-height: calc(100dvh / var(--a11y-zoom, 1) - 32px);
    border-radius: 16px;
  }
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px 10px 20px;
  border-bottom: 1px solid var(--color-border);

  @media (max-width: 768px) {
    padding: 14px 16px 10px 16px;
  }

  & .a11y-modal__title {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 18px;
    color: var(--color-dark);
    letter-spacing: -0.3px;
  }

  & .a11y-modal__close {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border: none;
    border-radius: 50%;
    background: transparent;
    cursor: pointer;
    color: var(--color-muted);
    transition: background 0.15s ease, color 0.15s ease;

    &:hover {
      background: var(--color-gray-surface);
      color: var(--color-dark);
    }
  }
`;

const ModalBody = styled.div`
  padding: 14px 20px 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  @media (max-width: 768px) {
    padding: 12px 16px 16px 16px;
    gap: 14px;
  }
`;

const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const SectionLabel = styled.span`
  font-family: var(--font-body);
  font-size: 12px;
  font-weight: 600;
  color: var(--color-muted);
  text-transform: uppercase;
  letter-spacing: 0.4px;
`;

const OptionRow = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

const ThemeButton = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex: 1;
  min-width: 0;
  padding: 10px 12px;
  border: 2px solid ${(props) => (props.$active ? "var(--color-dark)" : "var(--color-border)")};
  border-radius: var(--radius-md);
  background: ${(props) => (props.$active ? "var(--color-gray-surface)" : "transparent")};
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease;
  font-family: var(--font-body);
  font-size: 12px;
  font-weight: 500;
  color: var(--color-dark);
  white-space: nowrap;

  &:hover {
    border-color: var(--color-dark);
  }

  & > svg {
    flex-shrink: 0;
    font-size: 14px;
  }
`;

const ToggleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 6px 0;
  cursor: pointer;
  user-select: none;
`;

const ToggleLabel = styled.span`
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 500;
  color: var(--color-dark);

  & > svg {
    flex-shrink: 0;
    font-size: 18px;
    color: var(--color-muted);
  }
`;

const ToggleSwitch = styled.span<{ $on: boolean }>`
  position: relative;
  width: 40px;
  height: 22px;
  flex-shrink: 0;
  border-radius: 99px;
  background: ${(props) => (props.$on ? "var(--color-dark)" : "var(--color-border)")};
  transition: background 0.2s ease;

  &::after {
    content: "";
    position: absolute;
    top: 3px;
    left: ${(props) => (props.$on ? "21px" : "3px")};
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--color-bg);
    transition: left 0.2s ease;
  }

  & > input {
    position: absolute;
    opacity: 0;
    width: 0;
    height: 0;
  }
`;

const ResetButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  padding: 10px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: transparent;
  cursor: pointer;
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 500;
  color: var(--color-muted);
  transition: border-color 0.15s ease, color 0.15s ease;

  &:hover {
    border-color: var(--color-dark);
    color: var(--color-dark);
  }

  & > svg {
    font-size: 16px;
  }
`;

const ModalFooter = styled.div`
  display: flex;
  gap: 8px;
  padding: 0 20px 18px 20px;

  @media (max-width: 768px) {
    padding: 0 16px 16px 16px;
  }
`;

const ApplyButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex: 1;
  padding: 12px 16px;
  border: none;
  border-radius: var(--radius-md);
  background: var(--color-dark);
  color: var(--color-bg);
  cursor: pointer;
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.2px;
  transition: opacity 0.15s ease;

  &:hover {
    opacity: 0.85;
  }
`;

const DEFAULTS: AccessibilitySettings = {
  theme: "default",
  fontSize: "normal",
  reducedMotion: false,
  highlightLinks: false,
  largeSpacing: false,
  readableFont: false,
};

/* ─── Component ──────────────────────────────────────────────────── */
export default function AccessibilitySidebar() {
  const { t } = useIdioma();
  const {
    theme,
    fontSize,
    reducedMotion,
    highlightLinks,
    largeSpacing,
    readableFont,
    setTheme,
    setFontSize,
    setReducedMotion,
    setHighlightLinks,
    setLargeSpacing,
    setReadableFont,
    resetAll,
  } = useAccessibility();

  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  /* ── Draft (local) state – not applied until user clicks "Aplicar" ── */
  const [draft, setDraft] = useState<AccessibilitySettings>({
    theme,
    fontSize,
    reducedMotion,
    highlightLinks,
    largeSpacing,
    readableFont,
  });

  // Sync draft with real settings every time modal opens
  const handleOpen = useCallback(() => {
    setDraft({ theme, fontSize, reducedMotion, highlightLinks, largeSpacing, readableFont });
    setOpen(true);
  }, [theme, fontSize, reducedMotion, highlightLinks, largeSpacing, readableFont]);

  const handleClose = useCallback(() => {
    setClosing(true);
    setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 180);
  }, []);

  const handleApply = useCallback(() => {
    setTheme(draft.theme);
    setFontSize(draft.fontSize);
    setReducedMotion(draft.reducedMotion);
    setHighlightLinks(draft.highlightLinks);
    setLargeSpacing(draft.largeSpacing);
    setReadableFont(draft.readableFont);
    handleClose();
  }, [draft, setTheme, setFontSize, setReducedMotion, setHighlightLinks, setLargeSpacing, setReadableFont, handleClose]);

  const handleReset = useCallback(() => {
    setDraft(DEFAULTS);
  }, []);

  // ESC to close
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, handleClose]);

  const themes: { key: ThemeMode; label: string; icon: React.ReactNode }[] = [
    { key: "default", label: "Padrão", icon: <SunIcon weight="bold" /> },
    { key: "dark", label: "Escuro", icon: <MoonIcon weight="bold" /> },
    { key: "high-contrast", label: "Contraste", icon: <EyeIcon weight="bold" /> },
  ];

  const fontSizes: { key: FontSize; label: string }[] = [
    { key: "normal", label: "A" },
    { key: "large", label: "A+" },
    { key: "extra-large", label: "A++" },
  ];

  /* ── Check if draft differs from current settings ── */
  const hasChanges =
    draft.theme !== theme ||
    draft.fontSize !== fontSize ||
    draft.reducedMotion !== reducedMotion ||
    draft.highlightLinks !== highlightLinks ||
    draft.largeSpacing !== largeSpacing ||
    draft.readableFont !== readableFont;

  return (
    <>
      {/* ── Button in sidebar ── */}
      <TriggerButton
        onClick={handleOpen}
        aria-label={t("Abrir configurações de acessibilidade")}
        title={t("Acessibilidade")}
      >
        <span className="a11y-trigger__icon">
          <WheelchairIcon weight="light" />
        </span>
        <span className="a11y-trigger__content">
          <Text as="h6" className="a11y-trigger__title">
            {t("Acessibilidade")}
          </Text>
          <Text as="p" className="a11y-trigger__description">
            {t("Tema, fonte e opções de leitura")}
          </Text>
        </span>
      </TriggerButton>

      {/* ── Centered modal (portal to body to escape sidebar transform) ── */}
      {open && createPortal(
        <ModalOverlay
          data-a11y-modal-overlay
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          <Modal
            ref={modalRef}
            $closing={closing}
            role="dialog"
            aria-modal="true"
            aria-label={t("Configurações de acessibilidade")}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <ModalHeader>
              <span className="a11y-modal__title">
                <WheelchairIcon size={22} weight="bold" />
                {t("Acessibilidade")}
              </span>
              <button
                className="a11y-modal__close"
                onClick={handleClose}
                aria-label={t("Fechar")}
              >
                <XIcon size={18} weight="bold" />
              </button>
            </ModalHeader>

            <ModalBody>
              {/* ── Theme ── */}
              <Section>
                <SectionLabel>{t("Tema")}</SectionLabel>
                <OptionRow>
                  {themes.map((tema) => (
                    <ThemeButton
                      key={tema.key}
                      $active={draft.theme === tema.key}
                      onClick={() => setDraft((d) => ({ ...d, theme: tema.key }))}
                      aria-pressed={draft.theme === tema.key}
                      title={`${t("Tema")} ${t(tema.label)}`}
                    >
                      {tema.icon}
                      <Text as="span">{t(tema.label)}</Text>
                    </ThemeButton>
                  ))}
                </OptionRow>
              </Section>

              {/* ── Font size ── */}
              <Section>
                <SectionLabel>{t("Tamanho da fonte")}</SectionLabel>
                <OptionRow>
                  {fontSizes.map((f) => (
                    <ThemeButton
                      key={f.key}
                      $active={draft.fontSize === f.key}
                      onClick={() => setDraft((d) => ({ ...d, fontSize: f.key }))}
                      aria-pressed={draft.fontSize === f.key}
                      title={`${t("Tamanho")} ${f.label}`}
                      style={{
                        justifyContent: "center",
                        fontWeight: 700,
                        fontSize: f.key === "extra-large" ? 17 : f.key === "large" ? 15 : 13,
                      }}
                    >
                      {f.label}
                    </ThemeButton>
                  ))}
                </OptionRow>
              </Section>

              {/* ── Toggles ── */}
              <Section>
                <SectionLabel>{t("Opções")}</SectionLabel>

                <ToggleRow onClick={() => setDraft((d) => ({ ...d, readableFont: !d.readableFont }))}>
                  <ToggleLabel>
                    <TextTIcon weight="bold" />
                    {t("Fonte legível (sans-serif)")}
                  </ToggleLabel>
                  <ToggleSwitch $on={draft.readableFont}>
                    <input type="checkbox" checked={draft.readableFont} readOnly aria-label={t("Fonte legível")} />
                  </ToggleSwitch>
                </ToggleRow>

                <ToggleRow onClick={() => setDraft((d) => ({ ...d, highlightLinks: !d.highlightLinks }))}>
                  <ToggleLabel>
                    <LinkSimpleIcon weight="bold" />
                    {t("Destacar links")}
                  </ToggleLabel>
                  <ToggleSwitch $on={draft.highlightLinks}>
                    <input type="checkbox" checked={draft.highlightLinks} readOnly aria-label={t("Destacar links")} />
                  </ToggleSwitch>
                </ToggleRow>

                <ToggleRow onClick={() => setDraft((d) => ({ ...d, largeSpacing: !d.largeSpacing }))}>
                  <ToggleLabel>
                    <ArrowsOutIcon weight="bold" />
                    {t("Espaçamento ampliado")}
                  </ToggleLabel>
                  <ToggleSwitch $on={draft.largeSpacing}>
                    <input type="checkbox" checked={draft.largeSpacing} readOnly aria-label={t("Espaçamento ampliado")} />
                  </ToggleSwitch>
                </ToggleRow>

                <ToggleRow onClick={() => setDraft((d) => ({ ...d, reducedMotion: !d.reducedMotion }))}>
                  <ToggleLabel>
                    <TextAaIcon weight="bold" />
                    {t("Reduzir animações")}
                  </ToggleLabel>
                  <ToggleSwitch $on={draft.reducedMotion}>
                    <input type="checkbox" checked={draft.reducedMotion} readOnly aria-label={t("Reduzir animações")} />
                  </ToggleSwitch>
                </ToggleRow>
              </Section>

              {/* ── Reset ── */}
              <ResetButton onClick={handleReset} title={t("Restaurar configurações padrão")}>
                <ArrowCounterClockwiseIcon weight="bold" />
                {t("Restaurar padrão")}
              </ResetButton>
            </ModalBody>

            {/* ── Apply button ── */}
            <ModalFooter>
              <ApplyButton
                onClick={handleApply}
                title={t(hasChanges ? "Aplicar alterações" : "Nenhuma alteração")}
              >
                <CheckIcon size={18} weight="bold" />
                {t("Aplicar")}
              </ApplyButton>
            </ModalFooter>
          </Modal>
        </ModalOverlay>,
        document.body
      )}
    </>
  );
}
