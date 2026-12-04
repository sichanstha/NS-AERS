"use client";

import { useId } from "react";
import { ChevronDown } from "lucide-react";
import {
  AMBULANCE_TYPES,
  type VehicleErrors,
  type VehicleInfo,
  type VehicleTextField,
  type VehicleToggleField,
} from "./ambulance-data";
import StepShell, { Field, inputClass } from "./StepShell";

type Props = {
  values: VehicleInfo;
  errors: VehicleErrors;
  onText: (field: VehicleTextField, value: string) => void;
  onToggle: (field: VehicleToggleField, value: boolean) => void;
  onBack: () => void;
  onNext: () => void;
};

function Toggle({
  id,
  title,
  text,
  checked,
  onChange,
}: {
  id: string;
  title: string;
  text: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="min-w-0">
        <p id={`${id}-label`} className="text-sm font-semibold text-slate-900">
          {title}
        </p>
        <p id={`${id}-desc`} className="mt-0.5 text-xs leading-relaxed text-slate-500">
          {text}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={`${id}-label`}
        aria-describedby={`${id}-desc`}
        onClick={() => onChange(!checked)}
        className={`relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1d3fae]/25 motion-reduce:transition-none ${
          checked ? "bg-[#1d3fae]" : "bg-slate-300"
        }`}
      >
        <span
          aria-hidden="true"
          className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform motion-reduce:transition-none ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}

export default function VehicleStep({ values, errors, onText, onToggle, onBack, onNext }: Props) {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const desc = (n: VehicleTextField) => (errors[n] ? `${id(n)}-err` : undefined);

  return (
    <StepShell
      title="Ambulance Details"
      description="Please provide specific details about the vehicle being registered for emergency service."
      nextLabel="Continue to Driver Info"
      onNext={onNext}
      onBack={onBack}
    >
      <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
        <Field id={id("plate")} label="Vehicle Plate Number" required error={errors.plate}>
          <input
            id={id("plate")}
            type="text"
            autoComplete="off"
            maxLength={20}
            value={values.plate}
            onChange={(e) => onText("plate", e.target.value)}
            aria-invalid={!!errors.plate}
            aria-describedby={desc("plate")}
            placeholder="e.g. ABC-1234"
            className={`${inputClass(errors.plate)} h-11 px-3.5`}
          />
        </Field>

        <Field id={id("makeModel")} label="Vehicle Model/Make" required error={errors.makeModel}>
          <input
            id={id("makeModel")}
            type="text"
            autoComplete="off"
            value={values.makeModel}
            onChange={(e) => onText("makeModel", e.target.value)}
            aria-invalid={!!errors.makeModel}
            aria-describedby={desc("makeModel")}
            placeholder="e.g. Ford Transit"
            className={`${inputClass(errors.makeModel)} h-11 px-3.5`}
          />
        </Field>

        <Field id={id("year")} label="Year of Manufacture" required error={errors.year}>
          <input
            id={id("year")}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={4}
            value={values.year}
            onChange={(e) => onText("year", e.target.value.replace(/\D/g, ""))}
            aria-invalid={!!errors.year}
            aria-describedby={desc("year")}
            placeholder="YYYY"
            className={`${inputClass(errors.year)} h-11 px-3.5`}
          />
        </Field>

        <Field id={id("vin")} label="VIN/Chassis Number" required error={errors.vin}>
          <input
            id={id("vin")}
            type="text"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            maxLength={17}
            value={values.vin}
            onChange={(e) => onText("vin", e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))}
            aria-invalid={!!errors.vin}
            aria-describedby={desc("vin")}
            placeholder="17-CHARACTER VIN"
            className={`${inputClass(errors.vin)} h-11 px-3.5 font-mono tracking-wide`}
          />
        </Field>
      </div>

      <div className="mt-6 border-t border-slate-100 pt-6">
        <div className="sm:max-w-[calc(50%-0.625rem)]">
          <Field id={id("type")} label="Type of Ambulance" required error={errors.type}>
            <div className="relative">
              <select
                id={id("type")}
                value={values.type}
                onChange={(e) => onText("type", e.target.value)}
                aria-invalid={!!errors.type}
                aria-describedby={desc("type")}
                className={`${inputClass(errors.type)} h-11 appearance-none px-3.5 pr-10 ${
                  values.type ? "" : "text-slate-400"
                }`}
              >
                <option value="">Select type...</option>
                {AMBULANCE_TYPES.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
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

        <div className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-5">
          <Toggle
            id={id("oxygen")}
            title="Oxygen Support Available"
            text="Vehicle is equipped with standard oxygen administration capability."
            checked={values.oxygen}
            onChange={(v) => onToggle("oxygen", v)}
          />
          <Toggle
            id={id("gps")}
            title="GPS Tracking Integration"
            text="Vehicle has active GPS that can connect to NS-AERS dispatch."
            checked={values.gps}
            onChange={(v) => onToggle("gps", v)}
          />
        </div>
      </div>
    </StepShell>
  );
}