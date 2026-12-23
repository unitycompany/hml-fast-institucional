"use client";
import PublicImage from "@/components/ui/PublicImage";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { A11y, Autoplay, EffectCreative } from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import PontosSwiper from "@/components/ui/PontosSwiper";
import "swiper/css";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react/dist/ssr";
import { useRef } from "react";
import Link from "next/link";
import { useConteudo } from "@/components/ConteudoCms";

const HeroContainer = styled.section`
  /* Banner de ponta a ponta da tela (a largura vem do .hero-ponta em page.tsx), sem cantos arredondados */
  width: 100%;
  position: relative;

  & .controls {
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    transform: translateY(-50%);
    z-index: 10;
    pointer-events: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
    /* setas por dentro do banner, afastadas da borda da tela */
    left: 24px;
    right: 24px;
    padding: 0;

    @media (max-width: 768px) {
      left: 8px;
      right: 8px;
    }

    /* banner em pé: setas na altura da foto, para não cobrir o botão da arte */
    @media (max-width: 560px) {
      top: 62%;
    }

    /* setas: círculo branco liso, seta fina preta, sombra suave */
    &__prev, &__next {
      background-color: #fff;
      color: #191A1A;
      border-radius: 50%;
      border: 0;
      width: 44px;
      height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      pointer-events: auto;
      flex-shrink: 0;
      box-shadow: 0 2px 10px rgba(25, 26, 26, 0.14);
      transition: transform 0.2s ease, box-shadow 0.2s ease;

      &:hover {
        transform: scale(1.06);
        box-shadow: 0 4px 14px rgba(25, 26, 26, 0.2);
      }

      &:active { transform: scale(0.94); }

      &:focus-visible { outline: 2px solid #191A1A; outline-offset: 2px; }

      & > svg {
        width: 20px;
        height: 20px;
      }

      @media (max-width: 768px) {
        width: 34px;
        height: 34px;
        & > svg { width: 16px; height: 16px; }
      }
    }
  }

  & .swiper {
    width: 100%;
    /* altura vem da arte (proporção do .banner__frame), não fixa */
    height: auto;
    padding: 0;
    z-index: 1;
    background: transparent!important;
    border-radius: 0;

    /* pontinhos numa cápsula cinza sobre o banner, embaixo e no centro (computador e celular);
       o ponto do banner atual fica no vermelho Fast */
    & > .carrossel-pontos {
      display: flex;
      position: absolute;
      left: 50%;
      right: auto;
      transform: translateX(-50%);
      bottom: 16px;
      z-index: 10;
      margin: 0;
      gap: 8px;
      padding: 7px 11px;
      border-radius: 999px;
      background: rgba(60, 60, 59, 0.72);

      /* bolinhas (no computador o estilo global dos pontos não vale, então o arredondado fica aqui) */
      & > span {
        display: block;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #D9D9D9;
        box-shadow: none;
        transition: background-color 0.2s ease, transform 0.2s ease;
      }
      & > span.pequeno { transform: scale(0.6); }
      & > span.ativo { background: #A91918; }

      @media (max-width: 768px) {
        bottom: 10px;
        gap: 6px;
        padding: 5px 8px;
        & > span { width: 6px; height: 6px; }
      }
    }
    overflow: hidden;

    & .swiper-slide {
      width: 100%;
      padding: 0;
      height: auto;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      /* sem will-change: com 6 slides grandes, reservar camada para cada um pesava na rolagem */

      & .banner__link {
        width: 100%;
        height: 100%;
        display: block;
      }

      /* altura na proporção das artes (2000×667): a arte aparece inteira, sem cortar o texto */
      & .banner__frame {
        width: 100%;
        aspect-ratio: 2000 / 667;
        height: auto;
        position: relative;
        overflow: hidden;
      }

      /* Celular (até 560px), quando há arte em pé (1200×1800 — "Arte para celular" do CMS ou imagem_mobile em
         src/content/editavel.ts): todos os banners na proporção 4:5, para não tomar a tela toda. O corte
         tira quase só da foto embaixo; logo, texto e botão ficam inteiros.
         Banner sem arte de celular: a deitada aparece inteira no meio, na mesma altura e com fundo, senão o
         banner anterior aparecia por baixo. A caixa reservada fica no page.tsx (.hero-ponta). */
      @media (max-width: 560px) {
        .hero-ponta:has(.banner__image--mobile) & .banner__frame { aspect-ratio: 4 / 5; background: #F4F4F4; }
        .hero-ponta:has(.banner__image--mobile) & .banner__image:not(.banner__image--mobile) { object-fit: contain; }
      }

      & .banner__image {
        width: 100% !important;
        height: 100% !important;
        object-fit: cover;
        object-position: center;
        display: block;
      }

      & .banner__image--desktop {
        @media (max-width: 560px) {
          display: none !important;
        }
      }

      & .banner__image--mobile {
        display: none !important;

        @media (max-width: 560px) {
          display: block !important;
          object-position: 50% 6%;
        }
      }
    }
  }
`

// Banners: lista "Banners da home" do CMS FAST; o padrão (artes do código) fica em src/content/editavel.ts.

// Em /es, os banners com texto na arte usam a versão traduzida em /banners/es/ (mesmo nome de arquivo).
// O banco pode ainda trazer o caminho antigo em .png: os banners locais existem em .webp (bem mais leves).
const BANNERS_COM_VERSAO_ES = /^\/banners\/(banner-0[123]-(?:desktop|mobile))\.(?:png|webp)$/;
function imagemDoIdioma(src: string, idioma: string): string {
  if (!src) return src;
  const m = src.match(BANNERS_COM_VERSAO_ES);
  if (!m) return src;
  return idioma === "es" ? `/banners/es/${m[1]}.webp` : `/banners/${m[1]}.webp`;
}

export default function HeroSection() {
  const { t, rota, idioma } = useIdioma();
  const swiperRef = useRef<SwiperClass | null>(null);
  const { banners } = useConteudo();

  return <HeroContainer aria-label={t("Banner principal")} role="region">
    <Swiper
      slidesPerView={1}
      spaceBetween={0}
      speed={400}
      autoplay={{
        delay: 15000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      loop={true}
      effect={'creative'}
      creativeEffect={{
        prev: {
          shadow: true,
          translate: ['-20%', 0, -1],
        },
        next: {
          translate: ['100%', 0, 0],
        },
      }}
      modules={[Autoplay, A11y, EffectCreative]}
      a11y={{
        enabled: true,
        prevSlideMessage: t('Banner anterior'),
        nextSlideMessage: t('Próximo banner'),
        firstSlideMessage: t('Primeiro banner'),
        lastSlideMessage: t('Último banner'),
      }}
      onSwiper={(swiper) => {
        swiperRef.current = swiper;
      }}

    >
      {
        banners.map((banner, index) => (
          <SwiperSlide key={banner.id} aria-label={`Banner ${index + 1}: ${t(banner.alt)}`}>
            <Link className="banner__link" href={rota(banner.redirectUrl)} aria-label={`${t("Ver mais:")} ${t(banner.alt)}`} {...(banner.redirectUrl.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              <div className="banner__frame">
                {/* unoptimized: a arte já sai pronta em WebP (qualidade 93). O otimizador comprimia de novo e
                    borrava o texto. Com arte de celular, "lazy" evita baixar a que está escondida. */}
                <PublicImage
                  unoptimized
                  className={`banner__image ${banner.imageMobile ? "banner__image--desktop" : ""}`}
                  src={imagemDoIdioma(banner.image, idioma)}
                  alt={t(banner.alt)}
                  title={t(banner.alt)}
                  fill
                  sizes={banner.imageMobile ? "(max-width: 560px) 0vw, 100vw" : "100vw"}
                  loading={index === 0 && !banner.imageMobile ? "eager" : "lazy"}
                  priority={index === 0 && !banner.imageMobile}
                  fetchPriority={index === 0 ? "high" : undefined}
                />
                {banner.imageMobile && (
                  <PublicImage
                    unoptimized
                    className="banner__image banner__image--mobile"
                    src={imagemDoIdioma(banner.imageMobile, idioma)}
                    alt={t(banner.alt)}
                    title={t(banner.alt)}
                    fill
                    sizes="(max-width: 560px) 100vw, 0vw"
                    loading="lazy"
                    fetchPriority={index === 0 ? "high" : undefined}
                  />
                )}
              </div>
            </Link>
          </SwiperSlide>
        ))
      }
      <PontosSwiper />
    </Swiper>
    <div className="controls">
      <div
        className="controls__prev"
        role="button"
        tabIndex={0}
        aria-label={t("Banner anterior")}
        onClick={() => swiperRef.current?.slidePrev()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") swiperRef.current?.slidePrev();
        }}
      >
        <CaretLeftIcon aria-hidden="true" />
      </div>
      <div
        className="controls__next"
        role="button"
        tabIndex={0}
        aria-label={t("Próximo banner")}
        onClick={() => swiperRef.current?.slideNext()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") swiperRef.current?.slideNext();
        }}
      >
        <CaretRightIcon aria-hidden="true" />
      </div>
    </div>
  </HeroContainer>
}
