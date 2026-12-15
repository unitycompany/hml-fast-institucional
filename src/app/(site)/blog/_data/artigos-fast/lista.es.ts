/* Artigos do blog: metadados em espanhol (mesmo slug), gerados do CMS FAST por scripts/blog-do-cms.mjs.
   O texto traduzido fica em conteudo/<slug>.json. Não edite à mão: use a aba Espanhol do artigo no CMS. */

import type { ArtigoEs } from "../posts.es";
import lista from "./lista.es.json";

export const ARTIGOS_FAST_ES = lista as Record<string, ArtigoEs>;
