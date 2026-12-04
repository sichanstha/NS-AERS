"use client";

import { DragEvent, ReactNode, useRef, useState } from "react";
import { RefreshCw, X } from "lucide-react";
import { ACCEPTED_TYPES, type DocFile } from "./registration-data";

type Props = {
  id: string;
  title: string;
  icon: ReactNode;
  value: DocFile | null;
  error?: string;
  onSelect: (file: File) => void;
  onRemove: () => void;
};

export default function FileDropzone({ id, title, icon, value, error, onSelect, onRemove }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  function pick(files: FileList | null) {
    const file = files?.[0];
    if (file) onSelect(file);
  }

  function handleDrop(e: DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    setDragging(false);
    pick(e.dataTransfer.files);
  }

  return (
    <div>
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={ACCEPTED_TYPES.join(",")}
        className="peer sr-only"
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        onChange={(e) => {
          pick(e.target.files);
          e.target.value = ""; // lets the same file be picked again
        }}
      />

      {value ? (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="relative h-40 bg-slate-100 sm:h-44">
            <img
              src={value.previewUrl}
              alt={`${title} preview`}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-slate-100 px-3 py-2.5">
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-slate-900">{title}</p>
              <p className="truncate text-[11px] text-slate-500">
                {value.file.name} · {(value.file.size / 1024 / 1024).toFixed(1)} MB
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                aria-label={`Replace ${title}`}
                className="grid h-8 w-8 place-items-center rounded-lg text-slate-600 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f1c3a]"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onRemove}
                aria-label={`Remove ${title}`}
                className="grid h-8 w-8 place-items-center rounded-lg text-red-600 transition hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <label
          htmlFor={id}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`flex h-40 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 text-center transition peer-focus-visible:ring-4 peer-focus-visible:ring-[#0f1c3a]/15 sm:h-44 ${
            error
              ? "border-red-300 bg-red-50/40"
              : dragging
                ? "border-[#1d3fae] bg-blue-50"
                : "border-slate-300 bg-slate-50 hover:border-slate-400 hover:bg-slate-100/60"
          }`}
        >
          <span className="text-slate-600">{icon}</span>
          <span className="text-xs font-semibold text-slate-900">{title}</span>
          <span className="text-xs text-slate-500">Tap to upload or drag &amp; drop</span>
          <span className="text-[11px] text-slate-400">JPG, PNG or WebP, up to 5 MB</span>
        </label>
      )}

      {error && (
        <p id={`${id}-err`} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}