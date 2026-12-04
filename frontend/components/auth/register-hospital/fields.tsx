import type { ReactNode } from "react";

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
  important?: boolean; // red dot next to the label
  error?: string;
  className?: string;
  children: ReactNode;
};

export function Field({ id, label, important, error, className = "", children }: FieldProps) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <label
        htmlFor={id}
        className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-600"
      >
        {label}
        {important && (
          <>
            <span className="h-1.5 w-1.5 rounded-full bg-red-500" aria-hidden="true" />
            <span className="sr-only">(required)</span>
          </>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} role="alert" className="text-xs font-medium normal-case tracking-normal text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}