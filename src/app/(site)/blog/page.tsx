"use client";
import ContextualCta from "@/components/ui/ContextualCta";

import { useState, useMemo, useEffect } from "react";
import styled from "@emotion/styled";
import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarBlankIcon, ClockIcon, FunnelIcon, MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import Text from "@/components/ui/Text";
import PublicImage from "@/components/ui/PublicImage";
import CarrosselMobile from "@/components/ui/CarrosselMobile";
import { useSectionMotion } from "@/utils/motion";
import { getAllPosts, getFeaturedPost, getCategories, formatDateBR, getAllPostsAsync, getFeaturedPostAsync, getCategoriesAsync, juntarPosts, novidades, NOVIDADES } from "./_data/posts";
import { useArtigosDoCms } from "@/components/ConteudoCms";
import { useArtigoApagado } from "@/components/artigosApagados";
import type { BlogPost } from "./_data/posts";
import { useIdioma } from "@/i18n/useIdioma";
import { artigoEmEspanhol } from "./_data/posts.es";
import { BLOG_ES } from "./es";

/* ── Styles ─────────────────────────────────────────────── */

const BlogContainer = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
`;

const Hero = styled(motion.section)`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--fast-top) 0 48px;
  gap: 16px;
  text-align: center;

  @media (max-width: 768px) {
    padding-bottom: 32px;
    gap: 12px;
  }

  & .hero__badge {
    font-family: var(--font-body);
    font-size: 14px;
    font-weight: 500;
    color: var(--color-muted);
    letter-spacing: 1px;
    text-transform: uppercase;
  }

  & .hero__title {
    font-family: var(--font-display);
    font-size: 48px;
    font-weight: 600;
    line-height: 100%;
    letter-spacing: -1.5px;
    color: var(--color-dark);

    @media (max-width: 768px) {
      font-size: 32px;
    }
  }

  & .hero__description {
    font-family: var(--font-display);
    font-size: 18px;
    line-height: 140%;
    color: var(--color-muted);
    max-width: 540px;

    @media (max-width: 768px) {
      font-size: 16px;
    }
  }
`;

const FeaturedCard = styled(motion.article)`
  width: 100%;
  display: flex;
  flex-direction: row;
  border-radius: var(--radius-imagem);
  border: 1px solid var(--color-border);
  overflow: hidden;
  background: var(--color-bg);
  margin-bottom: 48px;
  cursor: pointer;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: var(--color-dark);
  }

  @media (max-width: 768px) {
    flex-direction: column;
    margin-bottom: 32px;
  }

  & .featured__image {
    width: 55%;
    position: relative;
    min-height: 380px;
    overflow: hidden;

    @media (max-width: 768px) {
      width: 100%;
      min-height: 220px;
    }

    & img {
      object-fit: cover;
    }
  }

  & .featured__content {
    width: 45%;
    /* título/resumo longos do CMS não alargam a coluna de texto */
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 40px 36px;
    gap: 16px;

    @media (max-width: 768px) {
      width: 100%;
      padding: 24px 20px;
      gap: 12px;
    }
  }

  & .featured__category {
    font-family: var(--font-body);
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    color: var(--color-dark);
    background: transparent;
    border: 1px solid var(--color-border);
    width: max-content;
    padding: 4px 12px;
    border-radius: 99px;
  }

  & .featured__title {
    font-family: var(--font-display);
    font-size: 28px;
    font-weight: 600;
    line-height: 110%;
    letter-spacing: -0.8px;
    color: var(--color-dark);

    @media (max-width: 768px) {
      font-size: 22px;
    }
  }

  & .featured__excerpt {
    font-family: var(--font-body);
    font-size: 16px;
    line-height: 150%;
    color: var(--color-muted);

    @media (max-width: 768px) {
      font-size: 14px;
    }
  }

  & .featured__meta {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-top: 4px;

    @media (max-width: 768px) {
      gap: 12px;
    }
  }

  & .featured__meta-item {
    display: flex;
    align-items: center;
    gap: 6px;
    font-family: var(--font-body);
    font-size: 14px;
    color: var(--color-muted);

    & > svg {
      width: 16px;
      height: 16px;
    }
  }

  /* "Ler artigo": botão principal do padrão do site (classe .botao em globals.css), sem seta */
  & .featured__read-more {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    align-self: flex-start;
    min-height: 42px;
    padding: 12px 22px;
    margin-top: 8px;
  }
`;

const SearchBar = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  position: relative;

  & .search__icon {
    position: absolute;
    left: 14px;
    display: flex;
    align-items: center;
    color: var(--color-muted);
    pointer-events: none;

    & > svg {
      width: 18px;
      height: 18px;
    }
  }

  & .search__clear {
    position: absolute;
    right: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: none;
    border: none;
    color: var(--color-muted);
    cursor: pointer;
    padding: 4px;
    border-radius: 6px;
    transition: color 0.15s ease;

    &:hover {
      color: var(--color-dark);
    }

    & > svg {
      width: 16px;
      height: 16px;
    }
  }

  & input {
    width: 100%;
    font-family: var(--font-body);
    font-size: 15px;
    padding: 12px 42px;
    border-radius: var(--radius-field);
    border: 1px solid var(--color-border);
    background: var(--color-bg);
    color: var(--color-dark);
    outline: none;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;

    &::placeholder {
      color: var(--color-muted);
    }

    @media (max-width: 768px) {
      font-size: 14px;
      padding: 10px 40px;
      border-radius: 10px;
    }
  }
`;

const Filters = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 32px;
  flex-wrap: wrap;

  /* celular: os filtros ficam numa linha só, arrastando para o lado */
  @media (max-width: 768px) {
    margin-bottom: 24px;
    gap: 6px;
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
    &::-webkit-scrollbar { display: none; }
    & > * { flex-shrink: 0; }
  }

  & .filters__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 10px;
    border: 1px solid var(--color-border);
    color: var(--color-muted);

    & > svg {
      width: 18px;
      height: 18px;
    }
  }
`;

const FilterButton = styled.button<{ $active?: boolean }>`
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 500;
  padding: 8px 16px;
  border-radius: 99px;
  border: 1px solid ${(p) => (p.$active ? "var(--color-dark)" : "var(--color-border)")};
  background: ${(p) => (p.$active ? "var(--color-dark)" : "transparent")};
  color: ${(p) => (p.$active ? "var(--color-bg)" : "var(--color-muted)")};
  cursor: pointer;
  transition: all 0.15s ease;
  white-space: nowrap;

  @media (hover: hover) {
    &:hover {
      border-color: var(--color-dark);
      color: ${(p) => (p.$active ? "var(--color-bg)" : "var(--color-dark)")};
    }
  }

  @media (max-width: 768px) {
    font-size: 13px;
    padding: 6px 14px;
  }
`;

/* Lista de artigos: grade no PC, carrossel (padrão CarrosselMobile do site) no celular */
const ListaDePosts = styled.div`
  width: 100%;
  padding-bottom: 64px;
  @media (max-width: 768px) { padding-bottom: 48px; }
`;

const Grid = styled(CarrosselMobile)`
  width: 100%;
  display: grid;
  /* minmax(0, 1fr): título longo de um artigo do CMS não alarga a coluna nem desalinha os vizinhos */
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;

  & > a { display: flex; min-width: 0; }
  & > a > article { flex: 1; min-width: 0; }

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const Card = styled(motion.article)`
  display: flex;
  flex-direction: column;
  border-radius: var(--radius-card);
  border: 1px solid var(--color-border);
  overflow: hidden;
  background: var(--color-bg);
  cursor: pointer;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: var(--color-dark);
  }

  & .card__image {
    width: 100%;
    height: 220px;
    position: relative;
    overflow: hidden;

    @media (max-width: 768px) {
      height: 200px;
    }

    & img {
      object-fit: cover;
    }
  }

  & .card__body {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 20px;

    @media (max-width: 768px) {
      padding: 16px;
      gap: 8px;
    }
  }

  & .card__top-row {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  & .card__category {
    font-family: var(--font-body);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    color: var(--color-dark);
    background: transparent;
    border: 1px solid var(--color-border);
    padding: 3px 10px;
    border-radius: 99px;
  }

  & .card__date {
    font-family: var(--font-body);
    font-size: 13px;
    color: var(--color-muted);
  }

  & .card__title {
    font-family: var(--font-display);
    font-size: 20px;
    font-weight: 600;
    line-height: 120%;
    letter-spacing: -0.3px;
    color: var(--color-dark);

    @media (max-width: 768px) {
      font-size: 18px;
    }
  }

  & .card__excerpt {
    font-family: var(--font-body);
    font-size: 14px;
    line-height: 150%;
    color: var(--color-muted);
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
`;

/* ── Component ──────────────────────────────────────────── */

export default function BlogPage() {
  const { t, rota, idioma } = useIdioma(BLOG_ES);
  // Em /es os artigos vêm traduzidos (_data/posts.es.ts). Artigo ainda sem tradução fica em português
  // e o link/texto avisam isso ao navegador e aos leitores de tela (lang="pt-BR").
  const emEspanhol = idioma === "es";
  const traduzir = (p: BlogPost) => (emEspanhol ? artigoEmEspanhol(p) : { ...p, traduzido: true });
  const langDe = (p: { traduzido: boolean }) => (emEspanhol && !p.traduzido ? "pt-BR" : undefined);
  const dataDoPost = (iso: string) =>
    emEspanhol
      ? new Date(iso + "T12:00:00").toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" })
      : formatDateBR(iso);
  const sectionMotion = useSectionMotion();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const [allPosts, setAllPosts] = useState<BlogPost[]>(() => getAllPosts());
  const [featuredPost, setFeaturedPost] = useState<BlogPost>(() => getFeaturedPost());
  const [categories, setCategories] = useState<string[]>(() => getCategories());

  useEffect(() => {
    Promise.all([
      getAllPostsAsync(),
      getFeaturedPostAsync(),
      getCategoriesAsync(),
    ]).then(([posts, featured, cats]) => {
      if (posts.length) setAllPosts(posts);
      if (featured) setFeaturedPost(featured);
      if (cats.length) setCategories(cats);
    });
  }, []);

  // artigos publicados no CMS FAST entram junto com os do código
  const artigosCms = useArtigosDoCms();
  const isSearching = searchQuery.trim().length > 0;
  const apagado = useArtigoApagado();
  const postsVisiveis = useMemo(() => juntarPosts(allPosts, artigosCms).filter((p) => !apagado(p.slug)).map(traduzir), [allPosts, artigosCms, emEspanhol, apagado]); // eslint-disable-line react-hooks/exhaustive-deps
  // categoria que ficou sem nenhum artigo no CMS também sai dos filtros
  const categoriasVisiveis = useMemo(() => {
    const comArtigo = new Set(juntarPosts(allPosts, artigosCms).filter((p) => !apagado(p.slug)).map((p) => p.category));
    return [NOVIDADES, ...new Set([...categories, ...artigosCms.map((p) => p.category)].filter((c) => c !== NOVIDADES && comArtigo.has(c)))];
  }, [allPosts, categories, artigosCms, apagado]);
  const destaque = apagado(featuredPost.slug) && postsVisiveis.length ? postsVisiveis[0] : traduzir(featuredPost);

  const filteredPosts = useMemo(() => {
    // Ao pesquisar, inclui todos os posts (inclusive o featured)
    let posts = isSearching ? postsVisiveis : postsVisiveis.filter((p) => p.slug !== destaque.slug);
    if (activeCategory === NOVIDADES) posts = novidades(posts);
    else if (activeCategory) posts = posts.filter((p) => p.category === activeCategory);
    if (isSearching) {
      const q = searchQuery.trim().toLowerCase();
      posts = posts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)) ||
          p.category.toLowerCase().includes(q)
      );
    }
    return posts;
  }, [postsVisiveis, destaque.slug, activeCategory, searchQuery, isSearching]);

  return (
    <BlogContainer>
      <Hero {...sectionMotion}>
        <Text as="span" className="hero__badge rotulo">Blog</Text>
        <Text as="h1" className="hero__title">
          {t("Notícias e Artigos")}
        </Text>
        <Text as="p" className="hero__description fast-lead">
          {t("Dicas, tendências e novidades sobre construção moderna, Drywall, Steel Frame e muito mais.")}
        </Text>
        {emEspanhol && (
          <Text as="p" style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--color-muted)" }}>
            Los artículos están disponibles en portugués.
          </Text>
        )}
      </Hero>

      {/* Featured Post */}
      {!isSearching && <Link href={rota(`/blog/${destaque.slug}`)} hrefLang={langDe(destaque)} style={{ width: "100%", textDecoration: "none" }}>
        <FeaturedCard {...sectionMotion}>
          <div className="featured__image">
            <PublicImage
              src={destaque.coverImage}
              alt={destaque.coverAlt}
              fill
              sizes="(max-width: 768px) 100vw, 55vw"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <div className="featured__content">
            <Text as="h2" className="featured__title" lang={langDe(destaque)}>
              {destaque.title}
            </Text>
            <Text as="p" className="featured__excerpt" lang={langDe(destaque)}>
              {destaque.excerpt}
            </Text>
            <div className="featured__meta">
              <span className="featured__meta-item">
                <CalendarBlankIcon aria-hidden="true" />
                {dataDoPost(destaque.publishedAt)}
              </span>
              <span className="featured__meta-item">
                <ClockIcon aria-hidden="true" />
                {destaque.readingTime}
              </span>
            </div>
            <span className="featured__read-more botao botao--primario">
              {t("Ler artigo")}
            </span>
          </div>
        </FeaturedCard>
      </Link>}

      {/* Search */}
      <SearchBar>
        <span className="search__icon"><MagnifyingGlassIcon aria-hidden="true" /></span>
        <input
          type="text"
          placeholder={t("Pesquisar artigos...")}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label={t("Pesquisar artigos")}
        />
        {searchQuery && (
          <button className="search__clear" onClick={() => setSearchQuery("")} aria-label={t("Limpar pesquisa")}>
            <XIcon aria-hidden="true" />
          </button>
        )}
      </SearchBar>

<ContextualCta kind="contact" slot="after-search" />
      {/* Filters */}
      <Filters>
        <div className="filters__icon" aria-hidden="true">
          <FunnelIcon />
        </div>
        <FilterButton
          $active={activeCategory === null}
          onClick={() => setActiveCategory(null)}
          aria-pressed={activeCategory === null}
        >
          {t("Todos")}
        </FilterButton>
        {categoriasVisiveis.map((cat) => (
          <FilterButton
            key={cat}
            $active={activeCategory === cat}
            onClick={(e) => {
              setActiveCategory(activeCategory === cat ? null : cat);
              // no celular a linha de filtros rola até o escolhido
              e.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
            }}
            aria-pressed={activeCategory === cat}
          >
            {t(cat)}
          </FilterButton>
        ))}
      </Filters>

      {/* Posts Grid */}
      {filteredPosts.length === 0 && (
        <div style={{ width: "100%", textAlign: "center", padding: "48px 0 64px" }}>
          <Text as="p" style={{ fontFamily: "var(--font-body)", fontSize: 16, color: "var(--color-muted)" }}>
            {t("Nenhum artigo encontrado")}{searchQuery ? ` para "${searchQuery.trim()}"` : ""}{t(". Tente outra pesquisa ou categoria.")}
          </Text>
        </div>
      )}
      {filteredPosts.length > 0 && <ListaDePosts><Grid key={`${activeCategory ?? "todos"}-${searchQuery}`} ariaLabel={t("Artigos")} mostrarContagem>
        {filteredPosts.map((post) => (
          <Link key={post.slug} href={rota(`/blog/${post.slug}`)} hrefLang={langDe(post)} style={{ textDecoration: "none" }}>
            <Card {...sectionMotion}>
              <div className="card__image">
                <PublicImage
                  src={post.coverImage}
                  alt={post.coverAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading="lazy"
                />
              </div>
              <div className="card__body">
                <div className="card__top-row">
                  <Text as="span" className="card__date">
                    {dataDoPost(post.publishedAt)}
                  </Text>
                </div>
                <Text as="h3" className="card__title" lang={langDe(post)}>
                  {post.title}
                </Text>
                <Text as="p" className="card__excerpt" lang={langDe(post)}>
                  {post.excerpt}
                </Text>
              </div>
            </Card>
          </Link>
        ))}
      </Grid></ListaDePosts>}
    </BlogContainer>
  );
}
