"use client";

import styled from "@emotion/styled";
import Link from "next/link";
import { useIdioma } from "@/i18n/useIdioma";
import { usePathname } from "next/navigation";
import { getAllPosts, formatDateBR } from "@/app/(site)/blog/_data/posts";
import { artigoEmEspanhol, formatDateES } from "@/app/(site)/blog/_data/posts.es";
import { BLOG_ES } from "@/app/(site)/blog/es";
import { trackCta } from "@/utils/cta";
import CarrosselMobile from "@/components/ui/CarrosselMobile";

const Section = styled.section`
    width: 100%;
    padding: 48px 0;
    display: flex;
    flex-direction: column;
    gap: 24px;

    & .library-heading {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
    }

    & .library-eyebrow {
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 1.5px;
        color: var(--color-muted);
        text-transform: uppercase;
        margin-bottom: 10px;
    }

    & .library-title {
        font-family: var(--font-display);
        font-size: clamp(26px, 3vw, 38px);
        font-weight: 500;
        letter-spacing: -1px;
        line-height: 1.2;
        color: var(--color-fg);
    }

    & .library-description {
        font-size: 16px;
        line-height: 1.5;
        color: var(--color-muted);
        margin-top: 8px;
    }

    & .library-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 20px;
    }

    /* Card estático (sem efeito ao passar o mouse); a ação fica só no botão */
    & .library-card {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
        min-width: 0;
        padding: 28px;
        background: var(--color-bg);
        border: 1px solid var(--color-border);
        border-radius: 16px;
    }

    & .library-meta {
        font-size: 13px;
        line-height: 1.4;
        color: var(--color-muted);
    }

    & .library-article-title {
        font-size: 21px;
        line-height: 1.35;
        font-weight: 600;
        letter-spacing: -0.3px;
        color: var(--color-fg);
    }

    & .library-excerpt {
        color: var(--color-muted);
        font-size: 14px;
        line-height: 1.6;
        flex: 1;
    }

    /* "Ver todos os artigos" (topo do bloco) */
    & .library-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 44px;
        padding: 12px 22px;
        background: #FFFFFF;
        color: #050505;
        border: 1px solid #050505;
        border-radius: 999px;
        font-size: 15px;
        font-weight: 500;
        text-align: center;
        text-decoration: none;
        transition: background-color 180ms ease,
                    color 180ms ease;
    }

    & .library-button:hover {
        background: #050505;
        color: #FFFFFF;
        text-decoration: none;
    }

    & .library-button:focus-visible {
        outline: 2px solid #050505;
        outline-offset: 4px;
    }

    /* "Ler artigo": mesmo padrão do botão "Loja online" do cabeçalho (preto, compacto) */
    & .library-read {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 40px;
        margin-top: 8px;
        padding: 0 20px;
        border: 1px solid #050505;
        border-radius: 999px;
        background: #050505;
        color: #ffffff;
        font-size: 14px;
        font-weight: 500;
        line-height: 1;
        text-decoration: none;
        transition: background-color 160ms ease, border-color 160ms ease;

        &:hover {
            background: #2e2e2e;
            border-color: #2e2e2e;
        }

        &:focus-visible {
            outline: 2px solid #050505;
            outline-offset: 3px;
        }
    }

    @media (max-width: 1000px) {
        & .library-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }

    @media (max-width: 640px) {
        padding: 28px 0;

        & .library-grid {
            grid-template-columns: minmax(0, 1fr);
        }

        /* respiro lateral para as setas do carrossel não encostarem no texto */
        & .library-card {
            padding: 24px 30px;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        & .library-button,
        & .library-read {
            transition: none;
        }
    }
`;

const keywords: Record<string, string[]> = {
    steel: ["steel frame"],
    drywall: ["drywall"],
    ceilings: ["forro", "cielorraso"],
    acoustic: ["acustica", "isolamento acustico"]
};

function normalize(value: string) {
    return value.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

export default function LibraryHighlight({
    topic
}: {
    topic?: string;
}) {
    const { idioma, rota, t } = useIdioma(BLOG_ES);
    const pathname = usePathname() || "/";
    const es = idioma === "es";

    // Em /es os artigos aparecem traduzidos (_data/posts.es.ts); o filtro por tema usa o texto em português.
    const all = [...getAllPosts()].sort(
        (a, b) => Date.parse(b.publishedAt) -
                  Date.parse(a.publishedAt)
    );

    const terms = topic ? keywords[topic] : undefined;

    const posts = terms
        ? all.filter(post => {
            const text = normalize(
                post.title + " " + post.category
            );
            return terms.some(term => text.includes(term));
        }).slice(0, 3)
        : all.slice(0, 3);
    const visiveis = posts.map((p) => (es ? artigoEmEspanhol(p) : { ...p, traduzido: true }));

    const libraryUrl = rota("/blog");
    const sectionId = pathname.replace(/[^a-z0-9]+/gi, "_");

    return (
        <Section aria-label="Blog Fast">

            <div className="library-heading">
                <div>
                    <p className="library-eyebrow">
                        Blog Fast
                    </p>

                    <h2 className="library-title">
                        {topic
                            ? es ? "Artículos relacionados" : "Artigos relacionados"
                            : es ? "Conocimiento que transforma la construcción" :
                                   "Conhecimento que transforma a construção"}
                    </h2>

                    <p className="library-description">
                        {es
                            ? "Artículos e información técnica para tu próximo proyecto."
                            : "Artigos e informações técnicas para seu próximo projeto."}
                    </p>
                </div>

                <Link
                    className="library-button"
                    href={libraryUrl}
                    onClick={() => trackCta(
                        "biblioteca_destaque_" + sectionId,
                        libraryUrl,
                        "biblioteca",
                        "Ver todos os artigos"
                    )}
                >
                    {es ? "Ver todos los artículos" : "Ver todos os artigos"}
                </Link>
            </div>

            <CarrosselMobile className="library-grid">
                {visiveis.map(post => {
                    const href = rota("/blog/" + post.slug);
                    const lang = es && !post.traduzido ? "pt-BR" : undefined;

                    return (
                        <article
                            key={post.slug}
                            className="library-card"
                            lang={lang}
                        >
                            <p className="library-meta">
                                {es ? formatDateES(post.publishedAt) : formatDateBR(post.publishedAt)}
                                {" · "}
                                {post.readingTime} {t("de leitura")}
                            </p>

                            <h3 className="library-article-title">
                                {post.title}
                            </h3>

                            <p className="library-excerpt">
                                {post.excerpt}
                            </p>

                            <Link
                                href={href}
                                hrefLang={lang}
                                className="library-read"
                                aria-label={`${t("Ler artigo:")} ${post.title}`}
                                onClick={() => trackCta(
                                    "biblioteca_destaque_" + sectionId + "_" + post.slug,
                                    href,
                                    "biblioteca-artigos",
                                    post.title
                                )}
                            >
                                {t("Ler artigo")}
                            </Link>
                        </article>
                    );
                })}
            </CarrosselMobile>
        </Section>
    );
}
