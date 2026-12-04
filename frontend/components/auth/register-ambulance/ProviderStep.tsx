"use client";

import { useId } from "react";
import { ChevronDown } from "lucide-react";
import { DISTRICTS } from "../register-citizens/registration-data";
import type { ProviderErrors, ProviderInfo } from "./ambulance-data";
import StepShell, { Field, inputClass, wrapClass } from "./StepShell";

type Props = {
  values: ProviderInfo;
  errors: ProviderErrors;
  draftSaved: boolean;
  onChange: (field: keyof ProviderInfo, value: string) => void;
  onSaveDraft: () => void;
  onNext: () => void;
};

export default function ProviderStep({ values, errors, draftSaved, onChange, onSaveDraft, onNext }: Props) {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const desc = (n: keyof ProviderInfo) => (errors[n] ? `${id(n)}-err` : undefined);

  return (
    <StepShell
      title="Provider Information"
      description="Please enter the details of the operating organization or primary contact."
      nextLabel="Continue to Ambulance Details"
      onNext={onNext}
      onSaveDraft={onSaveDraft}
      draftSaved={draftSaved}
    >
      <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
        <Field id={id("orgName")} label="Organization / Provider Name" required error={errors.orgName}>
          <input
            id={id("orgName")}
            type="text"
            autoComplete="organization"
            value={values.orgName}
            onChange={(e) => onChange("orgName", e.target.value)}
            aria-invalid={!!errors.orgName}
            aria-describedby={desc("orgName")}
            placeholder="e.g. Kathmandu City Hospital"
            className={`${inputClass(errors.orgName)} h-11 px-3.5`}
          />
        </Field>

        <Field id={id("contactPerson")} label="Primary Contact Person" required error={errors.contactPerson}>
          <input
            id={id("contactPerson")}
            type="text"
            autoComplete="name"
            value={values.contactPerson}
            onChange={(e) => onChange("contactPerson", e.target.value)}
            aria-invalid={!!errors.contactPerson}
            aria-describedby={desc("contactPerson")}
            placeholder="Full Name"
            className={`${inputClass(errors.contactPerson)} h-11 px-3.5`}
          />
        </Field>

        <Field id={id("phone")} label="Contact Phone Number" required error={errors.phone}>
          <div className={`${wrapClass(errors.phone)} h-11`}>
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
              aria-describedby={desc("phone")}
              placeholder="98XXXXXXXX"
              className="h-full w-full min-w-0 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
          </div>
        </Field>

        <Field id={id("email")} label="Email Address" required error={errors.email}>
          <input
            id={id("email")}
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => onChange("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={desc("email")}
            placeholder="contact@organization.com"
            className={`${inputClass(errors.email)} h-11 px-3.5`}
          />
        </Field>

        <Field
          id={id("address")}
          label="Physical Address"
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
            aria-describedby={desc("address")}
            placeholder="Street Address, Ward, Municipality"
            className={`${inputClass(errors.address)} h-11 px-3.5`}
          />
        </Field>

        <Field id={id("district")} label="District" required error={errors.district}>
          <div className="relative">
            <select
              id={id("district")}
              value={values.district}
              onChange={(e) => onChange("district", e.target.value)}
              aria-invalid={!!errors.district}
              aria-describedby={desc("district")}
              className={`${inputClass(errors.district)} h-11 appearance-none px-3.5 pr-10 ${
                values.district ? "" : "text-slate-400"
              }`}
            >
              <option value="">Select District</option>
              {DISTRICTS.map((g) => (
                <optgroup key={g.province} label={g.province}>
                  {g.districts.map((d) => (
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

        <Field id={id("regId")} label="Govt. Registration ID" optional error={errors.regId}>
          <input
            id={id("regId")}
            type="text"
            value={values.regId}
            onChange={(e) => onChange("regId", e.target.value)}
            aria-invalid={!!errors.regId}
            aria-describedby={desc("regId")}
            placeholder="e.g. 12345/079"
            className={`${inputClass(errors.regId)} h-11 px-3.5`}
          />
        </Field>
      </div>
    </StepShell>
  );
}