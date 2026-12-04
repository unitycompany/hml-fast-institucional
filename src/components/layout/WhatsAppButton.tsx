"use client";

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

function WhatsAppIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="#fff"
      aria-hidden="true"
    >
      <path
        d="M16.004 2.002c-7.732 0-14.002 6.27-14.002 14.002 0 2.468.657 4.876 1.904 6.988L2 30l7.185-1.882A13.94 13.94 0 0 0 16.004 30c7.732 0 14.002-6.27 14.002-14.002-.004-7.728-6.274-13.996-14.002-13.996Zm0 25.63a11.58 11.58 0 0 1-5.908-1.62l-.424-.252-4.39 1.152 1.172-4.284-.276-.44a11.56 11.56 0 0 1-1.776-6.184c0-6.406 5.214-11.62 11.626-11.62 6.406 0 11.62 5.214 11.62 11.62-.004 6.41-5.218 11.628-11.644 11.628Z"
      />
      <path
        d="M22.872 18.996c-.376-.188-2.222-1.096-2.566-1.222-.344-.124-.594-.188-.844.188-.25.376-.97 1.222-1.19 1.472-.218.25-.438.282-.814.094-.376-.188-1.588-.586-3.024-1.866-1.118-.998-1.872-2.23-2.092-2.606-.218-.376-.022-.58.166-.768.17-.168.376-.438.564-.656.188-.22.25-.376.376-.626.124-.25.062-.47-.032-.656-.094-.188-.844-2.034-1.156-2.786-.306-.732-.614-.632-.844-.644-.218-.012-.47-.012-.718-.012s-.656.094-.998.47c-.344.376-1.31 1.282-1.31 3.124 0 1.844 1.342 3.624 1.53 3.874.188.25 2.64 4.03 6.398 5.652.894.386 1.592.616 2.136.79.898.284 1.714.244 2.36.148.72-.108 2.222-.908 2.534-1.786.314-.876.314-1.628.22-1.786-.094-.156-.344-.25-.72-.438Z"
      />
    </svg>
  );
}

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
            buttonId: "whatsapp_floating_button",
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
