"use client";
import Button from "@/components/ui/Button";
import PublicImage from "@/components/ui/PublicImage";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { openContactConversionPopup } from "@/components/forms/ContactConversionFormPopup";
import { useIdioma } from "@/i18n/useIdioma";
import { SOBRE_ES } from "../es";

const HeroContainer = styled.section`
    /* Banner de ponta a ponta da tela, colado no cabeçalho e sem cantos (como o da Home).
       O texto começa na margem do site (mesma linha das outras seções): recuo = sobra lateral (100vw - 100%) / 2. */
    width: 100vw;
    margin-inline: calc(50% - 50vw);
    margin-top: calc(var(--fast-top) - 16px);
    padding: 80px calc((100vw - 100%) / 2 + clamp(24px, 4vw, 64px)) 48px calc((100vw - 100%) / 2);
    isolation: isolate;
    min-height: 640px;
    display: flex;
    align-items: flex-end;
    justify-content: flex-start;
    position: relative;

    @media (max-width: 768px) {
        padding: 32px calc((100vw - 100%) / 2 + 16px);
        justify-content: flex-end;
        align-items: flex-end;
        min-height: 80vh;
    }

    &::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-image: url('/others/convencao-da-fast-sistemas-construtivos.webp');
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
        z-index: -1;

        @media (max-width: 768px) {
            background-image: url('/others/convencao-da-fast-sistemas-construtivos-vertical.webp');
        }
    }

    &::after {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(200deg, rgba(0, 0, 0, 0.00) 30%, #000 80%);
        z-index: 0;

        @media (max-width: 768px) {
            background: linear-gradient(200deg, rgba(0, 0, 0, 0.00) 0%, #000 90%);    
        }
    }

    & .hero__content {
        width: min(100%, 670px);
        display: flex;
        align-items: flex-start;
        justify-content: center;
        flex-direction: column;
        gap: 24px;
        position: relative;
        z-index: 2;

        @media (max-width: 768px) {
            width: 100%;    
            gap: 18px;
        }

        &-image {
            width: 200px;
            height: auto;
            object-fit: contain;

            @media (max-width: 768px) {
                width: 150px;
            }
        }

        &-title {
            font-size: 48px;
            line-height: 100%;
            font-weight: 500;
            letter-spacing: -1px;
            color: var(--color-on-photo);
            font-family: var(--font-display);

            @media (max-width: 768px) {
                font-size: 28px;
            }
        }

        &-description {
            font-size: 18px;
            line-height: 120%;
            font-weight: 400;
            letter-spacing: -0.5px;
            color: var(--color-on-photo);
            font-family: var(--font-display);

            @media (max-width: 768px) {
                font-size: 16px;
            }
        }

        &-div {
            display: flex;
            align-items: center;
            justify-content: flex-start;
            flex-wrap: wrap;
            gap: 12px;
            width: 100%;

            @media (max-width: 768px) {
                flex-direction: column;
                align-items: flex-start;
                gap: 24px;
            }

            &-button {
                --btn-color: var(--color-on-photo)!important;
                --btn-on: #050505!important;
            }

            &-persons {
                display: flex;
                justify-content: center;
                align-items: center;
                gap: 12px;

                @media (max-width: 768px) {
                    gap: 12px;
                }

                & ul {
                    display: flex;
                    align-items: center;
                    justify-content: flex-start;
                    position: relative;
                    width: calc(42px + 45px);

                    & li {
                        border: 2px solid var(--color-dark);
                        width: 42px;
                        height: 42px;
                        border-radius: 50%;
                        overflow: hidden;
                        position: absolute;

                        & img {
                            width: 100%;
                            height: 100%;
                            object-fit: cover;
                        }

                        &:nth-of-type(2) {
                            left: 15px;
                        }
                        &:nth-of-type(3) {
                            left: 30px;
                        }
                        &:nth-of-type(4) {
                            left: 45px;
                        }
                    }
                }

                &-texts{
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    justify-content: center;
                    gap: 0px;

                    & > span {
                        font-size: 16px;
                        font-weight: 500;
                        color: var(--color-on-photo);
                        letter-spacing: -0.5px;

                        @media (max-width: 768px) {
                            font-size: 14px;
                        }
                    }

                    & > span:last-of-type {
                        font-size: 14px;
                        font-weight: 300;
                        color: var(--color-muted-white);

                        @media (max-width: 768px) {
                            font-size: 12px;
                        }
                    }
                }
            }
        }
    }
`

export default function HeroSection() {
  const { t } = useIdioma(SOBRE_ES);
    return <HeroContainer aria-label={t("Banner principal sobre a Fast")} role="banner">
        <header className="hero__content">
            <PublicImage src="/logo-fast-sistemas-construtivos-2026-white.webp" alt={t("Logo Fast Sistemas Construtivos")} title="Fast Sistemas Construtivos" className="hero__content-image" />
            <Text as="h1" className="hero__content-title">
                {t("Um ecossistema completo para cada fase do seu projeto.")}
            </Text>
            <Text as="p" className="hero__content-description fast-lead">
                {t("Unimos fabricação, logística e inteligência para tornar a construção no Brasil mais leve.")}
            </Text>
            <div className="hero__content-div" role="group" aria-label={t("Ações e estatísticas")}>    
                <Button 
                    className="hero__content-div-button"
                    variant="contact"
                    aria-label={t("Entrar em contato com a Fast Sistemas Construtivos")}
                    onClick={() => openContactConversionPopup({ buttonId: "sobre_hero_contato", page: "/sobre", section: "hero", label: "Entrar em contato" })}
                >
                    {t("Entrar em contato")}
                </Button>
                <aside className="hero__content-div-persons" aria-label={t("Clientes satisfeitos")}>
                    <ul aria-label={t("Fotos de clientes")} role="list">
                        <li>
                            <PublicImage src="/others/cliente-fast-sistemas-construtivos-1.webp" alt={t("Foto de cliente satisfeito 1")} title="Cliente Fast" className="hero__content-div-persons-image" />
                        </li>
                        <li>
                            <PublicImage src="/others/cliente-fast-sistemas-construtivos-2.webp" alt={t("Foto de cliente satisfeito 2")} title="Cliente Fast" className="hero__content-div-persons-image" />
                        </li>
                        <li>
                            <PublicImage src="/others/cliente-fast-sistemas-construtivos-3.webp" alt={t("Foto de cliente satisfeito 3")} title="Cliente Fast" className="hero__content-div-persons-image" />
                        </li>
                        <li>
                            <PublicImage src="/others/cliente-fast-sistemas-construtivos-4.webp" alt={t("Foto de cliente satisfeito 4")} title="Cliente Fast" className="hero__content-div-persons-image" />
                        </li>
                    </ul>
                    <div className="hero__content-div-persons-texts">
                        <Text as="span">
                            {t("+ de 2 Milhões de clientes atendidos")}
                        </Text>
                        <Text as="span">
                            {t("Venha para a Fast você também!")}
                        </Text>
                    </div>

                </aside>
            </div>
        </header>
    </HeroContainer>
}