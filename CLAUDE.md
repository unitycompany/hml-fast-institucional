# Site institucional — Fast Sistemas Construtivos

Next.js 16 (App Router, `output: "export"`), React 19, TypeScript, Emotion. Português na raiz, espanhol em `/es`.

## Regra obrigatória: toda página com conteúdo existe em português e em espanhol

Nenhuma página nova (ou seção nova numa página existente) fica pronta só em português.
Ao criar ou alterar uma página, entregue junto a versão em espanhol:

1. **Textos via `t()`** — todo texto visível, `alt`, `aria-label`, `title`, placeholder e mensagem de erro
   passa por `t("frase em português")`, vindo de `useIdioma(DICIONARIO_DA_AREA)`.
   Nada de texto fixo direto no JSX.
2. **Dicionário da área** — um arquivo `es.ts` na pasta da página (ex.: `src/app/(site)/atacado/es.ts`,
   `src/app/(site)/virar-franqueado-fast/es.ts`) com a chave = frase EXATA em português.
   Textos usados no site todo ficam em `src/i18n/es/`.
3. **Rota em espanhol** — par em `ROTAS_ES` (`src/i18n/idioma.ts`) com slug em espanhol, e a página
   `src/app/es/<slug>/page.tsx` reaproveitando o mesmo componente
   (`export { default } from "@/app/(site)/<rota>/page";`) + `layout.tsx` com `metadataDaPagina({ idioma: "es", ... })`.
4. **SEO** — nome da página nos dois idiomas em `src/app/_seo/breadcrumbs.ts` (`[pt, es]`) e a rota em
   `src/app/sitemap.ts` (o par em espanhol e o hreflang saem do `ROTAS_ES`).
5. **Links internos** — sempre com `rota(href)`, para o link apontar para a versão do idioma atual.
6. **Formulários** — em espanhol aceitar telefone internacional (`+código do país`); os valores enviados ao
   CRM/webhook continuam em português.
7. **Conferir** — abrir a página em `/es/...` e procurar sobras em português antes de dar como pronto.

Sem exceções: Políticas (`src/app/es/politicas/...`, texto jurídico — mudanças passam pelo jurídico nos dois
idiomas), páginas em construção e artigos do blog também têm versão em espanhol.
Artigos do blog: ficam no CMS FAST (Conteúdo → Artigos), com a versão em espanhol na aba Espanhol do artigo.
`scripts/blog-do-cms.mjs` (prebuild) grava `blog/_data/artigos-fast/lista.json`, `lista.es.json`, `conteudo/<slug>.json`
e as capas em `public/blog/cms/`. Não editar esses arquivos à mão: a próxima publicação sobrescreve.

## Forma de trabalho

- Backup em `.claude-backup/<data>-<assunto>/` antes de alterar arquivos (o projeto não usa Git).
- Rodar `npx tsc --noEmit` depois das alterações e conferir no navegador (`npm run dev`, porta 3000).
- Não publicar, não fazer deploy e não mexer no GitHub sem autorização.
- Não inventar links, números ou informações: usar só o que já está publicado pela Fast.

## Padrão visual

- Botões — padrão "perfil de aço" (linguagem de construção), definido num lugar só em `src/app/globals.css`:
  cantos retos com um canto chanfrado, texto em caixa alta.
  Cores da paleta da marca (variáveis no bloco de botões do `globals.css`):
  Principal = vermelho escuro Fast #7D1715 com texto branco, hover vermelho Fast #A91918.
  Secundário = branco com contorno e texto pretos #191A1A, hover preenchido. Sem azul-ardósia/roxo no site.
  Loja online (todo botão que leva a shop.fastsistemasconstrutivos.com.br, ou classe `btn-loja`): cinza
  #717578 com texto branco, hover grafite #3C3C3B.
  Contato ("Entrar em contato", "Fale com um especialista", "Falar sobre minha obra"): verde do WhatsApp #128C3E com texto
  branco, mesmo formato — classe `btn-contato` junto do botão (definida no bloco de botões do `globals.css`).
  "Loja online" do cabeçalho fica fora desse padrão: link de texto com o carrinho à direita, sem fundo e sem
  borda, ao lado do seletor de idioma (só no desktop; no celular fica no menu lateral) — em `Header.tsx`.
  Botão novo: usar `<Button variant="solid|outline">` ou incluir a classe na lista do bloco de botões do
  `globals.css` — não criar estilo de botão próprio (nada de pílula arredondada). Exceção: WhatsApp.
- Faixas de CTA: vermelho escuro de ponta a ponta com as diagonais, texto branco centralizado — classes `fast-cta-fullwidth fast-cta--loja`
  (`globals.css`). Botões da faixa: `btn-loja-claro` (todos, mesmo quando há dois), `btn-contato` (verde, contato). Usar `<ContextualCta>` quando der.
- Carrosséis no celular: setas redondas nas laterais do card (na altura do meio) e pontinhos embaixo.
  Cards → `<CarrosselMobile>`; Swiper → `<PontosSwiper />` dentro do `<Swiper>`.
- Títulos de artigos do Blog em cards/listas: azul #1A0DAB (como no Google), clicáveis (link para o artigo),
  sublinhado no hover — regra no `globals.css`. Exceção: os cards do destaque (`LibraryHighlight`, Home e páginas de produto) têm capa, símbolo Fast ao lado da categoria e título em preto forte #0B0B0B. "Ler artigo"/"Ver todos os artigos" do destaque (`LibraryHighlight`): link de texto preto, sem caixa.
- Sem cores pastel de "categoria" e sem visual genérico; vermelho só como acento pontual.

## Rastreamento

- GTM (`GTM-M2BPC3G`): instalado num lugar só, no `<head>` do layout raiz via `src/utils/gtm.ts` — vale para
  toda página nova automaticamente (pt, /es, /obrigado, 404). Não colar snippet do GTM/gtag em página nenhuma.
  /admin fica de fora. Consentimento: Consent Mode v2 com padrão "denied"; o gtm.js só baixa depois do aceite.
- Nomes (detalhes e de-para em `RASTREAMENTO.md`): eventos em snake_case (`cta_click`, `generate_lead`,
  `newsletter_signup`, `phone_click`); `cta_id`/`cta_local` em português, minúsculo, sem acento,
  `<área>_<elemento>` (ex.: `home_parcerias_contato`); `cta_local` é a seção, nunca a URL. Todo push no
  dataLayer passa por `src/utils/cta.ts` — não fazer `dataLayer.push` direto em componente, nem usar
  eventos reservados do GTM (`gtm.*`).
- Cliques: `trackCta` (`src/utils/cta.ts`) → evento `cta_click`; abrir site externo com `openWithUtm`.
- Leads: `submitToWebhook` dispara `generate_lead` (sem dados pessoais no dataLayer).
- Atribuição: `src/utils/attribution.ts` (last-paid-click, "tudo ou nada" nos links de saída). Não reescrever a URL.
- Nunca fixar `?_gl=` em links: é gerado por visitante pelo GTM.
