"use client";

import type { FormEvent, ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Contact,
  HeartPulse,
  IdCard,
  Phone,
  SquarePlus,
  Stethoscope,
  UserRound,
  Users,
  UsersRound,
} from "lucide-react";
import { STEPS, type StaffingErrors, type StaffingField, type StaffingInfo } from "./hospital-data";
import { Field, wrapClass } from "./fields";

type Props = {
  values: StaffingInfo;
  errors: StaffingErrors;
  onChange: (field: StaffingField, value: string) => void;
  onBack: () => void;
  onNext: () => void;
};

const bare =
  "h-11 min-w-0 flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none";
const ico = "h-4 w-4 shrink-0 text-slate-400";

function CardTitle({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue-50 text-[#1d3fae]"
        aria-hidden="true"
      >
        {icon}
      </span>
      <h2 className="text-sm font-bold text-slate-900 sm:text-base">{children}</h2>
    </div>
  );
}

const COUNTS: { key: StaffingField; label: string; icon: ReactNode }[] = [
  { key: "erDoctors", label: "On-duty ER doctors", icon: <Stethoscope className={ico} /> },
  { key: "specialists", label: "Specialists (on-call)", icon: <SquarePlus className={ico} /> },
  { key: "nurses", label: "Registered nurses (RN)", icon: <HeartPulse className={ico} /> },
  { key: "support", label: "Support staff", icon: <Users className={ico} /> },
];

export default function StaffingStep({ values, errors, onChange, onBack, onNext }: Props) {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onNext();
  }

  const id = (k: StaffingField) => `stf-${k}`;
  const desc = (k: StaffingField) => (errors[k] ? `${id(k)}-err` : undefined);

  return (
    <div>
      <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1d3fae]">
        Step 4 of {STEPS.length}
      </span>
      <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Staffing Details
      </h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
        Provide accurate counts of available emergency medical personnel and key contact details.
        All fields are required.
      </p>

      <form onSubmit={submit} noValidate className="mt-6">
        <div className="grid items-start gap-5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          {/* personnel counts */}
          <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <CardTitle icon={<UsersRound className="h-4 w-4" />}>
              Current Personnel Counts
            </CardTitle>

            <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-5">
              {COUNTS.map((c) => (
                <Field key={c.key} id={id(c.key)} label={c.label} error={errors[c.key]}>
                  <div className={wrapClass(errors[c.key])}>
                    {c.icon}
                    <input
                      id={id(c.key)}
                      type="text"
                      inputMode="numeric"
                      autoComplete="off"
                      maxLength={4}
                      value={values[c.key]}
                      onChange={(e) => onChange(c.key, e.target.value.replace(/\D/g, ""))}
                      aria-invalid={!!errors[c.key]}
                      aria-describedby={desc(c.key)}
                      placeholder="0"
                      className={`${bare} tabular-nums`}
                    />
                  </div>
                </Field>
              ))}
            </div>
          </section>

          <div className="min-w-0 space-y-5">
            {/* director */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <CardTitle icon={<UserRound className="h-4 w-4" />}>
                Primary Medical Director
              </CardTitle>

              <div className="mt-5 space-y-5">
                <Field id={id("directorName")} label="Full name" error={errors.directorName}>
                  <input
                    id={id("directorName")}
                    type="text"
                    autoComplete="off"
                    value={values.directorName}
                    onChange={(e) => onChange("directorName", e.target.value)}
                    aria-invalid={!!errors.directorName}
                    aria-describedby={desc("directorName")}
                    placeholder="e.g., Dr. Jane Doe"
                    className={`${bare} ${wrapClass(errors.directorName)} w-full`}
                  />
                </Field>

                <Field
                  id={id("directorLicense")}
                  label="License number"
                  error={errors.directorLicense}
                >
                  <div className={wrapClass(errors.directorLicense)}>
                    <IdCard className={ico} aria-hidden="true" />
                    <input
                      id={id("directorLicense")}
                      type="text"
                      autoComplete="off"
                      autoCapitalize="characters"
                      spellCheck={false}
                      maxLength={30}
                      value={values.directorLicense}
                      onChange={(e) => onChange("directorLicense", e.target.value.toUpperCase())}
                      aria-invalid={!!errors.directorLicense}
                      aria-describedby={desc("directorLicense")}
                      placeholder="MD-XXXX-YYYY"
                      className={`${bare} font-mono tracking-wide`}
                    />
                  </div>
                </Field>
              </div>
            </section>

            {/* coordinator */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <CardTitle icon={<Contact className="h-4 w-4" />}>Emergency Coordinator</CardTitle>

              <div className="mt-5 space-y-5">
                <Field id={id("coordName")} label="Full name" error={errors.coordName}>
                  <input
                    id={id("coordName")}
                    type="text"
                    autoComplete="off"
                    value={values.coordName}
                    onChange={(e) => onChange("coordName", e.target.value)}
                    aria-invalid={!!errors.coordName}
                    aria-describedby={desc("coordName")}
                    placeholder="e.g., John Smith"
                    className={`${bare} ${wrapClass(errors.coordName)} w-full`}
                  />
                </Field>

                <Field
                  id={id("coordPhone")}
                  label="Direct contact number"
                  error={errors.coordPhone}
                >
                  <div className={wrapClass(errors.coordPhone)}>
                    <Phone className={ico} aria-hidden="true" />
                    <input
                      id={id("coordPhone")}
                      type="tel"
                      inputMode="numeric"
                      autoComplete="off"
                      maxLength={10}
                      value={values.coordPhone}
                      onChange={(e) => onChange("coordPhone", e.target.value.replace(/\D/g, ""))}
                      aria-invalid={!!errors.coordPhone}
                      aria-describedby={desc("coordPhone")}
                      placeholder="98XXXXXXXX"
                      className={bare}
                    />
                  </div>
                </Field>
              </div>
            </section>
          </div>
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
            Continue to Documents
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}