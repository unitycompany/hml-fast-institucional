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
  padding: 4px;
  width: 100%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-dark);
  border-radius: 24px;
  overflow: hidden;

  & .bg-image {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: calc(100% - 12px);
    height: calc(100% - 12px);
    border-radius: 20px;
    overflow: hidden;
    z-index: 2;

    & img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
    }
  }

  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.6);
    border-radius: 24px;
    z-index: 5;
  }

  & .content {
    width: 50%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 24px;
    padding: 72px 24px;
    position: relative;
    z-index: 10;

    @media (max-width: 768px) {
      width: 100%;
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
    <div className="bg-image" aria-hidden="true">
      <PublicImage
        src="/others/loja-da-fast-internamente.webp"
        alt=""
        width={1200}
        height={600}
        loading="lazy"
        sizes="100vw"
      />
    </div>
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
