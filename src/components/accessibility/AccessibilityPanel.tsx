"use client";

import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  WheelchairIcon,
  XIcon,
  SunIcon,
  MoonIcon,
  EyeIcon,
  TextAaIcon,
  LinkSimpleIcon,
  ArrowsOutIcon,
  TextTIcon,
  ArrowCounterClockwiseIcon,
} from "@phosphor-icons/react/dist/ssr";
import Text from "../ui/Text";
import { useAccessibility, type ThemeMode, type FontSize } from "./AccessibilityContext";
import { useIdioma } from "@/i18n/useIdioma";

/* ─── Animations ──────────────────────────────────────────────────── */
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(8px) scale(0.96); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
`;

const fadeOut = keyframes`
  from { opacity: 1; transform: translateY(0) scale(1); }
  to   { opacity: 0; transform: translateY(8px) scale(0.96); }
`;

/* ─── Styled Components ─────────────────────────────────────────── */
const Trigger = styled.button`
  position: fixed;
  bottom: 96px;
  right: 24px;
  z-index: 1001;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background: var(--color-dark);
  color: var(--color-bg);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: scale(1.08);
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.22);
  }

  &:active {
    transform: scale(0.96);
  }

  @media (max-width: 768px) {
    bottom: 80px;
    right: 16px;
    width: 44px;
    height: 44px;
  }
`;

const PanelOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1100;
  background: rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
`;

const Panel = styled.div<{ $closing: boolean }>`
  position: fixed;
  bottom: 96px;
  right: 24px;
  z-index: 1101;
  width: 360px;
  max-width: calc(100vw - 32px);
  max-height: calc(100vh - 140px);
  overflow-y: auto;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.18);
  padding: 0;
  animation: ${(props) => (props.$closing ? fadeOut : fadeIn)} 0.25s ease forwards;

  @media (max-width: 768px) {
    bottom: 80px;
    right: 16px;
    left: 16px;
    width: auto;
    max-height: calc(100dvh - 160px);
  }
`;

const PanelHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 20px 12px 20px;
  border-bottom: 1px solid var(--color-border);

  & .a11y-panel__title {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 18px;
    color: var(--color-dark);
    letter-spacing: -0.3px;
  }

  & .a11y-panel__close {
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

const PanelBody = styled.div`
  padding: 16px 20px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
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
  gap: 8px;
  flex: 1;
  min-width: 0;
  padding: 10px 14px;
  border: 2px solid ${(props) => (props.$active ? "var(--color-dark)" : "var(--color-border)")};
  border-radius: var(--radius-md);
  background: ${(props) => (props.$active ? "var(--color-gray-surface)" : "transparent")};
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease;
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 500;
  color: var(--color-dark);
  white-space: nowrap;

  &:hover {
    border-color: var(--color-dark);
  }

  & > svg {
    flex-shrink: 0;
    font-size: 18px;
  }
`;

const ToggleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 0;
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

  /* Hidden native checkbox */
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

/* ─── Component ──────────────────────────────────────────────────── */
export default function AccessibilityPanel() {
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
  const panelRef = useRef<HTMLDivElement>(null);

  const handleClose = useCallback(() => {
    setClosing(true);
    setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 220);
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

  return (
    <>
      <Trigger
        onClick={() => (open ? handleClose() : setOpen(true))}
        aria-label={t("Abrir painel de acessibilidade")}
        className="fab-hide-on-sidebar"
        title={t("Acessibilidade")}
      >
        <WheelchairIcon size={24} weight="bold" />
      </Trigger>

      {open && (
        <>
          <PanelOverlay onClick={handleClose} aria-hidden="true" />
          <Panel
            ref={panelRef}
            $closing={closing}
            role="dialog"
            aria-modal="true"
            aria-label={t("Painel de acessibilidade")}
          >
            <PanelHeader>
              <span className="a11y-panel__title">
                <WheelchairIcon size={22} weight="bold" />
                {t("Acessibilidade")}
              </span>
              <button
                className="a11y-panel__close"
                onClick={handleClose}
                aria-label={t("Fechar painel de acessibilidade")}
              >
                <XIcon size={18} weight="bold" />
              </button>
            </PanelHeader>

            <PanelBody>
              {/* ── Theme ── */}
              <Section>
                <SectionLabel>{t("Tema")}</SectionLabel>
                <OptionRow>
                  {themes.map((tema) => (
                    <ThemeButton
                      key={tema.key}
                      $active={theme === tema.key}
                      onClick={() => setTheme(tema.key)}
                      aria-pressed={theme === tema.key}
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
                      $active={fontSize === f.key}
                      onClick={() => setFontSize(f.key)}
                      aria-pressed={fontSize === f.key}
                      title={`${t("Tamanho de fonte")} ${f.label}`}
                      style={{ justifyContent: "center", fontWeight: 700, fontSize: f.key === "extra-large" ? 17 : f.key === "large" ? 15 : 13 }}
                    >
                      {f.label}
                    </ThemeButton>
                  ))}
                </OptionRow>
              </Section>

              {/* ── Toggles ── */}
              <Section>
                <SectionLabel>{t("Opções")}</SectionLabel>

                <ToggleRow>
                  <ToggleLabel>
                    <TextTIcon weight="bold" />
                    {t("Fonte legível (sans-serif)")}
                  </ToggleLabel>
                  <ToggleSwitch $on={readableFont} onClick={() => setReadableFont(!readableFont)}>
                    <input type="checkbox" checked={readableFont} readOnly aria-label={t("Fonte legível")} />
                  </ToggleSwitch>
                </ToggleRow>

                <ToggleRow>
                  <ToggleLabel>
                    <LinkSimpleIcon weight="bold" />
                    {t("Destacar links")}
                  </ToggleLabel>
                  <ToggleSwitch $on={highlightLinks} onClick={() => setHighlightLinks(!highlightLinks)}>
                    <input type="checkbox" checked={highlightLinks} readOnly aria-label={t("Destacar links")} />
                  </ToggleSwitch>
                </ToggleRow>

                <ToggleRow>
                  <ToggleLabel>
                    <ArrowsOutIcon weight="bold" />
                    {t("Espaçamento ampliado")}
                  </ToggleLabel>
                  <ToggleSwitch $on={largeSpacing} onClick={() => setLargeSpacing(!largeSpacing)}>
                    <input type="checkbox" checked={largeSpacing} readOnly aria-label={t("Espaçamento ampliado")} />
                  </ToggleSwitch>
                </ToggleRow>

                <ToggleRow>
                  <ToggleLabel>
                    <TextAaIcon weight="bold" />
                    {t("Reduzir animações")}
                  </ToggleLabel>
                  <ToggleSwitch $on={reducedMotion} onClick={() => setReducedMotion(!reducedMotion)}>
                    <input type="checkbox" checked={reducedMotion} readOnly aria-label={t("Reduzir animações")} />
                  </ToggleSwitch>
                </ToggleRow>
              </Section>

              {/* ── Reset ── */}
              <ResetButton onClick={resetAll} title={t("Restaurar configurações padrão")}>
                <ArrowCounterClockwiseIcon weight="bold" />
                {t("Restaurar padrão")}
              </ResetButton>
            </PanelBody>
          </Panel>
        </>
      )}
    </>
  );
}
