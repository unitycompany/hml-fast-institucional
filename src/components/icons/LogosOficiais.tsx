/* Logos/ícones nas cores originais (WhatsApp, X, LinkedIn, telefone, e-mail e símbolo Fast).
   Aceitam e ignoram props de ícone (color, weight) para poder substituir ícones do Phosphor. */
import React from "react";

type Props = React.SVGProps<SVGSVGElement> & { weight?: string; color?: string };

const base = ({ weight: _w, color: _c, ...rest }: Props) => ({
  "aria-hidden": true as const,
  focusable: "false" as const,
  ...rest,
});

export function LogoWhatsApp(props: Props) {
  return (
    <svg viewBox="0 0 24 24" {...base(props)}>
      <path fill="#25D366" d="M12.05 1.6C6.33 1.6 1.7 6.23 1.7 11.94c0 1.83.48 3.61 1.39 5.18L1.6 22.4l5.42-1.42a10.3 10.3 0 0 0 5.03 1.28c5.71 0 10.35-4.63 10.35-10.33S17.76 1.6 12.05 1.6Z" />
      <path fill="#FFFFFF" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347Z" />
    </svg>
  );
}

export function LogoX(props: Props) {
  return (
    <svg viewBox="0 0 24 24" {...base(props)}>
      <path fill="#000000" d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  );
}

export function LogoLinkedIn(props: Props) {
  return (
    <svg viewBox="0 0 24 24" {...base(props)}>
      <rect x="1" y="1" width="22" height="22" rx="3" fill="#FFFFFF" />
      <path fill="#0A66C2" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/* Telefone: fone verde (cor do app de ligação) */
export function LogoTelefone(props: Props) {
  return (
    <svg viewBox="0 0 24 24" {...base(props)}>
      <path
        fill="#22B14C"
        d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
      />
    </svg>
  );
}

/* E-mail: envelope azul (cor do app de e-mail) */
export function LogoEmail(props: Props) {
  return (
    <svg viewBox="0 0 24 24" {...base(props)}>
      <path
        fill="#0A6CFF"
        d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
      />
    </svg>
  );
}
/* Símbolo oficial da Fast (losango do logo 2026) */
export function SimboloFast(props: Props) {
  return (
    <svg viewBox="0 0 500 489" {...base(props)}>
      <path fillRule="evenodd" clipRule="evenodd" d="M242.036 488.606L0 243.78L242.036 0V36.6818L34.0949 243.78L242.036 452.971V488.606Z" fill="#7D1715" />
      <path fillRule="evenodd" clipRule="evenodd" d="M242.036 61.7078V36.1584L34.0948 243.78L242.036 453.145V424.892L63.4519 243.78L242.036 61.7078Z" fill="#A91918" />
      <path fillRule="evenodd" clipRule="evenodd" d="M63.4518 243.779L242.036 61.446V143.936L139.925 243.779L166.928 270.462L257.935 179.543V259.097L204.86 309.906L242.036 345.221V425.59L63.4518 243.779Z" fill="#D21217" />
      <path fillRule="evenodd" clipRule="evenodd" d="M257.935 488.606L500 243.78L257.935 0V36.6818L465.905 243.78L257.935 452.971V488.606Z" fill="#D21217" />
      <path fillRule="evenodd" clipRule="evenodd" d="M257.935 62.2889V36.7104L465.905 243.779L257.935 452.999V424.863L436.548 243.779L257.935 62.2889Z" fill="#A91918" />
      <path fillRule="evenodd" clipRule="evenodd" d="M436.548 243.779L257.935 62.1726V143.936L359.958 243.779L295.14 309.063L257.935 345.221V425.444L436.548 243.779Z" fill="#7D1715" />
    </svg>
  );
}
