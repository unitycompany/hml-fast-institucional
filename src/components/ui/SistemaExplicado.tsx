"use client";

import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { SISTEMAS_ES, SISTEMAS_EXPLICADOS } from "@/app/_seo/sistemasExplicados";

const Secao = styled.section`
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 80px 24px;
    color: var(--color-fg, #4A4F55);

    @media (max-width: 768px) {
        padding: 56px 16px;
    }

    & h2,
    & h3 {
        font-family: var(--font-display);
        font-weight: 500;
        color: var(--color-dark);
    }

    & .se__rotulo {
        font-family: var(--font-body);
        font-size: 13px;
        font-weight: 600;
        letter-spacing: 1.2px;
        text-transform: uppercase;
        color: var(--color-muted);
        margin-bottom: 12px;
    }

    & .se__intro {
        display: grid;
        grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
        gap: 48px;
        align-items: start;

        @media (max-width: 900px) {
            grid-template-columns: 1fr;
            gap: 20px;
        }

        & h2 {
            font-size: 40px;
            letter-spacing: -1px;
            line-height: 1.1;

            &::after {
                content: "";
                display: block;
                width: 32px;
                height: 3px;
                margin-top: 16px;
                background: var(--color-brand, #C71920);
            }

            @media (max-width: 768px) {
                font-size: 28px;
            }
        }

        & p {
            font-family: var(--font-body);
            font-size: 17px;
            line-height: 1.7;

            & + p {
                margin-top: 16px;
            }

            @media (max-width: 768px) {
                font-size: 16px;
            }
        }
    }

    & .se__bloco {
        margin-top: 72px;

        @media (max-width: 768px) {
            margin-top: 48px;
        }

        & > h3 {
            font-size: 26px;
            letter-spacing: -0.5px;
            margin-bottom: 24px;

            @media (max-width: 768px) {
                font-size: 22px;
            }
        }
    }

    & .se__grupos {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        border-top: 2px solid var(--color-dark);

        @media (max-width: 1024px) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        @media (max-width: 600px) {
            grid-template-columns: 1fr;
        }
    }

    & .se__grupo {
        padding: 24px 24px 28px 0;
        border-bottom: 1px solid var(--color-border, #E2E5E9);

        @media (min-width: 1025px) {
            & + .se__grupo {
                padding-left: 24px;
                border-left: 1px solid var(--color-border, #E2E5E9);
            }
        }

        @media (max-width: 1024px) and (min-width: 601px) {
            &:nth-of-type(even) {
                padding-left: 24px;
                border-left: 1px solid var(--color-border, #E2E5E9);
            }
        }

        & h4 {
            font-family: var(--font-body);
            font-size: 13px;
            font-weight: 600;
            letter-spacing: 1.2px;
            text-transform: uppercase;
            color: var(--color-dark);
            margin-bottom: 16px;
        }

        & dl {
            display: flex;
            flex-direction: column;
            gap: 16px;
        }

        & dt {
            font-family: var(--font-display);
            font-size: 17px;
            font-weight: 500;
            color: var(--color-dark);
            margin-bottom: 4px;
        }

        & dd {
            font-family: var(--font-body);
            font-size: 15px;
            line-height: 1.55;
        }
    }

    & .se__passos {
        list-style: none;
        counter-reset: passo;
        display: grid;
        grid-template-columns: repeat(5, minmax(0, 1fr));
        gap: 16px;

        @media (max-width: 1024px) {
            grid-template-columns: 1fr;
            gap: 0;
        }

        & li {
            counter-increment: passo;
            position: relative;
            padding: 20px;
            background: var(--color-gray-surface, #F4F5F6);
            font-family: var(--font-body);
            font-size: 15px;
            line-height: 1.55;

            &::before {
                content: counter(passo, decimal-leading-zero);
                display: block;
                font-family: var(--font-display);
                font-size: 28px;
                font-weight: 500;
                color: var(--color-dark);
                margin-bottom: 8px;
            }

            @media (max-width: 1024px) {
                display: grid;
                grid-template-columns: 48px 1fr;
                align-items: baseline;
                background: none;
                padding: 16px 0;
                border-bottom: 1px solid var(--color-border, #E2E5E9);

                &::before {
                    font-size: 22px;
                    margin: 0;
                }
            }
        }
    }

    & .se__aplicacoes {
        list-style: none;
        display: flex;
        flex-wrap: wrap;
        gap: 8px;

        & li {
            padding: 10px 16px;
            border: 1px solid var(--color-border, #D5D9DE);
            font-family: var(--font-body);
            font-size: 15px;
            color: var(--color-dark);
        }
    }
`;

/* "Conheça o sistema": o que é, do que é composto, como é montado e onde usar.
   Conteúdo em src/app/_seo/sistemasExplicados.ts; em /es os textos saem do dicionário SISTEMAS_ES. */
export default function SistemaExplicado({ rota }: { rota: string }) {
    const { t } = useIdioma(SISTEMAS_ES);
    const s = SISTEMAS_EXPLICADOS[rota];
    if (!s) return null;
    const id = `sistema-${rota.replace(/\W+/g, "-").replace(/^-|-$/g, "")}`;

    return (
        <Secao aria-labelledby={id}>
            <div className="se__intro">
                <div>
                    <p className="se__rotulo">{t(s.rotulo[0])}</p>
                    <h2 id={id}>{t(s.titulo[0])}</h2>
                </div>
                <div>
                    {s.paragrafos.map(([pt]) => (
                        <p key={pt}>{t(pt)}</p>
                    ))}
                </div>
            </div>

            {s.composicao && (
                <div className="se__bloco">
                    <h3>{t(s.composicao.titulo[0])}</h3>
                    <div className="se__grupos">
                        {s.composicao.grupos.map((g) => (
                            <div className="se__grupo" key={g.titulo[0]}>
                                <h4>{t(g.titulo[0])}</h4>
                                <dl>
                                    {g.itens.map((i) => (
                                        <div key={i.nome[0]}>
                                            <dt>{t(i.nome[0])}</dt>
                                            <dd>{t(i.texto[0])}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {s.montagem && (
                <div className="se__bloco">
                    <h3>{t(s.montagem.titulo[0])}</h3>
                    <ol className="se__passos">
                        {s.montagem.passos.map(([pt]) => (
                            <li key={pt}>{t(pt)}</li>
                        ))}
                    </ol>
                </div>
            )}

            {s.aplicacoes && (
                <div className="se__bloco">
                    <h3>{t(s.aplicacoes.titulo[0])}</h3>
                    <ul className="se__aplicacoes">
                        {s.aplicacoes.itens.map(([pt]) => (
                            <li key={pt}>{t(pt)}</li>
                        ))}
                    </ul>
                </div>
            )}
        </Secao>
    );
}
