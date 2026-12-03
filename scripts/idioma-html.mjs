// O site tem um layout raiz só, com lang="pt-BR". Depois do build, as páginas de /es saem com o idioma certo no HTML,
// sem mover as rotas em português para outro layout raiz.
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RAIZ = join("out", "es");
let total = 0;

function percorrer(pasta) {
  for (const nome of readdirSync(pasta)) {
    const caminho = join(pasta, nome);
    if (statSync(caminho).isDirectory()) {
      percorrer(caminho);
    } else if (nome.endsWith(".html")) {
      const html = readFileSync(caminho, "utf8");
      // a Vercel põe outros atributos antes do lang (<html data-dpl-id="..." lang="pt-BR">)
      const novo = html.replace(/(<html\b[^>]*?\slang=")pt-BR"/, '$1es"');
      if (novo !== html) {
        writeFileSync(caminho, novo);
        total += 1;
      }
    }
  }
}

percorrer(RAIZ);
console.log(`idioma-html: ${total} páginas com lang="es"`);
