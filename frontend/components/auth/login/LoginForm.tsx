"use client";

import { FormEvent, useId, useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, IdCard, Loader2, Lock } from "lucide-react";

const logo = "/assets/Navbar/Landing1.png";
type Status = "idle" | "error" | "pending" | "rejected" | "suspended";

const STATUS_COPY: Record<Exclude<Status, "idle">, { title: string; body: string; tone: string }> = {
  error: {
    title: "Sign-in failed",
    body: "Email, phone or password is incorrect. Check your details and try again.",
    tone: "border-red-200 bg-red-50 text-red-800",
  },
  pending: {
    title: "Clearance pending",
    body: "Your account is awaiting approval. You will be notified once it is cleared.",
    tone: "border-amber-200 bg-amber-50 text-amber-800",
  },
  rejected: {
    title: "Clearance rejected",
    body: "Your access request was rejected. Contact your station administrator.",
    tone: "border-red-200 bg-red-50 text-red-800",
  },
  suspended: {
    title: "Account suspended",
    body: "Access is suspended. Contact your administrator to restore it.",
    tone: "border-slate-300 bg-slate-100 text-slate-800",
  },
};

const fieldWrap =
  "group flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 transition focus-within:border-[#0f1c3a] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#0f1c3a]/10";
const fieldInput =
  "h-11 w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none";

export default function LoginForm() {
  const uid = useId();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setStatus("idle");
    try {
      // TODO: replace with real auth call, e.g.
      // const res = await fetch("/api/auth/login", { method: "POST", body: JSON.stringify({ identifier, password, remember }) });
      // map response -> setStatus("error" | "pending" | "rejected" | "suspended")
      await new Promise((r) => setTimeout(r, 900));
      setStatus("error");
    } finally {
      setLoading(false);
    }
  }

  const banner = status !== "idle" ? STATUS_COPY[status] : null;

  return (
    <section className="flex min-h-screen flex-col px-5 py-6 sm:px-10 lg:min-h-0 lg:justify-center lg:px-12 xl:px-20">
      {/* Mobile / tablet brand bar */}
      <header className="mb-10 flex items-center gap-3 lg:hidden">
        <Link href="/" className="shrink-0">
          <img
            src={logo}
            alt="NS-AERS - Nepal Smart Accident & Emergency Response System"
            className="h-8 w-auto cursor-pointer transition-all duration-300 ease-in-out hover:scale-105 sm:h-9 xl:h-10"
          />
        </Link>
        <div className="leading-tight">
          <p className="font-serif text-base font-semibold text-[#0f1c3a]">NS-AERS</p>
          <p className="text-xs text-slate-500">Nepal Command Center</p>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center lg:flex-none">
        <div className="space-y-2">
          <h2 className="font-serif text-2xl font-bold text-[#0f1c3a] sm:text-3xl">Welcome Back</h2>
          <p className="text-sm text-slate-600">Enter your credentials to access the command center.</p>
        </div>

        {banner && (
          <div role="alert" className={`mt-6 rounded-lg border px-4 py-3 text-sm ${banner.tone}`}>
            <p className="font-semibold">{banner.title}</p>
            <p className="mt-0.5">{banner.body}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div className="space-y-2">
            <label htmlFor={`${uid}-id`} className="text-xs font-semibold text-slate-800">
              Email or Phone ID
            </label>
            <div className={fieldWrap}>
              <span className="text-slate-400 transition group-focus-within:text-[#0f1c3a]">
                <IdCard className="h-4 w-4" aria-hidden="true" />
              </span>
              <input
                id={`${uid}-id`}
                name="identifier"
                type="text"
                inputMode="email"
                autoComplete="username"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="dispatcher@ns-aers.gov.np"
                className={fieldInput}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor={`${uid}-pw`} className="text-xs font-semibold text-slate-800">
              Secure Password
            </label>
            <div className={fieldWrap}>
              <span className="text-slate-400 transition group-focus-within:text-[#0f1c3a]">
               <Lock className="h-4 w-4" aria-hidden="true" />
              </span>
              <input
                id={`${uid}-pw`}
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={fieldInput}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                className="rounded p-1 text-slate-400 transition hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f1c3a]"
              >
                {showPassword ? (
  <EyeOff className="h-4 w-4" aria-hidden="true" />
) : (
  <Eye className="h-4 w-4" aria-hidden="true" />
)}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-[#0f1c3a]"
              />
              Remember device
            </label>
           <Link
  href="/auth/forgot-password"
  className="text-xs font-semibold text-[#1d3fae] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d3fae]"
>
  Forgot Password?
</Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0f1c3a] text-sm font-semibold text-white shadow-lg shadow-[#0f1c3a]/20 transition hover:bg-[#16295a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/30 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? (
              <>
               <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
                Signing in…
              </>
            ) : (
              "Sign In Securely"
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
  Unregistered personnel?{" "}
  <Link
    href="/auth/register"
    className="font-semibold text-[#1d3fae] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d3fae]"
  >
    Request Clearance
  </Link>
</p>

        {/* Dev-only state toggles — stripped from production builds */}
        {typeof window !== "undefined" && process.env.NODE_ENV === "development" && (
          <div className="mt-10 border-t border-dashed border-slate-200 pt-4">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              Dev state toggles
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(["error", "pending", "rejected", "suspended"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatus(s)}
                  className="rounded border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] capitalize text-slate-600 transition hover:bg-slate-100"
                >
                  {s}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="rounded border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] text-slate-600 transition hover:bg-slate-100"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </div>

      <p className="mt-10 text-center text-xs text-slate-400 lg:hidden">
        © {new Date().getFullYear()} NS-AERS Nepal. Emergency Response Optimized.
      </p>
    </section>
  );
}