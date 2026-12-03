"use client";

/* Biblioteca Fast — página criada para o menu; o conteúdo (materiais técnicos) será adicionado.
   Enquanto estiver em preparação: noindex no layout.tsx e fora do sitemap.
   Quando o conteúdo entrar: tirar o `robots` do layout (PT e ES) e incluir "/biblioteca" em src/app/sitemap.ts. */

import styled from "@emotion/styled";
import Link from "next/link";
import { BooksIcon } from "@phosphor-icons/react/dist/ssr";
import { useIdioma } from "@/i18n/useIdioma";
import { trackCta } from "@/utils/cta";
import { BIBLIOTECA_ES } from "./es";

const Pagina = styled.main`
    width: 100%;
    padding: 72px 0 96px;
    display: flex;
    flex-direction: column;
    align-items: center;

    @media (max-width: 768px) {
        padding: 32px 0 80px;
    }

    & .cartao {
        width: 100%;
        max-width: 760px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 18px;
        padding: 56px 40px;
        text-align: center;
        border: 1px solid var(--color-border);
        border-radius: 20px;
        background: var(--color-gray-surface, #F4F5F7);

        @media (max-width: 768px) {
            padding: 36px 22px;
            gap: 14px;
        }
    }

    & .icone {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 56px;
        height: 56px;
        border-radius: 14px;
        background: #fff;
        border: 1px solid var(--color-border);
        color: var(--btn-grafite, #2E3338);

        & svg { width: 28px; height: 28px; }
    }

    & .eyebrow {
        font-family: var(--font-body);
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 1.5px;
        text-transform: uppercase;
        color: var(--color-muted);
    }

    & h1 {
        font-family: var(--font-display);
        font-size: clamp(28px, 4vw, 40px);
        font-weight: 500;
        line-height: 1.15;
        letter-spacing: -1px;
        color: var(--color-dark);
    }

    & .texto {
        max-width: 560px;
        font-family: var(--font-body);
        font-size: 16px;
        line-height: 1.6;
        color: var(--color-muted);
    }

    & .selo {
        padding: 4px 12px;
        border-radius: 99px;
        background: #fff;
        border: 1px solid var(--color-border);
        font-family: var(--font-body);
        font-size: 12px;
        font-weight: 600;
        color: var(--color-dark);
    }

    & .acoes {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 12px;
        margin-top: 8px;

        @media (max-width: 480px) {
            flex-direction: column;
            width: 100%;
        }
    }

    /* estilo dos botões vem do padrão "perfil de aço" (globals.css, classe .botao) */
    & .botao {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 46px;
        padding: 14px 26px;
    }
`;

export default function BibliotecaPage() {
    const { t, rota } = useIdioma(BIBLIOTECA_ES);
    const blog = rota("/blog");
    const contato = rota("/contato");

    return (
        <Pagina>
            <section className="cartao" aria-labelledby="biblioteca-titulo">
                <span className="icone" aria-hidden="true"><BooksIcon /></span>
                <span className="eyebrow">{t("Biblioteca Fast")}</span>
                <h1 id="biblioteca-titulo">{t("Materiais técnicos sobre construção a seco, em um só lugar.")}</h1>
                <span className="selo">{t("Em preparação")}</span>
                <p className="texto">
                    {t("Estamos preparando este espaço com os materiais técnicos da Fast sobre os sistemas construtivos a seco. Enquanto isso, confira os artigos do Blog ou fale com a nossa equipe.")}
                </p>
                <div className="acoes">
                    <Link
                        href={blog}
                        className="botao botao--primario"
                        data-cta="biblioteca_ver_blog"
                        onClick={() => trackCta("biblioteca_ver_blog", blog, "biblioteca", "Ver os artigos do Blog")}
                    >
                        {t("Ver os artigos do Blog")}
                    </Link>
                    <Link
                        href={contato}
                        className="botao"
                        data-cta="biblioteca_contato"
                        onClick={() => trackCta("biblioteca_contato", contato, "biblioteca", "Falar com a equipe")}
                    >
                        {t("Falar com a equipe")}
                    </Link>
                </div>
            </section>
        </Pagina>
    );
}
