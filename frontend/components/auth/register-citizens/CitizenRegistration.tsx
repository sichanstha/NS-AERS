"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { CircleHelp } from "lucide-react";
import logo from "@/public/assets/Navbar/Landing1.png";
import ContactsStep from "./ContactsStep";
import PersonalInfoStep from "./PersonalInfoStep";
import ReviewStep from "./ReviewStep";
import SecurityStep from "./SecurityStep";
import Stepper from "./Stepper";
import SubmittedScreen from "./SubmittedScreen";
import VerificationStep from "./VerificationStep";
import {
  newContact,
  validateContacts,
  type Contact,
  type ContactErrors,
  type ContactField,
} from "./contacts-data";
import {
  STEPS,
  checkImage,
  emptyPersonalInfo,
  emptyVerification,
  validatePersonalInfo,
  validateVerification,
  type PersonalErrors,
  type PersonalInfo,
  type VerificationErrors,
  type VerificationInfo,
} from "./registration-data";
import {
  emptySecurity,
  validateSecurity,
  type SecurityErrors,
  type SecurityInfo,
} from "./security-data";

const DRAFT_KEY = "citizen_registration_draft";

// true only in the browser after hydration, so localStorage is safe to read
const subscribe = () => () => {};
const useIsClient = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

function loadDraft(): PersonalInfo {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    return raw ? { ...emptyPersonalInfo, ...JSON.parse(raw) } : emptyPersonalInfo;
  } catch {
    return emptyPersonalInfo;
  }
}

function focusFirstInvalid(keys: string[]) {
  if (keys.length === 0) return;
  document.querySelector<HTMLElement>(`[id$="-${keys[0]}"]`)?.focus();
}

function Wizard() {
const [step, setStep] = useState(4);
  const topRef = useRef<HTMLDivElement>(null);

  // step 1
  const [personal, setPersonal] = useState<PersonalInfo>(loadDraft);
  const [errors, setErrors] = useState<PersonalErrors>({});
  const [draftSaved, setDraftSaved] = useState(false);

  // step 2
  const [verification, setVerification] = useState<VerificationInfo>(emptyVerification);
  const [vErrors, setVErrors] = useState<VerificationErrors>({});

  // step 3
  const [contacts, setContacts] = useState<Contact[]>(() => [newContact(true)]);
  const [cErrors, setCErrors] = useState<ContactErrors>({});

  // step 4 (password is kept in memory only, never saved to storage)
  const [security, setSecurity] = useState<SecurityInfo>(emptySecurity);
  const [sErrors, setSErrors] = useState<SecurityErrors>({});

  // step 5
  const [accepted, setAccepted] = useState(false);
  const [termsError, setTermsError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // free image preview URLs when the wizard closes
  const latest = useRef(verification);
  useEffect(() => {
    latest.current = verification;
  }, [verification]);
  useEffect(() => {
    return () => {
      if (latest.current.front) URL.revokeObjectURL(latest.current.front.previewUrl);
      if (latest.current.back) URL.revokeObjectURL(latest.current.back.previewUrl);
    };
  }, []);

  function goTo(n: number) {
    setStep(n);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ----- step 1 ----- */
  function handleChange(field: keyof PersonalInfo, value: string) {
    setPersonal((p) => ({ ...p, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
    if (draftSaved) setDraftSaved(false);
  }

  function handleSaveDraft() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(personal));
      setDraftSaved(true);
      setTimeout(() => setDraftSaved(false), 3000);
    } catch {
      /* storage blocked: ignore */
    }
  }

  function handlePersonalNext() {
    const found = validatePersonalInfo(personal);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      focusFirstInvalid(Object.keys(found));
      return;
    }
    goTo(2);
  }

  /* ----- step 2 ----- */
  function handleFile(side: "front" | "back", file: File | null) {
    const previous = verification[side];
    if (previous) URL.revokeObjectURL(previous.previewUrl);

    if (!file) {
      setVerification((v) => ({ ...v, [side]: null }));
      return;
    }

    const problem = checkImage(file);
    if (problem) {
      setVerification((v) => ({ ...v, [side]: null }));
      setVErrors((e) => ({ ...e, [side]: problem }));
      return;
    }

    setVerification((v) => ({ ...v, [side]: { file, previewUrl: URL.createObjectURL(file) } }));
    setVErrors((e) => ({ ...e, [side]: undefined }));
  }

  function handleIssueDate(value: string) {
    setVerification((v) => ({ ...v, issueDate: value }));
    if (vErrors.issueDate) setVErrors((e) => ({ ...e, issueDate: undefined }));
  }

  function handleDistrict(value: string) {
    setVerification((v) => ({ ...v, district: value }));
    if (vErrors.district) setVErrors((e) => ({ ...e, district: undefined }));
  }

  function handleVerificationNext() {
    const found = validateVerification(verification, personal.dob);
    setVErrors(found);
    if (Object.keys(found).length > 0) {
      focusFirstInvalid(Object.keys(found));
      return;
    }
    goTo(3);
  }

  /* ----- step 3 ----- */
  function handleContactChange(id: string, field: ContactField, value: string) {
    setContacts((list) => list.map((c) => (c.id === id ? { ...c, [field]: value } : c)));
    if (cErrors[id]?.[field]) {
      setCErrors((e) => ({ ...e, [id]: { ...e[id], [field]: undefined } }));
    }
  }

  function handleSetPrimary(id: string) {
    setContacts((list) => list.map((c) => ({ ...c, isPrimary: c.id === id })));
  }

  function handleAddContact() {
    const created = newContact(false);
    setContacts((list) => [...list, created]);
    setTimeout(() => document.getElementById(`contact-${created.id}-name`)?.focus(), 0);
  }

  function handleRemoveContact(id: string) {
    setContacts((list) => {
      const next = list.filter((c) => c.id !== id);
      // always keep exactly one primary contact
      if (next.length > 0 && !next.some((c) => c.isPrimary)) {
        next[0] = { ...next[0], isPrimary: true };
      }
      return next;
    });
    setCErrors((e) => {
      const rest = { ...e };
      delete rest[id];
      return rest;
    });
  }

  function handleContactsNext() {
    const found = validateContacts(contacts, personal.phone);
    setCErrors(found);

    const firstBad = contacts.find((c) => found[c.id]);
    if (firstBad) {
      const order: ContactField[] = ["name", "relationship", "phone"];
      const field = order.find((f) => found[firstBad.id][f]);
      if (field) document.getElementById(`contact-${firstBad.id}-${field}`)?.focus();
      return;
    }
    goTo(4);
  }

  /* ----- step 4 ----- */
  function handleSecurityChange(field: keyof SecurityInfo, value: string) {
    setSecurity((s) => ({ ...s, [field]: value }));
    if (sErrors[field]) setSErrors((e) => ({ ...e, [field]: undefined }));
    // typing a new password makes an old "do not match" message stale
    if (field === "password" && sErrors.confirmPassword) {
      setSErrors((e) => ({ ...e, confirmPassword: undefined }));
    }
  }

  function handleSecurityNext() {
    const found = validateSecurity(security);
    setSErrors(found);
    if (Object.keys(found).length > 0) {
      focusFirstInvalid(Object.keys(found));
      return;
    }
    goTo(5);
  }

  /* ----- step 5 ----- */
  function handleAccept(value: boolean) {
    setAccepted(value);
    if (value) setTermsError(false);
  }

  async function handleSubmit() {
    if (!accepted) {
      setTermsError(true);
      document.getElementById("review-terms")?.focus();
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    try {
      // TODO: replace with the real API call. Send files with FormData (multipart):
      // const body = new FormData();
      // body.append("fullName", personal.fullName);
      // ...add the rest of the fields...
      // body.append("citizenshipFront", verification.front!.file);
      // body.append("citizenshipBack", verification.back!.file);
      // body.append("contacts", JSON.stringify(contacts));
      // body.append("password", security.password);
      // const res = await fetch("/api/auth/register/citizen", { method: "POST", body });
      // if (!res.ok) throw new Error();
      await new Promise((r) => setTimeout(r, 1200));

      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch {
        /* ignore */
      }
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setSubmitError("We could not submit your registration. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return <SubmittedScreen name={personal.fullName} phone={personal.phone} />;
  }

  return (
    <div
      ref={topRef}
      className="mx-auto grid w-full max-w-6xl scroll-mt-4 gap-6 px-4 py-6 sm:px-6 sm:py-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:items-start lg:gap-8 lg:px-8"
    >
      <div className="lg:sticky lg:top-6">
        <Stepper steps={STEPS} current={step} />
      </div>

      <div className="min-w-0">
        {step === 1 && (
          <PersonalInfoStep
            values={personal}
            errors={errors}
            draftSaved={draftSaved}
            onChange={handleChange}
            onSaveDraft={handleSaveDraft}
            onNext={handlePersonalNext}
          />
        )}

        {step === 2 && (
          <VerificationStep
            values={verification}
            errors={vErrors}
            onFile={handleFile}
            onIssueDate={handleIssueDate}
            onDistrict={handleDistrict}
            onBack={() => goTo(1)}
            onNext={handleVerificationNext}
          />
        )}

        {step === 3 && (
          <ContactsStep
            contacts={contacts}
            errors={cErrors}
            onChange={handleContactChange}
            onSetPrimary={handleSetPrimary}
            onAdd={handleAddContact}
            onRemove={handleRemoveContact}
            onBack={() => goTo(2)}
            onNext={handleContactsNext}
          />
        )}

        {step === 4 && (
          <SecurityStep
            values={security}
            errors={sErrors}
            onChange={handleSecurityChange}
            onBack={() => goTo(3)}
            onNext={handleSecurityNext}
          />
        )}

        {step === 5 && (
          <ReviewStep
            personal={personal}
            verification={verification}
            contacts={contacts}
            security={security}
            accepted={accepted}
            termsError={termsError}
            submitting={submitting}
            submitError={submitError}
            onAccept={handleAccept}
            onEdit={goTo}
            onBack={() => goTo(4)}
            onSubmit={handleSubmit}
          />
        )}
      </div>
    </div>
  );
}

export default function CitizenRegistration() {
  const isClient = useIsClient();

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

          <div className="flex items-center gap-3 sm:gap-5">
            <span className="hidden text-xs font-medium text-slate-500 sm:block">
              Citizen Registration Portal
            </span>
            <Link
              href="/support"
              className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium text-slate-600 transition hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f1c3a]"
            >
              <CircleHelp className="h-4 w-4" aria-hidden="true" />
              Help
            </Link>
          </div>
        </div>
      </header>

      {isClient ? <Wizard /> : <div className="min-h-[60vh]" aria-hidden="true" />}
    </div>
  );
}