"use client";
import ContextualCta from "@/components/ui/ContextualCta";
import { trackCta } from "@/utils/cta";

import { Fragment, useRef, useState, useCallback, useEffect } from "react";
import styled from "@emotion/styled";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CalendarBlankIcon,
  CheckIcon,
  ClockIcon,
  CopyIcon,
  LinkIcon,
  ShareNetworkIcon,
  SparkleIcon,
  UserIcon,
} from "@phosphor-icons/react/dist/ssr";

import { LogoLinkedIn, LogoWhatsApp, LogoX } from "@/components/icons/LogosOficiais";
import Text from "@/components/ui/Text";
import Button from "@/components/ui/Button";
import PublicImage from "@/components/ui/PublicImage";
import { useSectionMotion } from "@/utils/motion";
import { type BlogPost, type ContentBlock, formatDateBR, getRelatedPosts, getRelatedPostsAsync } from "../_data/posts";
import { artigoEmEspanhol, formatDateES } from "../_data/posts.es";
import { useIdioma } from "@/i18n/useIdioma";
import { BLOG_ES } from "../es";
import Range from "../../_components/Range";


/* ── Styles ─────────────────────────────────────────────── */

const ArticleContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Breadcrumb = styled.nav`
  width: 100%;
  padding: 84px 0 28px;
  font-family: var(--font-body);
  font-size: 13px;
  line-height: 1.4;
  color: var(--color-muted);

  @media (max-width: 768px) {
    padding: 24px 0 18px;
    font-size: 12px;
  }

  & ol {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  & li {
    flex-shrink: 0;
  }

  & a {
    color: var(--color-muted);
    text-decoration: none;
    transition: color 0.15s ease;

    &:hover {
      color: var(--color-dark);
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }

  & .breadcrumb__separator {
    color: var(--color-border);
  }

  & .breadcrumb__current {
    flex-shrink: 1;
    min-width: 0;
    color: var(--color-dark);
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

const HeroSection = styled(motion.header)`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
  padding-bottom: 36px;

  @media (max-width: 768px) {
    gap: 14px;
    padding-bottom: 24px;
  }

  & .article-hero__category {
    font-family: var(--font-body);
    font-size: 11px;
    font-weight: 600;
    line-height: 1.4;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--color-dark);
    background: transparent;
    border: 1px solid var(--color-border);
    padding: 4px 12px;
    border-radius: 99px;
    width: max-content;
  }

  & .article-hero__title {
    font-family: var(--font-display);
    font-size: 44px;
    font-weight: 600;
    line-height: 105%;
    letter-spacing: -1.5px;
    color: var(--color-dark);
    max-width: 820px;

    @media (max-width: 768px) {
      font-size: 28px;
      letter-spacing: -0.8px;
    }
  }

  & .article-hero__excerpt {
    font-family: var(--font-display);
    font-size: 18px;
    line-height: 155%;
    color: var(--color-muted);
    max-width: 700px;

    @media (max-width: 768px) {
      font-size: 16px;
    }
  }

  & .article-hero__meta {
    display: flex;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;
    padding-top: 4px;

    @media (max-width: 768px) {
      gap: 10px;
    }
  }

  & .article-hero__meta-item {
    display: flex;
    align-items: center;
    gap: 6px;
    font-family: var(--font-body);
    font-size: 14px;
    color: var(--color-muted);
    padding: 6px 14px;
    border-radius: 99px;
    border: 1px solid var(--color-border);
    background: var(--color-bg);

    @media (max-width: 768px) {
      font-size: 13px;
      padding: 5px 12px;
    }

    & > svg {
      width: 15px;
      height: 15px;
      opacity: 0.7;
    }
  }
`;

const CoverImage = styled(motion.div)`
  width: 100%;
  height: 500px;
  position: relative;
  border-radius: 18px;
  overflow: hidden;
  margin-bottom: 56px;

  @media (max-width: 768px) {
    height: 240px;
    border-radius: 12px;
    margin-bottom: 36px;
  }

  & img {
    object-fit: cover;
  }
`;

const ContentWrapper = styled.article`
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-bottom: 48px;

  @media (max-width: 768px) {
    gap: 20px;
    padding-bottom: 32px;
  }
`;

const Paragraph = styled.p`
  font-family: var(--font-body);
  font-size: 17px;
  line-height: 180%;
  color: var(--color-fg);
  letter-spacing: -0.1px;

  @media (max-width: 768px) {
    font-size: 16px;
    line-height: 175%;
  }

  & strong {
    font-weight: 600;
    color: var(--color-dark);
  }
`;

const Heading = styled.div`
  & h2 {
    font-family: var(--font-display);
    font-size: 28px;
    font-weight: 600;
    line-height: 120%;
    letter-spacing: -0.6px;
    color: var(--color-dark);
    margin-top: 16px;

    @media (max-width: 768px) {
      font-size: 22px;
      margin-top: 8px;
    }
  }

  & h3 {
    font-family: var(--font-display);
    font-size: 22px;
    font-weight: 600;
    line-height: 120%;
    letter-spacing: -0.3px;
    color: var(--color-dark);
    margin-top: 12px;

    @media (max-width: 768px) {
      font-size: 19px;
      margin-top: 6px;
    }
  }

  & h4 {
    font-family: var(--font-display);
    font-size: 19px;
    font-weight: 600;
    line-height: 120%;
    color: var(--color-dark);
    margin-top: 8px;

    @media (max-width: 768px) {
      font-size: 17px;
    }
  }
`;

const List = styled.div`
  & ul,
  & ol {
    font-family: var(--font-body);
    font-size: 17px;
    line-height: 180%;
    color: var(--color-fg);
    padding-left: 24px;
    display: flex;
    flex-direction: column;
    gap: 10px;

    @media (max-width: 768px) {
      font-size: 16px;
      padding-left: 20px;
      gap: 8px;
    }

    & li {
      padding-left: 4px;
    }

    & strong {
      font-weight: 600;
      color: var(--color-dark);
    }
  }
`;

const Blockquote = styled.blockquote`
  border-left: 3px solid var(--color-dark);
  padding: 24px 28px;
  margin: 12px 0;
  background: #f9f9f9;
  border-radius: 0 14px 14px 0;

  @media (max-width: 768px) {
    padding: 18px 20px;
  }

  & .quote__text {
    font-family: var(--font-display);
    font-size: 18px;
    line-height: 155%;
    font-weight: 500;
    color: var(--color-dark);
    font-style: italic;

    @media (max-width: 768px) {
      font-size: 16px;
    }
  }

  & .quote__cite {
    font-family: var(--font-body);
    font-size: 14px;
    color: var(--color-muted);
    margin-top: 12px;
    display: block;
  }
`;

const ContentImage = styled.figure`
  width: 100%;
  margin: 12px 0;
  position: relative;
  border-radius: 14px;
  overflow: hidden;

  & img {
    width: 100%;
    height: auto;
    cursor: zoom-in;
    transition: transform 0.3s ease;
  }

  &:hover img {
    transform: scale(1.01);
  }

  & figcaption {
    font-family: var(--font-body);
    font-size: 13px;
    color: var(--color-muted);
    text-align: center;
    padding: 12px 0 0;
  }
`;

const ContentDivider = styled.hr`
  border: none;
  height: 1px;
  background: var(--color-border);
  margin: 20px 0;
`;

/* ── Article Footer: Tags + Share ─────────────────────── */

const ArticleFooter = styled.div`
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-bottom: 56px;

  @media (max-width: 768px) {
    padding-bottom: 40px;
  }
`;

const TagsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;

  & .tags__label {
    font-family: var(--font-body);
    font-size: 14px;
    font-weight: 600;
    color: var(--color-dark);
    margin-right: 4px;
  }

  & .tags__item {
    font-family: var(--font-body);
    font-size: 13px;
    color: var(--color-muted);
    padding: 4px 12px;
    border-radius: 99px;
    border: 1px solid var(--color-border);
    background: #f9f9f9;
    transition: border-color 0.15s ease;

    &:hover {
      border-color: var(--color-dark);
    }
  }
`;

const ShareBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 0;
  border-top: 1px solid var(--color-border);
  position: relative;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
    align-items: flex-start;
  }

  & .share__label {
    font-family: var(--font-body);
    font-size: 15px;
    font-weight: 500;
    color: var(--color-dark);
    display: flex;
    align-items: center;
    gap: 8px;

    & > svg {
      width: 18px;
      height: 18px;
    }
  }

  & .share__buttons {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  & .share__button {
    --btn-color: var(--color-dark);
    --btn-on: var(--color-bg);
  }
`;

const ShareIconButton = styled.button<{ $color?: string }>`
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 99px;
  border: 1px solid var(--color-border);
  background: var(--color-bg);
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease, transform 0.15s ease;
  /* Ícone na cor original do aplicativo */
  color: ${(p) => p.$color ?? "var(--color-muted)"};

  & > svg {
    width: 22px;
    height: 22px;
  }

  /* Logo mantém as cores originais; no hover só a borda ganha a cor do app */
  &:hover {
    border-color: ${(p) => p.$color ?? "var(--color-dark)"};
    color: ${(p) => p.$color ?? "var(--color-dark)"};
    transform: translateY(-1px);
  }

  &:active {
    transform: scale(0.95);
  }
`;

const CopiedToast = styled(motion.span)`
  position: absolute;
  right: 0;
  top: -38px;
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 500;
  color: #fff;
  background: var(--color-dark);
  padding: 6px 14px;
  border-radius: 99px;
  display: flex;
  align-items: center;
  gap: 6px;
  pointer-events: none;
  white-space: nowrap;

  & > svg {
    width: 14px;
    height: 14px;
  }

  @media (max-width: 768px) {
    right: auto;
    left: 0;
  }
`;

/* Faixa da loja no fim do artigo: conteúdo na mesma coluna do texto (760px, centralizada);
   o fundo cinza continua de ponta a ponta (::before do .fast-cta-fullwidth). */
const ArticleColumn = styled.div`
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
`;

const ArticleSummaryCard = styled.section`
  width: 100%;
  max-width: 760px;
  margin: 0 auto 48px;
  padding: clamp(var(--space-4), 4vw, var(--space-6));
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-gray-surface);

  & .article-summary__title {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    margin: 0 0 var(--space-3);
    font-family: var(--font-display);
    font-size: 1.25rem;
    font-weight: 700;
    line-height: 1.3;
    color: var(--color-dark);
  }

  & .article-summary__title svg {
    flex-shrink: 0;
  }

  & .article-summary__text {
    margin: 0;
    font-family: var(--font-body);
    font-size: 1rem;
    line-height: 1.65;
    color: var(--color-fg);
  }
`;

/* ── Related Posts Carousel ────────────────────────────── */

const RelatedSection = styled(motion.section)`
  width: 100%;
  padding: 56px 0 48px;
  position: relative;
  isolation: isolate;

  @media (max-width: 768px) {
    padding: 40px 0 32px;
  }

  & .bg {
    position: absolute;
    inset: 0;
    left: 50%;
    width: 100vw;
    transform: translateX(-50%);
    background-color: #F9F9F9;
    z-index: -1;
  }

  & .related__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 28px;

    @media (max-width: 768px) {
      margin-bottom: 20px;
    }
  }

  & .related__title {
    font-family: var(--font-display);
    font-size: 28px;
    font-weight: 600;
    letter-spacing: -0.8px;
    color: var(--color-dark);

    @media (max-width: 768px) {
      font-size: 22px;
    }
  }

  & .related__controls {
    display: flex;
    align-items: center;
    gap: 8px;

    @media (max-width: 768px) {
      display: none;
    }
  }
`;

const CarouselButton = styled.button`
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 99px;
  border: 1px solid var(--color-border);
  background: var(--color-bg);
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease;

  & > svg {
    width: 18px;
    height: 18px;
    color: var(--color-dark);
  }

  &:hover {
    border-color: var(--color-dark);
    background: var(--color-dark);

    & > svg {
      color: var(--color-bg);
    }
  }
`;

const CarouselWrapper = styled.div`
  width: 100%;
  position: relative;

  & .mobile-controls {
    display: none;

    @media (max-width: 768px) {
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: absolute;
      top: 50%;
      left: 50%;
      width: calc(100% + 48px);
      padding: 0 6px;
      transform: translate(-50%, -50%);
      z-index: 10;
      pointer-events: none;
    }
  }

  & .mobile-controls__btn {
    pointer-events: auto;
    background-color: var(--color-bg);
    border-radius: 99px;
    border: 3px solid #f9f9f9;
    width: 42px;
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;

    & > svg {
      width: 20px;
      height: 20px;
      color: var(--color-dark);
    }
  }
`;

const RelatedCard = styled.article`
  display: flex;
  flex-direction: column;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  overflow: hidden;
  background: var(--color-bg);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  height: 100%;

  &:hover {
    border-color: var(--color-dark);
  }

  & .related-card__image {
    width: 100%;
    height: 200px;
    position: relative;
    overflow: hidden;

    @media (max-width: 768px) {
      height: 180px;
    }

    & img {
      object-fit: cover;
    }
  }

  & .related-card__body {
    padding: 18px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    flex: 1;

    @media (max-width: 768px) {
      padding: 16px;
    }
  }

  & .related-card__top-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  & .related-card__category {
    font-family: var(--font-body);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    color: var(--color-dark);
    background: transparent;
    border: 1px solid var(--color-border);
    padding: 3px 10px;
    border-radius: 99px;
    width: max-content;
  }

  & .related-card__date {
    font-family: var(--font-body);
    font-size: 13px;
    color: var(--color-muted);
  }

  & .related-card__title {
    font-family: var(--font-display);
    font-size: 18px;
    font-weight: 600;
    line-height: 125%;
    letter-spacing: -0.3px;
    color: var(--color-dark);
  }

  & .related-card__excerpt {
    font-family: var(--font-body);
    font-size: 14px;
    line-height: 150%;
    color: var(--color-muted);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
`;

/* ── Animation helpers ──────────────────────────────────── */

/* ── Content Renderer ───────────────────────────────────── */

function renderBlock(block: ContentBlock, idx: number) {
  const el = (() => {
    switch (block.type) {
      case "paragraph":
        return <Paragraph dangerouslySetInnerHTML={{ __html: block.text }} />;

      case "heading": {
        const Tag = `h${block.level}` as const;
        return (
          <Heading>
            <Tag>{block.text}</Tag>
          </Heading>
        );
      }

      case "list":
        return (
          <List>
            {block.ordered ? (
              <ol>
                {block.items.map((item, i) => (
                  <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
                ))}
              </ol>
            ) : (
              <ul>
                {block.items.map((item, i) => (
                  <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
                ))}
              </ul>
            )}
          </List>
        );

      case "quote":
        return (
          <Blockquote>
            <Text as="p" className="quote__text">
              &ldquo;{block.text}&rdquo;
            </Text>
            {block.cite && <cite className="quote__cite">&mdash; {block.cite}</cite>}
          </Blockquote>
        );

      case "image":
        return (
          <ContentImage>
            <PublicImage
              src={block.src}
              alt={block.alt}
              width={760}
              height={420}
              sizes="(max-width: 760px) 100vw, 760px"
              style={{ width: "100%", height: "auto" }}
              lightbox
            />
            {block.caption && <figcaption>{block.caption}</figcaption>}
          </ContentImage>
        );

      case "divider":
        return <ContentDivider />;

      default:
        return null;
    }
  })();

  return (
    <div key={idx} className="article-block">
      {el}
    </div>
  );
}

/* ── Component ──────────────────────────────────────────── */

interface BlogArticleClientProps {
  post: BlogPost;
}

export default function BlogArticleClient({ post: postOriginal }: BlogArticleClientProps) {
  // Em /es o artigo vem da tradução (_data/posts.es.ts); sem tradução, fica em português.
  const { t, rota, idioma } = useIdioma(BLOG_ES);
  const emEspanhol = idioma === "es";
  const traduzir = (p: BlogPost) => (emEspanhol ? artigoEmEspanhol(p) : p);
  const postEmEspanhol = emEspanhol ? artigoEmEspanhol(postOriginal) : null;
  const post = postEmEspanhol ?? postOriginal;
  const dataDoPost = (iso: string) => (emEspanhol ? formatDateES(iso) : formatDateBR(iso));
  const sectionMotion = useSectionMotion();
  const swiperRef = useRef<SwiperType | null>(null);
  const contentRef = useRef<HTMLElement>(null);

  // CTA do meio do artigo: nunca logo depois de um título (separaria o título do seu conteúdo).
  const midCtaIndex = (() => {
    let i = Math.ceil(post.content.length / 2) - 1;
    while (i < post.content.length - 1 && post.content[i]?.type === "heading") i++;
    return i;
  })();
  const [copied, setCopied] = useState(false);

  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>(() => getRelatedPosts(post.slug, 6));

  useEffect(() => {
    getRelatedPostsAsync(post.slug, 6).then((posts) => { if (posts.length) setRelatedPosts(posts); });
  }, [post.slug]);

  /* ── Share helpers ──── */
  // navigator.share só existe no navegador: decidido depois de montar, para o HTML gerado no build e o
  // primeiro render no navegador serem iguais (senão o React acusa erro de hidratação #418)
  const [podeCompartilhar, setPodeCompartilhar] = useState(false);
  useEffect(() => {
    setPodeCompartilhar(typeof navigator !== "undefined" && "share" in navigator);
  }, []);

  const getArticleUrl = useCallback(
    () => (typeof window !== "undefined" ? window.location.href : ""),
    [],
  );

  const handleCopyLink = useCallback(async () => {
    const url = getArticleUrl();
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(url);
      } else {
        // Fallback para navegadores sem Clipboard API
        const textarea = document.createElement("textarea");
        textarea.value = url;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "absolute";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Último fallback: abre prompt com o link
      window.prompt(t("Copie o link:"), url);
    }
  }, [getArticleUrl]);

  const handleNativeShare = useCallback(async () => {
    const url = getArticleUrl();
    if (navigator.share) {
      try {
        await navigator.share({ title: post.title, text: post.excerpt, url });
      } catch { /* cancelled */ }
    } else {
      handleCopyLink();
    }
  }, [getArticleUrl, handleCopyLink, post.title, post.excerpt]);

  const shareOnWhatsApp = useCallback(() => {
    const url = getArticleUrl();
    const text = encodeURIComponent(`${post.title} — ${url}`);
    trackCta("blog_compartilhar_whatsapp", "https://wa.me/", "blog_compartilhar", "WhatsApp");
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  }, [getArticleUrl, post.title]);

  const shareOnX = useCallback(() => {
    trackCta("blog_compartilhar_x", "https://x.com/intent/tweet", "blog_compartilhar", "X");
    const url = getArticleUrl();
    const text = encodeURIComponent(post.title);
    window.open(
      `https://x.com/intent/tweet?text=${text}&url=${encodeURIComponent(url)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }, [getArticleUrl, post.title]);

  const shareOnLinkedIn = useCallback(() => {
    trackCta("blog_compartilhar_linkedin", "https://www.linkedin.com/sharing/share-offsite/", "blog_compartilhar", "LinkedIn");
    const url = getArticleUrl();
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }, [getArticleUrl]);

  return (
    <ArticleContainer>
      <Breadcrumb aria-label={t("Trilha de navegação")}>
        <ol>
          <li><Link href={rota("/")}>{t("Início")}</Link></li>
          <li aria-hidden="true" className="breadcrumb__separator">/</li>
          <li><Link href={rota("/blog")}>{t("Blog")}</Link></li>
          <li aria-hidden="true" className="breadcrumb__separator">/</li>
          <li className="breadcrumb__current" aria-current="page" title={post.title}>{post.title}</li>
        </ol>
      </Breadcrumb>

      {/* Hero */}
      <HeroSection {...sectionMotion}>
        <Text as="h1" className="article-hero__title">
          {post.title}
        </Text>
        <Text as="p" className="article-hero__excerpt">
          {post.excerpt}
        </Text>
        <div className="article-hero__meta">
          <span className="article-hero__meta-item">
            <UserIcon aria-hidden="true" />
            {post.author}
          </span>
          <span className="article-hero__meta-item">
            <CalendarBlankIcon aria-hidden="true" />
            {dataDoPost(post.publishedAt)}
          </span>
          <span className="article-hero__meta-item">
            <ClockIcon aria-hidden="true" />
            {post.readingTime}
          </span>
        </div>
      </HeroSection>

      <CoverImage {...sectionMotion}>
        <PublicImage
          src={post.coverImage}
          alt={post.coverAlt}
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          lightbox
        />
      </CoverImage>

      {post.content.length <= 1 && <ContextualCta kind="contact" slot="article-intro" />}
      <ContentWrapper ref={contentRef}>
        {post.content.map((block, idx) => (
  <Fragment key={idx}>
    {renderBlock(block, idx)}
    {post.content.length > 1 && idx === midCtaIndex && (
      <ContextualCta kind="contact" slot="mid-article" />
    )}
  </Fragment>
))}
      </ContentWrapper>

      <ArticleColumn>
        <ContextualCta kind="shop" slot="after-article" />
      </ArticleColumn>
      <ArticleSummaryCard aria-labelledby="article-summary-title">
        <Text as="h2" id="article-summary-title" className="article-summary__title">
          <SparkleIcon size={20} aria-hidden="true" />
          {t("Resumo do artigo")}
        </Text>
        <Text
          as="p"
          className="article-summary__text"
          lang={postEmEspanhol?.traduzido === false ? "pt-BR" : undefined}
        >
          {post.summary ?? post.excerpt}
        </Text>
      </ArticleSummaryCard>

      {/* Tags + Share */}
      <ArticleFooter>
        {post.tags.length > 0 && (
          <TagsRow>
            <span className="tags__label">{t("Tags:")}</span>
            {post.tags.map((tag) => (
              <span key={tag} className="tags__item">
                {tag}
              </span>
            ))}
          </TagsRow>
        )}
        <ShareBar>
          <span className="share__label">
            <ShareNetworkIcon aria-hidden="true" />
            {t("Gostou? Compartilhe este artigo")}
          </span>

          <AnimatePresence>
            {copied && (
              <CopiedToast
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25 }}
              >
                <CheckIcon aria-hidden="true" />
                {t("Link copiado!")}
              </CopiedToast>
            )}
          </AnimatePresence>

          <div className="share__buttons">
            <ShareIconButton
              type="button"
              $color="#25D366"
              onClick={shareOnWhatsApp}
              aria-label={t("Compartilhar no WhatsApp")}
            >
              <LogoWhatsApp />
            </ShareIconButton>
            <ShareIconButton
              type="button"
              $color="#000"
              onClick={shareOnX}
              aria-label={t("Compartilhar no X")}
            >
              <LogoX />
            </ShareIconButton>
            <ShareIconButton
              type="button"
              $color="#0A66C2"
              onClick={shareOnLinkedIn}
              aria-label={t("Compartilhar no LinkedIn")}
            >
              <LogoLinkedIn />
            </ShareIconButton>
            <ShareIconButton
              type="button"
              onClick={handleCopyLink}
              aria-label={t("Copiar link")}
            >
              {copied ? <CheckIcon aria-hidden="true" /> : <LinkIcon aria-hidden="true" />}
            </ShareIconButton>
            {podeCompartilhar && (
              <Button
                className="share__button"
                variant="solid"
                type="button"
                onClick={handleNativeShare}
                aria-label={t("Compartilhar artigo")}
              >
                {t("Compartilhar")}
              </Button>
            )}
          </div>
        </ShareBar>
      </ArticleFooter>

      {/* Related Posts Carousel */}
      {relatedPosts.length > 0 && (
        <RelatedSection {...sectionMotion}>
          <div className="bg" aria-hidden="true" />
          <div className="related__header">
            <Text as="h2" className="related__title">
              {t("Artigos Relacionados")}
            </Text>
            <div className="related__controls">
              <CarouselButton
                type="button"
                aria-label={t("Artigo anterior")}
                onClick={() => swiperRef.current?.slidePrev()}
              >
                <ArrowLeftIcon aria-hidden="true" />
              </CarouselButton>
              <CarouselButton
                type="button"
                aria-label={t("Próximo artigo")}
                onClick={() => swiperRef.current?.slideNext()}
              >
                <ArrowRightIcon aria-hidden="true" />
              </CarouselButton>
            </div>
          </div>
          <CarouselWrapper>
            <div className="mobile-controls">
              <button
                type="button"
                className="mobile-controls__btn"
                aria-label={t("Artigo anterior")}
                onClick={() => swiperRef.current?.slidePrev()}
              >
                <ArrowLeftIcon aria-hidden="true" />
              </button>
              <button
                type="button"
                className="mobile-controls__btn"
                aria-label={t("Próximo artigo")}
                onClick={() => swiperRef.current?.slideNext()}
              >
                <ArrowRightIcon aria-hidden="true" />
              </button>
            </div>
            <Swiper
              modules={[Autoplay, A11y]}
              spaceBetween={16}
              slidesPerView={1}
              onSwiper={(swiper) => { swiperRef.current = swiper; }}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              a11y={{
                enabled: true,
                prevSlideMessage: "Artigo anterior",
                nextSlideMessage: "Próximo artigo",
              }}
              breakpoints={{
                0: { slidesPerView: 1.15, spaceBetween: 12 },
                600: { slidesPerView: 2.2, spaceBetween: 14 },
                1024: { slidesPerView: 3, spaceBetween: 16 },
              }}
            >
            {relatedPosts.map(traduzir).map((rp) => (
              <SwiperSlide key={rp.slug}>
                <Link href={rota(`/blog/${rp.slug}`)} style={{ textDecoration: "none", display: "block", height: "100%" }}>
                  <RelatedCard>
                    <div className="related-card__image">
                      <PublicImage
                        src={rp.coverImage}
                        alt={rp.coverAlt}
                        fill
                        sizes="(max-width: 768px) 90vw, 33vw"
                        loading="lazy"
                      />
                    </div>
                    <div className="related-card__body">
                      <div className="related-card__top-row">
                        <Text as="span" className="related-card__date">
                          {dataDoPost(rp.publishedAt)}
                        </Text>
                      </div>
                      <Text as="h3" className="related-card__title">
                        {rp.title}
                      </Text>
                      <Text as="p" className="related-card__excerpt">
                        {rp.excerpt}
                      </Text>
                    </div>
                  </RelatedCard>
                </Link>
              </SwiperSlide>
            ))}
            </Swiper>
          </CarouselWrapper>
        </RelatedSection>
      )}

      {/* CTA */}
      <div style={{marginTop: '12px', width: '100%'}}>
        <Range />
      </div>
      

    </ArticleContainer>
  );
}
