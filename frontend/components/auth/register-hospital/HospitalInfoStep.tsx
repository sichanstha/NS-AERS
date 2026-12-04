"use client";

import { FormEvent, ReactNode, useId } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Building2,
  ChevronDown,
  Hash,
  Hospital,
  MapPin,
  Phone,
  PhoneCall,
} from "lucide-react";
import {
  CATEGORIES,
  MAX_ADDRESS,
  STEPS,
  type HospitalInfo,
  type HospitalInfoErrors,
} from "./hospital-data";
import { Field, inputClass, wrapClass } from "./fields";

type Props = {
  values: HospitalInfo;
  errors: HospitalInfoErrors;
  onChange: (field: keyof HospitalInfo, value: string) => void;
  onBack: () => void;
  onNext: () => void;
};

function Section({
  icon,
  title,
  text,
  children,
}: {
  icon: ReactNode;
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <section className="px-5 py-6 sm:px-8">
      <div className="flex items-start gap-3">
        <span
          className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-slate-100 text-[#0f1c3a]"
          aria-hidden="true"
        >
          {icon}
        </span>
        <div>
          <h2 className="text-sm font-bold text-slate-900">{title}</h2>
          <p className="mt-0.5 text-xs text-slate-500">{text}</p>
        </div>
      </div>

      <div className="mt-5 grid gap-x-5 gap-y-5 sm:grid-cols-2">{children}</div>
    </section>
  );
}

export default function HospitalInfoStep({ values, errors, onChange, onBack, onNext }: Props) {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const desc = (n: keyof HospitalInfo) => (errors[n] ? `${id(n)}-err` : undefined);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onNext();
  }

  return (
    <div>
      <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1d3fae]">
        Step 1 of {STEPS.length}
      </span>
      <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Hospital Information
      </h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
        Please provide the primary administrative details for the facility. This information will be
        verified against national registries.
      </p>

      <form
        onSubmit={submit}
        noValidate
        className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
      >
        <div className="divide-y divide-slate-100">
          {/* identity */}
          <Section
            icon={<Building2 className="h-4 w-4" />}
            title="Facility identity"
            text="Name, registration and type of the hospital."
          >
            <Field id={id("name")} label="Hospital Name" error={errors.name} className="sm:col-span-2">
              <div className={`${wrapClass(errors.name)} h-11`}>
                <Hospital className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <input
                  id={id("name")}
                  type="text"
                  autoComplete="organization"
                  value={values.name}
                  onChange={(e) => onChange("name", e.target.value)}
                  aria-invalid={!!errors.name}
                  aria-describedby={desc("name")}
                  placeholder="e.g., Kathmandu General Hospital"
                  className="h-full w-full min-w-0 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </Field>

            <Field id={id("regNumber")} label="Registration Number" error={errors.regNumber}>
              <div className={`${wrapClass(errors.regNumber)} h-11`}>
                <Hash className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <input
                  id={id("regNumber")}
                  type="text"
                  autoComplete="off"
                  autoCapitalize="characters"
                  maxLength={30}
                  value={values.regNumber}
                  onChange={(e) => onChange("regNumber", e.target.value)}
                  aria-invalid={!!errors.regNumber}
                  aria-describedby={desc("regNumber")}
                  placeholder="e.g., HOS-2024-001"
                  className="h-full w-full min-w-0 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </Field>

            <Field id={id("category")} label="Hospital Category" error={errors.category}>
              <div className="relative">
                <select
                  id={id("category")}
                  value={values.category}
                  onChange={(e) => onChange("category", e.target.value)}
                  aria-invalid={!!errors.category}
                  aria-describedby={desc("category")}
                  className={`${inputClass(errors.category)} h-11 appearance-none px-3.5 pr-10 ${
                    values.category ? "" : "text-slate-400"
                  }`}
                >
                  <option value="">Select category...</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
              </div>
            </Field>
          </Section>

          {/* contact */}
          <Section
            icon={<PhoneCall className="h-4 w-4" />}
            title="Contact details"
            text="How patients and dispatchers can reach you."
          >
            <Field id={id("contactPhone")} label="Primary Contact Number" error={errors.contactPhone}>
              <div className={`${wrapClass(errors.contactPhone)} h-11`}>
                <Phone className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span className="text-sm text-slate-500">+977</span>
                <input
                  id={id("contactPhone")}
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={10}
                  value={values.contactPhone}
                  onChange={(e) => onChange("contactPhone", e.target.value.replace(/\D/g, ""))}
                  aria-invalid={!!errors.contactPhone}
                  aria-describedby={desc("contactPhone")}
                  placeholder="Mobile or landline"
                  className="h-full w-full min-w-0 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </Field>

            <Field id={id("hotline")} label="Emergency Hotline" important error={errors.hotline}>
              <div className={`${wrapClass(errors.hotline)} h-11`}>
                <PhoneCall className="h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
                <input
                  id={id("hotline")}
                  type="tel"
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={10}
                  value={values.hotline}
                  onChange={(e) => onChange("hotline", e.target.value.replace(/\D/g, ""))}
                  aria-invalid={!!errors.hotline}
                  aria-describedby={desc("hotline")}
                  placeholder="Direct Emergency Line"
                  className="h-full w-full min-w-0 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </Field>
          </Section>

          {/* capacity + location */}
          <Section
            icon={<MapPin className="h-4 w-4" />}
            title="Capacity & location"
            text="Size of the facility and where it is."
          >
            <Field id={id("beds")} label="Total Bed Capacity" error={errors.beds}>
              <div className={`${wrapClass(errors.beds)} h-11`}>
                <BedDouble className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <input
                  id={id("beds")}
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={4}
                  value={values.beds}
                  onChange={(e) => onChange("beds", e.target.value.replace(/\D/g, ""))}
                  aria-invalid={!!errors.beds}
                  aria-describedby={desc("beds")}
                  placeholder="e.g., 250"
                  className="h-full w-full min-w-0 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </Field>

            <Field
              id={id("address")}
              label="Full Facility Address"
              error={errors.address}
              className="sm:col-span-2"
            >
              <textarea
                id={id("address")}
                rows={4}
                maxLength={MAX_ADDRESS}
                autoComplete="street-address"
                value={values.address}
                onChange={(e) => onChange("address", e.target.value)}
                aria-invalid={!!errors.address}
                aria-describedby={desc("address")}
                placeholder="Enter complete street address, ward number, and municipality..."
                className={`${inputClass(errors.address)} resize-none px-3.5 py-3`}
              />
              <p className="text-right text-[11px] normal-case tabular-nums tracking-normal text-slate-400">
                {values.address.length}/{MAX_ADDRESS}
              </p>
            </Field>
          </Section>
        </div>

        {/* footer */}
        <div className="flex flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <button
            type="button"
            onClick={onBack}
            className="flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/10"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back
          </button>

          <button
            type="submit"
            className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0f1c3a] px-6 text-sm font-semibold text-white shadow-lg shadow-[#0f1c3a]/20 transition hover:bg-[#16295a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/30 active:scale-[0.99]"
          >
            Continue to Departments
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}