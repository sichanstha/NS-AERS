"use client";

import { FormEvent, useId, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, KeyRound, Loader2 } from "lucide-react";

const logo = "/assets/Navbar/Landing1.png";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9]{7,15}$/;
const STORAGE_KEY = "reset_identifier";

function isValidIdentifier(value: string) {
  const v = value.trim();
  return EMAIL_RE.test(v) || PHONE_RE.test(v.replace(/[\s-]/g, ""));
}

export default function ForgotPasswordForm() {
  const uid = useId();
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;

    if (!isValidIdentifier(identifier)) {
      setError("Enter a valid email address or phone number.");
      return;
    }

    setError("");
    setLoading(true);
    try {
      // TODO: replace with real API call, e.g.
      // await fetch("/api/auth/forgot-password", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ identifier: identifier.trim() }),
      // });
      await new Promise((r) => setTimeout(r, 900));

      sessionStorage.setItem(STORAGE_KEY, identifier.trim());
      router.push("/auth/verify-code");
    } catch {
      setError("Could not send the code. Try again in a moment.");
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header className="w-full">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0">
            <img
              src={logo}
              alt="NS-AERS - Nepal Smart Accident & Emergency Response System"
              className="h-8 w-auto cursor-pointer transition-all duration-300 ease-in-out hover:scale-105 sm:h-9 xl:h-10"
            />
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6 sm:py-12">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-blue-50 text-[#1d3fae]">
            <KeyRound className="h-5 w-5" aria-hidden="true" />
          </span>

          <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">
            Forgot your password?
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Enter your email or phone number associated with your account to receive a
            verification code.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <div className="space-y-2">
              <label
                htmlFor={`${uid}-id`}
                className="text-xs font-semibold uppercase tracking-wide text-slate-700"
              >
                Email or phone number
              </label>
              <input
                id={`${uid}-id`}
                name="identifier"
                type="text"
                inputMode="email"
                autoComplete="username"
                required
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  if (error) setError("");
                }}
                aria-invalid={!!error}
                aria-describedby={error ? `${uid}-err` : undefined}
                placeholder="name@example.com or +977..."
                className={`h-11 w-full rounded-lg border bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-4 ${
                  error
                    ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                    : "border-slate-300 focus:border-[#0f1c3a] focus:ring-[#0f1c3a]/10"
                }`}
              />
              {error && (
                <p id={`${uid}-err`} role="alert" className="text-xs font-medium text-red-600">
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0f1c3a] text-sm font-semibold text-white shadow-lg shadow-[#0f1c3a]/20 transition hover:bg-[#16295a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/30 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader2
                    className="h-4 w-4 animate-spin motion-reduce:animate-none"
                    aria-hidden="true"
                  />
                  Sending…
                </>
              ) : (
                <>
                  Send Verification Code
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </form>

          <Link
            href="/auth/login"
            className="mt-6 flex items-center justify-center gap-1.5 text-sm font-semibold text-[#1d3fae] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d3fae]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return to Login
          </Link>
        </div>
      </main>
    </div>
  );
}