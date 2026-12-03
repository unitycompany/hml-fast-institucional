import type { MetadataRoute } from "next";
import { SITE_URL } from "@/app/seo";

export const dynamic = "force-static";

// mesmo domínio do canonical (o sem www redireciona para o www)
const siteUrl = SITE_URL;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      // Explicitly allow AI and LLM crawlers
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",      // busca do ChatGPT (é quem cita sites nas respostas)
          "ChatGPT-User",
          "Google-Extended",
          "anthropic-ai",
          "ClaudeBot",
          "Claude-SearchBot",
          "Claude-User",
          "Bytespider",
          "CCBot",
          "PerplexityBot",
          "Perplexity-User",
          "Applebot-Extended",
        ],
        allow: "/",
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
