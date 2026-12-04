"use client";

import { FormEvent, useId } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Baby,
  Car,
  CircleAlert,
  Droplet,
  HeartPulse,
  Minus,
  Plus,
  Wind,
  type LucideIcon,
} from "lucide-react";
import {
  EMERGENCY_TYPES,
  MAX_NOTE,
  MAX_PATIENTS,
  type DetailsInfo,
  type EmergencyTypeId,
} from "./emergency-data";

type Props = {
  value: DetailsInfo;
  error: string;
  onChange: (patch: Partial<DetailsInfo>) => void;
  onBack: () => void;
  onNext: () => void;
};

const ICONS: Record<EmergencyTypeId, LucideIcon> = {
  accident: Car,
  cardiac: HeartPulse,
  breathing: Wind,
  bleeding: Droplet,
  pregnancy: Baby,
  other: CircleAlert,
};

export default function DetailsStep({ value, error, onChange, onBack, onNext }: Props) {
  const uid = useId();

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onNext();
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        What happened?
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Pick the closest match. Dispatchers use this to send the right ambulance.
      </p>

      <form onSubmit={submit} noValidate className="mt-6 space-y-6">
        {/* type */}
        <div>
          <p id={`${uid}-type`} className="text-xs font-semibold text-slate-800">
            Type of emergency
          </p>
          <div
            role="radiogroup"
            aria-labelledby={`${uid}-type`}
            className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3"
          >
            {EMERGENCY_TYPES.map((t) => {
              const Icon = ICONS[t.id];
              const selected = value.type === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => onChange({ type: t.id })}
                  className={`flex min-h-24 flex-col items-center justify-center gap-2 rounded-xl border-2 px-2 py-3 text-center text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/15 sm:text-sm ${
                    selected
                      ? "border-[#0f1c3a] bg-[#0f1c3a] text-white shadow-md"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                  {t.label}
                </button>
              );
            })}
          </div>
          {error && (
            <p role="alert" className="mt-2 text-sm font-medium text-red-600">
              {error}
            </p>
          )}
        </div>

        {/* patients */}
        <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
          <div>
            <p id={`${uid}-patients`} className="text-sm font-semibold text-slate-900">
              Number of patients
            </p>
            <p className="text-xs text-slate-500">How many people need help?</p>
          </div>

          <div className="flex items-center gap-3" role="group" aria-labelledby={`${uid}-patients`}>
            <button
              type="button"
              onClick={() => onChange({ patients: Math.max(1, value.patients - 1) })}
              disabled={value.patients <= 1}
              aria-label="Decrease patients"
              className="grid h-10 w-10 place-items-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/10 disabled:opacity-40"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="w-6 text-center text-lg font-bold tabular-nums text-slate-900" aria-live="polite">
              {value.patients}
            </span>
            <button
              type="button"
              onClick={() => onChange({ patients: Math.min(MAX_PATIENTS, value.patients + 1) })}
              disabled={value.patients >= MAX_PATIENTS}
              aria-label="Increase patients"
              className="grid h-10 w-10 place-items-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/10 disabled:opacity-40"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* note */}
        <div className="space-y-1.5">
          <label htmlFor={`${uid}-note`} className="block text-xs font-semibold text-slate-800">
            Anything else we should know?{" "}
            <span className="font-normal text-slate-500">(optional)</span>
          </label>
          <textarea
            id={`${uid}-note`}
            rows={3}
            maxLength={MAX_NOTE}
            value={value.note}
            onChange={(e) => onChange({ note: e.target.value })}
            placeholder="e.g. Patient is unconscious, road is narrow, gate is blue"
            className="w-full resize-none rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-[#0f1c3a] focus:outline-none focus:ring-4 focus:ring-[#0f1c3a]/10"
          />
          <p className="text-right text-[11px] tabular-nums text-slate-400">
            {value.note.length}/{MAX_NOTE}
          </p>
        </div>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <button
            type="button"
            onClick={onBack}
            className="flex h-12 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/10"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back
          </button>
          <button
            type="submit"
            className="flex h-12 items-center justify-center gap-2 rounded-lg bg-[#0f1c3a] px-6 text-sm font-semibold text-white shadow-lg shadow-[#0f1c3a]/20 transition hover:bg-[#16295a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/30 active:scale-[0.99]"
          >
            Next: Verify phone
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </section>
  );
}