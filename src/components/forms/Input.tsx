"use client";

import styled from "@emotion/styled";
import Icon, { type IconSvg } from "../icons/Icon";
import React from "react";
import { useIdioma } from "@/i18n/useIdioma";

const Label = styled.label`
    border: 1px solid var(--color-border);
    min-height: var(--control-height);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 18px;
    width: fit-content;
    border-radius: var(--radius-field);
    background-color: var(--color-surface);

    &:focus-within {
        outline: 2px solid var(--color-accent);
        outline-offset: 2px;
    }

    & > input {
        border: none;
        background-color: transparent;
        flex: 1;
        font-family: var(--font-body);
        color: var(--color-fg);
        font-weight: 400;
        font-size: 16px;
        width: auto;
        min-width: 0;

        &:focus {
            outline: none;
        }

        &::placeholder {
            color: var(--color-muted);
            font-weight: 400;
        }
    }

    & > svg {
        width: 20px;
        height: 20px;
        color: var(--color-fg);
        fill: var(--color-fg);
    }

    & > button {
        border: none;
        background: transparent;
        padding: 0;
        margin: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        color: var(--color-fg);

        & > svg {
            width: 20px;
            height: 20px;
            color: var(--color-fg);
            fill: var(--color-fg);
        }
    }
`

type NativeInputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">;

interface InputProps extends NativeInputProps {
    type: string;
    icon?: IconSvg;
    className?: string;
    onIconClick?: () => void;
    iconAriaLabel?: string;
}

export default function Input({
    type,
    required = true,
    placeholder = 'Digite aqui...',
    className,
    id,
    icon: IconComponent,
    onIconClick,
    iconAriaLabel = "Ativar",
    ...inputProps
}: InputProps) {
    const { t } = useIdioma();
    return (
        <>
            <Label 
                className={className}
            >
                <input 
                    type={type} 
                    required={required} 
                    placeholder={t(placeholder)} 
                    id={id}  
                    {...inputProps}
                />
                {IconComponent ? (
                    onIconClick ? (
                        <button type="button" onClick={onIconClick} aria-label={t(iconAriaLabel)}>
                            <Icon svg={IconComponent} aria-hidden="true" focusable="false" />
                        </button>
                    ) : (
                        <Icon svg={IconComponent} aria-hidden="true" focusable="false" />
                    )
                ) : null}
            </Label>
        </>
    )
}