/* Símbolos reais das empresas do Grupo Fast, usados no lugar dos ícones no menu
   (cabeçalho do PC e menu do celular). Aceitam as mesmas props de um ícone (className, style),
   mas a cor é a da própria marca. */
import { publicAsset } from "@/utils/publicAssets";
import { SimboloFast } from "./LogosOficiais";

type Props = { className?: string; style?: React.CSSProperties; color?: string };

function LogoImagem({ src, className, style }: Props & { src: string }) {
  const { color: _cor, ...resto } = style ?? {};
  void _cor;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={publicAsset(src)}
      alt=""
      aria-hidden="true"
      className={["logo-empresa", className].filter(Boolean).join(" ")}
      style={{ objectFit: "contain", ...resto }}
      width={32}
      height={32}
      loading="lazy"
      decoding="async"
    />
  );
}

export function LogoGrupoFast({ className, style }: Props) {
  const { color: _cor, ...resto } = style ?? {};
  void _cor;
  return <SimboloFast className={["logo-empresa", className].filter(Boolean).join(" ")} style={resto} aria-hidden="true" />;
}

export const LogoMaxSteel = (p: Props) => <LogoImagem src="menu/simbolo-max-steel.png" {...p} />;
export const LogoSteelConecta = (p: Props) => <LogoImagem src="icon-steelconecta-black.png" {...p} />;
export const LogoFastHomes = (p: Props) => <LogoImagem src="logo-fast-homes.png" {...p} />;
