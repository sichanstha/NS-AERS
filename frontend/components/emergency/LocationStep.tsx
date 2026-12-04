"use client";

import { FormEvent, useId, useState } from "react";
import { ArrowRight, CheckCircle2, Crosshair, Loader2, MapPin } from "lucide-react";
import type { LocationInfo } from "./emergency-data";

type Props = {
  value: LocationInfo;
  error: string;
  onChange: (patch: Partial<LocationInfo>) => void;
  onNext: () => void;
};

type Gps = "idle" | "loading" | "denied" | "error";

const input =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-[#0f1c3a] focus:outline-none focus:ring-4 focus:ring-[#0f1c3a]/10";

export default function LocationStep({ value, error, onChange, onNext }: Props) {
  const uid = useId();
  const [gps, setGps] = useState<Gps>("idle");
  const hasGps = value.lat !== null && value.lng !== null;

  function locate() {
    if (!("geolocation" in navigator)) {
      setGps("error");
      return;
    }
    setGps("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        onChange({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          accuracy: Math.round(pos.coords.accuracy),
        });
        setGps("idle");
      },
      (err) => setGps(err.code === err.PERMISSION_DENIED ? "denied" : "error"),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
    );
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onNext();
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Where are you?
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Your location tells the ambulance where to go. Sharing GPS is the fastest way.
      </p>

      <form onSubmit={submit} noValidate className="mt-6 space-y-5">
        {/* GPS */}
        <div>
          <button
            type="button"
            onClick={locate}
            disabled={gps === "loading"}
            className={`flex min-h-14 w-full items-center justify-center gap-2.5 rounded-xl border-2 px-4 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/15 disabled:cursor-wait ${
              hasGps
                ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                : "border-[#0f1c3a] bg-white text-[#0f1c3a] hover:bg-slate-50"
            }`}
          >
            {gps === "loading" ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin motion-reduce:animate-none" aria-hidden="true" />
                Finding your location…
              </>
            ) : hasGps ? (
              <>
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                Location captured. Tap to refresh
              </>
            ) : (
              <>
                <Crosshair className="h-5 w-5" aria-hidden="true" />
                Use my current location
              </>
            )}
          </button>

          <div aria-live="polite" className="mt-2 text-xs">
            {hasGps && (
              <p className="text-emerald-700">
                Accuracy about ±{value.accuracy} m
                {(value.accuracy ?? 0) > 200 && (
                  <span className="text-amber-700"> · Low accuracy: add a landmark below.</span>
                )}
              </p>
            )}
            {gps === "denied" && (
              <p className="text-red-600">
                Location permission is blocked. Allow it in your browser, or type your address
                below.
              </p>
            )}
            {gps === "error" && (
              <p className="text-red-600">
                Could not get your location. Type your address below.
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs font-medium text-slate-400" aria-hidden="true">
          <span className="h-px flex-1 bg-slate-200" />
          or type it
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${uid}-address`} className="block text-xs font-semibold text-slate-800">
            Address
          </label>
          <div className="relative">
            <MapPin
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id={`${uid}-address`}
              type="text"
              autoComplete="street-address"
              value={value.address}
              onChange={(e) => onChange({ address: e.target.value })}
              aria-invalid={!!error}
              aria-describedby={error ? `${uid}-err` : undefined}
              placeholder="Street, Ward, Municipality, District"
              className={`${input} h-11 pl-10 ${error ? "!border-red-400" : ""}`}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${uid}-landmark`} className="block text-xs font-semibold text-slate-800">
            Nearby landmark <span className="font-normal text-slate-500">(optional)</span>
          </label>
          <input
            id={`${uid}-landmark`}
            type="text"
            value={value.landmark}
            onChange={(e) => onChange({ landmark: e.target.value })}
            placeholder="e.g. Opposite the temple, near the bus park"
            className={`${input} h-11`}
          />
        </div>

        {error && (
          <p id={`${uid}-err`} role="alert" className="text-sm font-medium text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0f1c3a] text-sm font-semibold text-white shadow-lg shadow-[#0f1c3a]/20 transition hover:bg-[#16295a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/30 active:scale-[0.99]"
        >
          Next: Details
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </section>
  );
}