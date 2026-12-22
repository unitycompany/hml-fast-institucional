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
import PublicImage from "@/components/ui/PublicImage";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";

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

    /* Card com capa; o card inteiro leva ao artigo (o link do título cobre o card) */
    & .library-card {
        position: relative;
        display: flex;
        flex-direction: column;
        min-width: 0;
        height: 100%;
        background: var(--color-bg);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-card);
        overflow: hidden;
        transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease;
    }

    & .library-card:hover {
        transform: translateY(-3px);
        border-color: #BCBCBC;
        box-shadow: 0 10px 24px rgba(25, 26, 26, 0.08);
    }

    & .library-capa {
        position: relative;
        width: 100%;
        aspect-ratio: 16 / 9;
        background: #EAEAEA;
        overflow: hidden;

        & img { object-fit: cover; transition: transform 300ms ease; }
    }

    & .library-card:hover .library-capa img { transform: scale(1.03); }

    & .library-corpo {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
        flex: 1;
        padding: 22px 26px 24px;
    }

    /* link do título cobre o card todo */
    & .library-article-link::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 1;
    }

    & .library-read,
    & .library-ler {
        position: relative;
        z-index: 2;
    }

    /* "Ler artigo": botão vermelho largo com o símbolo Fast à esquerda, faixa diagonal mais clara
       à direita com a seta e canto superior direito chanfrado */
    & .library-ler {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        height: 48px;
        margin-top: 12px;
        padding: 0 18px;
        background:
            linear-gradient(115deg, transparent 0 64%, #A91918 64% 72%, #D21217 72%),
            #7D1715;
        color: #FFFFFF;
        font-family: var(--font-body);
        font-size: 14px;
        font-weight: 700;
        letter-spacing: 1px;
        text-transform: uppercase;
        text-decoration: none;
        clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%);
        transition: filter 180ms ease;

        &:hover { filter: brightness(1.12); }

        &:focus-visible {
            outline: 2px solid #191A1A;
            outline-offset: 3px;
        }
    }

    & .library-ler__simbolo {
        width: 20px;
        height: 20px;
        flex: none;
        filter: brightness(0) invert(1);
    }

    & .library-ler__texto { flex: 1; }

    & .library-ler__seta {
        width: 22px;
        height: 22px;
        flex: none;
        transition: transform 180ms ease;
    }


    & .library-simbolo {
        width: 22px;
        height: 22px;
        flex: none;
    }

    /* categoria numa linha; data e tempo de leitura na linha de baixo (não se embolam no celular) */
    & .library-meta {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 6px;
        margin: 0;
        font-size: 13px;
        line-height: 1.4;
        color: var(--color-muted);
    }

    & .library-categoria-linha {
        display: inline-flex;
        align-items: center;
        gap: 8px;
    }

    & .library-categoria {
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        /* categoria do artigo no vermelho dos rótulos de seção */
        color: #A91918;
    }

    /* "Ver todos os artigos": no topo no computador; no celular vai para baixo dos cards */
    & .library-ver-todos--baixo { display: none; }

    @media (max-width: 768px) {
        & .library-heading .library-button { display: none; }
        & .library-ver-todos--baixo { display: grid; margin-top: -8px; }

        /* pontinhos um pouco mais perto dos cards */
        & .carrossel-mobile + .carrossel-pontos.carrossel-pontos { margin-top: 14px; }

        /* "Ver todos os artigos" no celular: botão de contorno vermelho de largura total (padrão
           "perfil de aço": canto chanfrado, caixa alta), sem o símbolo; no toque preenche de vermelho */
        & .library-ver-todos--baixo .library-vt__simbolo { display: none; }
        & .library-ver-todos--baixo .library-vt {
            display: flex;
            justify-content: center;
            gap: 10px;
            width: 100%;
            min-height: 52px;
            box-sizing: border-box;
            padding: 0 20px;
            background: #FFFFFF;
            border: 1.5px solid #A91918;
            clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%);
            transition: background-color 180ms ease;
        }
        & .library-ver-todos--baixo .library-vt__texto.library-vt__texto {
            font-family: var(--font-body);
            font-size: 14px;
            font-weight: 700;
            letter-spacing: 1px;
            text-transform: uppercase;
            color: #A91918;
            transition: color 180ms ease;
        }
        & .library-ver-todos--baixo .library-vt__seta.library-vt__seta {
            width: auto;
            height: auto;
            background: none;
            color: #A91918;
            font-size: 18px;
            clip-path: none;
        }
        & .library-ver-todos--baixo .library-button:hover .library-vt { background: #A91918; }
        & .library-ver-todos--baixo .library-button:hover .library-vt__texto.library-vt__texto,
        & .library-ver-todos--baixo .library-button:hover .library-vt__seta.library-vt__seta { color: #FFFFFF; background: none; }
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

    /* "Ver todos os artigos" em destaque: símbolo Fast vermelho + texto forte
       + seta branca num quadrado vermelho chanfrado (a seta avança no hover) */
    & .library-vt {
        display: inline-flex;
        align-items: center;
        gap: 12px;
        text-align: left;
    }
    & .library-vt__simbolo {
        width: 32px;
        height: 32px;
        flex: none;
    }
    & .library-vt__texto {
        font-family: var(--font-display);
        font-size: 20px;
        font-weight: 600;
        letter-spacing: -0.4px;
        line-height: 1.2;
        color: #191A1A;
        text-transform: none;
        white-space: nowrap;
    }
    & .library-vt__seta {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 34px;
        height: 34px;
        flex: none;
        background: #A91918;
        color: #FFFFFF;
        font-size: 18px;
        clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%);
        transition: background-color 180ms ease;
    }
    & .library-vt__seta svg { transition: transform 180ms ease; }
    & .library-button:hover .library-vt__seta { background: #7D1715; }
    & .library-button:hover .library-vt__seta svg { transform: translateX(3px); }

    /* no celular, embaixo dos cards, centralizado e com respiro */
    & .library-ver-todos--baixo .library-vt__texto { font-size: 18px; }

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

        /* card mais compacto no celular: capa mais baixa, textos menores, resumo em 2 linhas */
        & .library-capa { aspect-ratio: 2 / 1; }

        /* respiro lateral para as setas do carrossel não encostarem no texto */
        & .library-corpo {
            gap: 8px;
            padding: 16px 30px 18px;
        }

        & .library-article-title {
            font-size: 17px;
            line-height: 1.3;
        }

        & .library-excerpt {
            font-size: 13px;
            line-height: 1.5;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
        }

        & .library-ler {
            height: 42px;
            margin-top: 6px;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        & .library-button,
        & .library-read,
        & .library-ler,
        & .library-card,
        & .library-capa img {
            transition: none;
        }
        & .library-card:hover { transform: none; }
        & .library-card:hover .library-capa img { transform: none; }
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

                    <h2 className="library-title fast-section-title">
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
                    <span className="library-vt">
                        <img className="library-vt__simbolo" src="/icon-fast-sistemas-construtivos.svg" alt="" aria-hidden="true" width={34} height={34} />
                        <span className="library-vt__texto">{es ? "Ver todos los artículos" : "Ver todos os artigos"}</span>
                        <span className="library-vt__seta" aria-hidden="true"><ArrowRightIcon weight="bold" /></span>
                    </span>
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
                            <div className="library-capa">
                                <PublicImage
                                    src={post.coverImage}
                                    alt={post.coverAlt}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1000px) 50vw, 33vw"
                                    loading="lazy"
                                />
                            </div>

                            <div className="library-corpo">
                            <p className="library-meta">
                                <span className="library-categoria-linha">
                                        <img className="library-simbolo" src="/icon-fast-sistemas-construtivos.svg" alt="" aria-hidden="true" width={22} height={22} />
                                        {post.category && <span className="library-categoria">{t(post.category)}</span>}
                                    </span>
                                <span>
                                    {es ? formatDateES(post.publishedAt) : formatDateBR(post.publishedAt)}
                                    {" · "}
                                    {post.readingTime} {t("de leitura")}
                                </span>
                            </p>

                            <h3 className="library-article-title">
                                <Link
                                    href={href}
                                    hrefLang={lang}
                                    className="library-article-link"
                                    onClick={() => trackCta(
                                        "biblioteca_destaque_" + sectionId + "_titulo_" + post.slug,
                                        href,
                                        "biblioteca-artigos",
                                        post.title
                                    )}
                                >
                                    {post.title}
                                </Link>
                            </h3>

                            <p className="library-excerpt">
                                {post.excerpt}
                            </p>

                            <Link
                                href={href}
                                hrefLang={lang}
                                className="library-ler"
                                aria-label={`${t("Ler artigo:")} ${post.title}`}
                                onClick={() => trackCta(
                                    "biblioteca_destaque_" + sectionId + "_" + post.slug,
                                    href,
                                    "biblioteca-artigos",
                                    post.title
                                )}
                            >
                                <img className="library-ler__simbolo" src="/icon-fast-sistemas-construtivos.svg" alt="" aria-hidden="true" width={20} height={20} />
                                <span className="library-ler__texto">{t("Ler artigo")}</span>
                                <ArrowRightIcon className="library-ler__seta" weight="bold" aria-hidden="true" />
                            </Link>
                            </div>
                        </article>
                    );
                })}
            </CarrosselMobile>

            {/* no celular, "Ver todos os artigos" fica aqui, abaixo dos cards */}
            <div className="library-ver-todos--baixo">
                <Link
                    className="library-button"
                    href={libraryUrl}
                    onClick={() => trackCta(
                        "biblioteca_destaque_" + sectionId + "_baixo",
                        libraryUrl,
                        "biblioteca",
                        "Ver todos os artigos"
                    )}
                >
                    <span className="library-vt">
                        <img className="library-vt__simbolo" src="/icon-fast-sistemas-construtivos.svg" alt="" aria-hidden="true" width={34} height={34} />
                        <span className="library-vt__texto">{es ? "Ver todos los artículos" : "Ver todos os artigos"}</span>
                        <span className="library-vt__seta" aria-hidden="true"><ArrowRightIcon weight="bold" /></span>
                    </span>
                </Link>
            </div>
        </Section>
    );
}
