"use client";

import { FormEvent, useEffect, useId, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Phone, ShieldCheck } from "lucide-react";
import { PHONE_RE, maskPhone } from "./emergency-data";

type Props = {
  phone: string;
  verified: boolean;
  onPhone: (value: string) => void;
  onVerified: () => void;
  onReset: () => void;
  onBack: () => void;
  onNext: () => void;
};

const RESEND_SECONDS = 30;

export default function PhoneStep({
  phone,
  verified,
  onPhone,
  onVerified,
  onReset,
  onBack,
  onNext,
}: Props) {
  const uid = useId();
  const [stage, setStage] = useState<"enter" | "code">("enter");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [seconds, setSeconds] = useState(0);

  // resend countdown
  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  async function sendCode() {
    if (!PHONE_RE.test(phone)) {
      setError("Enter a 10-digit mobile number starting with 97 or 98.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      // TODO: POST /api/emergency/send-otp { phone }
      // Backend: rate limit per phone / IP / device, then send the SMS.
      await new Promise((r) => setTimeout(r, 900));
      setStage("code");
      setCode("");
      setSeconds(RESEND_SECONDS);
      setTimeout(() => document.getElementById(`${uid}-code`)?.focus(), 0);
    } catch {
      setError("Could not send the code. If this is urgent, call 102 now.");
    } finally {
      setBusy(false);
    }
  }

  async function verifyCode() {
    if (code.length !== 6) {
      setError("Enter the 6-digit code.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      // TODO: POST /api/emergency/verify-otp { phone, code }
      // Demo: any 6-digit code passes. Backend must really check it.
      await new Promise((r) => setTimeout(r, 800));
      onVerified();
    } catch {
      setError("That code is incorrect or expired. Try again.");
    } finally {
      setBusy(false);
    }
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    if (stage === "enter") sendCode();
    else verifyCode();
  }

  function changeNumber() {
    onReset();
    setStage("enter");
    setCode("");
    setError("");
    setSeconds(0);
  }

  /* ---------- already verified ---------- */
  if (verified) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </span>
        <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Phone verified
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          We will use <span className="font-semibold text-slate-900">+977 {maskPhone(phone)}</span>{" "}
          to reach you about this emergency.
        </p>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <button
            type="button"
            onClick={changeNumber}
            className="flex h-12 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/10"
          >
            Change number
          </button>
          <button
            type="button"
            onClick={onNext}
            className="flex h-12 items-center justify-center gap-2 rounded-lg bg-[#0f1c3a] px-6 text-sm font-semibold text-white shadow-lg shadow-[#0f1c3a]/20 transition hover:bg-[#16295a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/30"
          >
            Next: Confirm
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    );
  }

  /* ---------- enter phone / enter code ---------- */
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <span className="grid h-12 w-12 place-items-center rounded-full bg-blue-50 text-[#1d3fae]">
        <ShieldCheck className="h-6 w-6" aria-hidden="true" />
      </span>
      <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Verify your phone
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        {stage === "enter"
          ? "We text a 6-digit code so dispatchers can reach you and to prevent false reports. No account needed."
          : `We sent a code to +977 ${maskPhone(phone)}.`}
      </p>

      <form onSubmit={submit} noValidate className="mt-6 space-y-5">
        {stage === "enter" ? (
          <div className="space-y-1.5">
            <label htmlFor={`${uid}-phone`} className="block text-xs font-semibold text-slate-800">
              Your mobile number
            </label>
            <div
              className={`flex h-12 items-center gap-2 rounded-lg border bg-white px-3.5 transition focus-within:ring-4 ${
                error
                  ? "border-red-400 focus-within:border-red-500 focus-within:ring-red-500/10"
                  : "border-slate-300 focus-within:border-[#0f1c3a] focus-within:ring-[#0f1c3a]/10"
              }`}
            >
              <Phone className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              <span className="text-sm text-slate-500">+977</span>
              <input
                id={`${uid}-phone`}
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={10}
                value={phone}
                onChange={(e) => {
                  onPhone(e.target.value.replace(/\D/g, ""));
                  if (error) setError("");
                }}
                aria-invalid={!!error}
                aria-describedby={error ? `${uid}-err` : undefined}
                placeholder="98XXXXXXXX"
                className="h-full w-full min-w-0 bg-transparent text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-1.5">
            <label htmlFor={`${uid}-code`} className="block text-xs font-semibold text-slate-800">
              6-digit code
            </label>
            <input
              id={`${uid}-code`}
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              value={code}
              onChange={(e) => {
                setCode(e.target.value.replace(/\D/g, ""));
                if (error) setError("");
              }}
              aria-invalid={!!error}
              aria-describedby={error ? `${uid}-err` : undefined}
              placeholder="••••••"
              className={`h-14 w-full rounded-lg border bg-white text-center text-2xl font-semibold tracking-[0.6em] text-slate-900 placeholder:text-slate-300 transition focus:outline-none focus:ring-4 ${
                error
                  ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                  : "border-slate-300 focus:border-[#0f1c3a] focus:ring-[#0f1c3a]/10"
              }`}
            />
            <div className="flex items-center justify-between pt-1 text-xs">
              <button
                type="button"
                onClick={changeNumber}
                className="font-semibold text-[#1d3fae] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d3fae]"
              >
                Change number
              </button>
              {seconds > 0 ? (
                <span className="font-medium text-slate-400" aria-live="polite">
                  Resend in {seconds}s
                </span>
              ) : (
                <button
                  type="button"
                  onClick={sendCode}
                  disabled={busy}
                  className="font-semibold text-[#1d3fae] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d3fae] disabled:opacity-50"
                >
                  Resend code
                </button>
              )}
            </div>
          </div>
        )}

        {error && (
          <p id={`${uid}-err`} role="alert" className="text-sm font-medium text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0f1c3a] text-sm font-semibold text-white shadow-lg shadow-[#0f1c3a]/20 transition hover:bg-[#16295a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/30 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {busy ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
              {stage === "enter" ? "Sending…" : "Verifying…"}
            </>
          ) : stage === "enter" ? (
            "Send code"
          ) : (
            "Verify code"
          )}
        </button>

        <button
          type="button"
          onClick={onBack}
          className="flex w-full items-center justify-center gap-1.5 text-sm font-semibold text-slate-600 transition hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f1c3a]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back
        </button>
      </form>
    </section>
  );
}