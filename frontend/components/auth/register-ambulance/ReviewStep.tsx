"use client";

import { FormEvent, ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Ambulance,
  FileText,
  HeartPulse,
  Loader2,
  User,
} from "lucide-react";
import {
  DOCUMENTS,
  EQUIPMENT,
  formatSize,
  typeLabel,
  type DocumentsInfo,
  type DriverInfo,
  type EquipmentInfo,
  type ProviderInfo,
  type VehicleInfo,
} from "./ambulance-data";

type Props = {
  provider: ProviderInfo;
  vehicle: VehicleInfo;
  driver: DriverInfo;
  equipment: EquipmentInfo;
  docs: DocumentsInfo;
  accepted: boolean;
  termsError: boolean;
  submitting: boolean;
  submitError: string;
  onAccept: (value: boolean) => void;
  onEdit: (step: number) => void;
  onBack: () => void;
  onSubmit: () => void;
};

function formatDate(value: string) {
  if (!value) return "-";
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function Section({
  title,
  icon,
  editLabel,
  onEdit,
  className = "",
  children,
}: {
  title: string;
  icon: ReactNode;
  editLabel: string;
  onEdit: () => void;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={`rounded-2xl border border-slate-200 bg-white shadow-sm ${className}`}>
      <header className="flex items-center justify-between gap-3 px-5 pt-5 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="text-slate-500" aria-hidden="true">
            {icon}
          </span>
          <h2 className="truncate text-sm font-bold text-slate-900 sm:text-base">{title}</h2>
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

      <div className="px-5 pb-5 pt-4 sm:px-6 sm:pb-6">{children}</div>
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
    <div className={`min-w-0 ${wide ? "sm:col-span-2 lg:col-span-4" : ""}`}>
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

function Flag({ on }: { on: boolean }) {
  return (
    <span
      className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${
        on ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"
      }`}
    >
      {on ? "Yes" : "No"}
    </span>
  );
}

export default function ReviewStep({
  provider,
  vehicle,
  driver,
  equipment,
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
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!submitting) onSubmit();
  }

  const items = EQUIPMENT.filter((q) => equipment.items.includes(q.id));

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Review &amp; Submit
      </h1>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
        Please carefully review the information provided below before finalizing the registration.
      </p>

      <form onSubmit={submit} noValidate className="mt-6 space-y-4">
        {/* provider */}
        <Section
          title="Provider Information"
          icon={<Building2 className="h-4 w-4" />}
          editLabel="Edit provider information"
          onEdit={() => onEdit(1)}
        >
          <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
            <Row label="Organization">{provider.orgName}</Row>
            <Row label="Contact person">{provider.contactPerson}</Row>
            <Row label="Phone">+977 {provider.phone}</Row>
            <Row label="Email">{provider.email}</Row>
            <Row label="District">{provider.district}</Row>
            <Row label="Govt. registration ID" mono>
              {provider.regId.trim() || "Not provided"}
            </Row>
            <Row label="Physical address" wide>
              {provider.address}
            </Row>
          </dl>
        </Section>

        <div className="grid gap-4 md:grid-cols-2">
          {/* vehicle */}
          <Section
            title="Ambulance Details"
            icon={<Ambulance className="h-4 w-4" />}
            editLabel="Edit ambulance details"
            onEdit={() => onEdit(2)}
            className="h-full"
          >
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              <Row label="Plate number" mono>
                {vehicle.plate}
              </Row>
              <Row label="Make / model">{vehicle.makeModel}</Row>
              <Row label="Year">{vehicle.year}</Row>
              <Row label="Type">{typeLabel(vehicle.type)}</Row>
              <Row label="VIN / chassis" mono>
                <span className="break-all">{vehicle.vin}</span>
              </Row>
              <div className="grid grid-cols-2 gap-4">
                <Row label="Oxygen">
                  <Flag on={vehicle.oxygen} />
                </Row>
                <Row label="GPS">
                  <Flag on={vehicle.gps} />
                </Row>
              </div>
            </dl>
          </Section>

          {/* driver */}
          <Section
            title="Driver Information"
            icon={<User className="h-4 w-4" />}
            editLabel="Edit driver information"
            onEdit={() => onEdit(3)}
            className="h-full"
          >
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              <Row label="Full name">{driver.fullName}</Row>
              <Row label="Phone">+977 {driver.phone}</Row>
              <Row label="License number" mono>
                {driver.licenseNumber}
              </Row>
              <Row label="License expiry">{formatDate(driver.licenseExpiry)}</Row>
              <Row label="Experience">
                {driver.experience ? `${driver.experience} years` : "Not provided"}
              </Row>
              <Row label="Blood group">
                <span className="inline-block rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-bold text-red-600">
                  {driver.bloodGroup}
                </span>
              </Row>
            </dl>
          </Section>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* equipment */}
          <Section
            title="Onboard Equipment"
            icon={<HeartPulse className="h-4 w-4" />}
            editLabel="Edit equipment"
            onEdit={() => onEdit(4)}
            className="h-full"
          >
            <ul className="flex flex-wrap gap-2">
              {items.map((q) => (
                <li
                  key={q.id}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                >
                  {q.label}
                </li>
              ))}
            </ul>

            {equipment.kits.trim() && (
              <dl className="mt-4 border-t border-slate-100 pt-4">
                <Row label="Additional kits">{equipment.kits.trim()}</Row>
              </dl>
            )}
          </Section>

          {/* documents */}
          <Section
            title="Documents"
            icon={<FileText className="h-4 w-4" />}
            editLabel="Edit documents"
            onEdit={() => onEdit(5)}
            className="h-full"
          >
            <ul className="space-y-3">
              {DOCUMENTS.map((d) => {
                const file = docs[d.id];
                return (
                  <li key={d.id} className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900">{d.title}</p>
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
                );
              })}
            </ul>
          </Section>
        </div>

        {/* terms + actions */}
        <div
          className={`rounded-2xl border bg-white p-5 shadow-sm sm:p-6 ${
            termsError ? "border-red-300 bg-red-50/40" : "border-slate-200"
          }`}
        >
          <label className="flex cursor-pointer items-start gap-3">
            <input
              id="review-terms"
              type="checkbox"
              checked={accepted}
              onChange={(e) => onAccept(e.target.checked)}
              aria-invalid={termsError}
              aria-describedby={termsError ? "review-terms-err" : undefined}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-[#0f1c3a]"
            />
            <span className="text-xs leading-relaxed text-slate-600 sm:text-sm">
              I verify that all information provided is accurate and true to the best of my
              knowledge. I consent to the storage and processing of this data by NS-AERS for
              emergency response logistics in accordance with the national privacy directives. See
              the{" "}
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
            <p id="review-terms-err" role="alert" className="mt-2 pl-7 text-xs font-medium text-red-600">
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
              className="flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/10 disabled:cursor-not-allowed disabled:opacity-60"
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
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}