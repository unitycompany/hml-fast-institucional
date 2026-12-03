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
