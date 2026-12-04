"use client";
import Button from "@/components/ui/Button";
import PublicImage from "@/components/ui/PublicImage";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { openContactConversionPopup } from "@/components/forms/ContactConversionFormPopup";
import { openWithUtm } from "@/components/utm/UtmPersist";
import { motion } from "framer-motion";
import { useMicroHover, useSectionMotion } from "@/utils/motion";

const ProductSalesContainer = styled(motion.section)`
  width: 100vw;
  margin-left: calc(50% - 50vw);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-dark);
  overflow: hidden;
  isolation: isolate;

  & .bg-image {
    object-fit: cover;
    object-position: center;
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.6);
    pointer-events: none;
  }

  & .content {
    width: 100%;
    max-width: calc(var(--container-max) / 2);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 24px;
    padding: 72px 24px;
    position: relative;
    z-index: 1;

    @media (max-width: 768px) {
      padding: 48px 16px;
    }

    &__title {
      font-size: 38px;
      line-height: 100%;
      font-weight: 500;
      letter-spacing: -1px;
      color: var(--color-on-photo);
      font-family: var(--font-display);
      max-width: 600px;
      text-align: center;

      @media (max-width: 768px) {
          font-size: 28px;
      }
    }

    &__description {
      font-size: 18px;
      line-height: 120%;
      font-weight: 400;
      letter-spacing: -0.5px;
      color: var(--color-muted-white);
      font-family: var(--font-display);
      width: 80%;
      text-align: center;

      @media (max-width: 768px) {
          font-size: 16px;
      }
    }

    &__container {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;

      @media (max-width: 768px) {
        flex-direction: column;
      }
    }

    &__button-contact.ui-button--solid,
    &__button-contact.ui-button--outline {
      --btn-color: var(--color-on-photo);
      --btn-on: #050505;
    }

    &__button-shop.ui-button--solid,
    &__button-shop.ui-button--outline {
      --btn-color: var(--color-on-photo);
      --btn-on: #050505;
    }
  }
`

export default function ProductSalesCtaSection() {
  const { t } = useIdioma();
  const sectionMotion = useSectionMotion();
  const microHover = useMicroHover();

  return <ProductSalesContainer aria-label={t("Chamada para ação - Compre produtos")} role="region" {...sectionMotion}>
    <PublicImage
      className="bg-image"
      src="/others/loja-da-fast-internamente.webp"
      alt=""
      fill
      loading="lazy"
      sizes="100vw"
    />
    <div className="content">
      <Text as="h2" className="content__title" id="cta-title">
        {t("Tudo que você precisa a um clique de distância")}
      </Text>
      <Text as="p" className="content__description">
        {t("Do parafuso ao Glasroc. Monte seu carrinho online e finalize o pedido direto no WhatsApp com nossos consultores. É mais rápido, seguro e sem erro técnico.")}
      </Text>
      <div className="content__container" role="group" aria-label={t("Ações disponíveis")}>
        <motion.div {...microHover} style={{ display: "inline-flex" }}>
          <Button
            type="button"
            id="button_contact-us"
            className="content__button-contact"
            variant="solid"
            aria-label={t("Entrar em contato com a Fast Sistemas Construtivos")}
            onClick={() => {
              openContactConversionPopup({ buttonId: "home_product_sales_cta", page: "/", section: "produtos-cta", label: "Entrar em contato" });
            }}
          >
            {t("Entrar em contato")}
          </Button>
        </motion.div>
        <motion.div {...microHover} style={{ display: "inline-flex" }}>
          <Button
            type="button"
            id="button_shop"
            className="content__button-shop"
            variant="outline"
            aria-label={t("Acessar loja online da Fast Sistemas Construtivos")}
            onClick={() => openWithUtm('https://shop.fastsistemasconstrutivos.com.br', '_blank')}
          >
            {t("Loja online")}
          </Button>
        </motion.div>
      </div>
    </div>
  </ProductSalesContainer>
}
