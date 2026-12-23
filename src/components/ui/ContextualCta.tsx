"use client";

import styled from "@emotion/styled";
import { usePathname } from "next/navigation";
import { useIdioma } from "@/i18n/useIdioma";
import { LINKS_GRUPO, PAGINA_FRANQUEADO } from "@/components/layout/_data/menuPrincipal";
import { slugRastreio, trackCta } from "@/utils/cta";
import { openContactConversionPopup } from "@/components/forms/ContactConversionFormPopup";
import { ArrowRightIcon, ShoppingCartSimpleIcon } from "@phosphor-icons/react/dist/ssr";

type Copy = readonly [string, string];

type Action = {
  key: string;
  label: Copy;
  href?: string;
  contact?: boolean;
};

type Content = {
  title: Copy;
  description: Copy;
  actions: Action[];
};

const shop: Action = {
  key: "shop",
  label: ["Comprar na loja online", "Comprar en la tienda en línea"],
  href: LINKS_GRUPO.lojaOnline
};

const contact: Action = {
  key: "contact",
  label: ["Fale com um especialista", "Hablar con un especialista"],
  contact: true
};

const content: Record<string, Content> = {
  shop: {
    title: [
      "Tudo para sua obra em um só lugar",
      "Todo para tu obra en un solo lugar"
    ],
    description: [
      "Monte seu carrinho online e finalize o pedido direto no WhatsApp com nossos consultores.",
      "Arma tu carrito en línea y finaliza el pedido directo por WhatsApp con nuestros consultores."
    ],
    actions: [shop]
  },

  steel: {
    title: [
      "Tudo para seu projeto em Steel Frame",
      "Todo para tu proyecto en Steel Frame"
    ],
    description: [
      "Encontre os materiais necessários para sua obra.",
      "Encuentra los materiales necesarios para tu obra."
    ],
    actions: [shop]
  },

  drywall: {
    title: [
      "Encontre as soluções em Drywall",
      "Encuentra soluciones en Drywall"
    ],
    description: [
      "Confira placas, perfis e acessórios para seu projeto.",
      "Consulta placas, perfiles y accesorios para tu proyecto."
    ],
    actions: [shop]
  },

  acoustic: {
    title: [
      "Mais conforto acústico para seu projeto",
      "Más confort acústico para tu proyecto"
    ],
    description: [
      "Conheça nossas soluções de isolamento e tratamento acústico.",
      "Conoce nuestras soluciones de aislamiento y tratamiento acústico."
    ],
    actions: [shop]
  },

  ceilings: {
    title: [
      "Encontre o forro ideal para sua obra",
      "Encuentra el cielorraso ideal para tu obra"
    ],
    description: [
      "Confira nossas opções de materiais e acabamentos.",
      "Consulta nuestras opciones de materiales y terminaciones."
    ],
    actions: [shop]
  },

  wholesale: {
    title: [
      "Condições para compras em grande volume",
      "Condiciones para compras mayoristas"
    ],
    description: [
      "Converse com nossa equipe comercial.",
      "Habla con nuestro equipo comercial."
    ],
    actions: [{
      ...contact,
      label: ["Solicitar cotação", "Solicitar cotización"]
    }]
  },

  contact: {
    title: [
      "Conte com a experiência da Fast",
      "Cuenta con la experiencia de Fast"
    ],
    description: [
      "Nossa equipe está preparada para orientar seu projeto.",
      "Nuestro equipo está preparado para orientar tu proyecto."
    ],
    actions: [contact]
  },

  ecosystem: {
    title: [
      "Conheça as soluções do Grupo Fast",
      "Conoce las soluciones del Grupo Fast"
    ],
    description: [
      "Da fabricação aos projetos de casas e oportunidades de franquia.",
      "Desde la fabricación hasta proyectos de casas y franquicias."
    ],
    actions: [
      {
        key: "homes",
        label: ["Conheça a Fast Homes", "Conoce Fast Homes"],
        href: LINKS_GRUPO.fastHomes
      },
      {
        key: "franchise",
        label: ["Seja um franqueado", "Ser franquiciado"],
        href: PAGINA_FRANQUEADO
      },
      LINKS_GRUPO.maxSteel
        ? {
            key: "factory",
            label: ["Conheça a Max Steel", "Conoce Max Steel"],
            href: LINKS_GRUPO.maxSteel
          }
        : {
            key: "factory-contact",
            label: ["Saiba mais sobre a fábrica", "Conoce nuestra fábrica"],
            contact: true
          }
    ]
  },

  franchise: {
    title: [
      "Pronto para fazer parte da rede Fast?",
      "¿Listo para formar parte de la red Fast?"
    ],
    description: [
      "Conheça o modelo de franquia ou converse com a nossa equipe.",
      "Conoce el modelo de franquicia o habla con nuestro equipo."
    ],
    actions: [
      {
        key: "franchise-site",
        label: ["Conhecer a franquia", "Conocer la franquicia"],
        href: LINKS_GRUPO.franquias
      },
      contact
    ]
  },

  stores: {
    title: [
      "Encontre a Fast perto de você",
      "Encuentra Fast cerca de ti"
    ],
    description: [
      "Conheça nossas unidades e canais de atendimento.",
      "Conoce nuestras tiendas y canales de atención."
    ],
    actions: [{
      key: "stores",
      label: ["Nossas lojas", "Nuestras tiendas"],
      href: "/lojas"
    }]
  },

  loyalty: {
    title: [
      "Aproveite os benefícios do Fidelidade Fast",
      "Aprovecha los beneficios de Fidelidad Fast"
    ],
    description: [
      "Faça parte do nosso programa de fidelidade.",
      "Forma parte de nuestro programa de fidelidad."
    ],
    actions: [{
      key: "register",
      label: ["Participar do programa", "Participar en el programa"],
      href: "https://fidelidade.fastsistemasconstrutivos.com.br/?tab=cadastro"
    }]
  },

  calculator: {
    title: [
      "Já tem sua lista de materiais?",
      "¿Ya tienes tu lista de materiales?"
    ],
    description: [
      "Consulte os produtos disponíveis na loja Fast.",
      "Consulta los productos disponibles en la tienda Fast."
    ],
    actions: [shop]
  }
};

const Band = styled.aside`
  width: 100%;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 18px 24px;
  margin: 28px 0;
  padding: clamp(18px, 2.5vw, 28px);
  border: none;
  border-radius: 0;
  background: var(--color-gray-surface, #f0f0f0);
  color: var(--color-fg);
  font-family: var(--font-body);

  & .fast-cta-copy {
    flex: 1 1 240px;
    min-width: 0;
    display: grid;
    gap: 6px;
  }

  & .fast-cta-title {
    font-size: clamp(17px, 1.6vw, 21px);
    font-weight: 650;
    line-height: 1.3;
    margin: 0;
  }

  & .fast-cta-description {
    font-size: 14px;
    line-height: 1.5;
    color: var(--color-muted);
    margin: 0;
  }

  & .fast-cta-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
  }

  & .fast-cta-action {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    gap: 10px;
    padding: 10px 18px;
    border: 1px solid #050505;
    border-radius: 999px;
    background: #FFFFFF;
    color: #050505;
    font: inherit;
    font-size: 14px;
    font-weight: 500;
    text-align: center;
    text-decoration: none;
    cursor: pointer;
    transition:
      background-color 180ms ease,
      border-color 180ms ease,
      color 180ms ease;
  }

  & .fast-cta-action:hover {
    background: #050505;
    border-color: #050505;
    color: #FFFFFF;
  }

  & .fast-cta-action:focus-visible {
    outline: 2px solid #050505;
    outline-offset: 3px;
  }

  @media (max-width: 600px) {
    margin: 20px 0;

    & .fast-cta-copy {
      flex-basis: 100%;
    }

    & .fast-cta-actions {
      width: 100%;
    }

    & .fast-cta-action {
      flex: 1 1 auto;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    & .fast-cta-action {
      transition: none;
    }
  }
`;

export default function ContextualCta({
  kind,
  slot
}: {
  kind: string;
  slot: string;
}) {
  const { idioma, rota } = useIdioma();
  const pathname = usePathname() || "/";
  const data = content[kind];

  if (!data) return null;

  const pick = (value: Copy) =>
    value[idioma === "es" ? 1 : 0];

  return (
    /* "shop" (Tudo para sua obra em um só lugar): card vermelho com faixas diagonais (estilo no globals.css) */
    <Band className={kind === "shop" ? "fast-cta-fullwidth fast-cta--loja" : "fast-cta-fullwidth"} aria-label={pick(data.title)}>
      <div className="fast-cta-copy">
        <p className="fast-cta-title">
          {pick(data.title)}
        </p>

        <p className="fast-cta-description">
          {pick(data.description)}
        </p>
      </div>

      <div className="fast-cta-actions">
        {data.actions.filter(a => a.contact || a.href).map(action => {
          const label = pick(action.label);
          const id = slugRastreio(
            "cta_contextual_" + (pathname.replace(/^\/+|\/+$/g, "") || "home") +
            "_" + slot + "_" + action.key,
          );

          if (action.contact) {
            return (
              <button
                key={action.key}
                type="button"
                className="fast-cta-action btn-contato"
                onClick={() => {
                  // cta_click é registrado dentro de openContactConversionPopup
                  openContactConversionPopup({
                    buttonId: id,
                    page: pathname,
                    section: slot,
                    label
                  });
                }}
              >
                {label}
              </button>
            );
          }

          const href = action.href!;
          const external = /^https?:\/\//i.test(href);
          const url = external ? href : rota(href);

          return (
            <a
              key={action.key}
              /* faixa "Grupo Fast": só "Seja um franqueado" em vermelho escuro (principal);
                 Fast Homes e Max Steel ficam brancos com contorno preto (secundário), como nas outras faixas */
              /* loja online: vermelho de destaque #D21217 com carrinho e seta (classe no globals.css) */
              className={kind === "ecosystem" ? (action.key === "franchise" ? "fast-cta-action btn-grupo" : "fast-cta-action") : kind === "shop" ? "fast-cta-action btn-loja-claro" : action.key === "shop" ? "fast-cta-action btn-loja-vermelho" : "fast-cta-action"}
              href={url}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              onClick={(e) => {
                trackCta(id, e.currentTarget.href, slot, label);
              }}
            >
              {label}
              {/* carrinho só nos botões que levam à loja online, depois do texto */}
              {action.key === "shop" && <ShoppingCartSimpleIcon className="fast-cta-carrinho" weight="bold" aria-hidden="true" />}
              {/* seta só nos botões vermelhos da loja das outras faixas (no card da loja, só o carrinho) */}
              {kind !== "shop" && action.key === "shop" && <ArrowRightIcon className="fast-cta-seta" weight="bold" aria-hidden="true" />}
            </a>
          );
        })}
      </div>
    </Band>
  );
}
