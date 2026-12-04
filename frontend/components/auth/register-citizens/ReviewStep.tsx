"use client";

import { FormEvent, ReactNode, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  FileText,
  Loader2,
  Pencil,
  Send,
  ShieldCheck,
  User,
  Users,
} from "lucide-react";
import type { Contact } from "./contacts-data";
import type { PersonalInfo, VerificationInfo } from "./registration-data";
import type { SecurityInfo } from "./security-data";

type Props = {
  personal: PersonalInfo;
  verification: VerificationInfo;
  contacts: Contact[];
  security: SecurityInfo;
  accepted: boolean;
  termsError: boolean;
  submitting: boolean;
  submitError: string;
  onAccept: (value: boolean) => void;
  onEdit: (step: number) => void;
  onBack: () => void;
  onSubmit: () => void;
};

const GENDER_LABELS: Record<string, string> = {
  male: "Male",
  female: "Female",
  other: "Other",
  undisclosed: "Prefer not to say",
};

function formatDate(value: string) {
  if (!value) return "-";
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function maskId(value: string) {
  const v = value.trim();
  if (v.length <= 4) return v;
  return "•".repeat(v.length - 4) + v.slice(-4);
}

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
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <header className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-3.5 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-slate-100 text-[#0f1c3a]">
            {icon}
          </span>
          <h2 className="truncate text-sm font-bold text-slate-900 sm:text-base">{title}</h2>
        </div>

        <button
          type="button"
          onClick={onEdit}
          aria-label={editLabel}
          className="flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#1d3fae] transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d3fae]"
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          Edit
        </button>
      </header>

      <div className="px-5 py-5 sm:px-6">{children}</div>
    </section>
  );
}

function Row({
  label,
  children,
  wide,
}: {
  label: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{label}</dt>
      <dd className="mt-1 break-words text-sm font-medium text-slate-900">{children}</dd>
    </div>
  );
}

function DocThumb({ label, doc }: { label: string; doc: VerificationInfo["front"] }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
      <div className="h-32 bg-slate-100 sm:h-36">
        {doc ? (
          <img src={doc.previewUrl} alt={`${label} preview`} className="h-full w-full object-contain" />
        ) : (
          <div className="grid h-full place-items-center text-xs text-slate-400">No image</div>
        )}
      </div>
      <figcaption className="border-t border-slate-200 bg-white px-3 py-2">
        <p className="text-xs font-semibold text-slate-900">{label}</p>
        {doc && <p className="truncate text-[11px] text-slate-500">{doc.file.name}</p>}
      </figcaption>
    </figure>
  );
}

export default function ReviewStep({
  personal,
  verification,
  contacts,
  security,
  accepted,
  termsError,
  submitting,
  submitError,
  onAccept,
  onEdit,
  onBack,
  onSubmit,
}: Props) {
  const [showId, setShowId] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!submitting) onSubmit();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Review &amp; Submit
      </h1>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
        Check every detail below. You can edit any section before submitting your registration.
      </p>

      <form onSubmit={submit} noValidate className="mt-6 space-y-4">
        {/* ---- personal ---- */}
        <Section
          title="Personal Information"
          icon={<User className="h-4 w-4" aria-hidden="true" />}
          editLabel="Edit personal information"
          onEdit={() => onEdit(1)}
        >
          <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            <Row label="Full legal name">{personal.fullName}</Row>
            <Row label="Date of birth">{formatDate(personal.dob)}</Row>
            <Row label="Gender">{GENDER_LABELS[personal.gender] ?? "-"}</Row>
            <Row label="Citizenship number">
              <span className="inline-flex items-center gap-2">
                <span className="font-mono tracking-wide">
                  {showId ? personal.citizenshipNumber : maskId(personal.citizenshipNumber)}
                </span>
                <button
                  type="button"
                  onClick={() => setShowId((s) => !s)}
                  aria-label={showId ? "Hide citizenship number" : "Show citizenship number"}
                  aria-pressed={showId}
                  className="rounded p-1 text-slate-400 transition hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f1c3a]"
                >
                  {showId ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </span>
            </Row>
            <Row label="Primary phone">+977 {personal.phone}</Row>
            <Row label="Email">{personal.email || "Not provided"}</Row>
            <Row label="Permanent address" wide>
              {personal.address}
            </Row>
          </dl>
        </Section>

        {/* ---- documents ---- */}
        <Section
          title="Verification Documents"
          icon={<FileText className="h-4 w-4" aria-hidden="true" />}
          editLabel="Edit verification documents"
          onEdit={() => onEdit(2)}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <DocThumb label="Citizenship (Front)" doc={verification.front} />
            <DocThumb label="Citizenship (Back)" doc={verification.back} />
          </div>

          <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            <Row label="Issue date">{formatDate(verification.issueDate)}</Row>
            <Row label="District of issue">{verification.district}</Row>
          </dl>
        </Section>

        {/* ---- contacts ---- */}
        <Section
          title="Emergency Contacts"
          icon={<Users className="h-4 w-4" aria-hidden="true" />}
          editLabel="Edit emergency contacts"
          onEdit={() => onEdit(3)}
        >
          <ul className="divide-y divide-slate-100">
            {contacts.map((c) => (
              <li
                key={c.id}
                className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-900">
                    <span className="break-words">{c.name}</span>
                    {c.isPrimary && (
                      <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#1d3fae]">
                        Primary
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-slate-500">{c.relationship}</p>
                </div>
                <p className="text-sm font-medium text-slate-700">+977 {c.phone}</p>
              </li>
            ))}
          </ul>
        </Section>

        {/* ---- security ---- */}
        <Section
          title="Account Security"
          icon={<ShieldCheck className="h-4 w-4" aria-hidden="true" />}
          editLabel="Edit account security"
          onEdit={() => onEdit(4)}
        >
          <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            <Row label="Password">
              <span className="tracking-widest" aria-label="Hidden for your security">
                ••••••••••
              </span>
            </Row>
            <Row label="Recovery question">{security.question}</Row>
          </dl>
        </Section>

        {/* ---- terms ---- */}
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
              className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-300 accent-[#0f1c3a]"
            />
            <span className="text-sm leading-relaxed text-slate-700">
              I confirm that the information above is accurate and matches my official documents. I
              agree to the{" "}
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
              , and I have informed my emergency contacts that I am sharing their details.
            </span>
          </label>

          {termsError && (
            <p id="review-terms-err" role="alert" className="mt-2 pl-8 text-xs font-medium text-red-600">
              You must accept the terms to submit your registration.
            </p>
          )}
        </div>

        {submitError && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            <p className="font-semibold">Submission failed</p>
            <p className="mt-0.5">{submitError}</p>
          </div>
        )}

        {/* ---- footer ---- */}
        <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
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
                Submit Registration
                <Send className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}