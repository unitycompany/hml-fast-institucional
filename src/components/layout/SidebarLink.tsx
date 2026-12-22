"use client";
import styled from "@emotion/styled";
import Icon, { type IconSvg } from "../icons/Icon";
import React, { useState } from "react";
import Text from "../ui/Text";
import { motion } from "framer-motion";
import { useIdioma } from "@/i18n/useIdioma";

type SidebarLinkContainerProps = {
    colorKey?: string;
    $isActive?: boolean;
};

const SidebarLinkContainer = styled("button", {
    shouldForwardProp: (prop) => prop !== "colorKey" && prop !== "$isActive",
})<SidebarLinkContainerProps>`
    display: flex;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 12px;
    width: 100%;
    cursor: pointer;
    background: ${(props) => props.$isActive ? `${props.colorKey}10` : "transparent"};
    border: none;
    border-left: 2px solid ${(props) => props.$isActive ? (props.colorKey || "var(--color-dark)") : "transparent"};
    padding: ${(props) => props.$isActive ? "8px" : "0"};
    border-radius: ${(props) => props.$isActive ? "0 8px 8px 0" : "0"};
    transition: all 0.2s ease;

    &:hover {
        border-left: ${(props) => props.$isActive ? `2px solid ${props.colorKey || "var(--color-dark)"}` : `2px solid ${props.colorKey || "var(--color-dark)"}`};
        padding: ${(props) => props.$isActive ? "8px" : "0 8px"};
        background: ${(props) => props.$isActive ? `${props.colorKey}10` : "transparent"};
        border-radius: ${(props) => props.$isActive ? "0 8px 8px 0" : "0"};
    } 

    & .sidebar__content {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: center;
        gap: 4px;
        width: 80%;

        & .sidebar__title {
            font-weight: ${(props) => props.$isActive ? "500" : "400"};
            font-size: 16px;
            color: ${(props) => props.$isActive ? (props.colorKey || "var(--color-dark)") : "var(--color-dark)"};
            font-family: var(--font-display);
            letter-spacing: -0.4px;
            text-align: left;
            line-height: 1;
        }

        & .sidebar__description {
            font-weight: 400;
            font-size: 12px;
            color: var(--color-muted);
            font-family: var(--font-body);
            line-height: 1.1;
            letter-spacing: -0.2px;
            text-align: left;
        }
    }
`

const IconWrapper = styled(motion.div)`
    display: flex;
    align-items: center;
    justify-content: center;

    & > svg {
        width: 32px;
        height: 32px;

        @media (max-width: 768px) {
            width: 28px;
            height: 28px;
        }
    }

    /* símbolo real da empresa no lugar do ícone (mesmo tamanho do ícone) */
    & > .logo-empresa {
        flex-shrink: 0;
        width: 30px;
        height: 30px;
        object-fit: contain;

        @media (max-width: 768px) {
            width: 28px;
            height: 28px;
        }
    }

    /* Logos dos canais de contato: bloco quadrado neutro, todos do mesmo tamanho */
    &.icone--bloco {
        flex-shrink: 0;
        width: 40px;
        height: 40px;
        border: 1px solid var(--color-border);
        border-radius: 10px;
        background: #FFFFFF;
        box-shadow: 0 1px 2px rgba(16, 24, 40, 0.05);

        & > svg {
            width: 20px;
            height: 20px;

            @media (max-width: 768px) {
                width: 20px;
                height: 20px;
            }
        }
    }
`;

const iconAnimation = {
    idle: {
        rotate: 0,
        scale: 1,
    },
    active: {
        rotate: [0, -8, 8, -5, 5, 0],
        scale: [1, 1.05, 1],
        transition: {
            rotate: {
                duration: 0.6,
                ease: "easeInOut" as const,
                repeat: Infinity,
                repeatDelay: 2,
            },
            scale: {
                duration: 0.3,
                ease: "easeOut" as const,
            },
        },
    },
};

interface SidebarLinkProps {
    icon?: IconSvg;
    /** ícone dentro de um bloco quadrado (logos de contato) */
    iconeEmBloco?: boolean;
    title: string;
    description: string;
    colorKey?: string;
    onClick: () => void;
    isActive?: boolean;
}

export default function SidebarLink({
    icon: IconComponent,
    iconeEmBloco = false,
    colorKey,
    onClick,
    title = 'Default',
    description = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    isActive = false,
}: SidebarLinkProps) {
    const { t } = useIdioma();
    const [isHovered, setIsHovered] = useState(false);
    const shouldAnimate = isActive || isHovered;

    return <SidebarLinkContainer 
        onClick={onClick} 
        colorKey={colorKey} 
        $isActive={isActive}
        aria-label={`${t(title)}: ${t(description)}`}
        aria-current={isActive ? "page" : undefined}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
    >
        {IconComponent ? (
            <IconWrapper
                className={iconeEmBloco ? "icone--bloco" : undefined}
                initial="idle"
                animate={shouldAnimate ? "active" : "idle"}
                variants={iconAnimation}
            >
                <Icon svg={IconComponent} color={colorKey} weight="light" aria-hidden="true" />
            </IconWrapper>
        ) : null}
        <aside className="sidebar__content">
            <Text as="h6" className="sidebar__title">
                {t(title)}
            </Text>
            <Text as="p" className="sidebar__description">
                {t(description)}
            </Text>
        </aside>
    </SidebarLinkContainer>
}