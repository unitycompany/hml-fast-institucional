"use client";

import { useCallback, useId, useRef } from "react";
import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";

/* ─────────────────────────── Animations ─────────────────────────── */

const popIn = keyframes`
  0%   { transform: scale(0.6); }
  50%  { transform: scale(1.15); }
  100% { transform: scale(1); }
`;

const ripple = keyframes`
  0%   { transform: translate(-50%, -50%) scale(0); opacity: 0.45; }
  100% { transform: translate(-50%, -50%) scale(2.8); opacity: 0; }
`;

/* ─────────────────────────── Styled root ─────────────────────────── */

const Wrapper = styled.span`
  position: relative;
  width: 22px;
  height: 22px;
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  /* hidden native input covers the whole area for a11y */
  & > input[type="checkbox"] {
    appearance: none;
    -webkit-appearance: none;
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    cursor: pointer;
    z-index: 2;
    opacity: 0;

    &:focus-visible ~ .cb-box {
      outline: 2px solid color-mix(in oklab, var(--color-dark), transparent 50%);
      outline-offset: 2px;
    }
  }

  /* visual box */
  & .cb-box {
    position: absolute;
    inset: 0;
    border-radius: 8px;
    border: 1.5px solid var(--color-dark);
    background-color: transparent;
    transition:
      background-color 0.22s cubic-bezier(0.4, 0, 0.2, 1),
      border-color 0.22s cubic-bezier(0.4, 0, 0.2, 1),
      box-shadow 0.22s cubic-bezier(0.4, 0, 0.2, 1);
    pointer-events: none;
  }

  &.is-checked .cb-box {
    background-color: var(--color-dark);
    border-color: var(--color-dark);
    animation: ${popIn} 0.32s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  }

  /* SVG checkmark stroke-draw */
  & .cb-icon {
    position: relative;
    width: 13px;
    height: 13px;
    pointer-events: none;
    z-index: 1;
  }

  & .cb-icon path {
    fill: none;
    stroke: var(--color-bg, #fff);
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 18;
    stroke-dashoffset: 18;
    transition: stroke-dashoffset 0.28s cubic-bezier(0.65, 0, 0.35, 1) 0.06s;
  }

  &.is-checked .cb-icon path {
    stroke-dashoffset: 0;
  }

  /* ripple */
  & .cb-ripple {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: var(--color-dark);
    pointer-events: none;
    transform: translate(-50%, -50%) scale(0);
    opacity: 0;
  }

  &.is-checked .cb-ripple {
    animation: ${ripple} 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  }
`;

/* ─────────────────────────── Component ─────────────────────────── */

interface AnimatedCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  id?: string;
  required?: boolean;
  className?: string;
  /** extra aria-describedby */
  ariaDescribedBy?: string;
}

export default function AnimatedCheckbox({
  checked,
  onChange,
  id,
  required,
  className,
  ariaDescribedBy,
}: AnimatedCheckboxProps) {
  const fallbackId = useId();
  const inputId = id ?? fallbackId;
  const rippleRef = useRef<HTMLSpanElement>(null);

  const handleChange = useCallback(() => {
    const next = !checked;
    onChange(next);

    // restart ripple animation on every toggle-on
    if (next && rippleRef.current) {
      const el = rippleRef.current;
      el.style.animation = "none";
      // force reflow
      void el.offsetWidth;
      el.style.animation = "";
    }
  }, [checked, onChange]);

  return (
    <Wrapper className={`${className ?? ""} ${checked ? "is-checked" : ""}`.trim()}>
      <input
        type="checkbox"
        id={inputId}
        checked={checked}
        onChange={handleChange}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            handleChange();
          }
        }}
        required={required}
        aria-describedby={ariaDescribedBy}
      />
      <span className="cb-box" />
      <svg className="cb-icon" viewBox="0 0 14 14" aria-hidden="true">
        <path d="M3 7.5L5.8 10.5L11 4" />
      </svg>
      <span className="cb-ripple" ref={rippleRef} />
    </Wrapper>
  );
}
