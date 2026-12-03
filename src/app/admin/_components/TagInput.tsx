"use client";

/* ────────────────────────────────────────────────────────
   Admin — Tag Input component (multi-select from DB)
   ──────────────────────────────────────────────────────── */

import React, { useState, useRef, useEffect, type KeyboardEvent } from "react";

interface TagOption {
  name: string;
}

interface TagInputProps {
  value: string[];
  onChange: (tags: string[]) => void;
  options?: TagOption[];
  placeholder?: string;
}

const CloseIcon = (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
    <path d="M2 2l6 6M8 2l-6 6" />
  </svg>
);

export default function TagInput({ value, onChange, options = [], placeholder = "Selecionar tags..." }: TagInputProps) {
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const filtered = options.filter(
    (o) => !value.includes(o.name) && o.name.toLowerCase().includes(input.toLowerCase()),
  );

  const addTag = (tag: string) => {
    const trimmed = tag.trim().toLowerCase();
    if (trimmed && !value.includes(trimmed)) {
      onChange([...value, trimmed]);
    }
    setInput("");
  };

  const removeTag = (tag: string) => {
    onChange(value.filter((t) => t !== tag));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      if (input.trim()) addTag(input);
    } else if (e.key === "Backspace" && !input && value.length > 0) {
      removeTag(value[value.length - 1]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  /* Close dropdown on outside click */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="admin-tags-wrap" ref={wrapRef} style={{ position: "relative" }}>
      <div className="admin-tags" onClick={() => { inputRef.current?.focus(); setOpen(true); }}>
        {value.map((tag) => (
          <span key={tag} className="admin-tag">
            {tag}
            <button
              type="button"
              className="admin-tag__remove"
              onClick={(e) => { e.stopPropagation(); removeTag(tag); }}
              aria-label={`Remover ${tag}`}
            >
              {CloseIcon}
            </button>
          </span>
        ))}
        <input
          ref={inputRef}
          className="admin-tags__input"
          type="text"
          value={input}
          onChange={(e) => { setInput(e.target.value); setOpen(true); }}
          onKeyDown={handleKeyDown}
          onFocus={() => setOpen(true)}
          placeholder={value.length === 0 ? placeholder : ""}
        />
      </div>

      {open && filtered.length > 0 && (
        <div className="admin-tags-dropdown">
          {filtered.map((o) => (
            <button
              key={o.name}
              type="button"
              className="admin-tags-dropdown__item"
              onMouseDown={(e) => { e.preventDefault(); addTag(o.name); }}
            >
              {o.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
