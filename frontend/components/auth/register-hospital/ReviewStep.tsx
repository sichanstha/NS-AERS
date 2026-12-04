"use client";

import { FormEvent, ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BedDouble,
  Building2,
  Check,
  FileText,
  Loader2,
  Send,
} from "lucide-react";
import {
  STEPS,
  categoryLabel,
  type DepartmentsInfo,
  type HospitalDocs,
  type HospitalInfo,
} from "./hospital-data";

type Props = {
  info: HospitalInfo;
  dept: DepartmentsInfo;
  docs: HospitalDocs;
  accepted: boolean;
  termsError: boolean;
  submitting: boolean;
  submitError: string;
  onAccept: (value: boolean) => void;
  onEdit: (step: number) => void;
  onBack: () => void;
  onSubmit: () => void;
};

// titles for known document ids; any other id falls back to a readable name
const DOC_TITLES: Record<string, string> = {
  license: "Hospital Operating License",
  council: "Medical Council Certification",
  safety: "Infrastructure Safety Report",
  insurance: "Insurance Verification",
};

const docTitle = (id: string) =>
  DOC_TITLES[id] ??
  id
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (c) => c.toUpperCase())
    .trim();

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

function Section({
  title,
  icon,
  editLabel,
  onEdit,
  children,
}: {
  title: string;
  icon: ReactNode;
  editLabel: string;
  onEdit: () => void;
  children: ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <header className="flex items-center justify-between gap-3 border-b border-slate-100 bg-slate-50 px-5 py-3.5 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="text-slate-500" aria-hidden="true">
            {icon}
          </span>
          <h2 className="truncate text-sm font-bold text-slate-900">{title}</h2>
        </div>

        <button
          type="button"
          onClick={onEdit}
          aria-label={editLabel}
          className="shrink-0 rounded px-1.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#1d3fae] transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d3fae]"
        >
          Edit
        </button>
      </header>

      <div className="px-5 py-5 sm:px-6">{children}</div>
    </section>
  );
}

function Row({
  label,
  mono,
  wide,
  children,
}: {
  label: string;
  mono?: boolean;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`min-w-0 ${wide ? "sm:col-span-2" : ""}`}>
      <dt className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">{label}</dt>
      <dd
        className={`mt-1 break-words text-sm font-medium text-slate-900 ${
          mono ? "font-mono tracking-wide" : ""
        }`}
      >
        {children}
      </dd>
    </div>
  );
}

// show only the host of the endpoint, never the full address
function endpointHost(value: string): string {
  try {
    return new URL(value.trim()).hostname;
  } catch {
    return "";
  }
}

export default function ReviewStep({
  info,
  dept,
  docs,
  accepted,
  termsError,
  submitting,
  submitError,
  onAccept,
  onEdit,
  onBack,
  onSubmit,
}: Props) {
  const active = dept.departments.filter((d) => d.enabled);
  const allocated = active.reduce((sum, d) => sum + (Number(d.total) || 0), 0);
  const free = active.reduce((sum, d) => sum + (Number(d.available) || 0), 0);
  const host = endpointHost(dept.endpoint);
  const docEntries = Object.entries(docs) as [string, File | null][];

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!submitting) onSubmit();
  }

  return (
    <div>
      <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1d3fae]">
        Step 6 of {STEPS.length}
      </span>
      <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Review &amp; Submit
      </h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
        Please check the details below. Use Edit to change anything before you submit your
        application.
      </p>

      <form onSubmit={submit} noValidate className="mt-6 space-y-4">
        {/* hospital info */}
        <Section
          title="Hospital Information"
          icon={<Building2 className="h-4 w-4" />}
          editLabel="Edit hospital information"
          onEdit={() => onEdit(1)}
        >
          <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
            <Row label="Hospital name" wide>
              {info.name}
            </Row>
            <Row label="Registration number" mono>
              {info.regNumber}
            </Row>
            <Row label="Category">{categoryLabel(info.category)}</Row>
            <Row label="Primary contact">+977 {info.contactPhone}</Row>
            <Row label="Emergency hotline">{info.hotline}</Row>
            <Row label="Total bed capacity">{info.beds}</Row>
            <Row label="Facility address" wide>
              {info.address}
            </Row>
          </dl>
        </Section>

        {/* departments */}
        <Section
          title="Departments & Beds"
          icon={<BedDouble className="h-4 w-4" />}
          editLabel="Edit departments and beds"
          onEdit={() => onEdit(2)}
        >
          <ul className="divide-y divide-slate-100">
            <li
              className="hidden grid-cols-[minmax(0,1fr)_5.5rem_5.5rem] gap-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500 sm:grid"
              aria-hidden="true"
            >
              <span>Department</span>
              <span className="text-right">Total</span>
              <span className="text-right">Available</span>
            </li>

            {active.map((d) => (
              <li
                key={d.id}
                className="flex items-center justify-between gap-3 py-2.5 sm:grid sm:grid-cols-[minmax(0,1fr)_5.5rem_5.5rem]"
              >
                <span className="min-w-0 break-words text-sm font-medium text-slate-900">
                  {d.name}
                </span>
                <span className="shrink-0 text-right text-sm tabular-nums text-slate-700">
                  <span className="mr-1 text-[11px] text-slate-400 sm:hidden">Total</span>
                  {d.total}
                  <span className="mx-1.5 text-slate-300 sm:hidden">/</span>
                  <span className="text-[11px] text-slate-400 sm:hidden">Free </span>
                  <span className="sm:hidden">{d.available}</span>
                </span>
                <span className="hidden text-right font-mono text-sm tabular-nums text-slate-700 sm:block">
                  {d.available}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-3 flex flex-col gap-1 rounded-lg bg-slate-50 px-3 py-2.5 text-xs sm:flex-row sm:items-center sm:justify-between">
            <p className="font-semibold text-slate-700">
              Allocated <span className="tabular-nums">{allocated}</span> of{" "}
              <span className="tabular-nums">{Number(info.beds) || 0}</span> beds
            </p>
            <p className="text-slate-500">
              <span className="font-semibold tabular-nums text-slate-700">{free}</span> currently
              available
            </p>
          </div>

          <dl className="mt-4 grid gap-x-6 gap-y-4 border-t border-slate-100 pt-4 sm:grid-cols-2">
            <Row label="Live availability sync">
              <span
                className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-bold ${
                  dept.liveSync ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"
                }`}
              >
                {dept.liveSync ? "On" : "Off"}
              </span>
            </Row>
            {dept.liveSync && (
              <Row label="HL7 / FHIR endpoint" mono>
                {host || "Not set up yet"}
              </Row>
            )}
          </dl>
        </Section>

        {/* documents */}
        <Section
          title="Official Documents"
          icon={<FileText className="h-4 w-4" />}
          editLabel="Edit documents"
          onEdit={() => onEdit(5)}
        >
          <ul className="space-y-3">
            {docEntries.map(([id, file]) => (
              <li key={id} className="flex items-start gap-3">
                <span
                  className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                    file ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-600"
                  }`}
                  aria-hidden="true"
                >
                  {file ? <Check className="h-3 w-3" /> : <span className="text-[10px] font-bold">!</span>}
                </span>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-900">{docTitle(id)}</p>
                  <p className="truncate text-xs text-slate-500">
                    {file ? file.name : "Not uploaded"}
                  </p>
                </div>

                {file && (
                  <span className="shrink-0 text-xs tabular-nums text-slate-500">
                    {formatSize(file.size)}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Section>

        {/* declaration + actions */}
        <div
          className={`rounded-2xl border bg-white p-5 shadow-sm sm:p-6 ${
            termsError ? "border-red-300 bg-red-50/40" : "border-slate-200"
          }`}
        >
          <label className="flex cursor-pointer items-start gap-3">
            <input
              id="hreview-terms"
              type="checkbox"
              checked={accepted}
              onChange={(e) => onAccept(e.target.checked)}
              aria-invalid={termsError}
              aria-describedby={termsError ? "hreview-terms-err" : undefined}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-[#0f1c3a]"
            />
            <span className="text-xs leading-relaxed text-slate-600 sm:text-sm">
              I confirm that the information and documents provided are accurate and that I am
              authorized to register this hospital. I agree to the{" "}
              <Link
                href="/terms"
                target="_blank"
                className="font-semibold text-[#1d3fae] underline-offset-4 hover:underline"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                target="_blank"
                className="font-semibold text-[#1d3fae] underline-offset-4 hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          {termsError && (
            <p id="hreview-terms-err" role="alert" className="mt-2 pl-7 text-xs font-medium text-red-600">
              You must accept this declaration to submit your application.
            </p>
          )}

          {submitError && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            >
              <p className="font-semibold">Submission failed</p>
              <p className="mt-0.5">{submitError}</p>
            </div>
          )}

          <div className="mt-5 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={onBack}
              disabled={submitting}
              className="flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/10 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0f1c3a] px-6 text-sm font-semibold text-white shadow-lg shadow-[#0f1c3a]/20 transition hover:bg-[#16295a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/30 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? (
                <>
                  <Loader2
                    className="h-4 w-4 animate-spin motion-reduce:animate-none"
                    aria-hidden="true"
                  />
                  Submitting…
                </>
              ) : (
                <>
                  Submit Application
                  <Send className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}