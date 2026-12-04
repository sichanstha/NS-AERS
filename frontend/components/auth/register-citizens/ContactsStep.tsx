"use client";

import { FormEvent, ReactNode } from "react";
import { ArrowLeft, ArrowRight, ChevronDown, Phone, Plus, Trash2 } from "lucide-react";
import {
  MAX_CONTACTS,
  RELATIONSHIPS,
  type Contact,
  type ContactErrors,
  type ContactField,
} from "./contacts-data";

type Props = {
  contacts: Contact[];
  errors: ContactErrors;
  onChange: (id: string, field: ContactField, value: string) => void;
  onSetPrimary: (id: string) => void;
  onAdd: () => void;
  onRemove: (id: string) => void;
  onBack: () => void;
  onNext: () => void;
};

const base =
  "w-full rounded-lg border bg-white text-sm text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-4";
const ok = "border-slate-300 focus:border-[#0f1c3a] focus:ring-[#0f1c3a]/10";
const bad = "border-red-400 focus:border-red-500 focus:ring-red-500/10";

function Field({
  id,
  label,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`space-y-1.5 ${className}`}>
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

export default function ContactsStep({
  contacts,
  errors,
  onChange,
  onSetPrimary,
  onAdd,
  onRemove,
  onBack,
  onNext,
}: Props) {
  const canAdd = contacts.length < MAX_CONTACTS;

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onNext();
  }

  return (
    <section>
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Emergency Contacts
      </h1>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
        Please provide details for at least one trusted individual we can contact in case of an
        emergency.
      </p>

      <form onSubmit={submit} noValidate className="mt-6">
        <ul className="space-y-4">
          {contacts.map((c, i) => {
            const err = errors[c.id] ?? {};
            const fid = (f: ContactField) => `contact-${c.id}-${f}`;

            return (
              <li
                key={c.id}
                aria-label={`Contact ${i + 1}`}
                className={`rounded-2xl border bg-white p-5 shadow-sm sm:p-6 ${
                  c.isPrimary
                    ? "border-slate-200 border-l-4 border-l-[#1d3fae]"
                    : "border-slate-200"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <h2 className="text-base font-bold text-slate-900">Contact {i + 1}</h2>
                    {c.isPrimary && (
                      <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#1d3fae]">
                        Primary
                      </span>
                    )}
                  </div>

                  {contacts.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onRemove(c.id)}
                      aria-label={`Remove contact ${i + 1}`}
                      className="grid h-9 w-9 place-items-center rounded-lg text-red-600 transition hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2 sm:gap-5">
                  <Field id={fid("name")} label="Full Name" error={err.name}>
                    <input
                      id={fid("name")}
                      type="text"
                      autoComplete="off"
                      value={c.name}
                      onChange={(e) => onChange(c.id, "name", e.target.value)}
                      aria-invalid={!!err.name}
                      aria-describedby={err.name ? `${fid("name")}-err` : undefined}
                      placeholder="e.g. John Doe"
                      className={`${base} h-11 px-3.5 ${err.name ? bad : ok}`}
                    />
                  </Field>

                  <Field id={fid("relationship")} label="Relationship" error={err.relationship}>
                    <div className="relative">
                      <select
                        id={fid("relationship")}
                        value={c.relationship}
                        onChange={(e) => onChange(c.id, "relationship", e.target.value)}
                        aria-invalid={!!err.relationship}
                        aria-describedby={err.relationship ? `${fid("relationship")}-err` : undefined}
                        className={`${base} h-11 appearance-none px-3.5 pr-10 ${
                          err.relationship ? bad : ok
                        } ${c.relationship ? "" : "text-slate-400"}`}
                      >
                        <option value="">Select relationship</option>
                        {RELATIONSHIPS.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                        aria-hidden="true"
                      />
                    </div>
                  </Field>

                  <Field
                    id={fid("phone")}
                    label="Phone Number"
                    error={err.phone}
                    className="sm:col-span-2"
                  >
                    <div
                      className={`flex h-11 items-center gap-2 rounded-lg border bg-white px-3.5 transition focus-within:ring-4 ${
                        err.phone
                          ? "border-red-400 focus-within:border-red-500 focus-within:ring-red-500/10"
                          : "border-slate-300 focus-within:border-[#0f1c3a] focus-within:ring-[#0f1c3a]/10"
                      }`}
                    >
                      <Phone className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                      <span className="text-sm text-slate-500">+977</span>
                      <input
                        id={fid("phone")}
                        type="tel"
                        inputMode="numeric"
                        autoComplete="off"
                        maxLength={10}
                        value={c.phone}
                        onChange={(e) => onChange(c.id, "phone", e.target.value.replace(/\D/g, ""))}
                        aria-invalid={!!err.phone}
                        aria-describedby={err.phone ? `${fid("phone")}-err` : undefined}
                        placeholder="98XXXXXXXX"
                        className="h-full w-full min-w-0 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                      />
                    </div>
                  </Field>
                </div>

                <label
                  className={`mt-4 inline-flex items-center gap-2 text-xs ${
                    c.isPrimary ? "cursor-default text-slate-700" : "cursor-pointer text-slate-500"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={c.isPrimary}
                    disabled={c.isPrimary}
                    onChange={() => onSetPrimary(c.id)}
                    className="h-4 w-4 rounded border-slate-300 accent-[#1d3fae]"
                  />
                  Set as Primary Contact
                </label>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={onAdd}
          disabled={!canAdd}
          className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/10 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {canAdd ? "Add Another Contact" : `Maximum of ${MAX_CONTACTS} contacts reached`}
        </button>

        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onBack}
            className="flex h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/10"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back
          </button>

          <button
            type="submit"
            className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0f1c3a] px-5 text-sm font-semibold text-white shadow-lg shadow-[#0f1c3a]/20 transition hover:bg-[#16295a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/30 active:scale-[0.99]"
          >
            Next: Security
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </section>
  );
}