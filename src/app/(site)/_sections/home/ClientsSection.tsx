"use client";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { A11y, Autoplay, FreeMode } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import PublicImage from "@/components/ui/PublicImage";
import { motion } from "framer-motion";
import { useSectionMotion } from "@/utils/motion";
import { useState, useEffect } from "react";
import { fetchSiteClients, type SiteClient } from "@/app/(site)/_data/siteDataService";

const ClientsContainer = styled(motion.section)`
  width: 100%;
  padding: 48px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 48px;

  & .texts {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 32px;
      flex: 1;
      flex-direction: row;

      @media (max-width: 768px) {
          flex-direction: column;
          gap: 16px;
      }

      &__title {
          font-size: 38px;
          line-height: 100%;
          font-weight: 500;
          letter-spacing: -1px;
          color: var(--color-dark);
          font-family: var(--font-display);
          max-width: 600px;
          text-align: center;

          @media (max-width: 768px) {
              font-size: 28px;
          }
      }
  }
`

const Carousel = styled.div`
  width: 100%;

  & .swiper {
      width: 100%;

      & .swiper-slide {
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--color-border);
          border-radius: 4px;
          height: 180px;

          @media (max-width: 768px) {
            height: 120px;
          }
          
          & .carousel_image {
            width: 120px;
            height: 120px;
            object-fit: contain;
            object-position: center;

            @media (max-width: 768px) {
              width: 72px;
              height: 72px;
            }
          }
      }
  }
`

const FALLBACK_CLIENTS: SiteClient[] = [
  { id: 0, name: "Maracanã", logoUrl: "/brands/maracana.webp", active: true },
  { id: 1, name: "McDonald's", logoUrl: "/brands/mcdonald.svg", active: true },
  { id: 2, name: "Olimpíadas Rio 2016", logoUrl: "/brands/olimpiadas.svg", active: true },
  { id: 3, name: "Localiza", logoUrl: "/brands/localiza.svg", active: true },
  { id: 4, name: "Smart Fit", logoUrl: "/brands/smartfit.svg", active: true },
  { id: 5, name: "SESC", logoUrl: "/brands/sesc.svg", active: true },
  { id: 6, name: "Torra Torra", logoUrl: "/brands/torra.webp", active: true },
];

export default function ClientsSection() {
  const { t } = useIdioma();
  const sectionMotion = useSectionMotion();
  const [clients, setClients] = useState<SiteClient[]>(FALLBACK_CLIENTS);

  useEffect(() => {
    fetchSiteClients().then((db) => { if (db.length) setClients(db); });
  }, []);

  return <ClientsContainer aria-label={t("Nossos clientes")} {...sectionMotion}>
    <header className="texts">
      <Text as="h2" className="texts__title" id="clients-title">
        {t("Quem exige prazo e qualidade, escolhe a Fast.")}
      </Text>
    </header>
    <Carousel role="region" aria-labelledby="clients-title">
      <Swiper
        spaceBetween={8}
        slidesPerView={2}
        modules={[Autoplay, FreeMode, A11y]}
        freeMode={false}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        a11y={{
          enabled: true,
          prevSlideMessage: t('Cliente anterior'),
          nextSlideMessage: t('Próximo cliente'),
        }}
        breakpoints={{
          0: {
            slidesPerView: 3,
          },
          768: {
            slidesPerView: 6,
            spaceBetween: 8,
          },
        }}
      >
        {clients.map((client) => (
          <SwiperSlide key={client.id} aria-label={`Cliente: ${client.name}`}>
            <PublicImage src={client.logoUrl} alt={`${t("Logo")} ${client.name}`} title={client.name} loading="lazy" className="carousel_image"/>
          </SwiperSlide>
        ))}
      </Swiper>
    </Carousel>

  </ClientsContainer>;
}
