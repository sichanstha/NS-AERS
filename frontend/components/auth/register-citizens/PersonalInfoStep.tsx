"use client";

import { FormEvent, ReactNode, useId } from "react";
import { ArrowRight, ChevronDown, Info, Mail, Phone } from "lucide-react";
import type { PersonalErrors, PersonalInfo } from "./registration-data";

type Props = {
  values: PersonalInfo;
  errors: PersonalErrors;
  draftSaved: boolean;
  onChange: (field: keyof PersonalInfo, value: string) => void;
  onSaveDraft: () => void;
  onNext: () => void;
};

const base =
  "w-full rounded-lg border bg-white text-sm text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-4";
const ok = "border-slate-300 focus:border-[#0f1c3a] focus:ring-[#0f1c3a]/10";
const bad = "border-red-400 focus:border-red-500 focus:ring-red-500/10";

function Field({
  id,
  label,
  required,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <label htmlFor={id} className="block text-xs font-semibold text-slate-800">
        {label}
        {required && <span className="text-red-500"> *</span>}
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

export default function PersonalInfoStep({
  values,
  errors,
  draftSaved,
  onChange,
  onSaveDraft,
  onNext,
}: Props) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const today = new Date().toISOString().split("T")[0];

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onNext();
  }

  const describe = (name: keyof PersonalInfo) => (errors[name] ? `${id(name)}-err` : undefined);

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Personal Information
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
          Please provide your legal identification details as they appear on your government
          documents.
        </p>

        <form onSubmit={submit} noValidate className="mt-8">
          <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
            <Field id={id("fullName")} label="Full Legal Name" required error={errors.fullName}>
              <input
                id={id("fullName")}
                type="text"
                autoComplete="name"
                value={values.fullName}
                onChange={(e) => onChange("fullName", e.target.value)}
                aria-invalid={!!errors.fullName}
                aria-describedby={describe("fullName")}
                placeholder="e.g. Ram Bahadur Thapa"
                className={`${base} h-11 px-3.5 ${errors.fullName ? bad : ok}`}
              />
            </Field>

            <Field id={id("dob")} label="Date of Birth" required error={errors.dob}>
              <input
                id={id("dob")}
                type="date"
                max={today}
                autoComplete="bday"
                value={values.dob}
                onChange={(e) => onChange("dob", e.target.value)}
                aria-invalid={!!errors.dob}
                aria-describedby={describe("dob")}
                className={`${base} h-11 px-3.5 ${errors.dob ? bad : ok}`}
              />
            </Field>

            <Field id={id("gender")} label="Gender" required error={errors.gender}>
              <div className="relative">
                <select
                  id={id("gender")}
                  value={values.gender}
                  onChange={(e) => onChange("gender", e.target.value)}
                  aria-invalid={!!errors.gender}
                  aria-describedby={describe("gender")}
                  className={`${base} h-11 appearance-none px-3.5 pr-10 ${errors.gender ? bad : ok} ${
                    values.gender ? "" : "text-slate-400"
                  }`}
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                  <option value="undisclosed">Prefer not to say</option>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
              </div>
            </Field>

            <Field
              id={id("citizenshipNumber")}
              label="Citizenship Number"
              required
              error={errors.citizenshipNumber}
            >
              <input
                id={id("citizenshipNumber")}
                type="text"
                value={values.citizenshipNumber}
                onChange={(e) => onChange("citizenshipNumber", e.target.value)}
                aria-invalid={!!errors.citizenshipNumber}
                aria-describedby={describe("citizenshipNumber")}
                placeholder="12-34-56-7890"
                className={`${base} h-11 px-3.5 ${errors.citizenshipNumber ? bad : ok}`}
              />
            </Field>

            <Field id={id("phone")} label="Primary Phone Number" required error={errors.phone}>
              <div
                className={`flex h-11 items-center gap-2 rounded-lg border bg-white px-3.5 transition focus-within:ring-4 ${
                  errors.phone
                    ? "border-red-400 focus-within:border-red-500 focus-within:ring-red-500/10"
                    : "border-slate-300 focus-within:border-[#0f1c3a] focus-within:ring-[#0f1c3a]/10"
                }`}
              >
                <Phone className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span className="text-sm text-slate-500">+977</span>
                <input
                  id={id("phone")}
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={10}
                  value={values.phone}
                  onChange={(e) => onChange("phone", e.target.value.replace(/\D/g, ""))}
                  aria-invalid={!!errors.phone}
                  aria-describedby={describe("phone")}
                  placeholder="98XXXXXXXX"
                  className="h-full w-full min-w-0 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </Field>

            <Field id={id("email")} label="Email Address (Optional)" error={errors.email}>
              <div
                className={`flex h-11 items-center gap-2 rounded-lg border bg-white px-3.5 transition focus-within:ring-4 ${
                  errors.email
                    ? "border-red-400 focus-within:border-red-500 focus-within:ring-red-500/10"
                    : "border-slate-300 focus-within:border-[#0f1c3a] focus-within:ring-[#0f1c3a]/10"
                }`}
              >
                <Mail className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <input
                  id={id("email")}
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => onChange("email", e.target.value)}
                  aria-invalid={!!errors.email}
                  aria-describedby={describe("email")}
                  placeholder="email@example.com"
                  className="h-full w-full min-w-0 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </Field>

            <Field
              id={id("address")}
              label="Permanent Address"
              required
              error={errors.address}
              className="sm:col-span-2"
            >
              <input
                id={id("address")}
                type="text"
                autoComplete="street-address"
                value={values.address}
                onChange={(e) => onChange("address", e.target.value)}
                aria-invalid={!!errors.address}
                aria-describedby={describe("address")}
                placeholder="Street, Ward, Municipality/City, District"
                className={`${base} h-11 px-3.5 ${errors.address ? bad : ok}`}
              />
            </Field>
          </div>

          <div className="mt-8 flex flex-col-reverse items-stretch gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-end">
            <span
              aria-live="polite"
              className="text-center text-xs font-medium text-emerald-600 sm:mr-auto sm:text-left"
            >
              {draftSaved ? "Draft saved on this device." : ""}
            </span>

            <button
              type="button"
              onClick={onSaveDraft}
              className="h-11 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/10"
            >
              Save Draft
            </button>

            <button
              type="submit"
              className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0f1c3a] px-5 text-sm font-semibold text-white shadow-lg shadow-[#0f1c3a]/20 transition hover:bg-[#16295a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/30 active:scale-[0.99]"
            >
              Next: Verification
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      </section>

      <aside className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1d3fae]" aria-hidden="true" />
        <div>
          <h2 className="text-sm font-bold text-slate-900">Why is this data required?</h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
            This information is collected for security purposes, accurate emergency
            identification, and to comply with local legal regulations regarding emergency
            service dispatch.
          </p>
        </div>
      </aside>
    </div>
  );
}