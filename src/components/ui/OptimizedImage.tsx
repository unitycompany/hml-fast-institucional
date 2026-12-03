"use client";

import { memo, useState, useCallback } from "react";

interface OptimizedImageProps {
  src: string;
  alt?: string;
  className?: string;
  loading?: "lazy" | "eager";
  width?: number | string;
  height?: number | string;
  style?: React.CSSProperties;
  onLoad?: () => void;
  /** Responsive sizes hint (e.g. "(max-width: 768px) 100vw, 50vw") */
  sizes?: string;
  /** fetchPriority for critical images */
  fetchPriority?: "high" | "low" | "auto";
  /** Disable fade-in transition */
  instant?: boolean;
}

function OptimizedImageComponent({
  src,
  alt = "",
  className,
  loading = "lazy",
  width,
  height,
  style,
  onLoad,
  sizes,
  fetchPriority,
  instant = false,
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(instant);

  const handleLoad = useCallback(() => {
    if (!instant) setIsLoaded(true);
    onLoad?.();
  }, [onLoad, instant]);

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      decoding={loading === "eager" ? "sync" : "async"}
      width={width}
      height={height}
      sizes={sizes}
      fetchPriority={fetchPriority}
      onLoad={handleLoad}
      style={{
        ...style,
        ...(instant
          ? {}
          : {
              opacity: isLoaded ? 1 : 0,
              transition: "opacity 0.3s ease",
            }),
      }}
    />
  );
}

export const OptimizedImage = memo(OptimizedImageComponent);
export default OptimizedImage;
