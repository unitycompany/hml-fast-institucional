"use client";

/* Biblioteca Fast — central técnica montada a partir dos artigos do blog:
   guias por tema, normas ABNT, referências do setor e perguntas frequentes.
   Dados em ./_dados.ts; artigos de cada tema vêm da lista do blog (blog/_data/artigos-fast/lista.ts).
   Números do topo são contados a partir desses dados (nada fixo no texto). */

import { useState } from "react";
import styled from "@emotion/styled";
import Link from "next/link";
import { PlusIcon } from "@phosphor-icons/react/dist/ssr";
import PublicImage from "@/components/ui/PublicImage";
import { useIdioma } from "@/i18n/useIdioma";
import { trackCta } from "@/utils/cta";
import { ARTIGOS_FAST } from "@/app/(site)/blog/_data/artigos-fast/lista";
import { useArtigoApagado } from "@/components/artigosApagados";
import { artigoEmEspanhol } from "@/app/(site)/blog/_data/posts.es";
import { BIBLIOTECA_ES } from "./es";
import { ASSUNTO_DA_NORMA, FOTO_DA_NORMA, GRUPOS_DE_NORMAS, NORMAS, PERGUNTAS, REFERENCIAS, TEMAS, type Tema } from "./_dados";
import { Carrossel, CarrosselAutomatico } from "./_carrossel";

const PREVIA_POR_TEMA = 3;

/* Fundo cinza de ponta a ponta (mesma técnica do .fast-cta-fullwidth do globals.css) */
const pontaAPonta = `
    position: relative;
    isolation: isolate;
    &::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        background: var(--color-gray-surface, #F0F0F0);
        box-shadow: 0 0 0 100vmax var(--color-gray-surface, #F0F0F0);
        clip-path: inset(0 -100vmax);
    }
`;

const Pagina = styled.div`
    width: 100%;
    font-family: var(--font-body);
    color: var(--color-fg);
    /* sem overflow aqui: as faixas cinza precisam passar da largura da página (o html/body já cortam a sobra) */

    & .conteiner {
        width: 100%;
        max-width: 1200px;
        margin: 0 auto;
    }

    & h1, & h2, & h3 { font-family: var(--font-display); color: var(--color-dark); }

    & .rotulo {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--color-muted);

        & .logo-fast { width: 18px; height: auto; flex-shrink: 0; }
    }

    & .botao {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 46px;
        padding: 14px 26px;
        text-align: center;
    }
    & .botao--pequeno { min-height: 38px; padding: 10px 16px; }

    /* ── Topo ───────────────────────────── */
    & .topo {
        ${pontaAPonta}
        /* o cabeçalho do site é fixo (72px no desktop): o topo começa abaixo dele */
        padding-top: calc(var(--fast-top) + var(--space-5));
        padding-bottom: 64px;

        @media (max-width: 768px) { padding-bottom: 36px; }
    }

    & .topo__grade {
        display: grid;
        grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
        gap: 56px;
        align-items: end;

        @media (max-width: 1000px) { grid-template-columns: 1fr; gap: 32px; }
    }

    & .topo__texto {
        display: flex;
        flex-direction: column;
        gap: 18px;

        & h1 {
            font-size: clamp(32px, 4.4vw, 52px);
            font-weight: 500;
            line-height: 1.08;
            letter-spacing: -1.2px;
        }
        & p { max-width: 560px; font-size: 17px; line-height: 1.65; color: var(--color-muted); }
    }

    & .indice {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1px;
        background: var(--color-border);
        border: 1px solid var(--color-border);
    }

    & .indice a {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 22px 22px 20px;
        background: var(--color-bg);
        color: inherit;
        text-decoration: none;
        transition: background 0.2s ease;

        &:hover { background: #FAFAFA; }
        &:hover .indice__nome { text-decoration: underline; text-underline-offset: 4px; }

        @media (max-width: 480px) { padding: 16px 14px; }
    }

    & .indice__numero {
        font-family: var(--font-display);
        font-size: clamp(30px, 3.4vw, 40px);
        font-weight: 500;
        line-height: 1;
        letter-spacing: -1px;
        color: var(--color-dark);
    }
    & .indice__nome { margin-top: 6px; font-size: 15px; font-weight: 600; color: var(--color-dark); }
    & .indice__descricao { font-size: 13px; line-height: 1.45; color: var(--color-muted); }

    /* ── Seções ─────────────────────────── */
    & .secao { padding-top: 88px; scroll-margin-top: 90px; }
    & .secao--ultima { padding-bottom: 96px; }

    @media (max-width: 768px) {
        & .secao { padding-top: 56px; }
        & .secao--ultima { padding-bottom: 64px; }
    }

    & .secao__cabeca {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: 12px 56px;
        align-items: end;
        margin-bottom: 32px;
        padding-bottom: 24px;
        border-bottom: 1px solid var(--color-border);

        @media (max-width: 900px) { grid-template-columns: 1fr; }

        & .rotulo { grid-column: 1 / -1; }
        & h2 { font-size: clamp(28px, 3.2vw, 40px); font-weight: 500; line-height: 1.1; letter-spacing: -0.8px; }
        & p { font-size: 16px; line-height: 1.6; color: var(--color-muted); }
    }

    & .numero-secao { color: var(--color-red, #E30613); }

    /* ── Guias ──────────────────────────── */
    & .temas {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 20px;
        align-items: start;

        @media (max-width: 1100px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }

    & .tema {
        display: flex;
        flex-direction: column;
        height: 100%;
        border: 1px solid var(--color-border);
        background: var(--color-bg);
    }

    & .tema__capa {
        position: relative;
        aspect-ratio: 16 / 10;
        overflow: hidden;
        background: var(--color-gray-surface);

        & img { object-fit: cover; }
    }

    & .tema__total {
        position: absolute;
        left: 0;
        bottom: 0;
        padding: 7px 12px;
        background: var(--btn-grafite, #2E3338);
        color: #fff;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.1em;
        text-transform: uppercase;
    }

    & .tema__corpo {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 22px 20px 20px;

        & h3 { font-size: 20px; font-weight: 600; line-height: 1.25; }
        & .tema__resumo { font-size: 14px; line-height: 1.6; color: var(--color-muted); }
    }

    & .tema__lista {
        list-style: none;
        margin: 8px 0 0;
        padding: 0;
        border-top: 1px solid var(--color-border);

        & li { border-bottom: 1px solid var(--color-border); }
        & a {
            display: block;
            padding: 11px 0;
            font-size: 14px;
            line-height: 1.45;
            color: var(--color-dark);
            text-decoration: none;
            &:hover { text-decoration: underline; text-underline-offset: 3px; }
        }
    }

    & .tema__mais {
        margin-top: auto;
        padding-top: 14px;

        & summary {
            list-style: none;
            cursor: pointer;
            &::-webkit-details-marker { display: none; }
        }
        &[open] summary { display: none; }
        &[open] .tema__lista { margin-top: -14px; border-top: none; }
    }

    /* ── Normas: carrossel automático de fichas iguais ── */
    & .ficha {
        display: flex;
        flex-direction: column;
        height: 100%;
        padding: 22px;
        border: 1px solid var(--color-border);
        background: var(--color-bg);
        color: var(--color-dark);
        text-decoration: none;
        transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease;

        min-height: 450px;
        gap: 0;
        & .ficha__titulo { margin-bottom: 18px; }

        &:hover, &:focus-visible { border-color: var(--btn-grafite, #2E3338); }
        &:hover .ficha__acao, &:focus-visible .ficha__acao {
            background: var(--btn-grafite, #2E3338);
            color: #fff;
        }

        @media (prefers-reduced-motion: reduce) { transition: none; }
    }

    /* Foto do produto no topo: recorte em fundo branco, inteiro (contain), com leve zoom no hover */
    & .ficha__foto {
        position: relative;
        display: block;
        height: 170px;
        margin: -22px -22px 20px;
        border-bottom: 1px solid var(--color-border);
        background: #fff;
        overflow: hidden;

        /* os recortes têm bastante margem branca: amplia para o produto ocupar o quadro */
        & img {
            object-fit: contain !important;
            transform: scale(var(--zoom, 1));
            transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }
    }
    & .ficha:hover .ficha__foto img { transform: scale(calc(var(--zoom, 1) * 1.06)); }

    & .ficha__grupo {
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--color-muted);
    }

    & .ficha__codigo { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; margin-top: 14px; }
    & .ficha__sigla { font-size: 11px; font-weight: 600; letter-spacing: 0.06em; color: var(--color-muted); }
    & .ficha__numero {
        font-family: var(--font-display);
        font-size: 28px;
        font-weight: 500;
        line-height: 1;
        letter-spacing: -0.6px;
        color: var(--color-dark);
    }

    & .ficha__assunto {
        margin-top: 10px;
        font-size: 15px;
        font-weight: 600;
        line-height: 1.35;
        color: var(--color-dark);
    }

    & .ficha__titulo {
        margin-top: 6px;
        font-size: 13px;
        line-height: 1.55;
        color: var(--color-muted);
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }

    & .ficha__acao { align-self: flex-start; margin-top: auto; transition: background 0.25s ease, color 0.25s ease; }

    & .aviso { margin-top: 18px; font-size: 13px; line-height: 1.6; color: var(--color-muted); }

    /* ── Referências ────────────────────── */
    & .refs {
        display: grid;
        grid-template-columns: 300px minmax(0, 1fr);
        gap: 48px;
        align-items: start;

        @media (max-width: 900px) { grid-template-columns: minmax(0, 1fr); gap: 20px; }
    }

    & .refs__abas {
        display: flex;
        flex-direction: column;
        border-top: 1px solid var(--color-border);

        @media (max-width: 900px) {
            flex-direction: row;
            flex-wrap: wrap;
            gap: 8px;
            border-top: none;
        }
    }

    & .refs__aba {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        padding: 16px 16px 16px 14px;
        border: none;
        border-bottom: 1px solid var(--color-border);
        background: transparent;
        font-family: var(--font-body);
        font-size: 15px;
        font-weight: 500;
        line-height: 1.35;
        text-align: left;
        color: var(--color-muted);
        cursor: pointer;

        & .refs__contagem { font-size: 13px; color: var(--color-muted); }

        &:hover { color: var(--color-dark); }
        &[aria-selected="true"] {
            color: var(--color-dark);
            font-weight: 600;
            background: var(--color-gray-surface);
        }

        @media (max-width: 900px) {
            flex: 0 1 auto;
            padding: 9px 12px;
            border: 1px solid var(--color-border);
            font-size: 13px;
            &[aria-selected="true"] {
                background: var(--btn-grafite, #2E3338);
                border-color: var(--btn-grafite, #2E3338);
                color: #fff;
                & .refs__contagem { color: rgba(255, 255, 255, 0.7); }
            }
        }
    }

    & .refs__lista {
        list-style: none;
        margin: 0;
        padding: 0;
        border-top: 1px solid var(--color-dark);
    }

    & .referencia {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 24px;
        padding: 18px 0;
        border-bottom: 1px solid var(--color-border);
        color: inherit;
        text-decoration: none;

        &:hover .referencia__titulo { text-decoration: underline; text-underline-offset: 3px; }

        @media (max-width: 600px) {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
        }
    }

    & .referencia__fonte {
        display: block;
        margin-bottom: 4px;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--color-muted);
    }
    & .referencia__titulo { display: block; font-size: 16px; line-height: 1.45; color: var(--color-dark); }
    & .referencia .botao { flex-shrink: 0; }

    /* ── Perguntas ──────────────────────── */
    & .faq {
        display: grid;
        grid-template-columns: 300px minmax(0, 1fr);
        gap: 48px;
        align-items: start;

        @media (max-width: 900px) { grid-template-columns: minmax(0, 1fr); gap: 20px; }
    }

    & .faq__filtros {
        position: sticky;
        top: 100px;
        display: flex;
        flex-direction: column;
        gap: 8px;

        @media (max-width: 900px) {
            position: static;
            flex-direction: row;
            flex-wrap: wrap;
        }
    }

    & .filtro {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        padding: 11px 14px;
        border: 1px solid var(--color-border);
        background: var(--color-bg);
        font-family: var(--font-body);
        font-size: 14px;
        font-weight: 500;
        text-align: left;
        color: var(--color-dark);
        cursor: pointer;

        & span:last-child { color: var(--color-muted); }

        &:hover { border-color: var(--btn-grafite, #2E3338); }
        &[aria-pressed="true"] {
            background: var(--btn-grafite, #2E3338);
            border-color: var(--btn-grafite, #2E3338);
            color: #fff;
            & span:last-child { color: rgba(255, 255, 255, 0.7); }
        }

        @media (max-width: 900px) { flex: 0 1 auto; gap: 8px; padding: 9px 12px; font-size: 13px; }
    }

    & .perguntas { border-top: 1px solid var(--color-dark); }

    & details.pergunta {
        border-bottom: 1px solid var(--color-border);

        & summary {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 20px;
            padding: 20px 0;
            cursor: pointer;
            list-style: none;
            &::-webkit-details-marker { display: none; }
        }

        & .pergunta__tema {
            display: block;
            margin-bottom: 6px;
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: var(--color-muted);
        }
        & .pergunta__texto { display: block; font-size: 17px; font-weight: 600; line-height: 1.4; color: var(--color-dark); }

        & .pergunta__icone {
            flex-shrink: 0;
            width: 36px;
            height: 36px;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 1px solid var(--color-border);
            transition: transform 0.2s ease, background 0.2s ease;
            & svg { width: 16px; height: 16px; color: var(--color-dark); }
        }
        &[open] .pergunta__icone { transform: rotate(45deg); background: var(--color-gray-surface); }

        & .pergunta__resposta {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
            padding: 0 56px 24px 0;

            & p { font-size: 16px; line-height: 1.7; color: var(--color-fg); }

            @media (max-width: 600px) { padding-right: 0; }
        }
    }

    /* ── Faixa final ────────────────────── */
    & .faixa {
        ${pontaAPonta}
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 24px 40px;
        flex-wrap: wrap;
        padding-top: 48px;
        padding-bottom: 48px;
        margin-bottom: 80px;

        @media (max-width: 768px) { margin-bottom: 48px; }

        & h2 { font-size: clamp(24px, 2.4vw, 30px); font-weight: 500; letter-spacing: -0.6px; }
        & p { margin-top: 6px; font-size: 16px; color: var(--color-muted); }
        & .acoes { display: flex; flex-wrap: wrap; gap: 12px; }

        @media (max-width: 600px) {
            & .acoes, & .acoes .botao { width: 100%; }
        }
    }
`;

export default function BibliotecaPage() {
    const { t, rota, idioma } = useIdioma(BIBLIOTECA_ES);
    const emEspanhol = idioma === "es";
    const blog = rota("/blog");
    const contato = rota("/contato");
    const [grupoAtivo, setGrupoAtivo] = useState(0);
    const [temaDasPerguntas, setTemaDasPerguntas] = useState<Tema | null>(null);

    const tituloDoArtigo = (slug: string) => {
        const post = ARTIGOS_FAST.find((p) => p.slug === slug);
        if (!post) return slug;
        return emEspanhol ? artigoEmEspanhol(post).title : post.title;
    };
    const apagado = useArtigoApagado();
    const artigosDoTema = (tema: Tema) =>
        ARTIGOS_FAST.filter((p) => p.category === tema && !apagado(p.slug)).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    const temArtigo = (slug: string) => ARTIGOS_FAST.some((p) => p.slug === slug) && !apagado(slug);
    const linkDoArtigo = (slug: string) => rota(`/blog/${slug}`);
    const comNumero = (texto: string, n: number) => t(texto).replace("{n}", String(n));

    const totalGuias = TEMAS.reduce((soma, tema) => soma + artigosDoTema(tema.nome).length, 0);
    const totalReferencias = REFERENCIAS.reduce((soma, g) => soma + g.itens.length, 0);
    const perguntasVisiveis = temaDasPerguntas ? PERGUNTAS.filter((q) => q.tema === temaDasPerguntas) : PERGUNTAS;

    const itemDoTema = (slug: string) => (
        <li key={slug}>
            <Link href={linkDoArtigo(slug)}>{tituloDoArtigo(slug)}</Link>
        </li>
    );

    return (
        <Pagina>
            {/* Topo */}
            <header className="conteiner topo">
                <div className="topo__grade">
                    <div className="topo__texto">
                        <span className="rotulo">{t("Biblioteca Fast")}</span>
                        <h1>{t("Materiais técnicos sobre construção a seco, em um só lugar.")}</h1>
                        <p className="fast-lead">{t("Guias por tema, as normas técnicas do drywall, referências de associações e órgãos do setor e respostas para as dúvidas mais comuns. Tudo reunido a partir dos artigos do Blog da Fast.")}</p>
                    </div>
                    <nav className="indice" aria-label={t("Seções da Biblioteca")}>
                        <a href="#guias">
                            <span className="indice__numero">{totalGuias}</span>
                            <span className="indice__nome">{t("Guias por tema")}</span>
                            <span className="indice__descricao">{comNumero("Artigos em {n} temas", TEMAS.length)}</span>
                        </a>
                        <a href="#normas">
                            <span className="indice__numero">{NORMAS.length}</span>
                            <span className="indice__nome">{t("Normas técnicas")}</span>
                            <span className="indice__descricao">{t("Normas ABNT citadas nos artigos")}</span>
                        </a>
                        <a href="#referencias">
                            <span className="indice__numero">{totalReferencias}</span>
                            <span className="indice__nome">{t("Referências")}</span>
                            <span className="indice__descricao">{t("Associações, órgãos públicos e pesquisa")}</span>
                        </a>
                        <a href="#perguntas">
                            <span className="indice__numero">{PERGUNTAS.length}</span>
                            <span className="indice__nome">{t("Perguntas técnicas")}</span>
                            <span className="indice__descricao">{t("Respostas curtas para a obra")}</span>
                        </a>
                    </nav>
                </div>
            </header>

            {/* 01 Guias por tema */}
            <section id="guias" className="conteiner secao" aria-labelledby="guias-titulo">
                <div className="secao__cabeca">
                    <span className="rotulo"><span className="numero-secao">01</span>{t("Guias")}</span>
                    <h2 className="fast-section-title" id="guias-titulo">{t("Guias por tema")}</h2>
                    <p>{t("Os artigos do Blog organizados por assunto, para estudar um tema do começo ao fim.")}</p>
                </div>
                <Carrossel classeDaGrade="temas" rotulo={t("Guias por tema")} t={t}>
                    {TEMAS.map(({ nome, resumo }) => {
                        const artigos = artigosDoTema(nome);
                        const capa = artigos[0];
                        return (
                            <article key={nome} className="tema fast-card">
                                <div className="tema__capa fast-card-cover">
                                    {capa && (
                                        <PublicImage
                                            src={capa.coverImage}
                                            alt=""
                                            fill
                                            sizes="(max-width: 768px) 90vw, (max-width: 1100px) 45vw, 280px"
                                            loading="lazy"
                                        />
                                    )}
                                    <span className="tema__total">{comNumero("{n} artigos", artigos.length)}</span>
                                </div>
                                <div className="tema__corpo">
                                    <h3>{t(nome)}</h3>
                                    <p className="tema__resumo">{t(resumo)}</p>
                                    <ul className="tema__lista">
                                        {artigos.slice(0, PREVIA_POR_TEMA).map((p) => itemDoTema(p.slug))}
                                    </ul>
                                    {artigos.length > PREVIA_POR_TEMA && (
                                        <details className="tema__mais">
                                            <summary
                                                className="botao botao--primario botao--pequeno"
                                                data-cta="biblioteca_guia_ver_mais"
                                                onClick={() => trackCta("biblioteca_guia_ver_mais", "#guias", "biblioteca_guias", nome)}
                                            >
                                                {comNumero("Ver os {n} artigos", artigos.length)}
                                            </summary>
                                            <ul className="tema__lista">
                                                {artigos.slice(PREVIA_POR_TEMA).map((p) => itemDoTema(p.slug))}
                                            </ul>
                                        </details>
                                    )}
                                </div>
                            </article>
                        );
                    })}
                </Carrossel>
            </section>

            {/* 02 Normas técnicas */}
            <section id="normas" className="conteiner secao" aria-labelledby="normas-titulo">
                <div className="secao__cabeca">
                    <span className="rotulo"><span className="numero-secao">02</span>{t("Normas")}</span>
                    <h2 className="fast-section-title" id="normas-titulo">{t("Normas técnicas")}</h2>
                    <p>{t("As normas da ABNT citadas nos artigos, do sistema drywall às lãs isolantes.")}</p>
                </div>
                <CarrosselAutomatico rotulo={t("Normas técnicas")} t={t}>
                    {GRUPOS_DE_NORMAS.flatMap((grupo) =>
                        grupo.codigos.flatMap((codigo) => {
                            const n = NORMAS.find((norma) => norma.codigo === codigo);
                            if (!n) return [];
                            return [
                                <a
                                    key={n.codigo}
                                    className="ficha fast-card"
                                    href={n.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${n.codigo}: ${t(n.titulo)} (${t("Ver no catálogo")})`}
                                    data-cta="biblioteca_norma"
                                    onClick={() => trackCta("biblioteca_norma", n.url, "biblioteca_normas", n.codigo)}
                                >
                                    {FOTO_DA_NORMA[n.codigo] && (
                                        <span
                                            className="ficha__foto fast-card-cover"
                                            style={{ "--zoom": FOTO_DA_NORMA[n.codigo].zoom } as React.CSSProperties}
                                        >
                                            <PublicImage
                                                src={FOTO_DA_NORMA[n.codigo].src}
                                                alt={t(FOTO_DA_NORMA[n.codigo].produto)}
                                                fill
                                                sizes="(max-width: 600px) 80vw, (max-width: 1100px) 40vw, 260px"
                                                loading="lazy"
                                            />
                                        </span>
                                    )}
                                    <span className="ficha__grupo">{t(grupo.nome)}</span>
                                    <span className="ficha__codigo">
                                        <span className="ficha__sigla">ABNT NBR</span>
                                        <span className="ficha__numero">{n.codigo.replace("ABNT NBR ", "")}</span>
                                    </span>
                                    <span className="ficha__assunto">{t(ASSUNTO_DA_NORMA[n.codigo] ?? "")}</span>
                                    <span className="ficha__titulo">{t(n.titulo)}</span>
                                    <span
                                        className="ficha__acao botao botao--pequeno"
                                        aria-hidden="true"
                                    >
                                        {t("Ver no catálogo")}
                                    </span>
                                </a>,
                            ];
                        })
                    )}
                </CarrosselAutomatico>
                <p className="aviso">
                    {t("As normas da ABNT são documentos pagos. Os links levam à página de cada norma no catálogo Normas.com.br, onde é possível conferir a edição em vigor.")}
                </p>
            </section>

            {/* 03 Referências */}
            <section id="referencias" className="conteiner secao" aria-labelledby="referencias-titulo">
                <div className="secao__cabeca">
                    <span className="rotulo"><span className="numero-secao">03</span>{t("Fontes")}</span>
                    <h2 className="fast-section-title" id="referencias-titulo">{t("Referências")}</h2>
                    <p>{t("Manuais, programas de qualidade e legislação consultados nos artigos, de associações do setor, órgãos públicos e centros de pesquisa.")}</p>
                </div>
                <div className="refs">
                    <div className="refs__abas" role="tablist" aria-label={t("Referências")}>
                        {REFERENCIAS.map((g, i) => (
                            <button
                                key={g.grupo}
                                type="button"
                                role="tab"
                                id={`ref-aba-${i}`}
                                aria-controls={`ref-painel-${i}`}
                                aria-selected={grupoAtivo === i}
                                className="refs__aba"
                                onClick={() => setGrupoAtivo(i)}
                            >
                                <span>{t(g.grupo)}</span>
                                <span className="refs__contagem">{g.itens.length}</span>
                            </button>
                        ))}
                    </div>
                    <div>
                        {REFERENCIAS.map((g, i) => (
                            <div
                                key={g.grupo}
                                role="tabpanel"
                                id={`ref-painel-${i}`}
                                aria-labelledby={`ref-aba-${i}`}
                                hidden={grupoAtivo !== i}
                            >
                                <ul className="refs__lista">
                                    {g.itens.map((r) => (
                                        <li key={r.url}>
                                            <a
                                                className="referencia"
                                                href={r.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                data-cta="biblioteca_referencia"
                                                onClick={() => trackCta("biblioteca_referencia", r.url, "biblioteca_referencias", r.titulo)}
                                            >
                                                <span>
                                                    <span className="referencia__fonte">{t(r.fonte)}</span>
                                                    <span className="referencia__titulo">{t(r.titulo)}</span>
                                                </span>
                                                <span className="botao botao--primario botao--pequeno">{t("Acessar")}</span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 04 Perguntas técnicas */}
            <section id="perguntas" className="conteiner secao secao--ultima" aria-labelledby="perguntas-titulo">
                <div className="secao__cabeca">
                    <span className="rotulo"><span className="numero-secao">04</span>{t("Dúvidas")}</span>
                    <h2 className="fast-section-title" id="perguntas-titulo">{t("Perguntas técnicas")}</h2>
                    <p>{t("Respostas curtas para as dúvidas que mais aparecem na obra. Cada uma leva ao artigo completo.")}</p>
                </div>
                <div className="faq">
                    <div className="faq__filtros" role="group" aria-label={t("Filtrar perguntas por tema")}>
                        <button
                            type="button"
                            className="filtro"
                            aria-pressed={temaDasPerguntas === null}
                            onClick={() => setTemaDasPerguntas(null)}
                        >
                            <span>{t("Todas")}</span>
                            <span>{PERGUNTAS.length}</span>
                        </button>
                        {TEMAS.map(({ nome }) => {
                            const total = PERGUNTAS.filter((q) => q.tema === nome).length;
                            if (total === 0) return null;
                            return (
                                <button
                                    key={nome}
                                    type="button"
                                    className="filtro"
                                    aria-pressed={temaDasPerguntas === nome}
                                    onClick={() => setTemaDasPerguntas(nome)}
                                >
                                    <span>{t(nome)}</span>
                                    <span>{total}</span>
                                </button>
                            );
                        })}
                    </div>
                    <div>
                        <div className="perguntas">
                            {perguntasVisiveis.map((q) => (
                                <details key={q.pergunta} className="pergunta">
                                    <summary>
                                        <span>
                                            <span className="pergunta__tema">{t(q.tema)}</span>
                                            <span className="pergunta__texto">{t(q.pergunta)}</span>
                                        </span>
                                        <span className="pergunta__icone" aria-hidden="true"><PlusIcon /></span>
                                    </summary>
                                    <div className="pergunta__resposta">
                                        <p>{t(q.resposta)}</p>
                                        {temArtigo(q.artigo) && <Link
                                            href={linkDoArtigo(q.artigo)}
                                            className="botao botao--primario botao--pequeno"
                                            data-cta="biblioteca_pergunta_artigo"
                                            onClick={() => trackCta("biblioteca_pergunta_artigo", linkDoArtigo(q.artigo), "biblioteca_perguntas", q.pergunta)}
                                        >
                                            {t("Ler o artigo completo")}
                                        </Link>}
                                    </div>
                                </details>
                            ))}
                        </div>
                        <p className="aviso">
                            {t("Conteúdo informativo. Não substitui a avaliação de um profissional habilitado nem o projeto da obra.")}
                        </p>
                    </div>
                </div>
            </section>

            {/* Faixa final */}
            <aside className="conteiner faixa" aria-label={t("Fale com a Fast")}>
                <div>
                    <h2>{t("Ficou com alguma dúvida técnica?")}</h2>
                    <p>{t("Leia mais no Blog ou fale com a nossa equipe.")}</p>
                </div>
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
                        className="botao btn-contato"
                        data-cta="biblioteca_contato"
                        onClick={() => trackCta("biblioteca_contato", contato, "biblioteca", "Falar com a equipe")}
                    >
                        {t("Falar com a equipe")}
                    </Link>
                </div>
            </aside>
        </Pagina>
    );
}
