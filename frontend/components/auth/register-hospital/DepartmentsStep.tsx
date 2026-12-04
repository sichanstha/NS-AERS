"use client";

import { FormEvent, useState } from "react";
import { ArrowLeft, ArrowRight, Network, Plus, Radio, Trash2 } from "lucide-react";
import {
  MAX_DEPARTMENTS,
  STEPS,
  allStandardSelected,
  type DeptField,
  type DepartmentsErrors,
  type DepartmentsInfo,
} from "./hospital-data";

type Props = {
  values: DepartmentsInfo;
  errors: DepartmentsErrors;
  hospitalBeds: number;
  onToggle: (id: string) => void;
  onField: (id: string, field: DeptField, value: string) => void;
  onSelectAll: () => void;
  onAdd: () => void;
  onRemove: (id: string) => void;
  onLiveSync: (value: boolean) => void;
  onEndpoint: (value: string) => void;
  onBack: () => void;
  onNext: () => void;
};

const ROW_GRID = "sm:grid-cols-[minmax(0,1fr)_7.5rem_7.5rem]";

const numClass = (error: string | undefined, disabled: boolean, mono: boolean) =>
  `h-10 w-full rounded-lg border px-3 text-sm tabular-nums transition focus:outline-none focus:ring-4 ${
    disabled
      ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400"
      : error
        ? "border-red-400 bg-white text-slate-900 focus:border-red-500 focus:ring-red-500/10"
        : "border-slate-300 bg-white text-slate-900 focus:border-[#0f1c3a] focus:ring-[#0f1c3a]/10"
  } ${mono ? "font-mono" : ""}`;

function NumberCell({
  id,
  label,
  deptName,
  value,
  disabled,
  error,
  mono,
  onChange,
}: {
  id: string;
  label: string;
  deptName: string;
  value: string;
  disabled: boolean;
  error?: string;
  mono?: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <div className="min-w-0">
      {/* visible on phones only; screen readers always get it */}
      <label
        htmlFor={id}
        className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500 sm:sr-only"
      >
        {label}
        <span className="sr-only"> for {deptName || "custom department"}</span>
      </label>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        maxLength={4}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        placeholder="0"
        className={numClass(error, disabled, !!mono)}
      />
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-1 text-[11px] font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default function DepartmentsStep({
  values,
  errors,
  hospitalBeds,
  onToggle,
  onField,
  onSelectAll,
  onAdd,
  onRemove,
  onLiveSync,
  onEndpoint,
  onBack,
  onNext,
}: Props) {
  const [showApi, setShowApi] = useState(false);
  const apiOpen = showApi || !!errors.endpoint;
  const configured = values.endpoint.trim().length > 0;

  const active = values.departments.filter((d) => d.enabled);
  const allocated = active.reduce((sum, d) => sum + (Number(d.total) || 0), 0);
  const free = active.reduce((sum, d) => sum + (Number(d.available) || 0), 0);
  const over = hospitalBeds > 0 && allocated > hospitalBeds;
  const pct = hospitalBeds > 0 ? Math.min(100, Math.round((allocated / hospitalBeds) * 100)) : 0;
  const canAdd = values.departments.length < MAX_DEPARTMENTS;

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onNext();
  }

  return (
    <div>
      <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1d3fae]">
        Step 2 of {STEPS.length}
      </span>
      <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Department Capacity Configuration
      </h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
        Define your facility&apos;s departments and establish baseline bed capacities for emergency
        routing.
      </p>

      <form onSubmit={submit} noValidate className="mt-6">
        {/* departments */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <header className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-6">
            <div>
              <h2 className="text-sm font-bold text-slate-900">Operational Departments</h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Select active departments and input current bed availability.
              </p>
            </div>
            <button
              type="button"
              onClick={onSelectAll}
              className="self-start rounded px-1.5 py-1 text-xs font-bold text-[#1d3fae] transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d3fae]"
            >
              {allStandardSelected(values) ? "Deselect All" : "Select All Standard"}
            </button>
          </header>

          <div className="px-5 py-4 sm:px-6">
            {/* column titles (tablet and up) */}
            <div
              className={`hidden gap-4 border-b border-slate-200 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500 sm:grid ${ROW_GRID}`}
            >
              <span>Department name</span>
              <span>Total beds</span>
              <span>Available (live)</span>
            </div>

            <ul className="divide-y divide-slate-100">
              {values.departments.map((d) => {
                const err = errors.rows[d.id] ?? {};
                const base = `dept-${d.id}`;

                return (
                  <li key={d.id} className="py-4 sm:py-3">
                    <div className={`grid gap-3 sm:items-start sm:gap-4 ${ROW_GRID}`}>
                      {/* name */}
                      <div className="flex min-w-0 items-start gap-3 sm:min-h-10 sm:items-center">
                        <input
                          id={`${base}-enabled`}
                          type="checkbox"
                          checked={d.enabled}
                          onChange={() => onToggle(d.id)}
                          aria-label={`Enable ${d.name || "custom department"}`}
                          className="mt-3 h-4 w-4 shrink-0 rounded border-slate-300 accent-[#1d3fae] sm:mt-0"
                        />

                        {d.custom ? (
                          <div className="min-w-0 flex-1">
                            <input
                              id={`${base}-name`}
                              type="text"
                              maxLength={40}
                              autoComplete="off"
                              value={d.name}
                              disabled={!d.enabled}
                              onChange={(e) => onField(d.id, "name", e.target.value)}
                              aria-label="Custom department name"
                              aria-invalid={!!err.name}
                              aria-describedby={err.name ? `${base}-name-err` : undefined}
                              placeholder="Department name"
                              className={numClass(err.name, !d.enabled, false)}
                            />
                            {err.name && (
                              <p
                                id={`${base}-name-err`}
                                role="alert"
                                className="mt-1 text-[11px] font-medium text-red-600"
                              >
                                {err.name}
                              </p>
                            )}
                          </div>
                        ) : (
                          <label
                            htmlFor={`${base}-enabled`}
                            className={`min-w-0 cursor-pointer pt-2 text-sm sm:pt-0 ${
                              d.enabled ? "font-medium text-slate-900" : "text-slate-400"
                            }`}
                          >
                            {d.name}
                          </label>
                        )}

                        {d.custom && (
                          <button
                            type="button"
                            onClick={() => onRemove(d.id)}
                            aria-label={`Remove ${d.name || "custom department"}`}
                            className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-red-600 transition hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>

                      {/* numbers: two columns on phones, joins the row grid from sm */}
                      <div className="grid grid-cols-2 gap-3 pl-7 sm:contents sm:pl-0">
                        <NumberCell
                          id={`${base}-total`}
                          label="Total beds"
                          deptName={d.name}
                          value={d.total}
                          disabled={!d.enabled}
                          error={err.total}
                          onChange={(v) => onField(d.id, "total", v)}
                        />
                        <NumberCell
                          id={`${base}-available`}
                          label="Available (live)"
                          deptName={d.name}
                          value={d.available}
                          disabled={!d.enabled}
                          error={err.available}
                          mono
                          onChange={(v) => onField(d.id, "available", v)}
                        />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              onClick={onAdd}
              disabled={!canAdd}
              className="mt-2 flex items-center gap-2 rounded px-1 py-1.5 text-xs font-bold text-[#1d3fae] transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d3fae] disabled:cursor-not-allowed disabled:text-slate-400 disabled:no-underline"
            >
              <span className="grid h-5 w-5 place-items-center rounded-full border-2 border-current">
                <Plus className="h-3 w-3" aria-hidden="true" />
              </span>
              {canAdd ? "Add Custom Department" : `Maximum of ${MAX_DEPARTMENTS} departments`}
            </button>

            {errors.summary && (
              <p
                id="dept-summary"
                role="alert"
                tabIndex={-1}
                className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 outline-none"
              >
                {errors.summary}
              </p>
            )}
          </div>

          {/* totals */}
          <footer className="border-t border-slate-200 bg-slate-50 px-5 py-4 sm:px-6">
            <div className="flex flex-col gap-1 text-xs sm:flex-row sm:items-center sm:justify-between">
              <p className={`font-semibold ${over ? "text-red-600" : "text-slate-700"}`}>
                Allocated <span className="tabular-nums">{allocated}</span>
                {hospitalBeds > 0 && (
                  <>
                    {" "}
                    of <span className="tabular-nums">{hospitalBeds}</span>
                  </>
                )}{" "}
                beds
              </p>
              <p className="text-slate-500">
                <span className="font-semibold tabular-nums text-slate-700">{free}</span> currently
                available
              </p>
            </div>

            {hospitalBeds > 0 && (
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
                <div
                  className={`h-full rounded-full transition-all duration-300 motion-reduce:transition-none ${
                    over ? "bg-red-500" : "bg-[#1d3fae]"
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            )}
          </footer>
        </section>

        {/* live availability integration */}
        <section className="mt-5 overflow-hidden rounded-2xl border border-l-4 border-slate-200 border-l-[#1d3fae] bg-white shadow-sm">
          <div className="p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 items-start gap-3">
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue-50 text-[#1d3fae]"
                  aria-hidden="true"
                >
                  <Radio className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 id="dept-sync-title" className="text-sm font-bold text-slate-900">
                      Live Availability Integration
                    </h2>
                    {values.liveSync && (
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700">
                        Active
                      </span>
                    )}
                  </div>
                  <p id="dept-sync-desc" className="mt-1 text-xs leading-relaxed text-slate-500">
                    Enable real-time synchronization of bed capacity with the centralized NS-AERS
                    dispatch routing system.
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={values.liveSync}
                aria-labelledby="dept-sync-title"
                aria-describedby="dept-sync-desc"
                onClick={() => onLiveSync(!values.liveSync)}
                className={`relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1d3fae]/25 motion-reduce:transition-none ${
                  values.liveSync ? "bg-[#1d3fae]" : "bg-slate-300"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform motion-reduce:transition-none ${
                    values.liveSync ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            {values.liveSync && (
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-start gap-3">
                    <Network className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-900">HL7 / FHIR Endpoint Status</p>
                      <p
                        className={`mt-0.5 font-mono text-[11px] ${
                          configured ? "text-emerald-700" : "text-amber-700"
                        }`}
                      >
                        {configured ? "Endpoint saved" : "Not configured yet"}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowApi((s) => !s)}
                    aria-expanded={apiOpen}
                    aria-controls="dept-api-panel"
                    className="h-9 shrink-0 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/10"
                  >
                    Configure API
                  </button>
                </div>

                {apiOpen && (
                  <div id="dept-api-panel" className="mt-4 border-t border-slate-200 pt-4">
                    <label
                      htmlFor="dept-endpoint"
                      className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600"
                    >
                      FHIR endpoint URL <span className="font-normal normal-case">(optional)</span>
                    </label>
                    <input
                      id="dept-endpoint"
                      type="url"
                      inputMode="url"
                      autoComplete="off"
                      spellCheck={false}
                      value={values.endpoint}
                      onChange={(e) => onEndpoint(e.target.value)}
                      aria-invalid={!!errors.endpoint}
                      aria-describedby={errors.endpoint ? "dept-endpoint-err" : "dept-endpoint-help"}
                      placeholder="https://hospital.example.org/fhir"
                      className={`mt-1.5 h-10 w-full rounded-lg border bg-white px-3 font-mono text-xs text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-4 ${
                        errors.endpoint
                          ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                          : "border-slate-300 focus:border-[#0f1c3a] focus:ring-[#0f1c3a]/10"
                      }`}
                    />
                    {errors.endpoint ? (
                      <p id="dept-endpoint-err" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.endpoint}
                      </p>
                    ) : (
                      <p id="dept-endpoint-help" className="mt-1.5 text-xs text-slate-500">
                        Leave blank to set this up later. Do not put passwords or API keys in the
                        address.
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* actions */}
        <div className="mt-6 flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onBack}
            className="flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/10"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Hospital Info
          </button>

          <button
            type="submit"
            className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0f1c3a] px-6 text-sm font-semibold text-white shadow-lg shadow-[#0f1c3a]/20 transition hover:bg-[#16295a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/30 active:scale-[0.99]"
          >
            Continue to Emergency Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}