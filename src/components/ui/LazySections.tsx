"use client";

import dynamic from "next/dynamic";

/**
 * Lazy-loaded section wrappers for detail/service subpages.
 * Each section is only loaded when React renders it (code-split).
 * Combined with LazySection for IntersectionObserver-based rendering,
 * this dramatically reduces initial JS bundle on subpages.
 */

const placeholder = (h = "400px") => () => (
  <div
    style={{
      minHeight: h,
      background:
        "linear-gradient(90deg, var(--color-gray-surface) 25%, var(--color-border) 50%, var(--color-gray-surface) 75%)",
      backgroundSize: "200% 100%",
      borderRadius: "16px",
    }}
    aria-hidden
  />
);

// Detail page sections
export const LazyProductDetailsSection = dynamic(
  () => import("@/app/(site)/_sections/details/ProductDetailsSection"),
  { loading: placeholder("500px") }
);

export const LazyBenefitsDetailsSection = dynamic(
  () =>
    import("@/app/(site)/_sections/details/BenefitsDetailsSection").then(
      (mod) => mod.default
    ),
  { loading: placeholder("500px") }
);

export const LazyCallToActionDetailsSection = dynamic(
  () => import("@/app/(site)/_sections/details/CallToActionDetailsSection"),
  { loading: placeholder("300px") }
);

// Home sections reused in subpages
export const LazyAboutSection = dynamic(
  () => import("@/app/(site)/_sections/home/AboutSection"),
  { loading: placeholder("400px") }
);

export const LazyPartnershipsSection = dynamic(
  () => import("@/app/(site)/_sections/home/PartnershipsSection"),
  { loading: placeholder("300px") }
);

// Service sections
export const LazyCasesServicePage = dynamic(
  () => import("@/app/(site)/_sections/services/CasesServicePage"),
  { loading: placeholder("400px") }
);
