"use client";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { SOBRE_ES } from "../es";

const MvvContainer = styled.section`
    width: 100%;
    display: flex;
    align-items: stretch;
    justify-content: center;
    gap: 16px;
    padding: 24px 0 48px 0;

    @media (max-width: 768px) {
        flex-direction: column;
        gap: 12px;
        padding: 24px 0;
    }

    & .mvv__card {
        flex: 1;
        background-color: var(--color-gray-surface, #F4F5F7);
        border: 1px solid var(--color-border);
        border-radius: 20px;
        padding: 36px 32px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 32px;

        @media (max-width: 768px) {
            padding: 28px 24px;
            gap: 28px;
            border-radius: 16px;
        }

        &-block {
            display: flex;
            flex-direction: column;
            gap: 12px;

            &-title {
                font-size: 22px;
                line-height: 100%;
                font-weight: 700;
                letter-spacing: 0.5px;
                text-transform: uppercase;
                color: var(--color-dark);
                font-family: var(--font-display);

                /* acento vermelho pontual (cor da marca) */
                &::before {
                    content: "";
                    display: block;
                    width: 32px;
                    height: 3px;
                    margin-bottom: 14px;
                    background: #C71920;
                }

                @media (max-width: 768px) {
                    font-size: 20px;
                }
            }

            &-description {
                font-size: 16px;
                line-height: 140%;
                font-weight: 400;
                letter-spacing: -0.2px;
                color: var(--color-muted);
                font-family: var(--font-display);

                @media (max-width: 768px) {
                    font-size: 15px;
                }
            }
        }

        &-value {
            display: flex;
            flex-direction: column;
            gap: 8px;

            &-title {
                font-size: 17px;
                line-height: 100%;
                font-weight: 700;
                letter-spacing: 0.2px;
                text-transform: uppercase;
                color: var(--color-dark);
                font-family: var(--font-display);

                @media (max-width: 768px) {
                    font-size: 16px;
                }
            }

            &-items {
                font-size: 15px;
                line-height: 100%;
                font-weight: 400;
                letter-spacing: -0.2px;
                color: var(--color-muted);
                font-family: var(--font-display);

                @media (max-width: 768px) {
                    font-size: 14px;
                }
            }
        }
    }

    & .mvv__card--valores {
        gap: 28px;

        @media (max-width: 768px) {
            gap: 24px;
        }
    }
`

export default function MvvSection() {
  const { t } = useIdioma(SOBRE_ES);
    return <MvvContainer aria-label={t("Missão, Visão e Valores")}>
        <div className="mvv__card">
            <div className="mvv__card-block">
                <Text as="h3" className="mvv__card-block-title">{t("Missão")}</Text>
                <Text as="p" className="mvv__card-block-description">
                    {t("Transformar a construção civil leve brasileira, em uma indústria confiável, produtiva e sustentável.")}
                </Text>
            </div>
            <div className="mvv__card-block">
                <Text as="h3" className="mvv__card-block-title">{t("Visão")}</Text>
                <Text as="p" className="mvv__card-block-description">
                    {t("Ser reconhecida em todo o Brasil como referência de confiança, eficiência e inovação na construção leve e sustentável.")}
                </Text>
            </div>
        </div>
        <div className="mvv__card mvv__card--valores">
            <Text as="h3" className="mvv__card-block-title">{t("Valores")}</Text>
            <div className="mvv__card-value">
                <Text as="h4" className="mvv__card-value-title">{t("Performance")}</Text>
                <Text as="p" className="mvv__card-value-items">{t("Resultado | Velocidade | Disciplina")}</Text>
            </div>
            <div className="mvv__card-value">
                <Text as="h4" className="mvv__card-value-title">{t("Força Interna")}</Text>
                <Text as="p" className="mvv__card-value-items">{t("Determinação | Resiliência | Desenvolvimento")}</Text>
            </div>
            <div className="mvv__card-value">
                <Text as="h4" className="mvv__card-value-title">{t("Cultura de Rede")}</Text>
                <Text as="p" className="mvv__card-value-items">{t("Colaboração | Comunicação | Reconhecimento")}</Text>
            </div>
        </div>
    </MvvContainer>
}