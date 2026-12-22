"use client";
import Button from "@/components/ui/Button";
import PublicImage from "@/components/ui/PublicImage";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { useConteudo } from "@/components/ConteudoCms";
import { openContactConversionPopup } from "@/components/forms/ContactConversionFormPopup";
import { openWithUtm } from "@/components/utm/UtmPersist";
import { motion } from "framer-motion";
import { ShoppingCartSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { useMicroHover, useSectionMotion } from "@/utils/motion";

const ProductSalesContainer = styled(motion.section)`
  width: 100%;
  border-radius: var(--radius-imagem, 20px);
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
    background-color: rgba(0, 0, 0, 0.66);
    pointer-events: none;
  }

  & .content {
    width: 100%;
    /* largo o bastante para o título caber numa linha no computador */
    max-width: min(900px, 100%);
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
      max-width: 100%;
      text-align: center;
      text-wrap: balance;

      @media (max-width: 768px) {
          font-size: 28px;
      }
    }

    &__description {
      font-size: 18px;
      line-height: 120%;
      font-weight: 400;
      letter-spacing: -0.3px;
      /* texto sobre a foto: branco, um pouco mais forte e com sombra para ler bem */
      color: #FFFFFF;
      font-weight: 500;
      text-shadow: 0 1px 3px rgba(0, 0, 0, 0.75);
      font-family: var(--font-display);
      width: 80%;
      max-width: 600px;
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
      /* botões com texto do CMS: nunca passam da largura da faixa; texto longo quebra em linhas */
      max-width: 100%;

      @media (max-width: 768px) {
        flex-direction: column;
      }

      & > * {
        min-width: 0;
        max-width: 100%;
      }

      & button {
        max-width: 100%;
        white-space: normal;
        overflow-wrap: anywhere;
        text-align: center;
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
  const c = useConteudo().loja;

  return <ProductSalesContainer aria-label={t("Chamada para ação - Compre produtos")} role="region" {...sectionMotion}>
    <PublicImage
      className="bg-image"
      src={c.foto.url}
      alt=""
      fill
      loading="lazy"
      sizes="100vw"
    />
    <div className="content">
      <Text as="h2" className="content__title" id="cta-title">
        {t(c.titulo)}
      </Text>
      <Text as="p" className="content__description">
        {t(c.texto)}
      </Text>
      <div className="content__container" role="group" aria-label={t("Ações disponíveis")}>
        <motion.div {...microHover} style={{ display: "inline-flex" }}>
          <Button
            type="button"
            id="button_contact-us"
            className="content__button-contact"
            variant="contact"
            aria-label={t("Entrar em contato com a Fast Sistemas Construtivos")}
            onClick={() => {
              openContactConversionPopup({ buttonId: "home_produtos_contato", page: "/", section: "produtos-cta", label: "Entrar em contato", motivo: "Comprar produtos no varejo" });
            }}
          >
            {t(c.botao_contato)}
          </Button>
        </motion.div>
        <motion.div {...microHover} style={{ display: "inline-flex" }}>
          <Button
            type="button"
            id="button_shop"
            /* loja online: vermelho de destaque com carrinho (classe btn-loja-vermelho no globals.css) */
            className="content__button-shop btn-loja-vermelho"
            variant="solid"
            aria-label={t("Acessar loja online da Fast Sistemas Construtivos")}
            onClick={() => openWithUtm(c.link_loja, '_blank')}
          >
            {t(c.botao_loja)}
            <ShoppingCartSimpleIcon className="botao-carrinho" weight="bold" aria-hidden="true" />
          </Button>
        </motion.div>
      </div>
    </div>
  </ProductSalesContainer>
}
