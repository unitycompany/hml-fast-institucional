"use client";

import styled from "@emotion/styled";
import { usePathname } from "next/navigation";
import { useIdioma } from "@/i18n/useIdioma";
import { idiomaDoCaminho } from "@/i18n/idioma";
import { PERGUNTAS_ES, PERGUNTAS_FREQUENTES } from "@/app/_seo/perguntasFrequentes";

const Secao = styled.section`
    width: 100%;
    max-width: 1100px;
    margin: 0 auto;
    padding: 72px 24px;

    @media (max-width: 768px) {
        padding: 48px 16px;
    }

    & > h2 {
        font-family: var(--font-display);
        font-size: 32px;
        font-weight: 500;
        letter-spacing: -0.8px;
        color: var(--color-dark);
        margin-bottom: 8px;

        &::after {
            content: "";
            display: block;
            width: 32px;
            height: 3px;
            margin-top: 12px;
            background: var(--color-brand, #C71920);
        }

        @media (max-width: 768px) {
            font-size: 24px;
        }
    }

    & .faq__lista {
        display: flex;
        flex-direction: column;
        margin-top: 24px;
        border-top: 1px solid var(--color-border, #E2E5E9);
    }

    & details {
        border-bottom: 1px solid var(--color-border, #E2E5E9);
    }

    & summary {
        list-style: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding: 20px 4px;
        font-family: var(--font-display);
        font-size: 18px;
        font-weight: 500;
        letter-spacing: -0.3px;
        color: var(--color-dark);

        &::-webkit-details-marker { display: none; }

        &::after {
            content: "+";
            flex-shrink: 0;
            width: 28px;
            height: 28px;
            display: grid;
            place-items: center;
            font-size: 20px;
            line-height: 1;
            color: var(--color-dark);
            border: 1.5px solid currentColor;
            transition: transform 200ms ease;
        }

        &:hover { color: var(--btn-grafite, #2E3338); }
        &:focus-visible { outline: 2px solid var(--btn-grafite, #2E3338); outline-offset: 2px; }

        @media (max-width: 768px) {
            font-size: 16px;
            padding: 16px 2px;
        }
    }

    & details[open] > summary::after {
        content: "−";
    }

    & details > p {
        padding: 0 4px 20px;
        max-width: 820px;
        font-family: var(--font-body);
        font-size: 16px;
        line-height: 1.6;
        color: var(--color-fg, #4A4F55);
    }
`;

/* Perguntas frequentes da página atual, com JSON-LD FAQPage para Google e IAs.
   A rota vem do endereço; em /es os textos saem do dicionário PERGUNTAS_ES. */
export default function PerguntasFrequentes({ rota }: { rota: string }) {
    const { t } = useIdioma(PERGUNTAS_ES);
    const idioma = idiomaDoCaminho(usePathname());
    const itens = PERGUNTAS_FREQUENTES[rota];
    if (!itens?.length) return null;

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        inLanguage: idioma === "es" ? "es" : "pt-BR",
        mainEntity: itens.map((i) => ({
            "@type": "Question",
            name: t(i.pergunta),
            acceptedAnswer: { "@type": "Answer", text: t(i.resposta) },
        })),
    };

    return (
        <Secao aria-labelledby="perguntas-frequentes">
            <script
                type="application/ld+json"
                // eslint-disable-next-line react/no-danger
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <h2 id="perguntas-frequentes">{t("Perguntas frequentes")}</h2>
            <div className="faq__lista">
                {itens.map((i) => (
                    <details key={i.pergunta}>
                        <summary>{t(i.pergunta)}</summary>
                        <p>{t(i.resposta)}</p>
                    </details>
                ))}
            </div>
        </Secao>
    );
}
