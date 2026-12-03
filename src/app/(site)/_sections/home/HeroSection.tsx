"use client";
import PublicImage from "@/components/ui/PublicImage";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { A11y, Autoplay, EffectCreative } from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { fetchSiteBanners, type SiteBanner } from "@/app/(site)/_data/siteDataService";

const HeroContainer = styled.section`
  /* Banner de ponta a ponta: sai do container central e ocupa a largura da tela, sem cantos arredondados */
  width: 100vw;
  margin-left: calc(50% - 50vw);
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
    padding: 0 20px;

    @media (max-width: 768px) {
      padding: 0 10px;
    }

    &__prev, &__next {
      background-color: var(--color-bg);
      border-radius: 99px;
      border: 4px solid #F9F9F9;
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      pointer-events: auto;
      flex-shrink: 0;
      will-change: transform;
      transition: transform 0.2s ease, box-shadow 0.2s ease;

      &:hover {
        transform: scale(1.08);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      }

      &:active {
        transform: scale(0.95);
      }

      & > svg {
        width: 24px;
        height: 24px;
      }
    }

    &__prev, &__next {
      transform: none;
      &:hover { transform: scale(1.08); }
      &:active { transform: scale(0.95); }
    }
  }

  & .swiper {
    width: 100%;
    height: 72svh;
    padding: 0;
    z-index: 1;
    background: transparent!important;
    border-radius: 0;
    overflow: hidden;

    @media (max-width: 768px) {
      height: 62svh;
    }

    & .swiper-slide {
      width: 100%;
      padding: 0;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      will-change: transform;

      & .banner__link {
        width: 100%;
        height: 100%;
        display: block;
      }

      & .banner__frame {
        width: 100%;
        height: 72svh;
        min-height: 72svh;
        max-height: 72svh;
        position: relative;
        overflow: hidden;

        @media (max-width: 768px) {
          height: 62svh;
          min-height: 62svh;
          max-height: 62svh;
        }
      }

      & .banner__image {
        width: 100% !important;
        height: 100% !important;
        object-fit: cover;
        object-position: center;
        display: block;
      }

      & .banner__image--desktop {
        @media (max-width: 768px) {
          display: none !important;
        }
      }

      & .banner__image--mobile {
        display: none !important;

        @media (max-width: 768px) {
          display: block !important;
        }
      }
    }
  }
`

const FALLBACK_BANNERS: SiteBanner[] = [
  {
    id: 0,
    image: "/banners/banner-03-desktop.webp",
    imageMobile: "/banners/banner-03-mobile.webp",
    alt: "Entre em contato com a Fast Sistemas Construtivos",
    redirectUrl: "/sobre"
  },
  {
    id: 1,
    image: "/banners/banner-02-desktop.webp",
    imageMobile: "/banners/banner-02-mobile.webp",
    alt: "Soluções em Acústica para ambientes residenciais e comerciais",
    redirectUrl: "/atacado"
  },
  {
    id: 2,
    image: "/banners/banner-01-desktop.webp",
    imageMobile: "/banners/banner-01-mobile.webp",
    alt: "Drywall, Acústica e Steel Frame — Fast Sistemas Construtivos",
    redirectUrl: "https://shop.fastsistemasconstrutivos.com.br"
  }
];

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
  const [banners, setBanners] = useState<SiteBanner[]>(FALLBACK_BANNERS);

  useEffect(() => {
    fetchSiteBanners().then((db) => { if (db.length) setBanners(db); });
  }, []);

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
                <PublicImage
                  className={`banner__image ${banner.imageMobile ? "banner__image--desktop" : ""}`}
                  src={imagemDoIdioma(banner.image, idioma)}
                  alt={t(banner.alt)}
                  title={t(banner.alt)}
                  fill
                  sizes="(max-width: 768px) 0vw, 100vw"
                  loading={index === 0 ? "eager" : "lazy"}
                  priority={index === 0}
                />
                {banner.imageMobile && (
                  <PublicImage
                    className="banner__image banner__image--mobile"
                    src={imagemDoIdioma(banner.imageMobile, idioma)}
                    alt={t(banner.alt)}
                    title={t(banner.alt)}
                    fill
                    sizes="(max-width: 768px) 100vw, 0vw"
                    loading={index === 0 ? "eager" : "lazy"}
                    priority={index === 0}
                  />
                )}
              </div>
            </Link>
          </SwiperSlide>
        ))
      }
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
        <ArrowLeftIcon />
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
        <ArrowRightIcon />
      </div>
    </div>
  </HeroContainer>
}
