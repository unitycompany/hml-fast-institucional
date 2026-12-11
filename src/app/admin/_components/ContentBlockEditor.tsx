"use client";

/* ────────────────────────────────────────────────────────
   Admin — Content Block Editor for Blog
   Visual editor with drag & drop for the BlogPost.content block array
   ──────────────────────────────────────────────────────── */

import React, { useRef, useState } from "react";
import type { ContentBlock } from "@/app/(site)/blog/_data/posts";
import ImageUpload from "./ImageUpload";

/* ── Icons ───────────────────────────────────────────────── */
const GripIcon = (
  <svg width="10" height="18" viewBox="0 0 10 18" fill="currentColor">
    <circle cx="3" cy="3" r="1.3" /><circle cx="7" cy="3" r="1.3" />
    <circle cx="3" cy="9" r="1.3" /><circle cx="7" cy="9" r="1.3" />
    <circle cx="3" cy="15" r="1.3" /><circle cx="7" cy="15" r="1.3" />
  </svg>
);

const TrashIcon = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 4h9M5 4V2.5h4V4M3.5 4v8a1 1 0 001 1h5a1 1 0 001-1V4" />
  </svg>
);

const ArrowUpIcon = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 11V3M4 6l3-3 3 3" />
  </svg>
);

const ArrowDownIcon = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 3v8M4 8l3 3 3-3" />
  </svg>
);

/* ── Block type labels ───────────────────────────────────── */
const BLOCK_LABELS: Record<ContentBlock["type"], string> = {
  paragraph: "Parágrafo",
  heading: "Título",
  image: "Imagem",
  list: "Lista",
  quote: "Citação",
  table: "Tabela", // só leitura: vem dos artigos importados, não se cria por aqui
  divider: "Divisor",
};

const BLOCK_TYPES: ContentBlock["type"][] = ["paragraph", "heading", "image", "list", "quote", "divider"];

/* ── Component ───────────────────────────────────────────── */
interface ContentBlockEditorProps {
  blocks: ContentBlock[];
  onChange: (blocks: ContentBlock[]) => void;
}

export default function ContentBlockEditor({ blocks, onChange }: ContentBlockEditorProps) {
  /* ── Drag & Drop state ──────────────────────────────── */
  const dragIndex = useRef<number | null>(null);
  const [dragOver, setDragOver] = useState<number | null>(null);

  const handleDragStart = (index: number) => {
    dragIndex.current = index;
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOver(index);
  };

  const handleDragLeave = () => {
    setDragOver(null);
  };

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    setDragOver(null);
    const from = dragIndex.current;
    if (from === null || from === targetIndex) return;
    const copy = [...blocks];
    const [moved] = copy.splice(from, 1);
    copy.splice(targetIndex, 0, moved);
    onChange(copy);
    dragIndex.current = null;
  };

  const handleDragEnd = () => {
    dragIndex.current = null;
    setDragOver(null);
  };

  /* ── Block operations ───────────────────────────────── */
  const updateBlock = (index: number, patch: Partial<ContentBlock>) => {
    const updated = blocks.map((b, i) => (i === index ? { ...b, ...patch } : b));
    onChange(updated as ContentBlock[]);
  };

  const removeBlock = (index: number) => {
    onChange(blocks.filter((_, i) => i !== index));
  };

  const moveBlock = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= blocks.length) return;
    const copy = [...blocks];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    onChange(copy);
  };

  const addBlock = (type: ContentBlock["type"]) => {
    let newBlock: ContentBlock;
    switch (type) {
      case "paragraph":
        newBlock = { type: "paragraph", text: "" };
        break;
      case "heading":
        newBlock = { type: "heading", text: "", level: 2 };
        break;
      case "image":
        newBlock = { type: "image", src: "", alt: "" };
        break;
      case "list":
        newBlock = { type: "list", ordered: false, items: [""] };
        break;
      case "quote":
        newBlock = { type: "quote", text: "" };
        break;
      case "divider":
        newBlock = { type: "divider" };
        break;
      default:
        return;
    }
    onChange([...blocks, newBlock]);
  };

  return (
    <div className="admin-blocks">
      {blocks.map((block, index) => (
        <div
          key={index}
          className={`admin-block${dragOver === index ? " admin-block--drag-over" : ""}`}
          draggable
          onDragStart={() => handleDragStart(index)}
          onDragOver={(e) => handleDragOver(e, index)}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, index)}
          onDragEnd={handleDragEnd}
        >
          <div className="admin-block__grip" style={{ cursor: "grab" }}>{GripIcon}</div>

          <div className="admin-block__body">
            <span className="admin-block__type">{BLOCK_LABELS[block.type]}</span>
            {renderBlockFields(block, index, updateBlock)}
          </div>

          <div className="admin-block__actions">
            <button
              type="button"
              className="admin-btn admin-btn--ghost admin-btn--icon-only admin-btn--sm"
              onClick={() => moveBlock(index, -1)}
              disabled={index === 0}
              aria-label="Mover para cima"
            >
              {ArrowUpIcon}
            </button>
            <button
              type="button"
              className="admin-btn admin-btn--ghost admin-btn--icon-only admin-btn--sm"
              onClick={() => moveBlock(index, 1)}
              disabled={index === blocks.length - 1}
              aria-label="Mover para baixo"
            >
              {ArrowDownIcon}
            </button>
            <button
              type="button"
              className="admin-btn admin-btn--danger admin-btn--icon-only admin-btn--sm"
              onClick={() => removeBlock(index)}
              aria-label="Remover bloco"
            >
              {TrashIcon}
            </button>
          </div>
        </div>
      ))}

      {/* Add block buttons */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {BLOCK_TYPES.map((type) => (
          <button
            key={type}
            type="button"
            className="admin-block-add"
            style={{ flex: "1 1 auto", minWidth: 120 }}
            onClick={() => addBlock(type)}
          >
            + {BLOCK_LABELS[type]}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ── Per-type form fields ────────────────────────────────── */
function renderBlockFields(
  block: ContentBlock,
  index: number,
  update: (i: number, patch: Partial<ContentBlock>) => void,
) {
  switch (block.type) {
    case "paragraph":
      return (
        <textarea
          className="admin-input"
          rows={3}
          value={block.text}
          onChange={(e) => update(index, { text: e.target.value })}
          placeholder="Texto do parágrafo..."
        />
      );

    case "heading":
      return (
        <div style={{ display: "flex", gap: 8, alignItems: "start" }}>
          <select
            className="admin-input"
            style={{ width: 80, flexShrink: 0 }}
            value={block.level}
            onChange={(e) => update(index, { level: +e.target.value as 2 | 3 | 4 })}
          >
            <option value={2}>H2</option>
            <option value={3}>H3</option>
            <option value={4}>H4</option>
          </select>
          <input
            className="admin-input"
            style={{ flex: 1 }}
            type="text"
            value={block.text}
            onChange={(e) => update(index, { text: e.target.value })}
            placeholder="Texto do título..."
          />
        </div>
      );

    case "image":
      return (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <ImageUpload
            value={block.src}
            onChange={(url) => update(index, { src: url })}
            folder="blog"
            compact
          />
          <input
            className="admin-input"
            type="text"
            value={block.alt}
            onChange={(e) => update(index, { alt: e.target.value })}
            placeholder="Texto alternativo (alt)"
          />
          <input
            className="admin-input"
            type="text"
            value={block.caption || ""}
            onChange={(e) => update(index, { caption: e.target.value || undefined })}
            placeholder="Legenda (opcional)"
          />
        </div>
      );

    case "list": {
      return (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--color-muted)" }}>
            <input
              type="checkbox"
              checked={block.ordered || false}
              onChange={(e) => update(index, { ordered: e.target.checked })}
            />
            Lista ordenada
          </label>
          {block.items.map((item, itemIdx) => (
            <div key={itemIdx} style={{ display: "flex", gap: 6, alignItems: "center" }}>
              <span style={{ fontSize: 12, color: "var(--color-muted)", minWidth: 20 }}>
                {block.ordered ? `${itemIdx + 1}.` : "•"}
              </span>
              <input
                className="admin-input"
                style={{ flex: 1 }}
                type="text"
                value={item}
                onChange={(e) => {
                  const newItems = [...block.items];
                  newItems[itemIdx] = e.target.value;
                  update(index, { items: newItems });
                }}
                placeholder={`Item ${itemIdx + 1}`}
              />
              <button
                type="button"
                className="admin-btn admin-btn--danger admin-btn--icon-only admin-btn--sm"
                onClick={() => {
                  const newItems = block.items.filter((_, i) => i !== itemIdx);
                  update(index, { items: newItems.length ? newItems : [""] });
                }}
                aria-label="Remover item"
              >
                {TrashIcon}
              </button>
            </div>
          ))}
          <button
            type="button"
            className="admin-btn admin-btn--ghost admin-btn--sm"
            onClick={() => update(index, { items: [...block.items, ""] })}
          >
            + Adicionar item
          </button>
        </div>
      );
    }

    case "quote":
      return (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <textarea
            className="admin-input"
            rows={2}
            value={block.text}
            onChange={(e) => update(index, { text: e.target.value })}
            placeholder="Texto da citação..."
          />
          <input
            className="admin-input"
            type="text"
            value={block.cite || ""}
            onChange={(e) => update(index, { cite: e.target.value || undefined })}
            placeholder="Fonte / autor (opcional)"
          />
        </div>
      );

    case "divider":
      return (
        <div style={{ borderTop: "1px dashed var(--color-border)", margin: "4px 0" }} />
      );

    default:
      return null;
  }
}
