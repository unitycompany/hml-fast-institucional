"use client";

import ExportedImage, { type ExportedImageProps } from "next-image-export-optimizer";
import { openLightbox } from "@/components/ui/Lightbox";

type Props = Omit<ExportedImageProps, "src"> & {
  src: string;
  width?: number;
  height?: number;
  fetchPriority?: "high" | "low" | "auto";
  /** Quando true, clicar na imagem abre o lightbox global. */
  lightbox?: boolean;
};

export default function PublicImage({
  fill,
  src,
  width = 160,
  height = 64,
  loading = "lazy",
  decoding = "async",
  sizes,
  lightbox,
  alt,
  ...props
}: Props & { decoding?: "async" | "sync" | "auto" }) {
  // Foto do CMS FAST (endereço completo): vai direto, sem o otimizador da publicação.
  if (/^https?:\/\//.test(src)) {
    const { priority: _prioridade, placeholder: _espaco, unoptimized: _original, ...resto } = props as Record<string, unknown>;
    void _prioridade; void _espaco; void _original;
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={typeof alt === "string" ? alt : ""}
        loading={loading}
        decoding={decoding}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        onClick={lightbox ? () => openLightbox(src, typeof alt === "string" ? alt : undefined) : undefined}
        {...(resto as React.ImgHTMLAttributes<HTMLImageElement>)}
        style={{
          ...(fill ? { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" } : {}),
          ...(lightbox ? { cursor: "zoom-in" } : {}),
          ...(props.style as React.CSSProperties),
        }}
      />
    );
  }

  // Default responsive sizes when not provided
  const defaultSizes = fill
    ? "(max-width: 768px) 100vw, 50vw"
    : `(max-width: 768px) 100vw, ${width}px`;

  const handleClick = lightbox
    ? () => openLightbox(src, typeof alt === "string" ? alt : undefined)
    : undefined;

  const clickStyles = lightbox
    ? ({ cursor: "zoom-in" } as const)
    : undefined;

  if (fill) {
    return (
      <ExportedImage
        fill
        src={src}
        alt={alt}
        loading={loading}
        sizes={sizes || defaultSizes}
        onClick={handleClick}
        style={{ ...clickStyles, ...(props.style as React.CSSProperties) }}
        {...props}
      />
    );
  }

  return (
    <ExportedImage
      width={width}
      height={height}
      src={src}
      alt={alt}
      loading={loading}
      sizes={sizes || defaultSizes}
      onClick={handleClick}
      style={{ ...clickStyles, ...(props.style as React.CSSProperties) }}
      {...props}
    />
  );
}
