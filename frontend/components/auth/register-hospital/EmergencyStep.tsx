"use client";

import type { FormEvent } from "react";
import { ArrowLeft, ArrowRight, Hospital, Siren, Truck } from "lucide-react";
import {
  FACILITIES,
  MAX_BAYS,
  STEPS,
  TRAUMA_LEVELS,
  type EmergencyErrors,
  type EmergencyInfo,
  type TraumaLevelId,
} from "./hospital-data";

type Props = {
  values: EmergencyInfo;
  errors: EmergencyErrors;
  onToggleFacility: (id: string) => void;
  onLevel: (id: TraumaLevelId) => void;
  onBays: (value: string) => void;
  onHelipad: (value: boolean) => void;
  onBack: () => void;
  onNext: () => void;
};

function CardHeader({
  icon,
  title,
  desc,
  aside,
}: {
  icon: React.ReactNode;
  title: string;
  desc?: string;
  aside?: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex min-w-0 items-start gap-3">
        <span
          className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue-50 text-[#1d3fae]"
          aria-hidden="true"
        >
          {icon}
        </span>
        <div className="min-w-0">
          <h2 className="text-sm font-bold text-slate-900 sm:text-base">{title}</h2>
          {desc && <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{desc}</p>}
        </div>
      </div>
      {aside}
    </div>
  );
}

export default function EmergencyStep({
  values,
  errors,
  onToggleFacility,
  onLevel,
  onBays,
  onHelipad,
  onBack,
  onNext,
}: Props) {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onNext();
  }

  return (
    <div>
      <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1d3fae]">
        Step 3 of {STEPS.length}
      </span>
      <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Emergency Services Configuration
      </h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
        Define the critical care capabilities, infrastructure, and trauma level designation for this
        facility to ensure accurate dispatching during emergency events.
      </p>

      <form onSubmit={submit} noValidate className="mt-6 space-y-5">
        {/* facilities */}
        <fieldset
          aria-describedby={errors.facilities ? "emg-facilities-err" : undefined}
          className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
        >
          <legend className="sr-only">Available Emergency Facilities</legend>
          <CardHeader
            icon={<Hospital className="h-4 w-4" />}
            title="Available Emergency Facilities"
            desc="Select all specialized facilities operational 24/7 at this location."
            aside={
              <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                {values.facilities.length} selected
              </span>
            }
          />

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {FACILITIES.map((f, i) => {
              const checked = values.facilities.includes(f.id);
              return (
                <label
                  key={f.id}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-3 text-sm transition focus-within:ring-4 focus-within:ring-[#1d3fae]/15 ${
                    checked
                      ? "border-indigo-200 bg-indigo-50 font-semibold text-slate-900"
                      : errors.facilities
                        ? "border-red-300 bg-white text-slate-700 hover:border-red-400"
                        : "border-slate-200 bg-white font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <input
                    id={i === 0 ? "emg-facilities" : undefined}
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleFacility(f.id)}
                    className="h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300 accent-[#1d3fae]"
                  />
                  <span className="min-w-0 leading-snug">{f.label}</span>
                </label>
              );
            })}
          </div>

          {errors.facilities && (
            <p
              id="emg-facilities-err"
              role="alert"
              className="mt-3 text-xs font-medium text-red-600"
            >
              {errors.facilities}
            </p>
          )}
        </fieldset>

        <div className="grid items-start gap-5 md:grid-cols-2">
          {/* trauma level */}
          <fieldset
            aria-describedby={errors.level ? "emg-level-err" : undefined}
            className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <legend className="sr-only">Emergency Department Level</legend>
            <CardHeader icon={<Siren className="h-4 w-4" />} title="Emergency Department Level" />

            <div className="mt-5 space-y-3">
              {TRAUMA_LEVELS.map((t, i) => {
                const checked = values.level === t.id;
                return (
                  <label
                    key={t.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3.5 transition focus-within:ring-4 focus-within:ring-[#1d3fae]/15 ${
                      checked
                        ? "border-[#1d3fae] bg-indigo-50"
                        : errors.level
                          ? "border-red-300 bg-white hover:border-red-400"
                          : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      id={i === 0 ? "emg-level" : undefined}
                      type="radio"
                      name="trauma-level"
                      value={t.id}
                      checked={checked}
                      onChange={() => onLevel(t.id)}
                      className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#1d3fae]"
                    />
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-slate-900">{t.label}</span>
                      <span className="mt-1 block text-xs leading-relaxed text-slate-600">
                        {t.desc}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>

            {errors.level && (
              <p id="emg-level-err" role="alert" className="mt-3 text-xs font-medium text-red-600">
                {errors.level}
              </p>
            )}
          </fieldset>

          {/* logistics */}
          <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <CardHeader icon={<Truck className="h-4 w-4" />} title="Logistics & Access" />

            <div className="mt-5">
              <label
                htmlFor="emg-bays"
                className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600"
              >
                Ambulance Bay Capacity
                <span
                  className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-red-500 align-middle"
                  aria-hidden="true"
                />
                <span className="sr-only"> (required)</span>
              </label>
              <p id="emg-bays-help" className="mt-1 text-xs text-slate-500">
                Maximum number of ambulances that can unload simultaneously.
              </p>

              <div
                className={`mt-2.5 flex items-center gap-2 rounded-lg border bg-white px-3.5 transition focus-within:ring-4 ${
                  errors.bays
                    ? "border-red-400 focus-within:border-red-500 focus-within:ring-red-500/10"
                    : "border-slate-300 focus-within:border-[#0f1c3a] focus-within:ring-[#0f1c3a]/10"
                }`}
              >
                <Truck className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <input
                  id="emg-bays"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={2}
                  value={values.bays}
                  onChange={(e) => onBays(e.target.value.replace(/\D/g, ""))}
                  aria-invalid={!!errors.bays}
                  aria-describedby={errors.bays ? "emg-bays-err" : "emg-bays-help"}
                  placeholder={`1 to ${MAX_BAYS}`}
                  className="h-11 min-w-0 flex-1 bg-transparent text-sm tabular-nums text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
              {errors.bays && (
                <p
                  id="emg-bays-err"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-red-600"
                >
                  {errors.bays}
                </p>
              )}
            </div>

            <div className="mt-5 border-t border-slate-100 pt-5">
              <p
                id="emg-helipad-title"
                className="text-[11px] font-semibold uppercase tracking-wider text-slate-600"
              >
                Helipad Availability
              </p>
              <p id="emg-helipad-desc" className="mt-1 text-xs leading-relaxed text-slate-500">
                Indicate if the facility has a designated landing zone for MedEvac helicopters.
              </p>

              <div className="mt-3 flex items-center gap-3">
                <button
                  type="button"
                  role="switch"
                  aria-checked={values.helipad}
                  aria-labelledby="emg-helipad-title emg-helipad-label"
                  aria-describedby="emg-helipad-desc"
                  onClick={() => onHelipad(!values.helipad)}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1d3fae]/25 motion-reduce:transition-none ${
                    values.helipad ? "bg-[#1d3fae]" : "bg-slate-300"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform motion-reduce:transition-none ${
                      values.helipad ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
                <span id="emg-helipad-label" className="text-sm text-slate-800">
                  Facility equipped with Helipad
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* actions */}
        <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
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
            Continue to Staffing
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}