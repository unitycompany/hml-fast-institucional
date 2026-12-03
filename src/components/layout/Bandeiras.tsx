// Mesmas bandeiras do seletor da LP Varejo e da Fast Homes. Paraguai para o espanhol: é o mercado de língua espanhola da Fast.
const comum = {
  width: 18,
  height: 13,
  viewBox: "0 0 28 20",
  "aria-hidden": true,
  focusable: false,
  className: "bandeira",
} as const;

export function BandeiraBrasil() {
  return (
    <svg {...comum}>
      <rect width="28" height="20" fill="#009739" />
      <path d="M14 2.6 25.6 10 14 17.4 2.4 10Z" fill="#FEDD00" />
      <circle cx="14" cy="10" r="4.1" fill="#012169" />
      <path d="M10.2 8.4a4.1 4.1 0 0 1 7.6 1.1 9 9 0 0 0-7.6-1.1Z" fill="#fff" />
    </svg>
  );
}

export function BandeiraParaguai() {
  return (
    <svg {...comum}>
      <rect width="28" height="20" fill="#D52B1E" />
      <rect y="6.67" width="28" height="6.66" fill="#fff" />
      <rect y="13.33" width="28" height="6.67" fill="#0038A8" />
      <circle cx="14" cy="10" r="2.5" fill="#fff" stroke="#1F7A3A" strokeWidth="0.8" />
      <circle cx="14" cy="10" r="0.9" fill="#FEDD00" />
    </svg>
  );
}
