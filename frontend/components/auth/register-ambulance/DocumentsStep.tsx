"use client";

import { useId, useRef, useState, type DragEvent, type ReactNode } from "react";
import {
  Car,
  CloudUpload,
  FileText,
  IdCard,
  ClipboardList,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import {
  DOCUMENTS,
  DOC_ACCEPT,
  DOC_MAX_MB,
  formatSize,
  type DocId,
  type DocumentErrors,
  type DocumentsInfo,
} from "./ambulance-data";
import StepShell from "./StepShell";

type Props = {
  values: DocumentsInfo;
  errors: DocumentErrors;
  draftSaved: boolean;
  onSelect: (id: DocId, file: File) => void;
  onRemove: (id: DocId) => void;
  onSaveDraft: () => void;
  onBack: () => void;
  onNext: () => void;
};

const ICONS: Record<DocId, ReactNode> = {
  vehicleReg: <Car className="h-5 w-5" aria-hidden="true" />,
  insurance: <ShieldCheck className="h-5 w-5" aria-hidden="true" />,
  license: <IdCard className="h-5 w-5" aria-hidden="true" />,
  permit: <ClipboardList className="h-5 w-5" aria-hidden="true" />,
};

type CardProps = {
  inputId: string;
  title: string;
  hint: string;
  icon: ReactNode;
  file: File | null;
  error?: string;
  onSelect: (file: File) => void;
  onRemove: () => void;
};

function DocumentCard({ inputId, title, hint, icon, file, error, onSelect, onRemove }: CardProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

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
    <div
      className={`flex flex-col rounded-xl border bg-white p-4 shadow-sm sm:p-5 ${
        error ? "border-red-300" : "border-slate-200"
      }`}
    >
      <div className="flex items-start gap-3 border-b border-slate-100 pb-4">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-600">
          {icon}
        </span>
        <div className="min-w-0">
          <h2 className="text-sm font-bold leading-snug text-slate-900 sm:text-base">
            {title}
            <span className="text-red-500" aria-hidden="true">
              {" "}
              *
            </span>
            <span className="sr-only"> (required)</span>
          </h2>
          <p className="mt-0.5 text-[11px] font-medium text-slate-500">{hint}</p>
        </div>
      </div>

      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={DOC_ACCEPT}
        className="peer sr-only"
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-err` : undefined}
        onChange={(e) => {
          pick(e.target.files);
          e.target.value = ""; // lets the same file be picked again
        }}
      />

      <label
        htmlFor={inputId}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`mt-4 flex min-h-36 flex-1 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed px-4 py-5 text-center transition peer-focus-visible:ring-4 peer-focus-visible:ring-[#0f1c3a]/15 ${
          error
            ? "border-red-300 bg-red-50/40"
            : dragging
              ? "border-[#1d3fae] bg-blue-50"
              : "border-slate-300 bg-slate-50/60 hover:border-slate-400 hover:bg-slate-50"
        }`}
      >
        <CloudUpload className="h-7 w-7 text-slate-400" aria-hidden="true" />
        <span className="text-xs text-slate-600 sm:text-sm">
          <span className="font-semibold text-[#1d3fae]">Click to upload</span> or drag and drop
        </span>
        <span className="text-[11px] text-slate-400">PDF, PNG or JPG (max. {DOC_MAX_MB}MB)</span>
      </label>

      {error && (
        <p id={`${inputId}-err`} role="alert" className="mt-2 text-xs font-medium text-red-600">
          {error}
        </p>
      )}

      {file && (
        <div className="mt-3 flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5">
          <FileText className="h-5 w-5 shrink-0 text-[#1d3fae]" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-slate-900">{file.name}</p>
            <p className="text-[11px] text-slate-500">{formatSize(file.size)}</p>
          </div>
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${file.name}`}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-red-600 transition hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function DocumentsStep({
  values,
  errors,
  draftSaved,
  onSelect,
  onRemove,
  onSaveDraft,
  onBack,
  onNext,
}: Props) {
  const uid = useId();

  return (
    <StepShell
      eyebrow="Step 5 of 6"
      title="Upload Required Documents"
      description={`Please provide clear, legible copies of the following official documents to verify your ambulance registration. Accepted formats: PDF, JPG, PNG (Max ${DOC_MAX_MB}MB per file).`}
      nextLabel="Continue"
      onNext={onNext}
      onBack={onBack}
      onSaveDraft={onSaveDraft}
      draftSaved={draftSaved}
      footnote="Documents are securely encrypted and used only for verification."
    >
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        {DOCUMENTS.map((d) => (
          <DocumentCard
            key={d.id}
            inputId={`${uid}-${d.id}`}
            title={d.title}
            hint={d.hint}
            icon={ICONS[d.id]}
            file={values[d.id]}
            error={errors[d.id]}
            onSelect={(f) => onSelect(d.id, f)}
            onRemove={() => onRemove(d.id)}
          />
        ))}
      </div>
    </StepShell>
  );
}