// Verificação do Google Search Console. Fica como rota (igual ao llms.txt) e não em public/:
// com trailingSlash na Vercel, o arquivo .html de public/ só respondia em "/google…/" e o
// endereço exato "/google4a92c1adbc094d1c.html", que o Google consulta, dava 404.
export const dynamic = "force-static";

export function GET() {
  return new Response("google-site-verification: google4a92c1adbc094d1c.html", {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
