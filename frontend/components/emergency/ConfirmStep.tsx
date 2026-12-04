"use client";

import { ReactNode } from "react";
import { ArrowLeft, Pencil } from "lucide-react";
import SlideToConfirm from "./SlideToConfirm";
import { maskPhone, typeLabel, type DetailsInfo, type LocationInfo } from "./emergency-data";

type Props = {
  location: LocationInfo;
  details: DetailsInfo;
  phone: string;
  submitting: boolean;
  error: string;
  slideKey: number;
  onEdit: (step: number) => void;
  onBack: () => void;
  onConfirm: () => void;
};

function Row({
  label,
  onEdit,
  editLabel,
  children,
}: {
  label: string;
  onEdit: () => void;
  editLabel: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-3 py-3.5">
      <div className="min-w-0">
        <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{label}</dt>
        <dd className="mt-1 break-words text-sm font-medium text-slate-900">{children}</dd>
      </div>
      <button
        type="button"
        onClick={onEdit}
        aria-label={editLabel}
        disabled={false}
        className="flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-[#1d3fae] transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d3fae]"
      >
        <Pencil className="h-3 w-3" aria-hidden="true" />
        Edit
      </button>
    </div>
  );
}

export default function ConfirmStep({
  location,
  details,
  phone,
  submitting,
  error,
  slideKey,
  onEdit,
  onBack,
  onConfirm,
}: Props) {
  const hasGps = location.lat !== null && location.lng !== null;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Confirm your SOS
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Check the details, then slide to send. Help is dispatched right after.
      </p>

      <dl className="mt-5 divide-y divide-slate-100 rounded-xl border border-slate-200 px-4">
        <Row label="Location" onEdit={() => onEdit(1)} editLabel="Edit location">
          {location.address || "GPS location shared"}
          {hasGps && (
            <span className="mt-0.5 block text-xs font-normal text-emerald-700">
              GPS captured · ±{location.accuracy} m
            </span>
          )}
          {location.landmark && (
            <span className="mt-0.5 block text-xs font-normal text-slate-500">
              Near: {location.landmark}
            </span>
          )}
        </Row>

        <Row label="Emergency" onEdit={() => onEdit(2)} editLabel="Edit emergency details">
          {typeLabel(details.type)} · {details.patients}{" "}
          {details.patients === 1 ? "patient" : "patients"}
          {details.note && (
            <span className="mt-0.5 block text-xs font-normal text-slate-500">{details.note}</span>
          )}
        </Row>

        <Row label="Verified phone" onEdit={() => onEdit(3)} editLabel="Edit phone number">
          +977 {maskPhone(phone)}
        </Row>
      </dl>

      {error && (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <p className="font-semibold">Could not send your SOS</p>
          <p className="mt-0.5">{error}</p>
        </div>
      )}

      <div className="mt-6">
        <SlideToConfirm key={slideKey} loading={submitting} onConfirm={onConfirm} />
      </div>

      <p className="mt-4 text-center text-xs leading-relaxed text-slate-500">
        False reports are punishable by law. Your phone number and location are recorded.
      </p>

      <button
        type="button"
        onClick={onBack}
        disabled={submitting}
        className="mt-5 flex w-full items-center justify-center gap-1.5 text-sm font-semibold text-slate-600 transition hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f1c3a] disabled:opacity-50"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back
      </button>
    </section>
  );
}