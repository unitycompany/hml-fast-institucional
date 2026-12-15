/* Artigos do blog: metadados em português, gerados do CMS FAST por scripts/blog-do-cms.mjs antes de cada publicação.
   O texto de cada artigo fica em conteudo/<slug>.json e é lido no servidor (servidor.ts). Não edite à mão: use o CMS. */

import type { BlogPost } from "../posts";
import lista from "./lista.json";

export const ARTIGOS_FAST = lista as BlogPost[];
