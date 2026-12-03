"use client";

import {
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  memo,
} from "react";

interface LazySectionProps {
  children: ReactNode;
  /** Margem do viewport para iniciar o carregamento (ex: "200px") */
  rootMargin?: string;
  /** Placeholder enquanto carrega */
  fallback?: ReactNode;
  /** Classe CSS do container */
  className?: string;
  /** Altura mínima do placeholder */
  minHeight?: string | number;
}

/**
 * Placeholder de shimmer usado como fallback padrão.
 * Extraído para fora do render para manter referência estável.
 */
function Placeholder({ minHeight }: { minHeight: string }) {
  return (
    <div
      style={{
        minHeight,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(90deg, var(--color-gray-surface) 25%, var(--color-border) 50%, var(--color-gray-surface) 75%)",
        backgroundSize: "200% 100%",
        animation: "shimmer 1.5s infinite",
        borderRadius: "16px",
      }}
    />
  );
}

function LazySectionComponent({
  children,
  rootMargin = "200px",
  fallback,
  className,
  minHeight = "400px",
}: LazySectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const resolvedHeight =
    typeof minHeight === "number" ? `${minHeight}px` : minHeight;

  useEffect(() => {
    const element = ref.current;
    if (!element || isVisible) return;

    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin, isVisible]);

  const fb = fallback ?? <Placeholder minHeight={resolvedHeight} />;

  return (
    <div
      ref={ref}
      className={className}
      style={{
        contentVisibility: isVisible ? "visible" : "auto",
        containIntrinsicSize: isVisible ? undefined : `0 ${resolvedHeight}`,
      }}
    >
      {isVisible ? <Suspense fallback={fb}>{children}</Suspense> : fb}
    </div>
  );
}

/**
 * Lazy-render section — only mounts children when the container enters the
 * viewport (IntersectionObserver).  Wraps children in `<Suspense>` so
 * `next/dynamic` components hydrate correctly without SSR/client tree mismatch.
 */
const LazySection = memo(LazySectionComponent);

export { LazySection };
export default LazySection;
