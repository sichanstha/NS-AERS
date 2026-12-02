import type { ReactNode } from "react";

export const fieldClass = (error?: string) =>
  `w-full rounded-lg border bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-4 ${
    error
      ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
      : "border-slate-300 focus:border-[#0f1c3a] focus:ring-[#0f1c3a]/10"
  }`;

type Props = {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
};

export default function FormField({ id, label, optional, error, className = "", children }: Props) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <label htmlFor={id} className="block text-xs font-semibold text-slate-800">
        {label}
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