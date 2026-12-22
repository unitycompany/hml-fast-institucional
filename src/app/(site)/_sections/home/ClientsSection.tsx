"use client";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import PublicImage from "@/components/ui/PublicImage";
import { motion } from "framer-motion";
import { useSectionMotion } from "@/utils/motion";
import { useConteudo } from "@/components/ConteudoCms";

const ClientsContainer = styled(motion.section)`
  width: 100%;
  /* faixa mais compacta: menos espaço em branco acima, abaixo e entre o título e os logos */
  padding: 16px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24px;

  @media (max-width: 768px) {
    padding: 8px 0;
    gap: 18px;
  }

  /* etiqueta e título à esquerda, no mesmo alinhamento de "Parcerias" e "Blog Fast" */
  & .texts {
      display: flex;
      align-self: stretch;
      align-items: flex-start;
      justify-content: flex-start;
      /* etiqueta "Confiam na Fast" em cima do título, como nas outras seções */
      gap: 10px;
      flex: 1;
      flex-direction: column;
      max-width: 100%;

      @media (max-width: 768px) {
          gap: 8px;
      }

      &__title {
          font-size: 38px;
          line-height: 100%;
          font-weight: 500;
          letter-spacing: -1px;
          color: var(--color-dark);
          font-family: var(--font-display);
          max-width: min(600px, 100%);
          min-width: 0;
          text-align: left;

          @media (max-width: 768px) {
              font-size: 28px;
          }
      }
  }
`

/* Faixa contínua de logos (só CSS, com transform): roda sem parar, sem trancos de autoplay e sem
   trabalho de JavaScript durante a rolagem da página. Pausa ao passar o mouse. */
const Faixa = styled.div`
  width: 100%;
  overflow: hidden;
  position: relative;

  & .faixa__trilho {
      display: flex;
      width: max-content;
      animation: clientesFaixa var(--dur-pc) linear infinite;
      will-change: transform;
      backface-visibility: hidden;

      @media (max-width: 768px) {
          animation-duration: var(--dur-cel);
      }
  }

  &:hover .faixa__trilho { animation-play-state: paused; }

  & .faixa__item {
      flex: 0 0 230px;
      height: 180px;
      margin-right: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid var(--color-border);
      border-radius: 4px;
      background: #FFFFFF;

      @media (max-width: 768px) {
          flex-basis: 110px;
          height: 120px;
      }
  }

  & .carousel_image {
      width: 120px;
      height: 120px;
      object-fit: contain;
      object-position: center;

      @media (max-width: 768px) {
          width: 72px;
          height: 72px;
      }
  }

  @keyframes clientesFaixa {
      from { transform: translate3d(0, 0, 0); }
      to { transform: translate3d(-50%, 0, 0); }
  }

  @media (prefers-reduced-motion: reduce) {
      & .faixa__trilho { animation: none; }
  }
`

// Clientes: lista "Clientes" do CMS FAST (padrão em src/content/editavel.ts)

export default function ClientsSection() {
  const { t } = useIdioma();
  const sectionMotion = useSectionMotion();
  const conteudo = useConteudo();
  const clients = conteudo.logosClientes.map((c, i) => ({ id: i, name: c.nome, logoUrl: c.logo }));

  return <ClientsContainer aria-label={t("Nossos clientes")} {...sectionMotion}>
    <header className="texts">
      <Text as="span" className="rotulo">{t("Confiam na Fast")}</Text>
      <Text as="h2" className="texts__title" id="clients-title">
        {t(conteudo.clientes.titulo)}
      </Text>
    </header>
    <Faixa
      role="region"
      aria-labelledby="clients-title"
      style={{
        // velocidade: ~1,6 s por logo no computador e ~1,1 s no celular
        ["--dur-pc" as string]: `${Math.max(clients.length, 1) * 1.6}s`,
        ["--dur-cel" as string]: `${Math.max(clients.length, 1) * 1.1}s`,
      }}
    >
      <ul className="faixa__trilho" style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {[...clients, ...clients].map((client, i) => (
          <li
            key={`${client.id}-${i}`}
            className="faixa__item"
            aria-hidden={i >= clients.length ? true : undefined}
          >
            <PublicImage
              src={client.logoUrl}
              alt={i >= clients.length ? "" : `${t("Logo")} ${client.name}`}
              title={client.name}
              loading="eager"
              className="carousel_image"
            />
          </li>
        ))}
      </ul>
    </Faixa>

  </ClientsContainer>;
}
