"use client";

import { FormEvent, useId, useState } from "react";
import { CheckCircle2, ChevronDown, Loader2, Send } from "lucide-react";
import FormField, { fieldClass } from "@/components/common/FormField";

const TOPICS = [
  "Account or login",
  "Registration or approval",
  "Emergency request",
  "Report a problem",
  "Feedback",
  "Other",
];

type Values = { name: string; contact: string; topic: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = { name: "", contact: "", topic: "", message: "" };
const MAX_MESSAGE = 1000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^9[78]\d{8}$/;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 3) e.name = "Enter your name.";
  const c = v.contact.trim();
  if (!(EMAIL_RE.test(c) || PHONE_RE.test(c.replace(/[\s-]/g, ""))))
    e.contact = "Enter a valid email or 10-digit mobile number.";
  if (!v.topic) e.topic = "Select a topic.";
  if (v.message.trim().length < 10) e.message = "Describe your question in at least 10 characters.";
  return e;
}

export default function SupportForm() {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;

  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [trap, setTrap] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [ticket, setTicket] = useState("");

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

    if (trap) {
      setTicket("SUP-" + Math.random().toString(36).slice(2, 8).toUpperCase());
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    try {
      // TODO: POST /api/support with `values`.
      // Backend: validate again, rate limit per IP, store, email your team,
      // return a real ticket number.
      await new Promise((r) => setTimeout(r, 1000));
      setTicket("SUP-" + Math.random().toString(36).slice(2, 8).toUpperCase());
    } catch {
      setSubmitError("We could not send your message. Please try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  }

  if (ticket) {
    return (
      <div
        role="status"
        className="h-fit rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8"
      >
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <h2 className="mt-5 text-xl font-bold text-slate-900">Message sent</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
          Thanks for reaching out. We will reply to{" "}
          <span className="break-all font-semibold text-slate-900">{values.contact.trim()}</span>{" "}
          as soon as we can.
        </p>

        <div className="mx-auto mt-5 inline-block rounded-xl border border-slate-200 bg-slate-50 px-5 py-3">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Ticket number</p>
          <p className="mt-0.5 font-mono text-lg font-bold tracking-wider text-slate-900">{ticket}</p>
        </div>

        <button
          type="button"
          onClick={() => {
            setValues(empty);
            setTicket("");
          }}
          className="mt-6 block w-full text-sm font-semibold text-[#1d3fae] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d3fae]"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
    >
      <h2 className="text-lg font-bold text-slate-900">Send us a message</h2>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5">
        <FormField id={id("name")} label="Your name" error={errors.name}>
          <input
            id={id("name")}
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${id("name")}-err` : undefined}
            placeholder="Full name"
            className={`${fieldClass(errors.name)} h-11`}
          />
        </FormField>

        <FormField id={id("contact")} label="Email or mobile number" error={errors.contact}>
          <input
            id={id("contact")}
            type="text"
            inputMode="email"
            autoComplete="email"
            value={values.contact}
            onChange={(e) => set("contact", e.target.value)}
            aria-invalid={!!errors.contact}
            aria-describedby={errors.contact ? `${id("contact")}-err` : undefined}
            placeholder="name@example.com or 98XXXXXXXX"
            className={`${fieldClass(errors.contact)} h-11`}
          />
        </FormField>

        <FormField id={id("topic")} label="Topic" error={errors.topic} className="sm:col-span-2">
          <div className="relative">
            <select
              id={id("topic")}
              value={values.topic}
              onChange={(e) => set("topic", e.target.value)}
              aria-invalid={!!errors.topic}
              aria-describedby={errors.topic ? `${id("topic")}-err` : undefined}
              className={`${fieldClass(errors.topic)} h-11 appearance-none pr-10 ${
                values.topic ? "" : "text-slate-400"
              }`}
            >
              <option value="">Select a topic</option>
              {TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
          </div>
        </FormField>

        <FormField id={id("message")} label="Message" error={errors.message} className="sm:col-span-2">
          <textarea
            id={id("message")}
            rows={5}
            maxLength={MAX_MESSAGE}
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? `${id("message")}-err` : undefined}
            placeholder="Tell us what happened and what you need help with…"
            className={`${fieldClass(errors.message)} resize-none py-2.5`}
          />
          <p className="text-right text-[11px] tabular-nums text-slate-400">
            {values.message.length}/{MAX_MESSAGE}
          </p>
        </FormField>

        {/* honeypot */}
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
        className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0f1c3a] text-sm font-semibold text-white shadow-lg shadow-[#0f1c3a]/20 transition hover:bg-[#16295a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/30 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:px-8"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            Send message
            <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}