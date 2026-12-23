"use client";

import styled from "@emotion/styled";
import { MagnifyingGlassIcon, XIcon, ChatCircleDotsIcon } from "@phosphor-icons/react/dist/ssr";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "../icons/Icon";
import Text from "../ui/Text";
import { indiceEmEspanhol, search, type SearchEntry } from "./searchIndex";
import { getAllPosts, getAllPostsAsync } from "@/app/(site)/blog/_data/posts";
import type { BlogPost } from "@/app/(site)/blog/_data/posts";
import { useArtigoApagado } from "../artigosApagados";
import { openWithUtm } from "../utm/UtmPersist";
import { openContactConversionPopup } from "../forms/ContactConversionFormPopup";
import { SITE_URL } from "@/app/seo";
import { useIdioma } from "@/i18n/useIdioma";
import { BUSCA_ES } from "@/i18n/es/busca";

/**
 * Levenshtein para fuzzy matching nos blogs (mesmo algo do searchIndex).
 */
function levenshteinBlog(a: string, b: string): number {
  const la = a.length;
  const lb = b.length;
  if (la === 0) return lb;
  if (lb === 0) return la;
  if (Math.abs(la - lb) > 3) return Math.abs(la - lb);
  const prev = Array.from({ length: lb + 1 }, (_, i) => i);
  const curr = new Array(lb + 1);
  for (let i = 1; i <= la; i++) {
    curr[0] = i;
    for (let j = 1; j <= lb; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= lb; j++) prev[j] = curr[j];
  }
  return curr[lb];
}

function fuzzyContains(haystack: string, needle: string): boolean {
  if (haystack.includes(needle)) return true;
  // Verifica palavra a palavra com distância de Levenshtein
  const words = haystack.split(/[\s\-_/,]+/).filter((w) => w.length >= 2);
  for (const word of words) {
    if (word.startsWith(needle) || needle.startsWith(word)) return true;
    if (needle.length >= 4) {
      const dist = levenshteinBlog(needle, word);
      if (dist <= 2 && Math.max(needle.length, word.length) >= 4) return true;
    }
  }
  return false;
}

function normalizeBlog(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

// ─── Styled ──────────────────────────────────────────────

const SearchWrapper = styled.div`
  position: relative;
  width: 100%;
  grid-column: 1 / -1;
  z-index: 10;
`;

const SearchInputContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  background: #f9f9f9;
  border-radius: 16px;
  padding: 0 16px;
  height: 48px;

  @media (max-width: 768px) {
    height: 44px;
    border-radius: 16px;
    margin-bottom: 12px;
  }

  & > svg {
    flex-shrink: 0;
    width: 18px;
    height: 18px;
    color: var(--color-muted);
    margin-right: 10px;
  }
`;

const Input = styled.input`
  flex: 1;
  border: none;
  background: transparent;
  font-size: 16px;
  font-family: var(--font-display);
  color: var(--color-dark);
  outline: none;
  letter-spacing: -0.3px;
  /* 16px evita zoom automático no iOS/Android ao focar o input */
  touch-action: manipulation;

  &::placeholder {
    color: var(--color-muted);
    font-weight: 300;
  }
`;

const ClearButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 4px;
  border-radius: 50%;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: var(--color-gray-surface);
  }

  & > svg {
    width: 16px;
    height: 16px;
    color: var(--color-muted);
  }
`;

const ResultsDropdown = styled(motion.div)`
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  box-shadow: var(--shadow-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  max-height: 460px;

  @media (max-width: 768px) {
    max-height: 360px;
    border-radius: 12px;
  }
`;

const ResultsList = styled.div`
  flex: 1;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
`;

const ResultItem = styled(motion.button)<{ $isHighlighted?: boolean }>`
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 12px 16px;
  border: none;
  background: ${(p) => (p.$isHighlighted ? "var(--color-gray-surface)" : "transparent")};
  cursor: pointer;
  text-align: left;
  transition: background-color 0.12s ease;

  &:hover {
    background-color: var(--color-gray-surface);
  }

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-border);
  }

  & .result__icon {
    flex-shrink: 0;
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 10px;
    background: ${(p) => (p.color ? `${p.color}18` : "var(--color-gray-surface)")};

    & > svg {
      width: 20px;
      height: 20px;
    }
  }

  & .result__content {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;

    & .result__title {
      font-size: 14px;
      font-weight: 500;
      color: var(--color-dark);
      font-family: var(--font-display);
      letter-spacing: -0.3px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    & .result__desc {
      font-size: 12px;
      font-weight: 400;
      color: var(--color-muted);
      font-family: var(--font-body);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  & .result__badge {
    flex-shrink: 0;
    font-size: 10px;
    font-weight: 500;
    color: var(--color-muted);
    font-family: var(--font-body);
    background: var(--color-gray-surface);
    padding: 3px 8px;
    border-radius: 6px;
    white-space: nowrap;
    letter-spacing: -0.2px;

    @media (max-width: 768px) {
      display: none;
    }
  }
`;

const ResultsFooter = styled.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 16px;
  border-top: 1px solid var(--color-border);
  background: var(--color-surface);

  & .footer__text {
    font-size: 11px;
    font-weight: 400;
    color: var(--color-muted);
    font-family: var(--font-body);
    letter-spacing: -0.1px;
  }
`;

const ContactFooterButton = styled.button`
  display: flex;
  align-items: center;
  gap: 5px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 11px;
  font-weight: 500;
  font-family: var(--font-display);
  color: var(--color-dark);
  padding: 4px 10px;
  border-radius: 6px;
  transition: background-color 0.15s ease;
  white-space: nowrap;

  &:hover {
    background-color: var(--color-gray-surface);
  }

  & > svg {
    width: 14px;
    height: 14px;
    color: var(--color-muted);
  }
`;

/* ─── Hover preview ─── */

const PreviewPopover = styled(motion.div)`
  position: fixed;
  width: 320px;
  height: 200px;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  box-shadow: var(--shadow-md);
  overflow: hidden;
  z-index: 9999;
  pointer-events: none;

  @media (max-width: 768px) {
    display: none;
  }

  & iframe {
    width: 1280px;
    height: 800px;
    border: none;
    transform: scale(0.25);
    transform-origin: top left;
    pointer-events: none;
  }
`;

const EmptyState = styled.div`
  padding: 24px 16px;
  text-align: center;

  & .empty__title {
    font-size: 14px;
    font-weight: 500;
    color: var(--color-dark);
    font-family: var(--font-display);
  }

  & .empty__desc {
    font-size: 12px;
    color: var(--color-muted);
    font-family: var(--font-body);
    margin-top: 4px;
  }
`;

const ShortcutHint = styled.span`
  font-size: 11px;
  font-family: var(--font-body);
  color: var(--color-muted);
  background: var(--color-gray-surface);
  padding: 2px 6px;
  border-radius: 4px;
  letter-spacing: 0.5px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    display: none;
  }
`;

// ─── Animated placeholder suggestions ─────────────────────

interface PlaceholderSuggestion {
  /** Text before the highlight */
  before: string;
  /** Highlighted keyword(s) */
  highlight: string;
  /** Text after the highlight */
  after: string;
  /** Accent color for the highlighted portion */
  color: string;
}

const PLACEHOLDER_SUGGESTIONS: PlaceholderSuggestion[] = [
  { before: "Construção em ",              highlight: "steel frame",          after: "",  color: "#0F766E" },
  { before: "Paredes de ",                 highlight: "drywall",              after: "",  color: "#2563EB" },
  { before: "Casas ",                      highlight: "pré-fabricadas",       after: "",  color: "#D01218" },
  { before: "Preciso de forros ",          highlight: "acústicos",            after: "",  color: "#7C3AED" },
  { before: "Esquadrias de ",              highlight: "PVC",                  after: "",  color: "#0284C7" },
  { before: "Pisos ",                      highlight: "vinílicos",            after: "",  color: "#9333EA" },
  { before: "Minha casa está com ",        highlight: "muito barulho",        after: "",  color: "#EA580C" },
  { before: "Calculadora ",                highlight: "Fast",                 after: "",  color: "#D01218" },
  { before: "Quero virar um ",             highlight: "franqueado Fast",      after: "",  color: "#059669" },
];

const PLACEHOLDER_SUGGESTIONS_ES: PlaceholderSuggestion[] = [
  { before: "Construcción en ",            highlight: "steel frame",          after: "",  color: "#0F766E" },
  { before: "Paredes de ",                 highlight: "drywall",              after: "",  color: "#2563EB" },
  { before: "Casas ",                      highlight: "prefabricadas",        after: "",  color: "#D01218" },
  { before: "Necesito cielorrasos ",       highlight: "acústicos",            after: "",  color: "#7C3AED" },
  { before: "Aberturas de ",               highlight: "PVC",                  after: "",  color: "#0284C7" },
  { before: "Pisos ",                      highlight: "vinílicos",            after: "",  color: "#9333EA" },
  { before: "Mi casa tiene ",              highlight: "mucho ruido",          after: "",  color: "#EA580C" },
  { before: "Calculadora ",                highlight: "Fast",                 after: "",  color: "#D01218" },
  { before: "Quiero ser ",                 highlight: "franquiciado Fast",    after: "",  color: "#059669" },
];

const TYPING_SPEED   = 55;   // ms per char when typing
const ERASING_SPEED  = 30;   // ms per char when erasing
const PAUSE_AFTER    = 2200; // ms to hold the full text
const PAUSE_BETWEEN  = 400;  // ms gap between erase → next type

/**
 * Hook that cycles through suggestions producing a typewriter effect.
 * Returns { visibleText, currentSuggestion, charIndex }.
 */
function getFullText(s: PlaceholderSuggestion) {
  return s.before + s.highlight + s.after;
}

function useTypewriter(active: boolean) {
  const { idioma } = useIdioma();
  const sugestoes = idioma === "es" ? PLACEHOLDER_SUGGESTIONS_ES : PLACEHOLDER_SUGGESTIONS;
  const [suggestionIdx, setSuggestionIdx] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isErasing, setIsErasing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const suggestion = sugestoes[suggestionIdx];
  const fullText = getFullText(suggestion);

  useEffect(() => {
    if (!active) return;

    // While paused (after full type or after erase), wait then flip
    if (isPaused) {
      const delay = isErasing ? PAUSE_BETWEEN : PAUSE_AFTER;
      const timer = setTimeout(() => {
        setIsPaused(false);
        if (!isErasing) {
          setIsErasing(true);
        } else {
          setIsErasing(false);
          setSuggestionIdx((prev) => (prev + 1) % sugestoes.length);
          setCharIndex(0);
        }
      }, delay);
      return () => clearTimeout(timer);
    }

    const fullLen = fullText.length;

    if (!isErasing) {
      if (charIndex < fullLen) {
        const timer = setTimeout(() => setCharIndex((c) => c + 1), TYPING_SPEED);
        return () => clearTimeout(timer);
      }
      setIsPaused(true);
    } else {
      if (charIndex > 0) {
        const timer = setTimeout(() => setCharIndex((c) => c - 1), ERASING_SPEED);
        return () => clearTimeout(timer);
      }
      setIsPaused(true);
    }
  }, [active, charIndex, isErasing, isPaused, fullText]);

  return { suggestion, charIndex };
}

// ─── Animated placeholder overlay ─────────────────────────

const PlaceholderOverlay = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  padding-left: 44px;
  pointer-events: none;
  overflow: hidden;
  white-space: pre;
  font-size: 16px;
  font-family: var(--font-display);
  letter-spacing: -0.3px;
  color: var(--color-muted);
  font-weight: 300;
  user-select: none;

  @media (max-width: 768px) {
    padding-left: 44px;
  }

  & .ph-highlight {
    font-weight: 600;
    transition: color 0.3s ease;
  }

  & .ph-cursor {
    display: inline-block;
    width: 2px;
    height: 1.15em;
    margin-left: 1px;
    border-radius: 1px;
    vertical-align: text-bottom;
    animation: phBlink 0.85s ease-in-out infinite;
    transition: background-color 0.3s ease;
  }

  @keyframes phBlink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0; }
  }
`;

function AnimatedPlaceholderContent({ active }: { active: boolean }) {
  const { suggestion, charIndex } = useTypewriter(active);

  if (!active) return null;

  const { before, highlight, after, color } = suggestion;
  const beforeLen = before.length;
  const hlEnd = beforeLen + highlight.length;
  const fullLen = beforeLen + highlight.length + after.length;

  // Build visible portions based on how many chars have been typed
  const visibleBefore = charIndex > 0 ? before.slice(0, Math.min(charIndex, beforeLen)) : "";
  const visibleHl = charIndex > beforeLen ? highlight.slice(0, Math.min(charIndex - beforeLen, highlight.length)) : "";
  const visibleAfter = charIndex > hlEnd ? after.slice(0, Math.min(charIndex - hlEnd, after.length)) : "";

  return (
    <PlaceholderOverlay>
      {visibleBefore && <span>{visibleBefore}</span>}
      {visibleHl && <span className="ph-highlight" style={{ color }}>{visibleHl}</span>}
      {visibleAfter && <span>{visibleAfter}</span>}
      <span className="ph-cursor" style={{ backgroundColor: charIndex > beforeLen && charIndex <= hlEnd + after.length ? color : "var(--color-muted)" }} />
    </PlaceholderOverlay>
  );
}

// ─── Animation variants ──────────────────────────────────

const dropdownVariants = {
  hidden: { opacity: 0, y: -8, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.18, ease: [0.25, 0.1, 0.25, 1] } },
  exit: { opacity: 0, y: -4, scale: 0.98, transition: { duration: 0.12 } },
} as const;

const itemVariants = {
  hidden: { opacity: 0, x: -8 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.03, duration: 0.15 },
  }),
} as const;

// ─── Component ───────────────────────────────────────────

interface SearchBarProps {
  onNavigate?: () => void;
  /** Auto-focus no input ao montar (apenas desktop) */
  autoFocusDesktop?: boolean;
}

function useIsDesktop(breakpointPx: number) {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(`(min-width: ${breakpointPx}px)`);
    setIsDesktop(mql.matches);
    const handler = () => setIsDesktop(mql.matches);
    mql.addEventListener?.("change", handler);
    return () => mql.removeEventListener?.("change", handler);
  }, [breakpointPx]);
  return isDesktop;
}

export default function SearchBar({ onNavigate, autoFocusDesktop = true }: SearchBarProps) {
  const { t, rota, idioma } = useIdioma(BUSCA_ES);
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktop(769);

  // ── Hover preview state ──
  const [previewHref, setPreviewHref] = useState<string | null>(null);
  const [previewPos, setPreviewPos] = useState({ x: 0, y: 0 });
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const scrollDelayRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollRafRef = useRef<number | null>(null);
  const scrollOffsetRef = useRef(0);

  // ── Auto-scroll do preview após 2s ──
  useEffect(() => {
    // Limpa tudo quando preview muda/fecha
    if (scrollDelayRef.current) { clearTimeout(scrollDelayRef.current); scrollDelayRef.current = null; }
    if (scrollRafRef.current) { cancelAnimationFrame(scrollRafRef.current); scrollRafRef.current = null; }
    scrollOffsetRef.current = 0;

    if (!previewHref || !isDesktop) return;

    // Após 2s, começa a scrollar o conteúdo dentro do iframe
    scrollDelayRef.current = setTimeout(() => {
      const speed = 1.5; // px por frame (~90px/s a 60fps)

      const tick = () => {
        try {
          const win = iframeRef.current?.contentWindow;
          if (win) {
            win.scrollBy({ top: speed, left: 0 });
          }
        } catch {
          // cross-origin: ignora silenciosamente
        }
        scrollRafRef.current = requestAnimationFrame(tick);
      };

      scrollRafRef.current = requestAnimationFrame(tick);
    }, 2000);

    return () => {
      if (scrollDelayRef.current) { clearTimeout(scrollDelayRef.current); scrollDelayRef.current = null; }
      if (scrollRafRef.current) { cancelAnimationFrame(scrollRafRef.current); scrollRafRef.current = null; }
    };
  }, [previewHref, isDesktop]);

  const handleResultMouseMove = useCallback((e: React.MouseEvent) => {
    mouseRef.current = { x: e.clientX, y: e.clientY };
    // Atualiza posição se preview já está visível
    if (previewHref) {
      const pw = 320;
      const ph = 200;
      let px = e.clientX + 16;
      let py = e.clientY - 20;
      // Evita sair da viewport
      if (px + pw > window.innerWidth - 8) px = e.clientX - pw - 16;
      if (py + ph > window.innerHeight - 8) py = window.innerHeight - ph - 8;
      if (py < 8) py = 8;
      setPreviewPos({ x: px, y: py });
    }
  }, [previewHref]);

  const handleResultMouseEnter = useCallback(
    (entry: SearchEntry, e: React.MouseEvent) => {
      if (/^https?:\/\//.test(entry.href)) return;
      mouseRef.current = { x: e.clientX, y: e.clientY };
      hoverTimerRef.current = setTimeout(() => {
        const mx = mouseRef.current.x;
        const my = mouseRef.current.y;
        const pw = 320;
        const ph = 200;
        let px = mx + 16;
        let py = my - 20;
        if (px + pw > window.innerWidth - 8) px = mx - pw - 16;
        if (py + ph > window.innerHeight - 8) py = window.innerHeight - ph - 8;
        if (py < 8) py = 8;
        setPreviewPos({ x: px, y: py });
        setPreviewHref(entry.href);
      }, 400);
    },
    [],
  );

  const handleResultMouseLeave = useCallback(() => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setPreviewHref(null);
  }, []);

  // ── Blog posts como resultados extras ──
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(() => {
    try { return getAllPosts(); } catch { return []; }
  });

  useEffect(() => {
    getAllPostsAsync().then((posts) => { if (posts.length) setBlogPosts(posts); });
  }, []);

  const apagado = useArtigoApagado(isFocused);
  const blogEntries = useMemo<SearchEntry[]>(() => {
    try {
      return blogPosts.filter((post) => !apagado(post.slug)).map((post) => ({
        title: post.title,
        description: post.excerpt,
        href: `/blog/${post.slug}`,
        keywords: [...post.tags, post.category, "blog", "artigo", ...(idioma === "es" ? ["artículo"] : [])],
        colorKey: post.categoryColor || "#7C3AED",
        category: "Blog",
      }));
    } catch {
      return [];
    }
  }, [blogPosts, idioma, apagado]);

  // ── Pesquisar ──
  const indiceEs = useMemo(() => (idioma === "es" ? indiceEmEspanhol(t, rota) : undefined), [idioma, t, rota]);

  const results = useMemo(() => {
    if (query.trim().length < 2) return [];

    // Combina resultados do índice estático + blog
    const pageResults = search(query, 6, indiceEs);

    // Busca fuzzy nos posts do blog
    const normalizedQuery = normalizeBlog(query);
    const queryTerms = normalizedQuery.split(/\s+/).filter((t) => t.length >= 2);

    const blogResults = blogEntries
      .map((entry) => {
        const all = normalizeBlog(
          [entry.title, entry.description, ...entry.keywords].join(" "),
        );
        let score = 0;
        for (const t of queryTerms) {
          if (fuzzyContains(all, t)) score += 3;
        }
        return { entry, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((r) => r.entry);

    // Intercala: páginas primeiro, depois artigos, sem duplicatas
    const seen = new Set<string>();
    const merged: SearchEntry[] = [];
    for (const item of [...pageResults, ...blogResults]) {
      if (!seen.has(item.href)) {
        seen.add(item.href);
        merged.push(item);
      }
    }

    return merged.slice(0, 8);
  }, [query, blogEntries, indiceEs]);

  const showResults = isFocused && query.trim().length >= 2;

  // ── Keyboard navigation ──
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        inputRef.current?.blur();
        setIsFocused(false);
        return;
      }

      if (e.key === "Enter") {
        e.preventDefault();
        // Se algo está selecionado, navega para ele
        if (highlightIndex >= 0 && results[highlightIndex]) {
          navigateTo(results[highlightIndex]);
        } else if (results.length > 0) {
          // Senão, navega para o primeiro resultado
          navigateTo(results[0]);
        }
        return;
      }

      if (!showResults) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setHighlightIndex((prev) => (prev < results.length - 1 ? prev + 1 : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setHighlightIndex((prev) => (prev > 0 ? prev - 1 : results.length - 1));
      }
    },
    [showResults, results, highlightIndex],
  );

  // ── Navigate ──
  const navigateTo = useCallback(
    (entry: SearchEntry) => {
      setQuery("");
      setIsFocused(false);
      setHighlightIndex(-1);
      setPreviewHref(null);
      onNavigate?.();

      const isExternal = /^https?:\/\//.test(entry.href);
      openWithUtm(entry.href, isExternal || entry.targetBlank ? "_blank" : "_self");
    },
    [onNavigate],
  );

  // ── Global keyboard shortcut (Ctrl+K / Cmd+K) ──
  useEffect(() => {
    const handleGlobal = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleGlobal);
    return () => document.removeEventListener("keydown", handleGlobal);
  }, []);

  // ── Desktop auto-focus ao abrir sidebar ──
  useEffect(() => {
    if (autoFocusDesktop && isDesktop && inputRef.current) {
      // Pequeno delay para garantir que o sidebar já renderizou
      const timer = setTimeout(() => {
        inputRef.current?.focus({ preventScroll: true });
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [autoFocusDesktop, isDesktop]);

  // ── Click outside to close ──
  useEffect(() => {
    if (!isFocused) return;
    const handleClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isFocused]);

  // Reset highlight when results change
  useEffect(() => {
    setHighlightIndex(-1);
  }, [results]);

  return (
    <SearchWrapper ref={wrapperRef}>
      <SearchInputContainer>
        <MagnifyingGlassIcon aria-hidden="true" />
        <Input
          ref={inputRef}
          type="text"
          placeholder=""
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onKeyDown={handleKeyDown}
          aria-label={t("Pesquisar no site")}
          aria-expanded={showResults}
          aria-controls="search-results"
          aria-activedescendant={
            highlightIndex >= 0 ? `search-result-${highlightIndex}` : undefined
          }
          role="combobox"
          autoComplete="off"
        />
        <AnimatedPlaceholderContent active={query.length === 0} />
        {query ? (
          <ClearButton
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            aria-label={t("Limpar pesquisa")}
          >
            <XIcon />
          </ClearButton>
        ) : (
          <ShortcutHint>Ctrl K</ShortcutHint>
        )}
      </SearchInputContainer>

      <AnimatePresence>
        {showResults && (
          <ResultsDropdown
            id="search-results"
            role="listbox"
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {results.length > 0 ? (
              <>
                <ResultsList>
                  {results.map((entry, i) => (
                    <ResultItem
                      key={entry.href}
                      id={`search-result-${i}`}
                      role="option"
                      aria-selected={highlightIndex === i}
                      $isHighlighted={highlightIndex === i}
                      color={entry.colorKey}
                      onClick={() => navigateTo(entry)}
                      onMouseEnter={(e) => handleResultMouseEnter(entry, e)}
                      onMouseMove={handleResultMouseMove}
                      onMouseLeave={handleResultMouseLeave}
                      custom={i}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      <div className="result__icon">
                        {entry.icon ? (
                          <Icon svg={entry.icon} color={entry.colorKey} weight="regular" aria-hidden="true" />
                        ) : (
                          <MagnifyingGlassIcon />
                        )}
                      </div>
                      <div className="result__content">
                        <Text as="span" className="result__title">
                          {entry.title}
                        </Text>
                        <Text as="span" className="result__desc">
                          {entry.description}
                        </Text>
                      </div>
                      <span className="result__badge">{entry.category}</span>
                    </ResultItem>
                  ))}
                </ResultsList>
                <ResultsFooter>
                  <span className="footer__text">{t("Não encontrou o que queria?")}</span>
                  <ContactFooterButton
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setIsFocused(false);
                      onNavigate?.();
                      openContactConversionPopup({
                        buttonId: "busca_resultados_contato",
                        page: "search",
                        section: "search-results",
                        label: "Falar conosco",
                      });
                    }}
                  >
                    <ChatCircleDotsIcon aria-hidden="true" />
                    {t("Falar conosco")}
                  </ContactFooterButton>
                </ResultsFooter>
              </>
            ) : (
              <>
                <EmptyState>
                  <Text as="p" className="empty__title">
                    {t("Nenhum resultado encontrado")}
                  </Text>
                  <Text as="p" className="empty__desc">
                    {t('Tente buscar por "drywall", "acústica" ou "steel frame"')}
                  </Text>
                </EmptyState>
                <ResultsFooter>
                  <span className="footer__text">{t("Não encontrou o que queria?")}</span>
                  <ContactFooterButton
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setIsFocused(false);
                      onNavigate?.();
                      openContactConversionPopup({
                        buttonId: "busca_sem_resultados_contato",
                        page: "search",
                        section: "search-no-results",
                        label: "Falar conosco",
                      });
                    }}
                  >
                    <ChatCircleDotsIcon aria-hidden="true" />
                    {t("Falar conosco")}
                  </ContactFooterButton>
                </ResultsFooter>
              </>
            )}
          </ResultsDropdown>
        )}
      </AnimatePresence>

      {/* ── Hover preview (desktop only, portaled to body) ── */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {previewHref && isDesktop && (
              <PreviewPopover
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.15 }}
                style={{ top: previewPos.y, left: previewPos.x }}
              >
                <iframe
                  ref={iframeRef}
                  src={`${SITE_URL}${previewHref}?preview=1`}
                  title={t("Preview da página")}
                  tabIndex={-1}
                  loading="lazy"
                />
              </PreviewPopover>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </SearchWrapper>
  );
}
