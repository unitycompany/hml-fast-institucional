"use client";

import styled from "@emotion/styled";

export const FranquiaLayout = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 120px 0 72px;
  color: var(--color-dark);

  @media (max-width: 768px) {
    padding: 40px 0 48px;
  }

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
    color: var(--color-brand, #c71920);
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
    max-width: 760px;
    scroll-margin-top: 96px;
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
    border-radius: 16px;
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
    border-radius: 24px;
    background: var(--color-gray-surface, #f0f0f0);

    & img {
      object-fit: cover;
    }

    @media (max-width: 768px) {
      aspect-ratio: 4 / 3;
      margin-top: 56px;
      border-radius: 18px;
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
