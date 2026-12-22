"use client";
import Button from "@/components/ui/Button";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { ArrowRightIcon, CaretLeftIcon, CaretRightIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import { A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import PontosSwiper from "@/components/ui/PontosSwiper";
import { motion } from "framer-motion";
import { useSectionMotion } from "@/utils/motion";

import { useCallback, useRef } from "react";
import { openWithUtm } from "@/components/utm/UtmPersist";
import { getAttribution } from "@/utils/attribution";
import type { Swiper as SwiperClass } from "swiper";

// @ts-ignore – swiper/css has no type declarations
import "swiper/css";

// UTMs internas só quando o visitante NÃO tem campanha salva — assim não sobrescrevem a origem.
// Com campanha, openWithUtm aplica a atribuição original completa (UTMs + click IDs).
function buildFranchiseUrl(baseUrl: string) {
  const url = new URL(baseUrl);
  if (!Object.keys(getAttribution()).length) {
    url.searchParams.set('utm_source', 'fast_institucional');
    url.searchParams.set('utm_medium', 'organic');
    url.searchParams.set('utm_campaign', 'banner_franquia');
  }
  return url.toString();
}

const FranchiseModal = styled.dialog`
  display: none;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: none;
  background-color: transparent;
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 999;

  &[open] {
    display: flex;
  }

  &::backdrop {
    background: rgba(0, 0, 0, 0.2);
  }

  & .close {
    position: absolute;
    top: 16px;
    right: 16px;
    cursor: pointer;
    padding: 6px;
    border: 4px solid var(--color-gray-surface);
    border-radius: 99px;
    display: flex;
    align-items: center;
    justify-content: center;

    & svg {
      width: 14px;
      height: 14px;
    }
  }

  & .modal__content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 32px;
    width: min(420px, calc(100vw - 48px));
    max-width: 420px;
    padding: 40px 24px 32px;
    border-radius: 32px;
    background-color: var(--color-bg);
    border: 6px solid var(--color-gray-surface);

    @media (max-width: 768px) {
      padding: 36px 22px 28px;
      gap: 24px;
    }
  }

  & .modal__title {
    font-size: 22px;
    line-height: 120%;
    font-weight: 500;
    letter-spacing: -0.5px;
    color: var(--color-dark);
    font-family: var(--font-display);
    text-align: center;

    @media (max-width: 768px) {
      font-size: 20px;
    }
  }

  & .modal__options {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    width: 100%;

    & > button {
      width: 100%;
      justify-content: center;
      font-size: 16px;

      @media (max-width: 768px) {
        font-size: 14px;
      }
    }
  }
`;

const RoutesContainer = styled(motion.section)`
  width: 100%;
  padding: 48px 0 48px 0;
  position: relative;
  isolation: isolate;

  & .bg {
    position: absolute;
    inset: 0;
    left: 50%;
    width: 100vw;
    transform: translateX(-50%);
    background-color: #F5f5f5;
    z-index: -1;
  }

  /* Cabeçalho da seção: diz o que são os cards */
  & .rotas__cabecalho {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    margin-bottom: 24px;
  }

  & .rotas__titulo {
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

  /* setas e cards num bloco próprio: as setas ficam no meio dos cards, não da seção */
  & .rotas__carrossel {
    position: relative;
  }

   & .controls {
    width: 100%;
    align-items: center;
    justify-content: space-between;
    position: absolute;
    top: 50%;
    left: 50%;
    padding: 0 12px;
    transform: translate(-50%, 50%);
    z-index: 10;
    display: none;

    /* No celular as setas ficam nas laterais do card, na altura do meio (padrão dos carrosséis do site);
       os pontinhos ficam embaixo. */
    /* Setas centradas na borda do card ativo (o carrossel é mais largo que o card por causa da
       espiada do próximo): inteiras na tela, brancas com sombra leve para se destacar do fundo cinza. */
    /* Celular: setas minimalistas centradas na borda do card ativo (o carrossel é mais largo que o card
       por causa da espiada do próximo; o card ocupa 1/1,1 da largura, daí os ~9,1% à direita).
       Só aparece a seta para onde dá para ir; a de avançar "chama" de leve algumas vezes. */
    @media (max-width: 768px) {
      display: flex;
      top: calc(50% - 16px);
      left: -17px;
      right: calc(9.1% - 17px);
      width: auto;
      padding: 0;
      transform: translateY(-50%);
      pointer-events: none;

      & .controls__prev,
      & .controls__next {
        /* zera o deslocamento das setas do PC */
        position: static;
        width: 34px;
        height: 34px;
        border: 1px solid rgba(25, 26, 26, 0.08);
        background-color: rgba(255, 255, 255, 0.94);
        color: #191A1A;
        box-shadow: 0 1px 6px rgba(25, 26, 26, 0.12);
        pointer-events: auto;
        -webkit-tap-highlight-color: transparent;
        transition: transform 0.15s ease, opacity 0.25s ease, visibility 0.25s;

        & > svg {
          width: 18px;
          height: 18px;
          transition: transform 0.2s ease;
        }

        &:active { transform: scale(0.9); }
        &:focus-visible { outline: 2px solid #191A1A; outline-offset: 2px; }

        /* sem para onde ir: some */
        &.is-off { opacity: 0; visibility: hidden; pointer-events: none; }
      }

      & .controls__prev:active > svg { transform: translateX(-2px); }
      & .controls__next:active > svg { transform: translateX(2px); }

      & .controls__next:not(.is-off) > svg { animation: rotasChama 2.2s ease-in-out 1.5s 3; }

      @media (prefers-reduced-motion: reduce) {
        & .controls__next > svg { animation: none !important; }
        & .controls__prev, & .controls__next, & .controls__prev > svg, & .controls__next > svg { transition: none; }
      }
    }

    @keyframes rotasChama {
      0%, 60%, 100% { transform: translateX(0); }
      75% { transform: translateX(3px); }
      90% { transform: translateX(0); }
    }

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

  & .swiper {
    width: 100%;

    /* cards da mesma altura */
    & .swiper-wrapper { align-items: stretch; }

    /* Card estático, no mesmo padrão dos cards da Biblioteca: logo solto, nome da empresa,
       frase e botão preto compacto (mesmo padrão do "Loja online" do cabeçalho). */
    & .swiper-slide {
      height: auto;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 18px;
      padding: 28px;
      border: 1px solid var(--color-border);
      border-radius: 16px;
      background-color: var(--color-bg);
      /* o card inteiro leva ao destino (o botão continua sendo o caminho pelo teclado) */
      cursor: pointer;

      @media (max-width: 768px) {
        padding: 24px;
        gap: 16px;
      }

      & .card__logo {
        display: flex;
        align-items: center;
        height: 40px;
        margin: 0;

        & > img {
          width: auto;
          height: 36px;
          max-width: 160px;
          object-fit: contain;
          object-position: left center;
        }
      }

      & .card__container {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 6px;
        flex: 1;
        width: 100%;
      }

      & .card__marca {
        font-family: var(--font-body);
        font-size: 13px;
        line-height: 1.4;
        color: var(--color-muted);
      }

      & .card__text {
        font-family: var(--font-display);
        font-size: 20px;
        line-height: 1.3;
        font-weight: 500;
        letter-spacing: -0.4px;
        color: var(--color-dark);
      }

      & .card__descricao {
        font-family: var(--font-body);
        font-size: 15px;
        line-height: 1.5;
        color: var(--color-muted);
      }

      /* Botão em pílula preenchido no vermelho #D21217 (hover mais escuro #A91918), com seta (pedido para estes 3 cards; fica fora do
         padrão "perfil de aço" do globals.css de propósito — por isso a classe não é card__acao). */
      & .rota__acao {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        height: 48px;
        margin-top: 4px;
        padding: 0 22px 0 24px;
        border: 1.5px solid #D21217;
        border-radius: 999px;
        background: #D21217;
        color: #FFFFFF;
        box-shadow: 0 6px 16px rgba(210, 18, 23, 0.25);
        font-family: var(--font-display);
        font-size: 16px;
        font-weight: 600;
        letter-spacing: -0.2px;
        line-height: 1;
        text-transform: none;
        cursor: pointer;
        transition: background-color 160ms ease, border-color 160ms ease;

        & > svg {
          width: 18px;
          height: 18px;
          flex-shrink: 0;
          transition: transform 160ms ease;
        }

        &:hover {
          background: #A91918;
          border-color: #A91918;

          & > svg { transform: translateX(3px); }
        }

        &:focus-visible {
          outline: 2px solid #D21217;
          outline-offset: 3px;
        }

        /* card mais estreito no celular (espiada maior): botão um pouco mais justo para o texto caber numa linha */
        @media (max-width: 768px) {
          gap: 8px;
          padding: 0 18px;
        }

        @media (prefers-reduced-motion: reduce) {
          transition: none;
          & > svg { transition: none; }
        }
      }
    }
  }
`

export default function RoutesSection() {
  const { t, rota } = useIdioma();
  const sectionMotion = useSectionMotion();

  const swiperRef = useRef<SwiperClass | null>(null);
  // setas do celular: somem no começo/fim. Muda só a classe direto no DOM (sem estado do React), para a
  // troca automática dos cards (a cada 3 s) não re-renderizar a seção inteira durante a rolagem.
  const setaPrevRef = useRef<HTMLDivElement | null>(null);
  const setaNextRef = useRef<HTMLDivElement | null>(null);
  const atualizarSetas = (sw: SwiperClass) => {
    const marcar = (el: HTMLDivElement | null, off: boolean) => {
      if (!el || el.classList.contains("is-off") === off) return;
      el.classList.toggle("is-off", off);
      el.tabIndex = off ? -1 : 0;
      el.setAttribute("aria-disabled", String(off));
    };
    marcar(setaPrevRef.current, sw.isBeginning);
    marcar(setaNextRef.current, sw.isEnd);
  };
  const franchiseModalRef = useRef<HTMLDialogElement | null>(null);

  const openFranchiseModal = useCallback(() => {
    franchiseModalRef.current?.showModal();
  }, []);

  const closeFranchiseModal = useCallback(() => {
    franchiseModalRef.current?.close();
  }, []);

  // loja online primeiro; descrições tiradas de textos já publicados no site
  const cards = [
    {
      image: '/icon-fast-sistemas-construtivos.svg',
      alt: 'Fast Sistemas Construtivos',
      text: 'Tudo para sua obra a um clique',
      descricao: 'Monte seu carrinho online e finalize o pedido direto no WhatsApp com nossos consultores.',
      textButton: 'Comprar na loja online',
      link: 'https://shop.fastsistemasconstrutivos.com.br',
    },
    {
      image: '/logo-fast-homes.webp',
      alt: 'Fast Homes',
      text: 'Seu lar com tecnologia e sofisticação',
      descricao: 'Casas e chalés pré-fabricados em steel frame.',
      textButton: 'Conhecer a Fast Homes',
      link: 'https://fasthomes.com.br',
    },
    {
      image: '/icon-hands-to-work.webp',
      alt: 'Franquias Fast',
      text: 'Invista no futuro da construção',
      descricao: 'Fast Loja para vender material ou Steel Conecta para executar projetos.',
      textButton: 'Quero ser franqueado',
      link: '/virar-franqueado-fast',
    },
  ]

  // Card do ecossistema: site de outra empresa abre com a atribuição original (UTMs + click IDs)
  // e gera cta_click; página interna navega normalmente.
  const abrirCard = (card: { link: string; alt: string; textButton: string }) => {
    const destino = rota(card.link);
    if (/^https?:\/\//.test(destino)) {
      openWithUtm(destino, '_self', undefined, { id: `home_rotas_${card.alt.replace(/\s+/g, '_').toLowerCase()}`, local: 'home_rotas', label: card.textButton });
    } else {
      window.location.href = destino;
    }
  };

  return <RoutesContainer aria-label={t("Rotas do ecossistema Fast")} {...sectionMotion}>
    <div className="bg" aria-hidden="true"></div>

    <FranchiseModal
      ref={franchiseModalRef}
      aria-label={t("Escolha o modelo de franquia")}
      onClick={(e) => {
        if (e.target === franchiseModalRef.current) closeFranchiseModal();
      }}
    >
      <div className="modal__content">
        <button
          className="close"
          type="button"
          aria-label={t("Fechar modal")}
          onClick={closeFranchiseModal}
        >
          <XIcon aria-hidden="true" />
        </button>

        <Text as="p" className="modal__title">
          {t("Qual modelo de Franquia funciona melhor pra você?")}
        </Text>

        <div className="modal__options">
          <Button
            type="button"
            id="button_franquia_fast_loja"
            variant="outline"
            aria-label="Fast Loja"
            onClick={() => {
              closeFranchiseModal();
              openWithUtm(buildFranchiseUrl('https://franquias.fastsistemasconstrutivos.com.br'), '_blank', 'noopener,noreferrer', { id: 'button_franquia_fast_loja', local: 'home_franquia_modal', label: 'Franquia Fast Loja' });
            }}
          >
            {t("Vender material - Franquia Fast Loja")}
          </Button>
          <Button
            type="button"
            id="button_franquia_steel_conecta"
            variant="outline"
            aria-label="Steel Conecta"
            onClick={() => {
              closeFranchiseModal();
              openWithUtm(buildFranchiseUrl('https://www.steelconecta.com.br'), '_blank', 'noopener,noreferrer', { id: 'button_franquia_steel_conecta', local: 'home_franquia_modal', label: 'Franquia Steel Conecta' });
            }}
          >
            {t("Execução de projetos - Franquia Steel Conecta")}
          </Button>
        </div>
      </div> 
    </FranchiseModal>

    <div className="rotas__cabecalho">
      <Text as="span" className="rotulo">{t("Grupo Fast")}</Text>
      <Text as="h2" className="rotas__titulo">{t("Por onde você quer começar?")}</Text>
    </div>

    <div className="rotas__carrossel">
    <div className="controls" aria-label={t("Controles do carrossel")}>
        <div
          ref={setaPrevRef}
          className="controls__prev is-off"
          role="button"
          tabIndex={-1}
          aria-disabled={true}
          aria-label={t("Opção anterior")}
          onClick={() => swiperRef.current?.slidePrev()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") swiperRef.current?.slidePrev();
          }}
        >
          <CaretLeftIcon aria-hidden="true" weight="bold" />
        </div>
        <div
          ref={setaNextRef}
          className="controls__next"
          role="button"
          tabIndex={0}
          aria-disabled={false}
          aria-label={t("Próxima opção")}
          onClick={() => swiperRef.current?.slideNext()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") swiperRef.current?.slideNext();
          }}
        >
          <CaretRightIcon aria-hidden="true" weight="bold" />
        </div>
      </div>
    <Swiper
      modules={[Autoplay, A11y]}
      autoplay={{ delay: 3000, pauseOnMouseEnter: true, disableOnInteraction: true }}
      spaceBetween={8}
      slidesPerView={3}
      a11y={{
        enabled: true,
        prevSlideMessage: t('Opção anterior'),
        nextSlideMessage: t('Próxima opção'),
        containerRoleDescriptionMessage: t('Carrossel de opções do ecossistema'),
      }}
      watchSlidesProgress={true}
      onSlideChange={(swiper) => atualizarSetas(swiper)}
      onBreakpoint={(swiper) => atualizarSetas(swiper)}
      onSwiper={(swiper) => {
        swiperRef.current = swiper;
        atualizarSetas(swiper);
        // Pausa autoplay quando qualquer elemento dentro recebe foco
        swiper.el.addEventListener('focusin', () => {
          swiper.autoplay?.stop();
        });
      }}
      breakpoints={{
        // espiada maior do próximo card (~45px visíveis num celular de 375px) para mostrar que dá para arrastar
        0: {
          slidesPerView: 1.1,
          spaceBetween: 8,
        },
        768: {
          slidesPerView: 2.05,
          spaceBetween: 8,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 8,
        },
      }}
    >
      {
        cards.map((card, index) => (
          <SwiperSlide
            key={index}
            role="article"
            aria-label={t(card.alt)}
            onClick={(e) => {
              // clique no botão já é tratado por ele (evita abrir duas vezes e contar dois cliques)
              if ((e.target as HTMLElement).closest('button')) return;
              abrirCard(card);
            }}
          >
            <figure className="card__logo">
              <img 
                src={card.image} 
                alt={`${t("Logo")} ${t(card.alt)}`} 
                title={t(card.alt)}
                loading="lazy" 
                decoding="async"
              />
            </figure>
            <div className="card__container">
              <span className="card__marca">{t(card.alt)}</span>
              <Text as="p" className="card__text">
                {t(card.text)}
              </Text>
              <p className="card__descricao">{t(card.descricao)}</p>
            </div>
            {/* botão nativo: Enter e Espaço já acionam o clique (antes disparava duas vezes) */}
            <button
              type="button"
              id={`button_${card.alt.replace(/\s+/g, '-').toLowerCase()}`}
              className="rota__acao"
              aria-label={`${t(card.textButton)} - ${t(card.alt)}`}
              onClick={() => abrirCard(card)}
            >
              {t(card.textButton)}
              <ArrowRightIcon aria-hidden="true" weight="bold" />
            </button>
          </SwiperSlide>
        ))
      }
      <PontosSwiper />
    </Swiper>
    </div>
  </RoutesContainer>
}
