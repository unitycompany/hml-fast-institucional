"use client";
import Text from "@/components/ui/Text";
import PublicImage from "@/components/ui/PublicImage";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { SOBRE_ES } from "../es";

/* Foto com um canto chanfrado (como os botões) e um painel branco por cima da base com Missão e Visão;
   os Valores vêm embaixo, separados por uma linha fina.
   A foto tem 1672px de largura: fica na largura do conteúdo, sem esticar de ponta a ponta. */
const MvvContainer = styled.section`
    width: 100%;
    padding: 32px 0 48px;

    @media (max-width: 768px) {
        padding: 0;
    }

    & .mvv__foto {
        display: block;
        width: 100%;
        height: clamp(360px, 36vw, 560px);
        object-fit: cover;
        object-position: 50% 45%;
        clip-path: polygon(0 0, calc(100% - 48px) 0, 100% 48px, 100% 100%, 0 100%);

        @media (max-width: 768px) {
            height: auto;
            aspect-ratio: 16 / 9;
            clip-path: polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 0 100%);
        }
    }

    & .mvv__painel {
        position: relative;
        width: 86%;
        /* 2px para a esquerda: cobre o fio da foto que sobrava na borda */
        margin: -112px 0 0 -2px;
        padding: 48px 64px 0 2px;
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 56px;
        background: var(--color-bg, #FFFFFF);
        clip-path: polygon(0 0, calc(100% - 36px) 0, 100% 36px, 100% 100%, 0 100%);

        @media (max-width: 768px) {
            width: 90%;
            margin-top: -32px;
            padding: 16px 20px 0 2px;
            grid-template-columns: 1fr;
            gap: 16px;
            clip-path: polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 0 100%);
        }
    }

    & .mvv__titulo {
        margin: 0;
        font-family: var(--font-body);
        font-size: clamp(24px, 2.4vw, 34px);
        line-height: 1.3;
        font-weight: 700;
        letter-spacing: -0.6px;
        color: var(--color-dark);

        @media (max-width: 768px) {
            font-size: 20px;
        }
    }

    & .mvv__frase {
        margin: 14px 0 0;
        max-width: 34em;
        font-size: 18px;
        line-height: 1.5;
        color: var(--color-muted);

        @media (max-width: 768px) {
            margin-top: 4px;
            font-size: 15px;
            line-height: 1.45;
        }
    }

    & .mvv__valores {
        margin-top: 48px;
        border-top: 1px solid var(--color-border);
        padding-top: 36px;

        @media (max-width: 768px) {
            margin-top: 20px;
            padding-top: 16px;
        }
    }

    & .mvv__lista {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 48px;
        margin-top: 24px;

        @media (max-width: 768px) {
            grid-template-columns: 1fr;
            gap: 0;
            margin-top: 2px;
        }
    }

    & .mvv__valor {
        @media (max-width: 768px) {
            padding: 10px 0;
            & + .mvv__valor { border-top: 1px solid var(--color-border); }
        }
    }

    & .mvv__valor-titulo {
        margin: 0;
        font-family: var(--font-body);
        font-size: 20px;
        line-height: 1.25;
        font-weight: 700;
        color: var(--color-dark);

        @media (max-width: 768px) {
            font-size: 16px;
        }
    }

    & .mvv__valor-itens {
        list-style: none;
        margin: 10px 0 0;
        padding: 0;
        font-size: 16px;
        line-height: 1.7;
        color: var(--color-muted);

        /* no celular, os três numa linha só, para a lista não ficar comprida */
        @media (max-width: 768px) {
            display: flex;
            flex-wrap: wrap;
            column-gap: 14px;
            margin-top: 2px;
            font-size: 14px;
            line-height: 1.5;
        }
    }
`

export default function MvvSection() {
    const { t } = useIdioma(SOBRE_ES);
    const valores = [
        { titulo: t("Performance"), itens: t("Resultado | Velocidade | Disciplina") },
        { titulo: t("Força Interna"), itens: t("Determinação | Resiliência | Desenvolvimento") },
        { titulo: t("Cultura de Rede"), itens: t("Colaboração | Comunicação | Reconhecimento") },
    ];

    return <MvvContainer aria-label={t("Missão, Visão e Valores")}>
        <picture>
            <source media="(max-width: 768px)" srcSet="/sobre/missao-visao-valores-celular.webp" />
            {/* arquivo já otimizado: sem segunda compressão */}
            <PublicImage
                className="mvv__foto"
                src="/sobre/missao-visao-valores.webp"
                alt={t("Fachada de casa moderna com forro de madeira e janelas de vidro")}
                width={1672}
                height={941}
                unoptimized
            />
        </picture>
        <div className="mvv__painel">
            <div>
                <Text as="h2" className="mvv__titulo">{t("Missão")}</Text>
                <Text as="p" className="mvv__frase">
                    {t("Transformar a construção civil leve brasileira, em uma indústria confiável, produtiva e sustentável.")}
                </Text>
            </div>
            <div>
                <Text as="h2" className="mvv__titulo">{t("Visão")}</Text>
                <Text as="p" className="mvv__frase">
                    {t("Ser reconhecida em todo o Brasil como referência de confiança, eficiência e inovação na construção leve e sustentável.")}
                </Text>
            </div>
        </div>
        <div className="mvv__valores">
            <Text as="h2" className="mvv__titulo">{t("Valores")}</Text>
            <div className="mvv__lista">
                {valores.map((valor) => (
                    <div className="mvv__valor" key={valor.titulo}>
                        <Text as="h3" className="mvv__valor-titulo">{valor.titulo}</Text>
                        <ul className="mvv__valor-itens">
                            {valor.itens.split(" | ").map((item) => <li key={item}>{item}</li>)}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    </MvvContainer>
}
