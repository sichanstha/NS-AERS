"use client";

import { useRef, useState, type DragEvent, type FormEvent, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  RefreshCw,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import {
  HDOC_ACCEPT,
  HDOC_MAX_MB,
  HOSPITAL_DOCS,
  STEPS,
  formatFileSize,
  type HospitalDocErrors,
  type HospitalDocId,
  type HospitalDocs,
} from "./hospital-data";

type Props = {
  values: HospitalDocs;
  errors: HospitalDocErrors;
  onSelect: (id: HospitalDocId, file: File) => void;
  onRemove: (id: HospitalDocId) => void;
  onBack: () => void;
  onNext: () => void;
};

const ICONS: Record<HospitalDocId, ReactNode> = {
  license: <FileText className="h-4 w-4" aria-hidden="true" />,
  council: <BadgeCheck className="h-4 w-4" aria-hidden="true" />,
  safety: <ClipboardCheck className="h-4 w-4" aria-hidden="true" />,
  insurance: <ShieldCheck className="h-4 w-4" aria-hidden="true" />,
};

type CardProps = {
  id: HospitalDocId;
  title: string;
  desc: string;
  file: File | null;
  error?: string;
  onSelect: (file: File) => void;
  onRemove: () => void;
};

function DocCard({ id, title, desc, file, error, onSelect, onRemove }: CardProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const inputId = `hdoc-${id}`;

  function pick(files: FileList | null) {
    const f = files?.[0];
    if (f) onSelect(f);
  }

  function handleDrop(e: DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    setDragging(false);
    pick(e.dataTransfer.files);
  }

  return (
    <section
      className={`flex flex-col rounded-2xl border bg-white p-5 shadow-sm sm:p-6 ${
        error ? "border-red-300" : "border-slate-200"
      }`}
    >
      <h2 className="text-sm font-bold text-slate-900 sm:text-base">
        {title}
        <span
          className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-red-500 align-middle"
          aria-hidden="true"
        />
        <span className="sr-only"> (required)</span>
      </h2>
      <p className="mt-1 text-xs leading-relaxed text-slate-500">{desc}</p>

      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={HDOC_ACCEPT}
        className="peer sr-only"
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-err` : undefined}
        onChange={(e) => {
          pick(e.target.files);
          e.target.value = ""; // lets the same file be picked again
        }}
      />

      {file ? (
        <div className="mt-4 flex flex-1 flex-col justify-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-slate-900 sm:text-sm">
                {file.name}
              </p>
              <p className="text-[11px] text-slate-500">{formatFileSize(file.size)}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/10"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Replace
            </button>
            <button
              type="button"
              onClick={onRemove}
              aria-label={`Remove ${file.name}`}
              className="flex h-9 items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 text-xs font-semibold text-red-600 transition hover:bg-red-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-500/20"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Remove
            </button>
          </div>
        </div>
      ) : (
        <label
          htmlFor={inputId}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`mt-4 flex min-h-40 flex-1 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-6 text-center transition peer-focus-visible:ring-4 peer-focus-visible:ring-[#0f1c3a]/15 ${
            error
              ? "border-red-300 bg-red-50/40"
              : dragging
                ? "border-[#1d3fae] bg-blue-50"
                : "border-slate-300 bg-slate-50/60 hover:border-slate-400 hover:bg-slate-50"
          }`}
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-600">
            {ICONS[id]}
          </span>
          <span className="text-xs text-slate-600 sm:text-sm">
            <span className="font-semibold text-[#1d3fae]">Click to upload</span> or drag and drop
          </span>
          <span className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
            PDF, JPG, PNG up to {HDOC_MAX_MB}MB
          </span>
        </label>
      )}

      {error && (
        <p id={`${inputId}-err`} role="alert" className="mt-2 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </section>
  );
}

export default function DocumentsStep({
  values,
  errors,
  onSelect,
  onRemove,
  onBack,
  onNext,
}: Props) {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onNext();
  }

  return (
    <div>
      <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1d3fae]">
        Step 5 of {STEPS.length}
      </span>
      <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Official Documents
      </h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
        Please upload the required compliance and verification documents below. Ensure all files are
        clearly legible. Accepted formats are PDF, JPG, and PNG (max {HDOC_MAX_MB}MB per file).
      </p>

      <form onSubmit={submit} noValidate className="mt-6">
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {HOSPITAL_DOCS.map((d) => (
            <DocCard
              key={d.id}
              id={d.id}
              title={d.title}
              desc={d.desc}
              file={values[d.id]}
              error={errors[d.id]}
              onSelect={(f) => onSelect(d.id, f)}
              onRemove={() => onRemove(d.id)}
            />
          ))}
        </div>

        {/* actions */}
        <div className="mt-6 flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onBack}
            className="flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/10"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back
          </button>

          <button
            type="submit"
            className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0f1c3a] px-6 text-sm font-semibold text-white shadow-lg shadow-[#0f1c3a]/20 transition hover:bg-[#16295a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/30 active:scale-[0.99]"
          >
            Continue to Review
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}