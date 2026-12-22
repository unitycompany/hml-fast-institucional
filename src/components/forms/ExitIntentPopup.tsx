"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Button from "../ui/Button";
import { MapPinIcon, PlusIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import styled from "@emotion/styled";
import { AnimatePresence, motion } from "framer-motion";
import { openContactConversionPopup } from "./ContactConversionFormPopup";
import { useIdioma } from "@/i18n/useIdioma";
import { trackCta } from "@/utils/cta";
import { publicAsset } from "@/utils/publicAssets";

const SESSION_KEY = "exit-intent-shown";
const FORM_OPENED_KEY = "form-opened";

/** Marca que o usuário já interagiu com algum formulário */
export function markFormOpened() {
    if (typeof sessionStorage !== "undefined") {
        sessionStorage.setItem(FORM_OPENED_KEY, "1");
    }
}

const Overlay = styled(motion.div)`
    position: fixed;
    inset: 0;
    z-index: 998;
    background: rgba(20, 23, 26, 0.55);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
`;

/* Cartão no padrão do site: cantos retos, canto superior direito chanfrado (corte de perfil),
   traço vermelho só como acento. */
const Card = styled(motion.div)`
    --chanfro-card: 22px;
    position: relative;
    width: min(780px, 100%);
    display: grid;
    grid-template-columns: 0.9fr 1.1fr;
    background-color: var(--color-bg, #fff);
    clip-path: polygon(0 0, calc(100% - var(--chanfro-card)) 0, 100% var(--chanfro-card), 100% 100%, 0 100%);
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.25);

    @media (max-width: 720px) {
        grid-template-columns: 1fr;
    }

    & .exit__imagem {
        position: relative;
        min-height: 100%;
        background: #2E3338 center / cover no-repeat;

        &::after {
            content: "";
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, rgba(20, 23, 26, 0) 50%, rgba(20, 23, 26, 0.8) 100%);
        }

        & .exit__logo {
            position: absolute;
            left: 22px;
            bottom: 20px;
            z-index: 1;
            width: 150px;
            height: auto;
        }

        @media (max-width: 720px) {
            display: none;
        }
    }

    & .exit__conteudo {
        display: flex;
        flex-direction: column;
        gap: 18px;
        padding: 44px 40px 32px;

        @media (max-width: 720px) {
            padding: 36px 22px 24px;
            gap: 14px;
        }
    }

    & .exit__close {
        position: absolute;
        top: 14px;
        right: 26px;
        z-index: 1;
        width: 36px;
        height: 36px;
        display: grid;
        place-items: center;
        background: var(--color-bg, #fff);
        border: 1px solid #D5D9DE;
        color: var(--btn-grafite, #2E3338);
        cursor: pointer;
        transition: background-color 0.12s ease-out, color 0.12s ease-out;

        & svg { width: 16px; height: 16px; }

        &:hover { background: var(--btn-grafite, #2E3338); color: #fff; border-color: var(--btn-grafite, #2E3338); }
        &:focus-visible { outline: 2px solid var(--btn-grafite, #2E3338); outline-offset: 2px; }
    }

    & .exit__selo {
        display: flex;
        align-items: center;
        gap: 10px;
        font-family: var(--font-body);
        font-size: 13px;
        font-weight: 600;
        letter-spacing: 0.8px;
        text-transform: uppercase;
        color: var(--btn-grafite, #2E3338);

        & img { width: 22px; height: 22px; flex: none; }
    }

    & .exit__title {
        font-family: var(--font-display);
        font-size: 28px;
        line-height: 1.12;
        font-weight: 600;
        letter-spacing: -0.8px;
        color: var(--color-dark);
        padding-right: 28px;

        /* segunda linha em preto forte (vermelho só no símbolo da Fast) */
        & .exit__title-destaque { display: block; color: #0B0B0B; }

        @media (max-width: 720px) {
            font-size: 24px;
        }
    }

    & .exit__description {
        font-family: var(--font-body);
        font-size: 15px;
        line-height: 1.55;
        color: var(--color-muted);
    }

    /* dúvidas frequentes: perguntas que abrem a resposta */
    & .exit__faq {
        list-style: none;
        margin: 0;
        padding: 0;
        border-top: 1px solid #E3E5E8;

        & li { border-bottom: 1px solid #E3E5E8; }

        & button {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            padding: 13px 2px;
            background: none;
            border: none;
            cursor: pointer;
            font-family: var(--font-body);
            font-size: 14px;
            font-weight: 500;
            line-height: 1.35;
            color: var(--color-dark);
            text-align: left;

            & svg {
                flex: none;
                width: 16px;
                height: 16px;
                color: var(--btn-grafite, #2E3338);
                transition: transform 0.18s ease-out;
            }

            &[aria-expanded="true"] svg { transform: rotate(45deg); }
            &:hover { text-decoration: underline; text-underline-offset: 3px; }
            &:focus-visible { outline: 2px solid #191A1A; outline-offset: 2px; }
        }

        & p {
            margin: 0 0 14px;
            padding-right: 24px;
            font-family: var(--font-body);
            font-size: 13px;
            line-height: 1.55;
            color: var(--color-muted);
        }
    }

    & .exit__buttons {
        display: flex;
        flex-direction: column;
        gap: 10px;

        & > * { width: 100%; justify-content: center; gap: 10px; }
        & svg { width: 18px; height: 18px; flex: none; }
    }

    & .exit__dismiss {
        align-self: center;
        font-family: var(--font-body);
        font-size: 13px;
        color: var(--color-muted);
        cursor: pointer;
        background: none;
        border: none;
        padding: 4px 8px;

        &:hover { text-decoration: underline; color: var(--color-dark); }
    }
`;

/* Respostas só com o que o site já publica (soluções e lojas). */
const DUVIDAS = [
    {
        pergunta: "Quais materiais a Fast oferece?",
        resposta: "Materiais para construção a seco: drywall, steel frame, forros acústicos e acústica (lãs de vidro, de rocha e de PET), com perfis, chapas e complementos.",
    },
    {
        pergunta: "Como escolher os materiais?",
        resposta: "Um especialista Fast indica os materiais certos para o seu projeto. Clique em \"Falar com especialista\" e conte sobre a sua obra.",
    },
    {
        pergunta: "Onde fica a loja mais próxima?",
        resposta: "Em \"Encontrar uma loja\" você vê as lojas Fast perto de você, com endereço e contato.",
    },
];

const EXIT_TITLE = "Ei, volte! 👋 — Fast Sistemas Construtivos";
const IMAGEM = "/others/cenario-com-uso-de-drywall-fast-sistemas-construtivos.webp";

export default function ExitIntentPopup() {
    const { t, rota } = useIdioma();
    const [visible, setVisible] = useState(false);
    const [aberta, setAberta] = useState<number | null>(null);
    const hasTriggered = useRef(false);
    const originalTitle = useRef<string>("");
    const cardRef = useRef<HTMLDivElement>(null);

    const close = useCallback(() => {
        setVisible(false);
        document.body.style.overflow = "";
        // Restaura o título original
        if (originalTitle.current) {
            document.title = originalTitle.current;
        }
    }, []);

    const handleContact = useCallback(() => {
        close();
        // Pequeno delay para o popup fechar antes de abrir o formulário
        setTimeout(() => openContactConversionPopup({ buttonId: "exit_intent_contato", section: "exit-intent", label: "Falar com especialista" }), 200);
    }, [close]);

    const handleLojas = useCallback(() => {
        const href = rota("/lojas");
        trackCta("exit_intent_lojas", href, "exit-intent", "Encontrar uma loja");
        close();
        window.location.href = href;
    }, [close, rota]);

    useEffect(() => {
        // Não mostra se já mostrou nesta sessão
        if (sessionStorage.getItem(SESSION_KEY)) return;

        const DELAY_MS = 5000; // Espera 5s antes de ativar o listener
        let active = true;

        const handleMouseLeave = (e: MouseEvent) => {
            // Só dispara quando o mouse sai pelo topo da janela
            if (e.clientY > 0) return;
            if (hasTriggered.current) return;

            // Não mostra se o usuário já abriu algum formulário
            if (sessionStorage.getItem(FORM_OPENED_KEY)) return;

            hasTriggered.current = true;
            sessionStorage.setItem(SESSION_KEY, "1");
            document.body.style.overflow = "hidden";
            // Salva título original e troca
            originalTitle.current = document.title;
            document.title = t(EXIT_TITLE);
            setVisible(true);
        };

        const timeoutId = setTimeout(() => {
            if (active) {
                document.addEventListener("mouseleave", handleMouseLeave);
            }
        }, DELAY_MS);

        return () => {
            active = false;
            clearTimeout(timeoutId);
            document.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, [t]);

    // Esc fecha; foco vai para o botão principal ao abrir
    useEffect(() => {
        if (!visible) return;
        const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
        document.addEventListener("keydown", onKey);
        const id = setTimeout(() => cardRef.current?.querySelector<HTMLButtonElement>(".exit__buttons button")?.focus(), 50);
        return () => { document.removeEventListener("keydown", onKey); clearTimeout(id); };
    }, [visible, close]);

    return (
        <AnimatePresence>
            {visible ? (
                <Overlay
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={(e) => {
                        if (e.target === e.currentTarget) close();
                    }}
                >
                    <Card
                        ref={cardRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="exit-intent-titulo"
                        aria-describedby="exit-intent-texto"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 16 }}
                        transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
                    >
                        <div
                            className="exit__imagem"
                            style={{ backgroundImage: `url(${IMAGEM})` }}
                            role="img"
                            aria-label={t("Parede de drywall em ambiente interno")}
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img className="exit__logo" src={publicAsset("logo-fast-sistemas-construtivos-2026-white.webp")} alt="" aria-hidden="true" />
                        </div>

                        <div className="exit__conteudo">
                            <button type="button" className="exit__close" aria-label={t("Fechar")} onClick={close}>
                                <XIcon />
                            </button>

                            <span className="exit__selo">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={publicAsset("icon-fast-sistemas-construtivos.svg")} alt="" aria-hidden="true" />
                                {t("Antes de sair")}
                            </span>

                            <h2 id="exit-intent-titulo" className="exit__title">
                                {t("Ficou com")}{" "}
                                <span className="exit__title-destaque">{t("alguma dúvida?")}</span>
                            </h2>

                            <p id="exit-intent-texto" className="exit__description">
                                {t("Veja as respostas ou converse com um especialista Fast.")}
                            </p>

                            <ul className="exit__faq">
                                {DUVIDAS.map((d, i) => (
                                    <li key={d.pergunta}>
                                        <button
                                            type="button"
                                            aria-expanded={aberta === i}
                                            aria-controls={`exit-duvida-${i}`}
                                            onClick={() => setAberta(aberta === i ? null : i)}
                                        >
                                            {t(d.pergunta)}
                                            <PlusIcon weight="bold" aria-hidden="true" />
                                        </button>
                                        {aberta === i ? (
                                            <p id={`exit-duvida-${i}`}>{t(d.resposta)}</p>
                                        ) : null}
                                    </li>
                                ))}
                            </ul>

                            <div className="exit__buttons">
                                <Button variant="contact" onClick={handleContact}>
                                    {t("Falar com especialista")}
                                    <WhatsAppIcon className="fast-contact-icon" />
                                </Button>
                                <Button variant="outline" onClick={handleLojas}>
                                    <MapPinIcon weight="bold" aria-hidden="true" />
                                    {t("Encontrar uma loja")}
                                </Button>
                            </div>

                            <button className="exit__dismiss" onClick={close} type="button">
                                {t("Agora não")}
                            </button>
                        </div>
                    </Card>
                </Overlay>
            ) : null}
        </AnimatePresence>
    );
}
