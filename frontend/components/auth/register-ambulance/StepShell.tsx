import type { FormEvent, ReactNode } from "react";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";

export const inputClass = (error?: string) =>
  `w-full rounded-lg border bg-white text-sm text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-4 ${
    error
      ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
      : "border-slate-300 focus:border-[#0f1c3a] focus:ring-[#0f1c3a]/10"
  }`;

export const wrapClass = (error?: string) =>
  `flex items-center gap-2 rounded-lg border bg-white px-3.5 transition focus-within:ring-4 ${
    error
      ? "border-red-400 focus-within:border-red-500 focus-within:ring-red-500/10"
      : "border-slate-300 focus-within:border-[#0f1c3a] focus-within:ring-[#0f1c3a]/10"
  }`;

type FieldProps = {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
};

export function Field({
  id,
  label,
  required,
  optional,
  error,
  className = "",
  children,
}: FieldProps) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <label htmlFor={id} className="block text-xs font-semibold text-slate-800">
        {label}
        {required && <span className="text-red-500"> *</span>}
        {optional && <span className="font-normal text-slate-500"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} role="alert" className="text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

type ShellProps = {
  title: string;
  description: string;
  nextLabel: string;
  onNext: () => void;
  onBack?: () => void;
  onSaveDraft?: () => void;
  draftSaved?: boolean;
  eyebrow?: string; // e.g. "Step 3 of 6"
  footnote?: string; // small secure note under the card
  children: ReactNode;
};

export default function StepShell({
  title,
  description,
  nextLabel,
  onNext,
  onBack,
  onSaveDraft,
  draftSaved,
  eyebrow,
  footnote,
  children,
}: ShellProps) {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onNext();
  }

  const header = (
    <>
      {eyebrow && (
        <p className="mb-2 flex items-center gap-3 text-[11px] font-bold uppercase tracking-wider text-[#1d3fae]">
          {eyebrow}
          <span className="hidden h-px w-16 bg-slate-200 sm:block" aria-hidden="true" />
        </p>
      )}
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{title}</h1>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">{description}</p>
    </>
  );

  return (
    <>
      {eyebrow && <div className="mb-5 sm:mb-6">{header}</div>}
      <section
        className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 ${
          eyebrow ? "border-t-4 border-t-[#1d3fae]" : ""
        }`}
      >
        {!eyebrow && header}

        <form onSubmit={submit} noValidate className={eyebrow ? "" : "mt-8"}>
          {children}

          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-end">
            {onBack ? (
              <button
                type="button"
                onClick={onBack}
                className="flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/10 sm:mr-auto"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back
              </button>
            ) : (
              <span
                aria-live="polite"
                className="text-center text-xs font-medium text-emerald-600 sm:mr-auto sm:text-left"
              >
                {draftSaved ? "Draft saved on this device." : ""}
              </span>
            )}

            {onSaveDraft && (
              <button
                type="button"
                onClick={onSaveDraft}
                className="h-11 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/10"
              >
                Save Draft
              </button>
            )}

            <button
              type="submit"
              className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0f1c3a] px-5 text-sm font-semibold text-white shadow-lg shadow-[#0f1c3a]/20 transition hover:bg-[#16295a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/30 active:scale-[0.99]"
            >
              {nextLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      </section>
      {footnote && (
        <p className="mt-5 flex items-center justify-center gap-1.5 px-2 text-center text-[11px] text-slate-500 sm:text-xs">
          <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
          {footnote}
        </p>
      )}
    </>
  );
}