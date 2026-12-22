"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import styled from "@emotion/styled";
import { motion } from "framer-motion";
import { A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import PontosSwiper from "@/components/ui/PontosSwiper";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react/dist/ssr";
import Text from "@/components/ui/Text";
import { useSectionMotion } from "@/utils/motion";
import { getPostBySlug, formatDateBR } from "@/app/(site)/blog/_data/posts";
import { POSTS_ES } from "@/app/(site)/blog/_data/posts.es";
import { useIdioma } from "@/i18n/useIdioma";

/* ── Páginas onde a seção NÃO aparece ──────────────────── */

const HIDDEN_ON: string[] = [
  "/blog",         // listing já mostra artigos
  "/politicas",    // páginas internas/legais
  "/es/blog",
];

/** Retorna true se a seção deve ficar oculta na rota atual */
function shouldHide(pathname: string | null): boolean {
  if (!pathname) return false;
  return HIDDEN_ON.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );
}

/* ── Styles ─────────────────────────────────────────────── */

const Section = styled(motion.section)`
  width: 100%;
  padding: 56px 0 48px;
  position: relative;
  isolation: isolate;
  margin-top: 48px;

  @media (max-width: 768px) {
    padding: 40px 0 32px;
    margin-top: -32px;
  }

  & .recent__bg {
    position: absolute;
    inset: 0;
    left: 50%;
    width: 100vw;
    transform: translateX(-50%);
    background-color: var(--color-gray-surface);
    z-index: -1;
  }

  & .recent__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 28px;

    @media (max-width: 768px) {
      margin-bottom: 20px;
    }
  }

  & .recent__title {
    font-family: var(--font-display);
    font-size: 28px;
    font-weight: 600;
    letter-spacing: -0.8px;
    color: var(--color-dark);

    @media (max-width: 768px) {
      font-size: 22px;
    }
  }

`;

const CarouselWrapper = styled.div`
  width: 100%;
  position: relative;

  /* cards todos da mesma altura, mesmo com título ou resumo mais longo */
  & .swiper-wrapper { align-items: stretch; }
  & .swiper-slide { height: auto; }

  /* setas nas laterais do carrossel, no mesmo padrão do carrossel de serviços da home */
  & .mobile-controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: absolute;
    top: 50%;
    left: 50%;
    width: calc(100% + 32px);
    transform: translate(-50%, -50%);
    z-index: 10;
    pointer-events: none;

    @media (max-width: 768px) {
      width: calc(100% + 48px);
      padding: 0 6px;
    }
  }

  & .mobile-controls__btn {
    pointer-events: auto;
    background-color: var(--color-bg);
    border-radius: 99px;
    border: 4px solid #F9F9F9;
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;

    & > svg {
      width: 24px;
      height: 24px;
      color: var(--color-dark);
    }

    @media (max-width: 768px) {
      width: 42px;
      height: 42px;

      & > svg { width: 20px; height: 20px; }
    }
  }
`;

const Card = styled.article`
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

  & .card__image {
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

  & .card__body {
    padding: 18px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    flex: 1;

    @media (max-width: 768px) {
      padding: 16px;
    }
  }

  & .card__top-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  & .card__category {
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

  & .card__date {
    font-family: var(--font-body);
    font-size: 13px;
    color: var(--color-muted);
  }

  & .card__title {
    font-family: var(--font-display);
    font-size: 18px;
    font-weight: 600;
    line-height: 125%;
    letter-spacing: -0.3px;
    color: var(--color-dark);
    /* sempre 2 linhas de altura: o resumo começa na mesma posição em todos os cards */
    min-height: calc(2 * 1.25em);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  & .card__excerpt {
    font-family: var(--font-body);
    font-size: 14px;
    line-height: 150%;
    color: var(--color-muted);
    min-height: calc(2 * 1.5em);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
`;

/* ── Component ──────────────────────────────────────────── */

// Os artigos agora vivem no blog do Canverly (blog.fastsistemasconstrutivos.com.br).
// Os slugs são os mesmos do blog antigo do site, então o resumo e a cor da
// categoria continuam vindo de _data/posts.ts; link, capa, título, categoria e
// data vêm daqui. Para trocar os cards, edite esta lista.
const BLOG_URL = "https://blog.fastsistemasconstrutivos.com.br";
const CDN = "https://canverly.b-cdn.net/01a1752f-98f3-90d2-fdb6-2749ac991145";
const POSTS_BLOG: { slug: string; title: string; category: string; publishedAt: string; capa: string }[] = [
  { slug: "drywall-vantagens-na-construcao-moderna", title: "Drywall: Vantagens na Construção Moderna", category: "Drywall", publishedAt: "2026-02-20", capa: `${CDN}/01a1d100-c755-3b28-6d39-b37a8d1d56c2/original.webp` },
  { slug: "steel-frame-a-revolucao-da-construcao-industrializada", title: "Steel Frame: A Revolução da Construção Industrializada", category: "Steel Frame", publishedAt: "2026-02-15", capa: `${CDN}/01a1d103-4a6e-2f69-95be-ddd20c331301/original.webp` },
  { slug: "isolamento-acustico-conforto-e-privacidade", title: "Isolamento Acústico: Conforto e Privacidade nos Seus Ambientes", category: "Acústica", publishedAt: "2026-02-10", capa: `${CDN}/01a1d104-c1ef-be2d-b7ae-72448f14803a/original.webp` },
  { slug: "pisos-vinilicos-praticidade-e-elegancia", title: "Pisos Vinílicos: Praticidade e Elegância para Todos os Ambientes", category: "Pisos", publishedAt: "2026-02-05", capa: `${CDN}/01a1d106-0d01-6b56-3f7e-d59965a7f77c/original.webp` },
  { slug: "forros-acusticos-ambiente-produtivo-e-silencioso", title: "Forros Acústicos: Como Criar Ambientes Produtivos e Silenciosos", category: "Acústica", publishedAt: "2026-01-28", capa: `${CDN}/01a1d107-3d6e-0dca-496c-d18cf289b5c4/original.webp` },
  { slug: "esquadrias-de-pvc-durabilidade-e-eficiencia", title: "Esquadrias de PVC: Durabilidade e Eficiência Energética", category: "Esquadrias", publishedAt: "2026-01-20", capa: `${CDN}/01a1d108-6c40-4f3b-20ce-3f78c8901a68/original.webp` },
];
const CORES: Record<string, string> = { Drywall: "#2563EB", "Steel Frame": "#059669", "Acústica": "#7C3AED", Pisos: "#D97706", Esquadrias: "#0891B2" };

type CartaoBlog = { slug: string; href: string; title: string; excerpt: string; category: string; categoryColor: string; publishedAt: string; capa: string; capaAlt: string };
const CARDS: CartaoBlog[] = POSTS_BLOG.map((p) => {
  const local = getPostBySlug(p.slug);
  return {
    ...p,
    href: `${BLOG_URL}/${p.slug}`,
    excerpt: local?.excerpt ?? "",
    categoryColor: local?.categoryColor ?? CORES[p.category] ?? "#2563EB",
    capaAlt: local?.coverAlt ?? p.title,
  };
});

export default function RecentArticles() {
  const pathname = usePathname();
  const { t, idioma } = useIdioma();
  const swiperRef = useRef<SwiperType | null>(null);
  const sectionMotion = useSectionMotion();
  const lastDragAt = useRef(0);
  // Em /es: título e resumo traduzidos e link para o artigo traduzido no próprio site
  // (o blog externo é só em português). Artigo sem tradução continua indo para o blog externo.
  const posts = idioma === "es"
    ? CARDS.map((c) => {
        const tr = POSTS_ES[c.slug];
        return tr
          ? { ...c, title: tr.title, excerpt: tr.excerpt, capaAlt: tr.coverAlt, href: `/es/blog/${c.slug}/`, traduzido: true }
          : { ...c, traduzido: false };
      })
    : CARDS.map((c) => ({ ...c, traduzido: true }));

  if (shouldHide(pathname)) return null;
  if (posts.length === 0) return null;

  return (
    <Section {...sectionMotion} aria-label={t("Artigos mais recentes")}>
      <div className="recent__bg" aria-hidden="true" />

      <div className="recent__header">
        <Text as="h2" className="recent__title">
          {t("Artigos mais recentes")}
        </Text>
      </div>

      <CarouselWrapper>
        <div className="mobile-controls" aria-label={t("Controles do carrossel")}>
          <button
            className="mobile-controls__btn seta-carrossel"
            type="button"
            aria-label={t("Artigo anterior")}
            onClick={() => swiperRef.current?.slidePrev()}
          >
            <CaretLeftIcon aria-hidden="true" />
          </button>
          <button
            className="mobile-controls__btn seta-carrossel"
            type="button"
            aria-label={t("Próximo artigo")}
            onClick={() => swiperRef.current?.slideNext()}
          >
            <CaretRightIcon aria-hidden="true" />
          </button>
        </div>
        <Swiper
          modules={[Autoplay, A11y]}
          spaceBetween={12}
          slidesPerView={1}
          onSwiper={(s) => { swiperRef.current = s; }}
          onSliderMove={() => { lastDragAt.current = Date.now(); }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          a11y={{
            enabled: true,
            prevSlideMessage: t("Artigo anterior"),
            nextSlideMessage: t("Próximo artigo"),
          }}
          breakpoints={{
            769: { slidesPerView: 2.2, spaceBetween: 14 },
            1024: { slidesPerView: 3, spaceBetween: 16 },
          }}
        >
        {posts.map((p) => (
          <SwiperSlide key={p.slug}>
            <a
              href={p.href}
              hrefLang={idioma === "es" && !p.traduzido ? "pt-BR" : undefined}
              style={{ textDecoration: "none", display: "block", height: "100%" }}
              onClick={(e) => {
                if (Date.now() - lastDragAt.current < 150) {
                  e.preventDefault();
                }
              }}
            >
              <Card>
                <div className="card__image">
                  {/* Capa vem do CDN do Canverly: <img> comum, o otimizador
                      de exportação só trata arquivos de /public. */}
                  <img
                    src={p.capa}
                    alt={p.capaAlt}
                    loading="lazy"
                    decoding="async"
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="card__body">
                  <div className="card__top-row">
                    <Text as="span" className="card__date">
                      {idioma === "es"
                        ? new Date(p.publishedAt + "T12:00:00").toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" })
                        : formatDateBR(p.publishedAt)}
                    </Text>
                  </div>
                  <Text as="h3" className="card__title">
                    {p.title}
                  </Text>
                  <Text as="p" className="card__excerpt">
                    {p.excerpt}
                  </Text>
                </div>
              </Card>
            </a>
          </SwiperSlide>
        ))}
          <PontosSwiper />
        </Swiper>

      </CarouselWrapper>
    </Section>
  );
}
