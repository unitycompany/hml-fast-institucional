"use client";

import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import styled from "@emotion/styled";


import { openContactConversionPopup } from "@/components/forms/ContactConversionFormPopup";
import { useIdioma } from "@/i18n/useIdioma";

const WHATSAPP_MESSAGE = "Olá! Estou navegando pelo site da Fast Sistemas Construtivos e gostaria de falar com um especialista. Podem me ajudar?";

/* ── Animações ── */

/** Camada 1 — pulso interno (box-shadow no próprio botão) */
const Wrapper = styled.div`
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 999;
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    bottom: 16px;
    right: 16px;
    width: 50px;
    height: 50px;
  }
`;

const FloatingButton = styled.a`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 0;
  margin: 0;
  border-radius: 50%;
  background-color: #128C3E;
  color: #FFFFFF;
  cursor: pointer;
  text-decoration: none;
  border: none;
  box-shadow: none;
  animation: none;
  transform: none;
  box-sizing: border-box;

  &:hover {
    background-color: #0E7A34;
    color: #FFFFFF;
    text-decoration: none;
  }

  &:focus-visible {
    outline: 2px solid #128C3E;
    outline-offset: 4px;
  }

  & > svg {
    display: block;
    width: 30px;
    height: 30px;
    margin: 0;
    padding: 0;
    flex-shrink: 0;
    fill: #FFFFFF;
  }

  @media (max-width: 768px) {
    & > svg {
      width: 28px;
      height: 28px;
    }
  }
`;

export default function WhatsAppButton() {
  const { t } = useIdioma();
  const WHATSAPP_URL = `https://wa.me/5521992882282?text=${encodeURIComponent(t(WHATSAPP_MESSAGE))}`;


  return (
    <Wrapper className="fab-hide-on-sidebar">
      
      <FloatingButton
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("Fale conosco pelo WhatsApp")}
        
        onClick={(e) => {
          e.preventDefault();
          openContactConversionPopup({
            buttonId: "whatsapp_flutuante",
            label: "WhatsApp - Botão Flutuante",
            page: typeof window !== "undefined" ? window.location.pathname : "",
            whatsappUrl: WHATSAPP_URL,
          });
        }}
      >
        <WhatsAppIcon />
      </FloatingButton>
    </Wrapper>
  );
}
