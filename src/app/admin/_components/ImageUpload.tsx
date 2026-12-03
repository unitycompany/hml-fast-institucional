"use client";

/* ────────────────────────────────────────────────────────
   Admin — ImageUpload component
   Drag-and-drop + file picker + URL fallback.
   Uploads to Supabase Storage (bucket "images").
   ──────────────────────────────────────────────────────── */

import React, { useCallback, useRef, useState } from "react";
import { uploadImage } from "../_services/storageService";
import { sileo } from "sileo";

interface ImageUploadProps {
  /** Current image URL or path */
  value: string;
  /** Called with the new URL after upload or manual input */
  onChange: (url: string) => void;
  /** Storage sub-folder (default: "uploads") */
  folder?: string;
  /** Show compact layout (for content blocks) */
  compact?: boolean;
}

export default function ImageUpload({
  value,
  onChange,
  folder = "uploads",
  compact = false,
}: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [manualUrl, setManualUrl] = useState("");

  /* ── Upload handler ─────────────────────────────────── */
  const handleUpload = useCallback(
    async (file: File) => {
      if (!file.type.startsWith("image/")) {
        sileo.warning({ title: "Selecione um arquivo de imagem." });
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        sileo.warning({ title: "Tamanho máximo: 10 MB." });
        return;
      }

      setUploading(true);
      try {
        const url = await uploadImage(file, folder);
        onChange(url);
        sileo.success({ title: "Imagem enviada!" });
      } catch (err) {
        sileo.error({
          title: "Erro no upload",
          description: String(err instanceof Error ? err.message : err),
        });
      } finally {
        setUploading(false);
      }
    },
    [folder, onChange],
  );

  /* ── Event handlers ─────────────────────────────────── */
  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleUpload(file);
    e.target.value = "";
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleUpload(file);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const onDragLeave = () => setDragOver(false);

  const handleManualUrlSubmit = () => {
    if (manualUrl.trim()) {
      onChange(manualUrl.trim());
      setManualUrl("");
      setShowUrlInput(false);
    }
  };

  const handleRemove = () => {
    onChange("");
    setShowUrlInput(false);
  };

  /* ── Resolve preview src ────────────────────────────── */
  const previewSrc = value
    ? value.startsWith("http")
      ? value
      : value.startsWith("/")
        ? value
        : `/${value}`
    : "";

  /* ── Render ─────────────────────────────────────────── */
  return (
    <div className={`admin-image-upload${compact ? " admin-image-upload--compact" : ""}`}>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={onFileChange}
        style={{ display: "none" }}
      />

      {value ? (
        /* Preview mode */
        <div className="admin-image-upload__preview">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={previewSrc}
            alt="Preview"
            className="admin-image-upload__img"
          />
          <div className="admin-image-upload__overlay">
            <button
              type="button"
              className="admin-btn admin-btn--sm admin-btn--outline"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
            >
              Trocar
            </button>
            <button
              type="button"
              className="admin-btn admin-btn--sm admin-btn--danger"
              onClick={handleRemove}
              disabled={uploading}
            >
              Remover
            </button>
          </div>
          <span className="admin-image-upload__path" title={value}>
            {value.length > 60 ? `…${value.slice(-57)}` : value}
          </span>
        </div>
      ) : (
        /* Drop zone */
        <div
          className={`admin-image-upload__dropzone${dragOver ? " admin-image-upload__dropzone--active" : ""}`}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onClick={() => !uploading && inputRef.current?.click()}
        >
          {uploading ? (
            <span className="admin-image-upload__uploading">Enviando…</span>
          ) : (
            <>
              <span className="admin-image-upload__icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" /><circle cx="12" cy="13" r="4" /></svg></span>
              <span className="admin-image-upload__text">
                Arraste uma imagem aqui ou <strong>clique para selecionar</strong>
              </span>
              <span className="admin-image-upload__hint">PNG, JPG, WebP — máx. 10 MB</span>
            </>
          )}
        </div>
      )}

      {/* Manual URL fallback */}
      {!value && (
        <div className="admin-image-upload__url-row">
          {showUrlInput ? (
            <div style={{ display: "flex", gap: 6, flex: 1 }}>
              <input
                className="admin-input"
                type="text"
                value={manualUrl}
                onChange={(e) => setManualUrl(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleManualUrlSubmit())}
                placeholder="https://... ou /pasta/imagem.jpg"
                style={{ flex: 1 }}
              />
              <button
                type="button"
                className="admin-btn admin-btn--sm admin-btn--primary"
                onClick={handleManualUrlSubmit}
              >
                OK
              </button>
              <button
                type="button"
                className="admin-btn admin-btn--sm admin-btn--ghost"
                onClick={() => setShowUrlInput(false)}
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="admin-image-upload__url-toggle"
              onClick={() => setShowUrlInput(true)}
            >
              ou cole uma URL manualmente
            </button>
          )}
        </div>
      )}
    </div>
  );
}
