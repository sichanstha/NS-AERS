"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone } from "lucide-react";
import logo from "@/public/assets/Navbar/Landing1.png";
import ConfirmStep from "./ConfirmStep";
import DetailsStep from "./DetailsStep";
import LocationStep from "./LocationStep";
import PhoneStep from "./PhoneStep";
import RequestSent from "./RequestSent";
import {
  STEPS,
  emptyDetails,
  emptyLocation,
  validateLocation,
  type DetailsInfo,
  type LocationInfo,
} from "./emergency-data";

export default function EmergencyRequest() {
  const [step, setStep] = useState(1);

  const [location, setLocation] = useState<LocationInfo>(emptyLocation);
  const [locationError, setLocationError] = useState("");

  const [details, setDetails] = useState<DetailsInfo>(emptyDetails);
  const [detailsError, setDetailsError] = useState("");

  const [phone, setPhone] = useState("");
  const [verified, setVerified] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [slideKey, setSlideKey] = useState(0);
  const [requestId, setRequestId] = useState("");

  // TODO: if the user is logged in, skip step 3 (phone is already verified).

  function goTo(n: number) {
    setStep(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleLocationChange(patch: Partial<LocationInfo>) {
    setLocation((l) => ({ ...l, ...patch }));
    if (locationError) setLocationError("");
  }

  function handleLocationNext() {
    const problem = validateLocation(location);
    setLocationError(problem);
    if (!problem) goTo(2);
  }

  function handleDetailsChange(patch: Partial<DetailsInfo>) {
    setDetails((d) => ({ ...d, ...patch }));
    if (detailsError) setDetailsError("");
  }

  function handleDetailsNext() {
    if (!details.type) {
      setDetailsError("Select the type of emergency.");
      return;
    }
    goTo(3);
  }

  function handlePhone(value: string) {
    setPhone(value);
    setVerified(false);
  }

  async function handleConfirm() {
    setSubmitting(true);
    setSubmitError("");
    try {
      // TODO: POST /api/emergency
      // body: { location, details, phone }
      // Backend: re-check OTP was verified, rate limit, location in Nepal,
      // score trust, create the request, return the real request ID.
      await new Promise((r) => setTimeout(r, 1200));
      setRequestId("SOS-" + Math.random().toString(36).slice(2, 8).toUpperCase());
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setSubmitError("Check your connection and try again, or call 102 right now.");
      setSlideKey((k) => k + 1); // resets the slider
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0">
            <img
              src={logo.src}
              alt="NS-AERS - Nepal Smart Accident & Emergency Response System"
              className="h-8 w-auto cursor-pointer transition-all duration-300 ease-in-out hover:scale-105 sm:h-9 xl:h-10"
            />
          </Link>

          <a
            href="tel:102"
            className="flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-600/30"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call 102
          </a>
        </div>
      </header>

      <main className="mx-auto w-full max-w-xl px-4 py-6 sm:px-6 sm:py-10">
        {requestId ? (
          <RequestSent requestId={requestId} phone={phone} />
        ) : (
          <>
            {/* progress */}
            <div className="mb-5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-900">{STEPS[step - 1]}</span>
                <span className="text-slate-500">
                  Step {step} of {STEPS.length}
                </span>
              </div>
              <div
                className="mt-2 grid grid-cols-4 gap-1.5"
                role="progressbar"
                aria-valuemin={1}
                aria-valuemax={STEPS.length}
                aria-valuenow={step}
                aria-label="Emergency request progress"
              >
                {STEPS.map((label, i) => (
                  <span
                    key={label}
                    className={`h-1.5 rounded-full transition-colors duration-300 motion-reduce:transition-none ${
                      i < step ? "bg-red-600" : "bg-slate-200"
                    }`}
                  />
                ))}
              </div>
            </div>

            {step === 1 && (
              <LocationStep
                value={location}
                error={locationError}
                onChange={handleLocationChange}
                onNext={handleLocationNext}
              />
            )}

            {step === 2 && (
              <DetailsStep
                value={details}
                error={detailsError}
                onChange={handleDetailsChange}
                onBack={() => goTo(1)}
                onNext={handleDetailsNext}
              />
            )}

            {step === 3 && (
              <PhoneStep
                phone={phone}
                verified={verified}
                onPhone={handlePhone}
                onVerified={() => setVerified(true)}
                onReset={() => setVerified(false)}
                onBack={() => goTo(2)}
                onNext={() => goTo(4)}
              />
            )}

            {step === 4 && (
              <ConfirmStep
                location={location}
                details={details}
                phone={phone}
                submitting={submitting}
                error={submitError}
                slideKey={slideKey}
                onEdit={goTo}
                onBack={() => goTo(3)}
                onConfirm={handleConfirm}
              />
            )}

            <p className="mt-6 text-center text-xs text-slate-500">
              Life-threatening and no signal? Call{" "}
              <a href="tel:102" className="font-semibold text-red-600 underline-offset-4 hover:underline">
                102
              </a>{" "}
              directly.
            </p>
          </>
        )}
      </main>
    </div>
  );
}