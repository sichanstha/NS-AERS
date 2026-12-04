"use client";

import {
  ChangeEvent,
  ClipboardEvent,
  FormEvent,
  KeyboardEvent,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CircleHelp, Loader2, ShieldCheck } from "lucide-react";

const logo = "/assets/Navbar/Landing1.png";

const LENGTH = 6;
const RESEND_SECONDS = 60;
const STORAGE_KEY = "reset_identifier";

/** Hide most of the email or phone before showing it */
function maskIdentifier(value: string) {
  const v = value.trim();
  if (v.includes("@")) {
    const [name, domain] = v.split("@");
    return `${name.slice(0, 1)}${"•".repeat(Math.max(name.length - 1, 2))}@${domain}`;
  }
  const digits = v.replace(/[^\d]/g, "");
  const prefix = v.startsWith("+") ? "+" + digits.slice(0, 3) + " " : "";
  return `${prefix}${"•".repeat(6)}${digits.slice(-4)}`;
}

// read sessionStorage safely (server returns "", client returns saved value)
const subscribe = () => () => {};
const getClientValue = () => sessionStorage.getItem(STORAGE_KEY) ?? "";
const getServerValue = () => "";

export default function VerifyCodeForm() {
  const router = useRouter();
  const target = useSyncExternalStore(subscribe, getClientValue, getServerValue);

  const [digits, setDigits] = useState<string[]>(Array(LENGTH).fill(""));
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [seconds, setSeconds] = useState(RESEND_SECONDS);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  // no saved identifier -> go back; otherwise focus first box
  useEffect(() => {
    if (!sessionStorage.getItem(STORAGE_KEY)) {
      router.replace("/auth/forgot-password");
      return;
    }
    refs.current[0]?.focus();
  }, [router]);

  // resend countdown
  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  const code = digits.join("");
  const isComplete = code.length === LENGTH;

  function focusAt(i: number) {
    refs.current[Math.min(Math.max(i, 0), LENGTH - 1)]?.focus();
  }

  function handleChange(i: number, e: ChangeEvent<HTMLInputElement>) {
    const value = e.target.value.replace(/\D/g, "");
    setError("");

    if (!value) {
      setDigits((d) => d.map((c, idx) => (idx === i ? "" : c)));
      return;
    }

    // handles typing one digit and SMS autofill of the full code
    const chars = value.slice(0, LENGTH - i).split("");
    setDigits((d) => {
      const next = [...d];
      chars.forEach((c, k) => (next[i + k] = c));
      return next;
    });
    focusAt(i + chars.length);
  }

  function handleKeyDown(i: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[i] && i > 0) {
      e.preventDefault();
      setDigits((d) => d.map((c, idx) => (idx === i - 1 ? "" : c)));
      focusAt(i - 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      focusAt(i - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      focusAt(i + 1);
    }
  }

  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, LENGTH);
    if (!pasted) return;
    const next = Array(LENGTH).fill("");
    pasted.split("").forEach((c, k) => (next[k] = c));
    setDigits(next);
    setError("");
    focusAt(pasted.length);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;
    if (!isComplete) {
      setError("Enter the 6-digit code.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      // TODO: replace with real API call, e.g.
      // const res = await fetch("/api/auth/verify-code", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ identifier: target, code }),
      // });
      // if (!res.ok) throw new Error();
      await new Promise((r) => setTimeout(r, 900));
      router.push("/auth/reset-password");
    } catch {
      setError("That code is incorrect or expired. Check it and try again.");
      setDigits(Array(LENGTH).fill(""));
      focusAt(0);
    } finally {
      setLoading(false);
    }
  }

  function handleResend() {
    if (seconds > 0) return;
    // TODO: call the resend-code API here
    setSeconds(RESEND_SECONDS);
    setDigits(Array(LENGTH).fill(""));
    setError("");
    focusAt(0);
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header className="w-full">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0">
            <img
              src={logo}
              alt="NS-AERS - Nepal Smart Accident & Emergency Response System"
              className="h-8 w-auto cursor-pointer transition-all duration-300 ease-in-out hover:scale-105 sm:h-9 xl:h-10"
            />
          </Link>
          <Link
            href="/support"
            className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium text-slate-600 transition hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f1c3a]"
          >
            <CircleHelp className="h-4 w-4" aria-hidden="true" />
            Need Help?
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6 sm:py-12">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-indigo-50 text-[#0f1c3a]">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </span>

          <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">
            Enter Verification Code
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            We&apos;ve sent a 6-digit security code to{" "}
            <span className="break-all font-semibold text-slate-900">
              {target ? maskIdentifier(target) : "your account"}
            </span>
            .
          </p>

          <form onSubmit={handleSubmit} className="mt-7" noValidate>
            <div
              className="grid grid-cols-6 gap-2 sm:gap-3"
              role="group"
              aria-label="6-digit verification code"
            >
              {digits.map((d, i) => (
                <input
                  key={i}
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  autoComplete={i === 0 ? "one-time-code" : "off"}
                  maxLength={LENGTH}
                  value={d}
                  onChange={(e) => handleChange(i, e)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  onPaste={handlePaste}
                  onFocus={(e) => e.target.select()}
                  aria-label={`Digit ${i + 1}`}
                  aria-invalid={!!error}
                  className={`h-12 w-full min-w-0 rounded-lg border bg-slate-50 text-center text-lg font-semibold text-slate-900 transition focus:bg-white focus:outline-none focus:ring-4 sm:h-14 sm:text-xl ${
                    error
                      ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                      : "border-slate-200 focus:border-[#0f1c3a] focus:ring-[#0f1c3a]/10"
                  }`}
                />
              ))}
            </div>

            {error && (
              <p role="alert" className="mt-3 text-xs font-medium text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || !isComplete}
              className="mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0f1c3a] text-xs font-semibold uppercase tracking-wider text-white shadow-lg shadow-[#0f1c3a]/20 transition hover:bg-[#16295a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/30 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2
                    className="h-4 w-4 animate-spin motion-reduce:animate-none"
                    aria-hidden="true"
                  />
                  Verifying…
                </>
              ) : (
                "Verify & Continue"
              )}
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-500">
            Didn&apos;t receive the code?{" "}
            {seconds > 0 ? (
              <span className="font-medium text-slate-400" aria-live="polite">
                Resend in {seconds}s
              </span>
            ) : (
              <button
                type="button"
                onClick={handleResend}
                className="font-semibold text-[#1d3fae] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d3fae]"
              >
                Resend code
              </button>
            )}
          </p>

          <Link
            href="/auth/forgot-password"
            className="mt-3 inline-block text-sm font-semibold text-[#1d3fae] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d3fae]"
          >
            Use a different email or phone
          </Link>
        </div>
      </main>

      <footer className="pb-8 text-center text-[11px] font-semibold uppercase tracking-widest text-slate-400">
        NS-AERS Secure Identity
      </footer>
    </div>
  );
}