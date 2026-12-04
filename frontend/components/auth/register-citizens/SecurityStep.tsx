"use client";

import { FormEvent, ReactNode, useId, useState } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, Eye, EyeOff, KeyRound, Lock } from "lucide-react";
import {
  MAX_PASSWORD,
  PASSWORD_RULES,
  SECURITY_QUESTIONS,
  STRENGTH_LABELS,
  passwordScore,
  type SecurityErrors,
  type SecurityInfo,
} from "./security-data";

type Props = {
  values: SecurityInfo;
  errors: SecurityErrors;
  onChange: (field: keyof SecurityInfo, value: string) => void;
  onBack: () => void;
  onNext: () => void;
};

const wrap =
  "flex h-11 items-center gap-2 rounded-lg border bg-slate-50 px-3.5 transition focus-within:bg-white focus-within:ring-4";
const ok = "border-slate-200 focus-within:border-[#0f1c3a] focus-within:ring-[#0f1c3a]/10";
const bad = "border-red-400 focus-within:border-red-500 focus-within:ring-red-500/10";

const barColor = ["bg-slate-200", "bg-red-500", "bg-amber-500", "bg-blue-500", "bg-emerald-500"];
const textColor = ["text-slate-400", "text-red-600", "text-amber-600", "text-blue-600", "text-emerald-600"];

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

function PasswordInput({
  id,
  value,
  placeholder,
  error,
  icon,
  autoComplete,
  onChange,
}: {
  id: string;
  value: string;
  placeholder: string;
  error?: string;
  icon: ReactNode;
  autoComplete: string;
  onChange: (value: string) => void;
}) {
  const [show, setShow] = useState(false);

  return (
    <div className={`${wrap} ${error ? bad : ok}`}>
      <span className="shrink-0 text-slate-400">{icon}</span>
      <input
        id={id}
        type={show ? "text" : "password"}
        autoComplete={autoComplete}
        maxLength={MAX_PASSWORD + 1}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        placeholder={placeholder}
        className="h-full w-full min-w-0 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? "Hide password" : "Show password"}
        aria-pressed={show}
        className="rounded p-1 text-slate-400 transition hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f1c3a]"
      >
        {show ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
      </button>
    </div>
  );
}

export default function SecurityStep({ values, errors, onChange, onBack, onNext }: Props) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;

  const score = values.password ? passwordScore(values.password) : 0;

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onNext();
  }

  return (
    <section>
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Account Security
      </h1>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
        Secure your access to emergency services. Your data is encrypted and strictly confidential.
      </p>

      <form
        onSubmit={submit}
        noValidate
        className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
      >
        {/* ---- Password configuration ---- */}
        <h2 className="border-b border-slate-100 pb-2 text-base font-bold text-slate-900">
          Password Configuration
        </h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 sm:gap-5">
          <Field id={id("password")} label="Create Password" error={errors.password}>
            <PasswordInput
              id={id("password")}
              value={values.password}
              placeholder="••••••••"
              error={errors.password}
              icon={<KeyRound className="h-4 w-4" aria-hidden="true" />}
              autoComplete="new-password"
              onChange={(v) => onChange("password", v)}
            />
          </Field>

          <Field id={id("confirmPassword")} label="Confirm Password" error={errors.confirmPassword}>
            <PasswordInput
              id={id("confirmPassword")}
              value={values.confirmPassword}
              placeholder="••••••••"
              error={errors.confirmPassword}
              icon={<Lock className="h-4 w-4" aria-hidden="true" />}
              autoComplete="new-password"
              onChange={(v) => onChange("confirmPassword", v)}
            />
          </Field>
        </div>

        {/* strength */}
        <div className="mt-5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-800">Password Strength</span>
            <span className={`font-semibold ${textColor[score]}`} aria-live="polite">
              {STRENGTH_LABELS[score]}
            </span>
          </div>

          <div
            className="mt-2 grid grid-cols-4 gap-1.5"
            role="meter"
            aria-label="Password strength"
            aria-valuemin={0}
            aria-valuemax={4}
            aria-valuenow={score}
            aria-valuetext={STRENGTH_LABELS[score] || "Empty"}
          >
            {[1, 2, 3, 4].map((n) => (
              <span
                key={n}
                className={`h-1.5 rounded-full transition-colors duration-300 motion-reduce:transition-none ${
                  n <= score ? barColor[score] : "bg-slate-200"
                }`}
              />
            ))}
          </div>

          <ul className="mt-3 grid grid-cols-1 gap-x-4 gap-y-1.5 text-xs sm:grid-cols-2">
            {PASSWORD_RULES.map((rule) => {
              const met = rule.test(values.password);
              return (
                <li
                  key={rule.id}
                  className={`flex items-center gap-1.5 ${met ? "text-emerald-600" : "text-slate-500"}`}
                >
                  <span
                    className={`grid h-4 w-4 shrink-0 place-items-center rounded-full ${
                      met ? "bg-emerald-100" : "bg-slate-100"
                    }`}
                    aria-hidden="true"
                  >
                    {met && <Check className="h-3 w-3" />}
                  </span>
                  {rule.label}
                  <span className="sr-only">{met ? " (met)" : " (not met)"}</span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* ---- Identity recovery ---- */}
        <h2 className="mt-8 border-b border-slate-100 pb-2 text-base font-bold text-slate-900">
          Identity Recovery
        </h2>

        <div className="mt-4 space-y-4 sm:space-y-5">
          <Field id={id("question")} label="Security Question" error={errors.question}>
            <div className="relative">
              <select
                id={id("question")}
                value={values.question}
                onChange={(e) => onChange("question", e.target.value)}
                aria-invalid={!!errors.question}
                aria-describedby={errors.question ? `${id("question")}-err` : undefined}
                className={`h-11 w-full appearance-none rounded-lg border bg-slate-50 px-3.5 pr-10 text-sm transition focus:bg-white focus:outline-none focus:ring-4 ${
                  errors.question
                    ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                    : "border-slate-200 focus:border-[#0f1c3a] focus:ring-[#0f1c3a]/10"
                } ${values.question ? "text-slate-900" : "text-slate-500"}`}
              >
                <option value="">Select a recovery question</option>
                {SECURITY_QUESTIONS.map((q) => (
                  <option key={q} value={q}>
                    {q}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
            </div>
          </Field>

          <Field id={id("answer")} label="Answer" error={errors.answer}>
            <input
              id={id("answer")}
              type="text"
              autoComplete="off"
              maxLength={80}
              value={values.answer}
              onChange={(e) => onChange("answer", e.target.value)}
              aria-invalid={!!errors.answer}
              aria-describedby={errors.answer ? `${id("answer")}-err` : undefined}
              placeholder="Your answer"
              className={`h-11 w-full rounded-lg border bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:bg-white focus:outline-none focus:ring-4 ${
                errors.answer
                  ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                  : "border-slate-200 focus:border-[#0f1c3a] focus:ring-[#0f1c3a]/10"
              }`}
            />
          </Field>
        </div>

        {/* ---- footer ---- */}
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
            Next: Review
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </section>
  );
}