"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

/* ─── Types ───────────────────────────────────────────────────────── */
export type ThemeMode = "default" | "dark" | "high-contrast";
export type FontSize = "normal" | "large" | "extra-large";

export interface AccessibilitySettings {
  theme: ThemeMode;
  fontSize: FontSize;
  reducedMotion: boolean;
  highlightLinks: boolean;
  largeSpacing: boolean;
  readableFont: boolean;
}

interface AccessibilityContextValue extends AccessibilitySettings {
  setTheme: (t: ThemeMode) => void;
  setFontSize: (f: FontSize) => void;
  setReducedMotion: (v: boolean) => void;
  setHighlightLinks: (v: boolean) => void;
  setLargeSpacing: (v: boolean) => void;
  setReadableFont: (v: boolean) => void;
  resetAll: () => void;
}

const DEFAULTS: AccessibilitySettings = {
  theme: "default",
  fontSize: "normal",
  reducedMotion: false,
  highlightLinks: false,
  largeSpacing: false,
  readableFont: false,
};

const STORAGE_KEY = "fast-accessibility";

/* ─── Context ─────────────────────────────────────────────────────── */
const AccessibilityCtx = createContext<AccessibilityContextValue | undefined>(undefined);

export function useAccessibility() {
  const ctx = useContext(AccessibilityCtx);
  if (!ctx) throw new Error("useAccessibility must be used inside AccessibilityProvider");
  return ctx;
}

/* ─── Provider ────────────────────────────────────────────────────── */
export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AccessibilitySettings>(DEFAULTS);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage once
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<AccessibilitySettings>;
        setSettings((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  // Persist on change
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      /* quota exceeded – ignore */
    }
  }, [settings, hydrated]);

  // Apply data-attributes to <html> reactively
  useEffect(() => {
    if (!hydrated) return;
    const html = document.documentElement;

    // Theme
    html.setAttribute("data-a11y-theme", settings.theme);

    // Font-size
    html.setAttribute("data-a11y-fontsize", settings.fontSize);

    // Reduced motion
    if (settings.reducedMotion) {
      html.setAttribute("data-a11y-reduced-motion", "");
    } else {
      html.removeAttribute("data-a11y-reduced-motion");
    }

    // Highlight links
    if (settings.highlightLinks) {
      html.setAttribute("data-a11y-highlight-links", "");
    } else {
      html.removeAttribute("data-a11y-highlight-links");
    }

    // Large spacing
    if (settings.largeSpacing) {
      html.setAttribute("data-a11y-large-spacing", "");
    } else {
      html.removeAttribute("data-a11y-large-spacing");
    }

    // Readable font
    if (settings.readableFont) {
      html.setAttribute("data-a11y-readable-font", "");
    } else {
      html.removeAttribute("data-a11y-readable-font");
    }
  }, [settings, hydrated]);

  /* ── setters ── */
  const setTheme = useCallback((theme: ThemeMode) => setSettings((s) => ({ ...s, theme })), []);
  const setFontSize = useCallback((fontSize: FontSize) => setSettings((s) => ({ ...s, fontSize })), []);
  const setReducedMotion = useCallback((reducedMotion: boolean) => setSettings((s) => ({ ...s, reducedMotion })), []);
  const setHighlightLinks = useCallback((highlightLinks: boolean) => setSettings((s) => ({ ...s, highlightLinks })), []);
  const setLargeSpacing = useCallback((largeSpacing: boolean) => setSettings((s) => ({ ...s, largeSpacing })), []);
  const setReadableFont = useCallback((readableFont: boolean) => setSettings((s) => ({ ...s, readableFont })), []);
  const resetAll = useCallback(() => {
    setSettings(DEFAULTS);
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
  }, []);

  // Alt+0 → reset all accessibility settings
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.altKey && e.key === "0") {
        e.preventDefault();
        resetAll();
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [resetAll]);

  const value: AccessibilityContextValue = {
    ...settings,
    setTheme,
    setFontSize,
    setReducedMotion,
    setHighlightLinks,
    setLargeSpacing,
    setReadableFont,
    resetAll,
  };

  return <AccessibilityCtx.Provider value={value}>{children}</AccessibilityCtx.Provider>;
}
