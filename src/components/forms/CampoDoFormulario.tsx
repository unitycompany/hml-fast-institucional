"use client";

import type { ReactNode } from "react";
import styled from "@emotion/styled";
import { CaretDownIcon, EnvelopeIcon, PhoneCallIcon, User } from "@phosphor-icons/react/dist/ssr";
import { respostaOk, telefoneDigitado, type CampoForm } from "@/content/formularios";
import { useIdioma } from "@/i18n/useIdioma";
import AnimatedCheckbox from "./AnimatedCheckbox";
import Input from "./Input";

const Caixa = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    width: 100%;
    min-width: 0;

    & .campo__area {
        width: 100%;
        min-height: 92px;
        padding: 12px 18px;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-field);
        background: var(--color-surface);
        color: var(--color-fg);
        font: 400 16px/1.4 var(--font-body);
        resize: vertical;

        &:focus { outline: none; border-color: #191A1A; }
        &::placeholder { color: var(--color-muted); }
    }

    & .campo__marcar {
        display: flex;
        align-items: center;
        gap: 10px;
        font: 400 14px/1.4 var(--font-body);
        color: var(--color-fg);
        cursor: pointer;
    }

    /* lista de opções onde o formulário não tem um visual próprio para ela */
    & .campo__lista {
        position: relative;
        display: flex;
        align-items: center;
        width: 100%;

        & select {
            width: 100%;
            min-height: var(--control-height);
            appearance: none;
            padding: 12px 44px 12px 18px;
            border: 1px solid var(--color-border);
            border-radius: var(--radius-field);
            background: var(--color-surface);
            color: var(--color-muted);
            font: 400 16px/1.2 var(--font-body);
            cursor: pointer;

            &.is-selected { color: var(--color-fg); }
            &:focus { outline: none; border-color: #191A1A; }
        }
        & svg { position: absolute; right: 18px; width: 16px; height: 16px; pointer-events: none; }
    }

    & .campo__opcional { font-weight: 400; color: var(--color-muted); }
`;

export type Atributos = { id: string; name: string; autoComplete?: string };

export type VisualDoCampo = {
    /** classes do formulário em que o campo está */
    campo?: string; legenda?: string; input: string; select?: string; seta?: string;
    /** false: o nome do campo não aparece (só o texto dentro dele) */
    comLegenda?: boolean;
};

/** Um campo do formulário, do tipo escolhido no CMS, no visual do formulário em que está. */
export default function CampoDoFormulario({ campo, valor, aoMudar, visual, atributos }: {
    campo: CampoForm; valor: string; aoMudar: (valor: string) => void; visual: VisualDoCampo; atributos: Atributos;
}) {
    const { t, idioma } = useIdioma();
    const opcional = campo.obrigatorio ? null : <span className="campo__opcional"> ({t("opcional")})</span>;
    const comuns = { ...atributos, required: campo.obrigatorio, "aria-label": campo.rotulo, "aria-required": campo.obrigatorio || undefined };

    let controle: ReactNode;
    if (campo.tipo === "caixa") {
        return (
            <Caixa className={visual.campo}>
                <label className="campo__marcar" htmlFor={atributos.id}>
                    <AnimatedCheckbox id={atributos.id} checked={valor === "Sim"} onChange={(v) => aoMudar(v ? "Sim" : "")} required={campo.obrigatorio} />
                    <span>{campo.rotulo}{opcional}</span>
                </label>
            </Caixa>
        );
    } else if (campo.tipo === "escolha") {
        controle = (
            <label className={visual.select ?? "campo__lista"}>
                <select {...comuns} value={valor} className={valor ? "is-selected" : ""} onChange={(e) => aoMudar(e.currentTarget.value)}>
                    <option value="">{campo.exemplo || "—"}</option>
                    {campo.opcoes.map((o) => <option key={o.valor} value={o.valor}>{o.label}</option>)}
                </select>
                <CaretDownIcon className={visual.seta} aria-hidden="true" />
            </label>
        );
    } else if (campo.tipo === "texto_longo") {
        controle = <textarea {...comuns} className="campo__area" rows={3} placeholder={campo.exemplo} value={valor} onChange={(e) => aoMudar(e.currentTarget.value)} />;
    } else if (campo.tipo === "telefone") {
        controle = (
            <Input {...comuns} className={visual.input} type="tel" placeholder={campo.exemplo} icon={PhoneCallIcon} inputMode={idioma === "es" ? "tel" : "numeric"}
                value={telefoneDigitado(valor, idioma)} onChange={(e) => aoMudar(telefoneDigitado(e.currentTarget.value, idioma))} />
        );
    } else {
        const tipo = campo.tipo === "email" ? "email" : campo.tipo === "numero" ? "number" : "text";
        controle = (
            <Input {...comuns} className={visual.input} type={tipo} placeholder={campo.exemplo} {...(tipo === "number" ? { step: "any", inputMode: "decimal" as const } : {})}
                icon={campo.tipo === "email" ? EnvelopeIcon : campo.original && campo.chave === "nome" ? User : undefined}
                value={valor} onChange={(e) => aoMudar(e.currentTarget.value)} />
        );
    }
    return (
        <Caixa className={visual.campo}>
            {visual.comLegenda === false ? null : <span className={visual.legenda} aria-hidden="true">{campo.rotulo}{opcional}</span>}
            {controle}
        </Caixa>
    );
}

/** Todos os campos, na ordem do CMS. Estado seguido de Cidade divide a mesma linha, quando `linha` é informada. */
export function CamposDoFormulario({ campos, valores, aoMudar, visual, atributos, prefixo, linha }: {
    campos: CampoForm[]; valores: Record<string, string>; aoMudar: (chave: string, valor: string) => void; visual: VisualDoCampo;
    /** id e name de sempre dos campos do código; os novos usam o prefixo */
    atributos: Record<string, Atributos>; prefixo: string; linha?: string;
}) {
    const desenha = (c: CampoForm, extra = "") => (
        <CampoDoFormulario key={c.chave} campo={c} valor={valores[c.chave] ?? ""} aoMudar={(v) => aoMudar(c.chave, v)}
            visual={{ ...visual, campo: `${visual.campo ?? ""} ${extra}`.trim() }}
            atributos={(c.original && atributos[c.chave]) || { id: `${prefixo}-campo-${c.chave}`, name: c.chave }} />
    );
    const saida: ReactNode[] = [];
    for (let i = 0; i < campos.length; i++) {
        const c = campos[i], proximo = campos[i + 1];
        if (linha && c.original && c.chave === "estado" && proximo?.original && proximo.chave === "cidade") {
            saida.push(<div key="estado-cidade" className={linha}>{desenha(c)}{desenha(proximo)}</div>);
            i++;
        } else saida.push(desenha(c, c.tipo === "texto_longo" || c.tipo === "caixa" ? "campo--largo" : ""));
    }
    return <>{saida}</>;
}

/** O que falta para enviar, abaixo do botão, depois da primeira tentativa. */
export function AvisoDoFormulario({ campos, valores, aceite }: { campos: CampoForm[]; valores: Record<string, string>; aceite: boolean }) {
    const { t, idioma } = useIdioma();
    const faltam = [...campos.filter((c) => !respostaOk(c, valores, idioma)).map((c) => c.rotulo), ...(aceite ? [] : [t("política de privacidade")])];
    if (!faltam.length) return null;
    return (
        <p role="alert" style={{ width: "100%", margin: 0, color: "#A91918", font: "400 13px/1.4 var(--font-body)" }}>
            {t("Preencha corretamente:")} {faltam.join(", ")}.
        </p>
    );
}
