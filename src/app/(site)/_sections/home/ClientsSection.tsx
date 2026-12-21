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
import { useConteudo } from "@/components/ConteudoCms";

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
      max-width: 100%;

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
          max-width: min(600px, 100%);
          min-width: 0;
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

// Clientes: lista "Clientes" do CMS FAST (padrão em src/content/editavel.ts)

export default function ClientsSection() {
  const { t } = useIdioma();
  const sectionMotion = useSectionMotion();
  const conteudo = useConteudo();
  const clients = conteudo.logosClientes.map((c, i) => ({ id: i, name: c.nome, logoUrl: c.logo }));

  return <ClientsContainer aria-label={t("Nossos clientes")} {...sectionMotion}>
    <header className="texts">
      <Text as="h2" className="texts__title" id="clients-title">
        {t(conteudo.clientes.titulo)}
      </Text>
    </header>
    <Carousel role="region" aria-labelledby="clients-title">
      <Swiper
        spaceBetween={8}
        slidesPerView={2}
        modules={[Autoplay, FreeMode, A11y]}
        freeMode={false}
        autoplay={{ delay: 1100, disableOnInteraction: false }}
        speed={500}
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
