"use client";

import { FormEvent, useId, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronDown, Loader2, Send } from "lucide-react";
import FormField, { fieldClass } from "@/components/common/FormField";

const TYPES = [
  { id: "hospital", label: "Hospital" },
  { id: "ambulance", label: "Ambulance provider" },
  { id: "clinic", label: "Clinic / health post" },
  { id: "ngo", label: "NGO / government body" },
  { id: "other", label: "Other" },
];

type Values = {
  org: string;
  type: string;
  person: string;
  phone: string;
  email: string;
  city: string;
  message: string;
};
type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = { org: "", type: "", person: "", phone: "", email: "", city: "", message: "" };
const MAX_MESSAGE = 500;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.org.trim().length < 3) e.org = "Enter your organization's name.";
  if (!v.type) e.type = "Select an organization type.";
  if (v.person.trim().length < 3) e.person = "Enter the contact person's name.";
  if (!/^9[78]\d{8}$/.test(v.phone)) e.phone = "Enter a 10-digit mobile number starting with 97 or 98.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Enter a valid email address.";
  if (v.city.trim().length < 2) e.city = "Enter your city or district.";
  return e;
}

export default function PartnerForm() {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;

  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [trap, setTrap] = useState(""); // honeypot: real users never fill this
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [sent, setSent] = useState(false);

  function set(field: keyof Values, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(id(first))?.focus();
      return;
    }

    // bots fill hidden fields: pretend success, send nothing
    if (trap) {
      setSent(true);
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    try {
      // TODO: POST /api/partner with `values`.
      // Backend: validate again, rate limit per IP, store, email your team.
      await new Promise((r) => setTimeout(r, 1000));
      setSent(true);
    } catch {
      setSubmitError("We could not send your request. Please try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <div
        role="status"
        className="h-fit rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8"
      >
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <h2 className="mt-5 text-xl font-bold text-slate-900">Request received</h2>
        <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-slate-600">
          Thank you. Our partnerships team will contact you within 2 working days.
        </p>

        <div className="mt-6 space-y-3 border-t border-slate-100 pt-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Ready to set up now?
          </p>
          <Link
            href="/auth/register/hospital"
            className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0f1c3a] text-sm font-semibold text-white transition hover:bg-[#16295a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/30"
          >
            Register a hospital
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/auth/register/ambulance"
            className="flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/10"
          >
            Register an ambulance
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
    >
      <h2 className="text-lg font-bold text-slate-900">Tell us about your organization</h2>
      <p className="mt-1 text-xs text-slate-500">Fields marked required must be filled.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5">
        <FormField id={id("org")} label="Organization name" error={errors.org} className="sm:col-span-2">
          <input
            id={id("org")}
            type="text"
            autoComplete="organization"
            value={values.org}
            onChange={(e) => set("org", e.target.value)}
            aria-invalid={!!errors.org}
            aria-describedby={errors.org ? `${id("org")}-err` : undefined}
            placeholder="e.g. Koshi Zonal Hospital"
            className={`${fieldClass(errors.org)} h-11`}
          />
        </FormField>

        <FormField id={id("type")} label="Organization type" error={errors.type}>
          <div className="relative">
            <select
              id={id("type")}
              value={values.type}
              onChange={(e) => set("type", e.target.value)}
              aria-invalid={!!errors.type}
              aria-describedby={errors.type ? `${id("type")}-err` : undefined}
              className={`${fieldClass(errors.type)} h-11 appearance-none pr-10 ${
                values.type ? "" : "text-slate-400"
              }`}
            >
              <option value="">Select type</option>
              {TYPES.map((t) => (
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
        </FormField>

        <FormField id={id("city")} label="City / district" error={errors.city}>
          <input
            id={id("city")}
            type="text"
            autoComplete="address-level2"
            value={values.city}
            onChange={(e) => set("city", e.target.value)}
            aria-invalid={!!errors.city}
            aria-describedby={errors.city ? `${id("city")}-err` : undefined}
            placeholder="e.g. Biratnagar"
            className={`${fieldClass(errors.city)} h-11`}
          />
        </FormField>

        <FormField id={id("person")} label="Contact person" error={errors.person}>
          <input
            id={id("person")}
            type="text"
            autoComplete="name"
            value={values.person}
            onChange={(e) => set("person", e.target.value)}
            aria-invalid={!!errors.person}
            aria-describedby={errors.person ? `${id("person")}-err` : undefined}
            placeholder="Full name"
            className={`${fieldClass(errors.person)} h-11`}
          />
        </FormField>

        <FormField id={id("phone")} label="Mobile number" error={errors.phone}>
          <input
            id={id("phone")}
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            maxLength={10}
            value={values.phone}
            onChange={(e) => set("phone", e.target.value.replace(/\D/g, ""))}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${id("phone")}-err` : undefined}
            placeholder="98XXXXXXXX"
            className={`${fieldClass(errors.phone)} h-11`}
          />
        </FormField>

        <FormField id={id("email")} label="Work email" error={errors.email}>
          <input
            id={id("email")}
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${id("email")}-err` : undefined}
            placeholder="name@organization.org"
            className={`${fieldClass(errors.email)} h-11`}
          />
        </FormField>

        <FormField id={id("message")} label="Message" optional className="sm:col-span-2">
          <textarea
            id={id("message")}
            rows={4}
            maxLength={MAX_MESSAGE}
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            placeholder="Number of ambulances or beds, services offered, how you would like to work with us…"
            className={`${fieldClass()} resize-none py-2.5`}
          />
          <p className="text-right text-[11px] tabular-nums text-slate-400">
            {values.message.length}/{MAX_MESSAGE}
          </p>
        </FormField>

        {/* honeypot: hidden from people and screen readers */}
        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <label>
            Website
            <input type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
          </label>
        </div>
      </div>

      {submitError && (
        <div role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {submitError}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0f1c3a] text-sm font-semibold text-white shadow-lg shadow-[#0f1c3a]/20 transition hover:bg-[#16295a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/30 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            Send partnership request
            <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}