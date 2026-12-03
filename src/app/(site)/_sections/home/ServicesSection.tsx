"use client";
import { useRef } from "react";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import CardService from "../../_components/CardServices";
import "swiper/css";
import { ArrowArcRightIcon, ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { motion } from "framer-motion";
import { useSectionMotion } from "@/utils/motion";

const ServicesSectionContainer = styled(motion.section)`
  padding: 48px 0;
  width: 100%;
  position: relative;
  isolation: isolate;

  @media (max-width: 768px) {
    padding: 24px 0;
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

  const services = [
    {
      id: "steel-frame",
      title: "Steel Frame",
      description: "A evolução da obra. Construa até 4x mais rápido com estruturas de aço leve, sem desperdício e com alta resistência.",
      image: "/others/cenario-de-steel-frame-fast-sistemas-construtivos.webp",
      href: "/steel-frame/"
    },
    {
      id: "drywall",
      title: "Drywall",
      description: "Paredes e forros com acabamento liso e perfeito. A solução ideal para reformar ou dividir ambientes com pouca sujeira.",
      image: "/others/cenario-com-uso-de-drywall-fast-sistemas-construtivos.webp",
      href: "/drywall/"
    },
    {
      id: "forros-acusticos",
      title: "Forros Acústicos",
      description: "Design sofisticado que elimina o eco e o barulho. Une beleza e silêncio para escritórios, lojas e ambientes modernos.",
      image: "/others/cenario-com-uso-de-forros-acusticos-fast-sistemas-construtivos.webp",
      href: "/forros-acusticos/"
    },
    {
      id: "acustica",
      title: "Acústica",
      description: "Sua casa fresca e silenciosa. O 'recheio' indispensável da parede para bloquear temperaturas extremas e ruídos externos.",
      image: "/others/tratamento-acustico-fast-sistemas-construtivos.webp",
      href: "/acustica/"
    },
    {
      id: "forros-removiveis",
      title: "Forros Removíveis",
      description: "Praticidade total. Fáceis de instalar, limpar e dar manutenção. O melhor custo-benefício para comércios e áreas de serviço.",
      image: "/others/cenario-com-uso-de-forros-removiveis-fast-sistemas-construtivos.webp",
      href: "/forros-removiveis/"
    },
  ]

  return <ServicesSectionContainer aria-label={t("Nossos serviços")} {...sectionMotion}>
    <div className="bg" aria-hidden="true"></div>
    <Carousel role="region" aria-label={t("Carrossel de serviços")}>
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
      </Swiper>
      <div className="controls" aria-label={t("Controles do carrossel")}>
        <div 
          className="controls__prev"
          role="button"
          tabIndex={0}
          aria-label={t("Serviço anterior")}
          onClick={() => swiperRef.current?.slidePrev()}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') swiperRef.current?.slidePrev(); }}
        >
          <ArrowLeftIcon aria-hidden="true" />
        </div>
        <div 
          className="controls__next"
          role="button"
          tabIndex={0}
          aria-label={t("Próximo serviço")}
          onClick={() => swiperRef.current?.slideNext()}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') swiperRef.current?.slideNext(); }}
        >
          <ArrowRightIcon aria-hidden="true" />
        </div>
      </div>
    </Carousel>
  </ServicesSectionContainer>;
}
