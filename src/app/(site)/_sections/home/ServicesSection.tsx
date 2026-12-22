"use client";
import { useRef } from "react";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { useConteudo } from "@/components/ConteudoCms";
import { A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import PontosSwiper from "@/components/ui/PontosSwiper";
import type { Swiper as SwiperType } from "swiper";
import CardService from "../../_components/CardServices";
import "swiper/css";
import { ArrowArcRightIcon, CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react/dist/ssr";
import { motion } from "framer-motion";
import { useSectionMotion } from "@/utils/motion";
import Text from "@/components/ui/Text";

const ServicesSectionContainer = styled(motion.section)`
  padding: 48px 0;
  width: 100%;
  position: relative;
  isolation: isolate;

  @media (max-width: 768px) {
    padding: 24px 0;
  }

  /* cabeçalho no mesmo padrão das outras seções (rótulo vermelho + título) */
  & .servicos__cabecalho {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    margin-bottom: 24px;
  }

  & .servicos__titulo {
    font-family: var(--font-display);
    font-size: 28px;
    line-height: 1.2;
    font-weight: 500;
    letter-spacing: -0.6px;
    color: var(--color-dark);

    @media (max-width: 768px) {
      font-size: 24px;
    }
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
`

const Carousel = styled.div`
  width: 100%;
  position: relative;

  & .swiper {
      width: 100%;
  }

  /* cartões lado a lado com a mesma altura, mesmo quando um texto do CMS é mais longo */
  & .swiper-slide {
      height: auto;
      display: flex;
  }

  & .controls {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: absolute;
    top: 50%;
    left: 50%;
    padding: 0 12px;
    transform: translate(-50%, 50%);
    z-index: 10;

    &__prev {
      left: -16px;
    }

    &__next {
      right: -16px;
    }

    &__prev, &__next {
      background-color: var(--color-bg);
      border-radius:99px;
      border: 4px solid #F9F9F9;
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      position: absolute;

      & > svg {
        width: 24px;
        height: 24px;
      }
    }
  }
`

export default function ServicesSection() {
  const { t } = useIdioma();
  const sectionMotion = useSectionMotion();
  const swiperRef = useRef<SwiperType | null>(null);

  // Serviços: lista "Serviços" do CMS FAST (padrão em src/content/editavel.ts)
  const services = useConteudo().servicos;

  return <ServicesSectionContainer aria-label={t("Nossos serviços")} {...sectionMotion}>
    <div className="bg" aria-hidden="true"></div>
    <div className="servicos__cabecalho">
      <Text as="span" className="rotulo">{t("Nossas soluções")}</Text>
      <Text as="h2" className="servicos__titulo">{t("Sistemas construtivos a seco para a sua obra")}</Text>
    </div>
    <Carousel role="region" aria-label={t("Carrossel de serviços")}>
      <div className="controls" aria-label={t("Controles do carrossel")}>
        <div 
          className="controls__prev seta-carrossel"
          role="button"
          tabIndex={0}
          aria-label={t("Serviço anterior")}
          onClick={() => swiperRef.current?.slidePrev()}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') swiperRef.current?.slidePrev(); }}
        >
          <CaretLeftIcon aria-hidden="true" />
        </div>
        <div 
          className="controls__next seta-carrossel"
          role="button"
          tabIndex={0}
          aria-label={t("Próximo serviço")}
          onClick={() => swiperRef.current?.slideNext()}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') swiperRef.current?.slideNext(); }}
        >
          <CaretRightIcon aria-hidden="true" />
        </div>
      </div>
      <Swiper
        modules={[Autoplay, A11y]}
        spaceBetween={8}
        slidesPerView={1}
        onSwiper={(swiper) => { swiperRef.current = swiper; }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        a11y={{
          enabled: true,
          prevSlideMessage: t('Serviço anterior'),
          nextSlideMessage: t('Próximo serviço'),
          firstSlideMessage: t('Primeiro serviço'),
          lastSlideMessage: t('Último serviço'),
        }}
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
      >
        {
          services.map(service => (
            <SwiperSlide key={service.id} aria-label={`${t("Serviço:")} ${t(service.title)}`}>
              <CardService 
                image={service.image}
                title={t(service.title)}
                description={t(service.description)}
                href={service.href}
                aria-label={`${t("Saiba mais sobre")} ${t(service.title)}`}
              />
            </SwiperSlide>
          ))
        }
        <PontosSwiper />
      </Swiper>
    </Carousel>
  </ServicesSectionContainer>;
}
