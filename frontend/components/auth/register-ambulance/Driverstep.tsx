"use client";

import { useId, type ReactNode } from "react";
import { Calendar, ChevronDown, Droplet, History, IdCard, Phone, User } from "lucide-react";
import {
  BLOOD_GROUPS,
  todayISO,
  type DriverErrors,
  type DriverField,
  type DriverInfo,
} from "./ambulance-data";
import StepShell, { Field, inputClass, wrapClass } from "./StepShell";

type Props = {
  values: DriverInfo;
  errors: DriverErrors;
  onChange: (field: DriverField, value: string) => void;
  onBack: () => void;
  onNext: () => void;
};

const bare =
  "h-11 min-w-0 flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none";

function Icon({ children }: { children: ReactNode }) {
  return <span className="shrink-0 text-slate-400">{children}</span>;
}

export default function DriverStep({ values, errors, onChange, onBack, onNext }: Props) {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const desc = (n: DriverField) => (errors[n] ? `${id(n)}-err` : undefined);
  const ico = "h-4 w-4";

  return (
    <StepShell
      eyebrow="Step 3 of 6"
      title="Driver Information"
      description="Please provide details for the primary designated driver of this vehicle. This information is required for emergency dispatch verification."
      nextLabel="Next Step"
      onNext={onNext}
      onBack={onBack}
      footnote="Data is securely encrypted and stored compliant with health regulations."
    >
      <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
        <Field
          id={id("fullName")}
          label="Full Name"
          required
          error={errors.fullName}
          className="sm:col-span-2"
        >
          <div className={wrapClass(errors.fullName)}>
            <Icon>
              <User className={ico} aria-hidden="true" />
            </Icon>
            <input
              id={id("fullName")}
              type="text"
              autoComplete="name"
              value={values.fullName}
              onChange={(e) => onChange("fullName", e.target.value)}
              aria-invalid={!!errors.fullName}
              aria-describedby={desc("fullName")}
              placeholder="e.g. John Doe"
              className={bare}
            />
          </div>
        </Field>

        <Field
          id={id("licenseNumber")}
          label="License Number"
          required
          error={errors.licenseNumber}
        >
          <div className={wrapClass(errors.licenseNumber)}>
            <Icon>
              <IdCard className={ico} aria-hidden="true" />
            </Icon>
            <input
              id={id("licenseNumber")}
              type="text"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              maxLength={20}
              value={values.licenseNumber}
              onChange={(e) => onChange("licenseNumber", e.target.value.toUpperCase())}
              aria-invalid={!!errors.licenseNumber}
              aria-describedby={desc("licenseNumber")}
              placeholder="DL-XXXX-XXXX"
              className={`${bare} font-mono tracking-wide`}
            />
          </div>
        </Field>

        <Field
          id={id("licenseExpiry")}
          label="License Expiry Date"
          required
          error={errors.licenseExpiry}
        >
          <div className={wrapClass(errors.licenseExpiry)}>
            <Icon>
              <Calendar className={ico} aria-hidden="true" />
            </Icon>
            <input
              id={id("licenseExpiry")}
              type="date"
              min={todayISO()}
              value={values.licenseExpiry}
              onChange={(e) => onChange("licenseExpiry", e.target.value)}
              aria-invalid={!!errors.licenseExpiry}
              aria-describedby={desc("licenseExpiry")}
              className={`${bare} ${values.licenseExpiry ? "" : "text-slate-400"}`}
            />
          </div>
        </Field>

        <Field id={id("phone")} label="Contact Phone Number" required error={errors.phone}>
          <div className={wrapClass(errors.phone)}>
            <Icon>
              <Phone className={ico} aria-hidden="true" />
            </Icon>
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
              className={bare}
            />
          </div>
        </Field>

        <Field id={id("experience")} label="Years of Experience" optional error={errors.experience}>
          <div className={wrapClass(errors.experience)}>
            <Icon>
              <History className={ico} aria-hidden="true" />
            </Icon>
            <input
              id={id("experience")}
              type="text"
              inputMode="numeric"
              autoComplete="off"
              maxLength={2}
              value={values.experience}
              onChange={(e) => onChange("experience", e.target.value.replace(/\D/g, ""))}
              aria-invalid={!!errors.experience}
              aria-describedby={desc("experience")}
              placeholder="e.g. 5"
              className={bare}
            />
          </div>
        </Field>

        <Field id={id("bloodGroup")} label="Blood Group" required error={errors.bloodGroup}>
          <div className="relative">
            <Droplet
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-red-500"
              aria-hidden="true"
            />
            <select
              id={id("bloodGroup")}
              value={values.bloodGroup}
              onChange={(e) => onChange("bloodGroup", e.target.value)}
              aria-invalid={!!errors.bloodGroup}
              aria-describedby={desc("bloodGroup")}
              className={`${inputClass(errors.bloodGroup)} h-11 appearance-none pl-10 pr-10 ${
                values.bloodGroup ? "" : "text-slate-500"
              }`}
            >
              <option value="">Select Blood Group</option>
              {BLOOD_GROUPS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
          </div>
        </Field>
      </div>
    </StepShell>
  );
}