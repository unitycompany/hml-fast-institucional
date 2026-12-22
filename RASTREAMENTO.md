# Rastreamento — site institucional Fast

Container: **GTM-M2BPC3G**, instalado num lugar só (`src/utils/gtm.ts`, no `<head>` do layout raiz).
Vale para todas as páginas, inclusive páginas novas, `/es`, `/obrigado`, `/es/gracias` e 404. `/admin` fica de fora.
Consent Mode v2: padrão `denied`; o `gtm.js` só baixa depois que o visitante aceita os cookies.

## Padrão de nomes

| O quê | Regra | Exemplo |
|---|---|---|
| Evento | snake_case; nome do GA4 quando existir | `cta_click`, `generate_lead` |
| `cta_id` | português, minúsculo, sem acento, `a-z 0-9 _`, `<área>_<elemento>[_<detalhe>]` | `home_parcerias_contato` |
| `cta_local` | seção da página, mesmo formato; nunca URL (sem seção → `conteudo`) | `header_menu`, `hero_atacado` |
| `page_url` | domínio + caminho, sem parâmetros | `https://…/drywall/` |

O formato de `cta_id`/`cta_local` é aplicado automaticamente em `src/utils/cta.ts`.
Todo `dataLayer.push` passa por esse arquivo; não usar eventos reservados do GTM (`gtm.*`).

## Eventos

| Evento | Quando | Parâmetros |
|---|---|---|
| `cta_click` | clique em botão/link (menu, CTAs, saída) | `cta_id`, `cta_url`, `cta_local`, `cta_label`, `cta_externo`, `page_url` |
| `generate_lead` | formulário enviado com sucesso (conversão) | `form_name`, `form_id`, `cta_id`, `cta_local`, `product_id`, `page_url` (+ franquia: `variante`, `publico`, `capital_investimento`, `estado`, `utm_source`) |
| `newsletter_signup` | inscrição na newsletter | `page_url` |
| `phone_click` | clique em link `tel:` | `click_url`, `click_label`, `click_type`, `page_url` |
| `consent_default` / `consent_update` | estado do consentimento (legado; o Consent Mode oficial já é enviado via `gtag('consent', …)`) | `consent` |

## Dados enviados nos formulários (webhook)

Todo formulário monta o envio em `src/utils/webhook.ts` (`buildFormPayload`); o da franquia monta o próprio
(`FormularioFranquia.tsx`) com os mesmos campos extras. Nada disso vai para o dataLayer.

| Grupo | Campos |
|---|---|
| Lead | `name`, `email`, `phone_raw`, `phone_e164` (+ `motivo`, `estado`, `cidade` no contato/WhatsApp) |
| Origem (last-paid-click, `attribution.ts`) | `utm_source/medium/campaign/content/term/id`, `gclid`, `gbraid`, `wbraid`, `fbclid`, `msclkid`, `ttclid`, `igshid`, `gad_source`, `gad_campaignid` |
| Entrada | `attribution_landing_url`, `attribution_captured_at`, `attribution_referrer`, `session_landing_page`, `session_started_at`, `session_referrer` |
| Cookies de anúncio (só existem após o aceite de cookies) | `fbp` (_fbp), `fbc` (_fbc; sem o cookie, montado do `fbclid` no formato `fb.1.<ms>.<fbclid>`), `ga_client_id` (do _ga), `gcl_aw`, `gcl_au` |
| Aparelho | `device_category`, `browser`, `os`, `user_agent`, `browser_language`, `screen_resolution`, `viewport_size`, `timezone` |
| Botão | `button_id`, `button_label`, `button_page`, `button_section` |

## De-para — ajustar no GTM antes de publicar (dezembro/2026)

**Eventos**

| Antes | Agora | O que mudar no container |
|---|---|---|
| `gtm.click` "fabricado" no clique de telefone | `phone_click` | acionador de telefone vira "Evento personalizado = `phone_click`", com as variáveis de camada de dados `click_url`/`click_label` (as variáveis nativas Click URL/Element deixam de vir preenchidas nesse clique) |
| `generate_lead` da franquia só com `form_name`, `variante`, `publico`, `capital_investimento`, `estado`, `utm_source` | mesmos campos + `form_id = franquia`, `cta_local = formulario_franquia`, `page_url` | nada obrigatório (só acrescentou campos) |
| `page_url` do `cta_click` com parâmetros (UTM, gclid…) | sem parâmetros | conferir filtros/regex que dependiam da query string |

**`cta_id`** (também muda o `button_id` enviado ao CRM; o `form_name` do CRM não mudou)

| Antes | Agora |
|---|---|
| `contact_form` | `contato_form` |
| `about_hero_cta` | `sobre_hero_contato` |
| `about_service_specialist` | `servico_sobre_especialista` |
| `advantages_service_cta` | `servico_vantagens_contato` |
| `exit_intent_popup` | `exit_intent_contato` |
| `hero_atacado_cta` | `atacado_hero_contato` |
| `hero_atacado_site` | `atacado_hero_site` |
| `hero_details_cta` | `produto_hero_contato` |
| `product_details_header` | `produto_detalhes_contato` |
| `home_partnerships_cta` | `home_parcerias_contato` |
| `home_product_sales_cta` | `home_produtos_contato` |
| `search_bar_contact` | `busca_resultados_contato` |
| `search_bar_empty_contact` | `busca_sem_resultados_contato` |
| `whatsapp_floating_button` | `whatsapp_flutuante` |
| `product_form_<id>` / `product_form` | `produto_form_<id>` / `produto_form` |
| `library_<seção>` / `library_<seção>_<artigo>` | `biblioteca_destaque_<seção>` / `biblioteca_destaque_<seção>_<artigo>` |
| `contextual__<página>__<slot>_<ação>` (com hífens e "_" duplo) | `cta_contextual_<página>_<slot>_<ação>` (ex.: `cta_contextual_drywall_after_products_contact`) |

**`cta_local`**

| Antes | Agora |
|---|---|
| kebab-case (`hero-atacado`, `exit-intent`, `after-products`, `search-results`, `biblioteca-artigos`) | snake_case (`hero_atacado`, `exit_intent`, `after_products`, `search_results`, `biblioteca_artigos`) |
| caminho da página (`/drywall/`) no formulário de produto e nos links sem seção | `produto` / `conteudo` |

Ainda com termos em inglês (mantidos para não mudar o `form_name` do CRM): os slots e ações dos CTAs
contextuais (`after_products`, `contact`, `shop`…) e as seções `search_results`/`search_no_results`.
