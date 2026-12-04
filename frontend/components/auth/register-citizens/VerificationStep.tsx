"use client";

import { FormEvent, ReactNode, useId } from "react";
import { ArrowLeft, ArrowRight, Calendar, ChevronDown, CreditCard, IdCard, Lock, MapPin } from "lucide-react";
import FileDropzone from "./FileDropzone";
import { DISTRICTS, type VerificationErrors, type VerificationInfo } from "./registration-data";

type Props = {
  values: VerificationInfo;
  errors: VerificationErrors;
  onFile: (side: "front" | "back", file: File | null) => void;
  onIssueDate: (value: string) => void;
  onDistrict: (value: string) => void;
  onBack: () => void;
  onNext: () => void;
};

const wrap =
  "relative flex h-11 items-center gap-2 rounded-lg border bg-slate-50 px-3.5 transition focus-within:bg-white focus-within:ring-4";
const ok = "border-slate-200 focus-within:border-[#0f1c3a] focus-within:ring-[#0f1c3a]/10";
const bad = "border-red-400 focus-within:border-red-500 focus-within:ring-red-500/10";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-xs font-semibold text-slate-800">
        {label}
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

export default function VerificationStep({
  values,
  errors,
  onFile,
  onIssueDate,
  onDistrict,
  onBack,
  onNext,
}: Props) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const today = new Date().toISOString().split("T")[0];

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onNext();
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <div className="flex items-start gap-3 rounded-xl bg-blue-50 px-4 py-3 text-xs text-[#1d3fae] sm:items-center sm:text-sm">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 sm:mt-0" aria-hidden="true" />
        <p>Your information is securely encrypted and only used for emergency dispatch coordination.</p>
      </div>

      <h1 className="mt-6 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
        Upload Documents
      </h1>

      <form onSubmit={submit} noValidate className="mt-5">
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          <FileDropzone
            id={id("front")}
            title="Citizenship (Front)"
            icon={<IdCard className="h-6 w-6" aria-hidden="true" />}
            value={values.front}
            error={errors.front}
            onSelect={(f) => onFile("front", f)}
            onRemove={() => onFile("front", null)}
          />
          <FileDropzone
            id={id("back")}
            title="Citizenship (Back)"
            icon={<CreditCard className="h-6 w-6" aria-hidden="true" />}
            value={values.back}
            error={errors.back}
            onSelect={(f) => onFile("back", f)}
            onRemove={() => onFile("back", null)}
          />
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <Field id={id("issueDate")} label="Document Issue Date (AD)" error={errors.issueDate}>
            <div className={`${wrap} ${errors.issueDate ? bad : ok}`}>
              <Calendar className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              <input
                id={id("issueDate")}
                type="date"
                max={today}
                value={values.issueDate}
                onChange={(e) => onIssueDate(e.target.value)}
                aria-invalid={!!errors.issueDate}
                aria-describedby={errors.issueDate ? `${id("issueDate")}-err` : undefined}
                className="h-full w-full min-w-0 bg-transparent text-sm text-slate-900 focus:outline-none"
              />
            </div>
          </Field>

          <Field id={id("district")} label="District of Issue" error={errors.district}>
            <div className={`${wrap} ${errors.district ? bad : ok}`}>
              <MapPin className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              <select
                id={id("district")}
                value={values.district}
                onChange={(e) => onDistrict(e.target.value)}
                aria-invalid={!!errors.district}
                aria-describedby={errors.district ? `${id("district")}-err` : undefined}
                className={`h-full w-full min-w-0 appearance-none bg-transparent pr-6 text-sm focus:outline-none ${
                  values.district ? "text-slate-900" : "text-slate-500"
                }`}
              >
                <option value="">Select District</option>
                {DISTRICTS.map((group) => (
                  <optgroup key={group.province} label={group.province}>
                    {group.districts.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
            </div>
          </Field>
        </div>

        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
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
            className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0f1c3a] px-5 text-sm font-semibold text-white shadow-lg shadow-[#0f1c3a]/20 transition hover:bg-[#16295a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/30 active:scale-[0.99]"
          >
            Next: Emergency Contacts
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </section>
  );
}