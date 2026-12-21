"use client";

import styled from "@emotion/styled";

export const FranquiaLayout = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--fast-top) 0 var(--fast-section-space);
  color: var(--color-dark);


  /* ── Chamada ─────────────────────────────── */
  & .franquia__hero {
    width: 100%;
    max-width: 760px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
    text-align: center;
  }

  & .franquia__eyebrow {
    margin: 0;
    font-family: var(--font-body);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--color-muted);
  }

  & .franquia__title {
    margin: 0;
    font-family: var(--font-display);
    font-size: clamp(36px, 5.4vw, 64px);
    font-weight: 600;
    line-height: 1.08;
    letter-spacing: -1.5px;
  }

  & .franquia__lead {
    margin: 0;
    max-width: 540px;
    font-family: var(--font-body);
    font-size: 17px;
    line-height: 1.55;
    color: var(--color-muted);
  }

  & .franquia__sobre {
    width: 100%;
    max-width: 760px;
    margin-top: 48px;

    & .franquia__lead {
      max-width: none;
      margin-top: 16px;
    }
  }

  /* ── Perfis ──────────────────────────────── */
  & .franquia__modelos {
    width: 100%;
    max-width: 1120px;
    display: flex;
    flex-direction: column;
    align-items: center;
    scroll-margin-top: 96px;
  }

  /* ── Modelos (Fast Loja x Steel Conecta) ─── */
  & .modelos {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px;
    margin-top: 48px;

    @media (max-width: 900px) {
      grid-template-columns: 1fr;
      margin-top: 36px;
    }
  }

  & .modelo {
    display: flex;
    flex-direction: column;
    border: 1px solid var(--color-border);
    background: var(--color-bg, #fff);
    overflow: hidden;
    text-align: left;
  }

  /* Faixa de identidade de cada modelo no topo do card */
  & .modelo--loja {
    border-top: 4px solid var(--color-brand, #c71920);
  }

  & .modelo--conecta {
    border-top: 4px solid var(--btn-grafite, #2e3338);
  }

  & .modelo__foto {
    position: relative;
    aspect-ratio: 16 / 8;
    background: var(--color-gray-surface, #f0f0f0);

    & > img {
      object-fit: cover;
    }
  }

  & .modelo__logo {
    position: absolute;
    left: 20px;
    bottom: 20px;
    display: inline-flex;
    align-items: center;
    padding: 10px 14px;
    background: #ffffff;
    clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%);

    & img {
      display: block;
      width: auto;
      height: 48px;
      object-fit: contain;

      @media (max-width: 640px) {
        height: 40px;
      }
    }
  }

  & .modelo__corpo {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 32px;

    @media (max-width: 640px) {
      padding: 24px 20px;
    }
  }

  & .modelo__tipo {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    margin: 0;
    font-family: var(--font-body);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.8px;
    text-transform: uppercase;
    color: var(--color-muted);

    & svg {
      width: 16px;
      height: 16px;
      color: var(--color-dark);
    }

    & span:first-of-type {
      color: var(--color-dark);
    }
  }

  & .modelo__titulo {
    margin: 0;
    font-family: var(--font-display);
    font-size: clamp(24px, 2.4vw, 30px);
    font-weight: 600;
    line-height: 1.15;
    letter-spacing: -0.6px;
  }

  & .modelo__resumo,
  & .modelo__para-quem {
    margin: 0;
    font-family: var(--font-body);
    font-size: 15px;
    line-height: 1.6;
    color: var(--color-muted);
  }

  & .modelo__para-quem {
    padding: 14px 16px;
    background: var(--color-gray-surface, #f4f5f6);
    color: var(--color-dark);

    & strong {
      display: block;
      margin-bottom: 4px;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.8px;
      text-transform: uppercase;
    }
  }

  & .modelo__numeros {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin: 4px 0 0;
    padding: 0;
    list-style: none;
    border-top: 1px solid var(--color-border);
    border-bottom: 1px solid var(--color-border);

    & li {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 16px 12px 16px 0;

      & + li {
        padding-left: 12px;
        border-left: 1px solid var(--color-border);
      }
    }
  }

  & .modelo__numero-valor {
    font-family: var(--font-display);
    font-size: clamp(20px, 2vw, 26px);
    font-weight: 600;
    letter-spacing: -0.5px;
    line-height: 1.1;
  }

  & .modelo__numero-rotulo {
    font-family: var(--font-body);
    font-size: 12px;
    line-height: 1.4;
    color: var(--color-muted);
  }

  & .modelo__itens-titulo {
    margin: 4px 0 0;
    font-family: var(--font-body);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.8px;
    text-transform: uppercase;
  }

  & .modelo__itens {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin: 0;
    padding: 0;
    list-style: none;

    & li {
      position: relative;
      padding-left: 18px;
      font-family: var(--font-body);
      font-size: 15px;
      line-height: 1.5;

      &::before {
        content: "";
        position: absolute;
        left: 0;
        top: 0.55em;
        width: 8px;
        height: 8px;
        background: var(--color-dark);
        clip-path: polygon(0 0, 100% 0, 100% 100%);
      }
    }
  }

  & .modelo .modelo__acao {
    margin-top: 12px;
    text-decoration: none;
  }

  & .modelo__acao:hover {
    background: var(--btn-grafite-hover, #1f2327) !important;
    border-color: var(--btn-grafite-hover, #1f2327) !important;
    color: #ffffff !important;
  }

  & .modelo__acao:focus-visible {
    outline: 2px solid var(--color-dark);
    outline-offset: 3px;
  }

  /* ── Comparativo ─────────────────────────── */
  & .comparativo {
    width: 100%;
    margin-top: 72px;

    @media (max-width: 768px) {
      margin-top: 56px;
    }
  }

  & .comparativo__titulo {
    margin: 0 0 24px;
    font-family: var(--font-display);
    font-size: clamp(26px, 3vw, 36px);
    font-weight: 600;
    letter-spacing: -0.8px;
    text-align: left;
  }

  & .comparativo__tabela {
    border-top: 2px solid var(--color-dark);
  }

  & .comparativo__linha {
    display: grid;
    grid-template-columns: 180px minmax(0, 1fr) minmax(0, 1fr);
    gap: 24px;
    padding: 16px 0;
    border-bottom: 1px solid var(--color-border);
    font-family: var(--font-body);
    font-size: 15px;
    line-height: 1.5;
    text-align: left;

    & [role="rowheader"] {
      font-weight: 600;
    }

    & [role="cell"] {
      color: var(--color-muted);
    }

    @media (max-width: 768px) {
      grid-template-columns: 1fr 1fr;
      gap: 6px 16px;

      & [role="rowheader"] {
        grid-column: 1 / -1;
      }

      & [role="cell"]::before {
        content: attr(data-modelo);
        display: block;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.8px;
        text-transform: uppercase;
        color: var(--color-dark);
      }
    }
  }

  & .comparativo__linha--cabecalho {
    padding: 12px 0;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.8px;
    text-transform: uppercase;

    @media (max-width: 768px) {
      display: none;
    }
  }

  & .franquia__modelo-marca {
    margin-bottom: -6px;
    font-family: var(--font-body);
    font-size: 14px;
    font-weight: 600;
    color: var(--color-muted);
  }

  & .franquia__perfis {
    width: 100%;
    max-width: 760px;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
    margin-top: 48px;

    @media (max-width: 640px) {
      grid-template-columns: 1fr;
      margin-top: 36px;
    }
  }

  & .franquia__perfil {
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding: 32px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-card);
    background: var(--color-bg, #fff);
    color: inherit;
    text-align: left;
    text-decoration: none;
    transition: border-color 180ms ease;

    &:hover {
      border-color: var(--color-dark);
    }

    &:focus-visible {
      outline: 2px solid var(--color-dark);
      outline-offset: 4px;
    }

    @media (max-width: 640px) {
      padding: 24px;
    }
  }

  & .franquia__perfil-icone {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border: 1px solid var(--color-border);
    border-radius: 999px;
    color: var(--color-dark);

    & svg {
      width: 20px;
      height: 20px;
    }
  }


  & .franquia__perfil-titulo {
    margin: 0;
    font-family: var(--font-display);
    font-size: 24px;
    font-weight: 600;
    letter-spacing: -0.4px;
  }

  & .franquia__perfil-texto {
    margin: 0;
    flex: 1;
    font-family: var(--font-body);
    font-size: 15px;
    line-height: 1.55;
    color: var(--color-muted);
  }

  /* Ação no padrão dos botões do site: branco com contorno preto; preto no hover do card */
  & .franquia__perfil-acao {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    align-self: flex-start;
    margin-top: 10px;
    padding: 10px 20px;
    border: 1px solid #050505;
    border-radius: 999px;
    background: #ffffff;
    color: #050505;
    font-family: var(--font-body);
    font-size: 14px;
    font-weight: 500;
    max-width: 100%;
    white-space: normal;
    transition: background-color 180ms ease, color 180ms ease;

    & svg {
      width: 16px;
      height: 16px;
    }
  }

  & .franquia__perfil:hover .franquia__perfil-acao,
  & .franquia__perfil:focus-visible .franquia__perfil-acao {
    background: #050505;
    color: #ffffff;
  }

  /* ── Foto ────────────────────────────────── */
  & .franquia__foto {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 7;
    margin-top: 88px;
    overflow: hidden;
    border-radius: var(--radius-imagem);
    background: var(--color-gray-surface, #f0f0f0);

    & img {
      object-fit: cover;
    }

    @media (max-width: 768px) {
      aspect-ratio: 4 / 3;
      margin-top: 56px;
      border-radius: var(--radius-imagem);
    }
  }

  /* ── Números ─────────────────────────────── */
  & .franquia__numeros {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 24px;
    margin: 64px 0 0;
    padding: 0;
    list-style: none;

    @media (max-width: 900px) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      row-gap: 40px;
    }
  }

  & .franquia__numero {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding-left: 22px;
    border-left: 1px solid var(--color-border);
  }

  & .franquia__numero-valor {
    font-family: var(--font-display);
    font-size: clamp(40px, 4.4vw, 56px);
    font-weight: 600;
    line-height: 1;
    letter-spacing: -1.5px;
  }

  & .franquia__numero-titulo {
    margin-top: 10px;
    font-family: var(--font-body);
    font-size: 16px;
    font-weight: 500;
  }

  & .franquia__numero-nota {
    font-family: var(--font-body);
    font-size: 13px;
    line-height: 1.45;
    color: var(--color-muted);
  }

  /* ── Aviso legal (Lei 13.966/2019) ───────── */
  & .franquia__aviso {
    width: 100%;
    max-width: 720px;
    margin: 64px 0 0;
    align-self: flex-start;
    font-family: var(--font-body);
    font-size: 12px;
    line-height: 1.6;
    color: var(--color-muted);
  }

  @media (prefers-reduced-motion: reduce) {
    & .franquia__perfil,
    & .franquia__perfil-acao {
      transition: none;
    }
  }
`;
