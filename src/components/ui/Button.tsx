import React from "react";
import styled from "@emotion/styled";
import Link from "next/link";

type ButtonVariant = "solid" | "outline";

const ButtonContainer = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px 18px;
    width: max-content;
    white-space: nowrap;
    border-radius: var(--radius-all);
    font-family: var(--font-body);
    color: var(--color-fg);
    border: none;
    font-size: 18px;
    letter-spacing: -1px;
    font-weight: 400;
    line-height: 100%;
    cursor: pointer;

    &.ui-button--solid,
    &.ui-button--outline {
        position: relative;
        isolation: isolate;
        overflow: hidden;
        border: 1px solid var(--btn-border);
        background-color: transparent;
        color: var(--btn-fg);
        transition: color 0.12s ease-out, border-color 0.12s ease-out;

        --btn-color: var(--color-dark);
        --btn-on: var(--color-bg);

        &::before {
            content: "";
            position: absolute;
            inset: 0;
            border-radius: var(--radius-all);
            background-color: var(--btn-color);
            opacity: var(--btn-fill);
            transition: opacity 0.125s ease-out;
            z-index: -1;
        }

        &:hover {
            color: var(--btn-fg-hover);
            border-color: var(--btn-border-hover);
        }

        &:hover::before {
            opacity: var(--btn-fill-hover);
        }
    }

    &.ui-button--solid {
        --btn-fill: 1;
        --btn-fill-hover: 0;
        --btn-fg: var(--btn-on);
        --btn-fg-hover: var(--btn-color);
        --btn-border: transparent;
        --btn-border-hover: var(--btn-color);
    }

    &.ui-button--outline {
        --btn-fill: 0;
        --btn-fill-hover: 1;
        --btn-fg: var(--btn-color);
        --btn-fg-hover: var(--btn-on);
        --btn-border: var(--btn-color);
        --btn-border-hover: transparent;
    }

    &[aria-disabled="true"] {
        cursor: not-allowed;

        &:hover {
            color: var(--btn-fg);
            border-color: var(--btn-border);
        }

        &:hover::before {
            opacity: var(--btn-fill);
        }
    }

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }

    @media (prefers-reduced-motion: reduce) {
        &.ui-button--solid,
        &.ui-button--outline {
            transition: none;

            &:hover {
                transform: none;
            }

            &::before {
                transition: none;
            }
        }
    }
`

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
};

const ButtonLinkContainer = ButtonContainer.withComponent(Link);

type ButtonLinkProps = Omit<React.ComponentPropsWithoutRef<typeof Link>, "as"> & {
    variant?: ButtonVariant;
};

export function ButtonLink({ className, variant = "solid", ...props }: ButtonLinkProps) {
    return (
        <ButtonLinkContainer
            {...props}
            className={[`ui-button--${variant}`, className].filter(Boolean).join(" ")}
        />
    );
}

export default function Button({
    children,
    className,
    type = "button",
    variant = "solid",
    ...props
}: ButtonProps) {

    const variantClass = variant ? `ui-button--${variant}` : undefined;
    const computedClassName = [variantClass, className].filter(Boolean).join(" ");

    return <ButtonContainer
        className={computedClassName}
        type={type}
        {...props}
    >
        {children}
    </ButtonContainer>
}
