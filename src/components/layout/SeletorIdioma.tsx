"use client";

import styled from "@emotion/styled";
import { usePathname } from "next/navigation";
import { contraparte, HTML_LANG, idiomaDoCaminho } from "@/i18n/idioma";
import { BandeiraBrasil, BandeiraParaguai } from "./Bandeiras";

// A pílula inteira é um link para o outro idioma: na LP Varejo, a metade do idioma ativo não era link e parecia quebrada.
const Pilula = styled.a`
  display: flex;
  align-items: center;
  gap: 2px;
  width: max-content;
  padding: 3px;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: var(--color-bg);
  text-decoration: none;
  transition: border-color var(--dur-normal) var(--ease-standard);

  &:hover {
    border-color: var(--color-dark);
  }

  & > span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 30px;
    padding: 0 11px 0 8px;
    border-radius: 999px;
    font-family: var(--font-body);
    font-size: 12px;
    line-height: 1;
    letter-spacing: 0.06em;
    white-space: nowrap;
  }

  & .idioma__atual {
    background: var(--color-dark);
    color: var(--color-bg);
    font-weight: 600;
  }

  & .idioma__outro {
    color: var(--color-dark);
    font-weight: 500;
  }

  & .bandeira {
    flex: none;
    border-radius: 2px;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.08);
  }
`;

export default function SeletorIdioma({ className }: { className?: string }) {
  const pathname = usePathname();
  const idioma = idiomaDoCaminho(pathname);
  const outro = idioma === "pt" ? "es" : "pt";
  const AtualBandeira = idioma === "pt" ? BandeiraBrasil : BandeiraParaguai;
  const OutraBandeira = idioma === "pt" ? BandeiraParaguai : BandeiraBrasil;

  return (
    <Pilula
      className={className}
      href={contraparte(pathname)}
      hrefLang={HTML_LANG[outro]}
      lang={HTML_LANG[outro]}
      aria-label={outro === "es" ? "Ver el sitio en español" : "Ver o site em português"}
    >
      <span className="idioma__atual">
        <AtualBandeira />
        {idioma === "pt" ? "BR" : "ES"}
      </span>
      <span className="idioma__outro">
        <OutraBandeira />
        {outro === "pt" ? "BR" : "ES"}
      </span>
    </Pilula>
  );
}
