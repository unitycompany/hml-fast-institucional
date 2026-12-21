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
 * Fila de pré-montagem: depois que a página carrega, cada seção ainda não montada entra numa fila
 * e é montada UMA POR VEZ nos momentos ociosos do navegador. Assim o trabalho pesado (baixar o
 * código, montar o React, iniciar carrosséis) acontece antes de a pessoa rolar até lá, e não no
 * meio da rolagem — que era o que derrubava os quadros (tarefas de 60–85 ms ao chegar em cada seção).
 */
const filaPreMontagem: Array<() => void> = [];
let filaRodando = false;

function agendarOcioso(fn: () => void) {
  const w = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  };
  if (w.requestIdleCallback) w.requestIdleCallback(fn, { timeout: 2000 });
  else window.setTimeout(fn, 200);
}

function rodarFila() {
  if (filaRodando) return;
  filaRodando = true;
  const proximo = () => {
    const montar = filaPreMontagem.shift();
    if (!montar) {
      filaRodando = false;
      return;
    }
    montar();
    agendarOcioso(proximo);
  };
  agendarOcioso(proximo);
}

function entrarNaFila(montar: () => void) {
  filaPreMontagem.push(montar);
  if (document.readyState === "complete") rodarFila();
  else window.addEventListener("load", rodarFila, { once: true });
}

function sairDaFila(montar: () => void) {
  const i = filaPreMontagem.indexOf(montar);
  if (i >= 0) filaPreMontagem.splice(i, 1);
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
  rootMargin = "900px 0px",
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

    // pré-montagem no ocioso (ver filaPreMontagem)
    const montar = () => setIsVisible(true);
    entrarNaFila(montar);

    return () => {
      observer.disconnect();
      sairDaFila(montar);
    };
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
