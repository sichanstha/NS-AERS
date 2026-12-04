"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import AmbulanceStepper from "./AmbulanceStepper";
import AmbulanceSubmitted from "./AmbulanceSubmitted";
import DocumentsStep from "./DocumentsStep";
import DriverStep from "./Driverstep";
import EquipmentStep from "./EquipmentStep";
import ProviderStep from "./ProviderStep";
import ReviewStep from "./ReviewStep";
import VehicleStep from "./VehicleStep";

import {
  STEPS,
  emptyDriver,
  emptyEquipment,
  emptyProvider,
  emptyVehicle,
  checkDocFile,
  emptyDocuments,
  validateDocuments,
  validateDriver,
  validateEquipment,
  validateProvider,
  validateVehicle,
  type DocId,
  type DocumentErrors,
  type DocumentsInfo,
  type DriverErrors,
  type DriverField,
  type DriverInfo,
  type EquipmentErrors,
  type EquipmentInfo,
  type ProviderErrors,
  type ProviderInfo,
  type VehicleErrors,
  type VehicleInfo,
  type VehicleTextField,
  type VehicleToggleField,
} from "./ambulance-data";

const logo = "/assets/Navbar/Landing1.png";
const DRAFT_KEY = "ambulance_registration_draft";
const EQUIPMENT_DRAFT_KEY = "ambulance_equipment_draft";

const subscribe = () => () => {};

const useIsClient = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

function loadDraft(): ProviderInfo {
  if (typeof window === "undefined") return emptyProvider;

  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    return raw ? { ...emptyProvider, ...JSON.parse(raw) } : emptyProvider;
  } catch {
    return emptyProvider;
  }
}

function loadEquipmentDraft(): EquipmentInfo {
  if (typeof window === "undefined") return emptyEquipment;

  try {
    const raw = window.localStorage.getItem(EQUIPMENT_DRAFT_KEY);
    return raw ? { ...emptyEquipment, ...JSON.parse(raw) } : emptyEquipment;
  } catch {
    return emptyEquipment;
  }
}

function focusFirstInvalid(keys: string[]) {
  if (keys.length === 0) return;

  document.querySelector<HTMLElement>(`[id$="-${keys[0]}"]`)?.focus();
}

function Wizard() {
  const [step, setStep] = useState(1);
  const topRef = useRef<HTMLDivElement>(null);

  // step 1
  const [provider, setProvider] = useState<ProviderInfo>(() => loadDraft());
  const [pErrors, setPErrors] = useState<ProviderErrors>({});
  const [draftSaved, setDraftSaved] = useState(false);

  // step 2
  const [vehicle, setVehicle] = useState<VehicleInfo>(emptyVehicle);
  const [vErrors, setVErrors] = useState<VehicleErrors>({});

  // step 3
  const [driver, setDriver] = useState<DriverInfo>(emptyDriver);
  const [dErrors, setDErrors] = useState<DriverErrors>({});

  // step 4
  const [equipment, setEquipment] = useState<EquipmentInfo>(() => loadEquipmentDraft());
  const [eErrors, setEErrors] = useState<EquipmentErrors>({});
  const [eDraftSaved, setEDraftSaved] = useState(false);

  // step 5
  const [docs, setDocs] = useState<DocumentsInfo>(emptyDocuments);
  const [docErrors, setDocErrors] = useState<DocumentErrors>({});
  const [docDraftSaved, setDocDraftSaved] = useState(false);

  // step 6
  const [accepted, setAccepted] = useState(false);
  const [termsError, setTermsError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function goTo(n: number) {
    setStep(n);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ----- step 1 ----- */
  function handleProviderChange(field: keyof ProviderInfo, value: string) {
    setProvider((p) => ({ ...p, [field]: value }));

    if (pErrors[field]) {
      setPErrors((e) => ({ ...e, [field]: undefined }));
    }

    if (draftSaved) {
      setDraftSaved(false);
    }
  }

  function handleSaveDraft() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(provider));
      setDraftSaved(true);
      setTimeout(() => setDraftSaved(false), 3000);
    } catch {
      /* storage blocked: ignore */
    }
  }

  function handleProviderNext() {
    const found = validateProvider(provider);
    setPErrors(found);

    if (Object.keys(found).length > 0) {
      focusFirstInvalid(Object.keys(found));
      return;
    }

    goTo(2);
  }

  /* ----- step 2 ----- */
  function handleVehicleText(field: VehicleTextField, value: string) {
    setVehicle((v) => ({ ...v, [field]: value }) as VehicleInfo);

    if (vErrors[field]) {
      setVErrors((e) => ({ ...e, [field]: undefined }));
    }
  }

  function handleVehicleToggle(field: VehicleToggleField, value: boolean) {
    setVehicle((v) => ({ ...v, [field]: value }));
  }

  function handleVehicleNext() {
    const found = validateVehicle(vehicle);
    setVErrors(found);

    if (Object.keys(found).length > 0) {
      focusFirstInvalid(Object.keys(found));
      return;
    }

    goTo(3);
  }

  /* ----- step 3 ----- */
  function handleDriverChange(field: DriverField, value: string) {
    setDriver((d) => ({ ...d, [field]: value }));

    if (dErrors[field]) {
      setDErrors((e) => ({ ...e, [field]: undefined }));
    }
  }

  function handleDriverNext() {
    const found = validateDriver(driver);
    setDErrors(found);

    if (Object.keys(found).length > 0) {
      focusFirstInvalid(Object.keys(found));
      return;
    }

    goTo(4);
  }

  /* ----- step 4 ----- */
  function handleToggleItem(itemId: string) {
    setEquipment((q) => ({
      ...q,
      items: q.items.includes(itemId)
        ? q.items.filter((i) => i !== itemId)
        : [...q.items, itemId],
    }));

    if (eErrors.items) {
      setEErrors((e) => ({ ...e, items: undefined }));
    }

    if (eDraftSaved) {
      setEDraftSaved(false);
    }
  }

  function handleKits(value: string) {
    setEquipment((q) => ({ ...q, kits: value }));

    if (eErrors.kits) {
      setEErrors((e) => ({ ...e, kits: undefined }));
    }

    if (eDraftSaved) {
      setEDraftSaved(false);
    }
  }

  function handleEquipmentDraft() {
    try {
      localStorage.setItem(EQUIPMENT_DRAFT_KEY, JSON.stringify(equipment));
      setEDraftSaved(true);
      setTimeout(() => setEDraftSaved(false), 3000);
    } catch {
      /* storage blocked: ignore */
    }
  }

  function handleEquipmentNext() {
    const found = validateEquipment(equipment);
    setEErrors(found);

    if (Object.keys(found).length > 0) {
      focusFirstInvalid(Object.keys(found));
      return;
    }

    goTo(5);
  }

  /* ----- step 5 ----- */
  function handleDocSelect(docId: DocId, file: File) {
    const problem = checkDocFile(file);

    if (problem) {
      setDocErrors((e) => ({ ...e, [docId]: problem }));
      return;
    }

    setDocs((d) => ({ ...d, [docId]: file }));
    setDocErrors((e) => ({ ...e, [docId]: undefined }));

    if (docDraftSaved) {
      setDocDraftSaved(false);
    }
  }

  function handleDocRemove(docId: DocId) {
    setDocs((d) => ({ ...d, [docId]: null }));
    setDocErrors((e) => ({ ...e, [docId]: undefined }));

    if (docDraftSaved) {
      setDocDraftSaved(false);
    }
  }

  function handleDocsDraft() {
    setDocDraftSaved(true);
    setTimeout(() => setDocDraftSaved(false), 3000);
  }

  function handleDocsNext() {
    const found = validateDocuments(docs);
    setDocErrors(found);

    if (Object.keys(found).length > 0) {
      focusFirstInvalid(Object.keys(found));
      return;
    }

    goTo(6);
  }

  /* ----- step 6 ----- */
  function handleAccept(value: boolean) {
    setAccepted(value);

    if (value) {
      setTermsError(false);
    }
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
      // body.append("provider", JSON.stringify(provider));
      // body.append("vehicle", JSON.stringify(vehicle));
      // body.append("driver", JSON.stringify(driver));
      // body.append("equipment", JSON.stringify(equipment));
      // Object.entries(docs).forEach(([key, file]) => file && body.append(key, file));
      // const res = await fetch("/api/auth/register/ambulance", { method: "POST", body });
      // if (!res.ok) throw new Error();
      await new Promise((r) => setTimeout(r, 1200));

      try {
        localStorage.removeItem(DRAFT_KEY);
        localStorage.removeItem(EQUIPMENT_DRAFT_KEY);
      } catch {
        /* ignore */
      }

      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setSubmitError("We could not submit your application. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <AmbulanceSubmitted
        orgName={provider.orgName}
        email={provider.email}
        phone={provider.phone}
      />
    );
  }

  return (
    <div
      ref={topRef}
      className="mx-auto grid w-full max-w-6xl scroll-mt-4 gap-6 px-4 py-6 sm:px-6 sm:py-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:items-start lg:gap-8 lg:px-8"
    >
      <div className="lg:sticky lg:top-6">
        <AmbulanceStepper steps={STEPS} current={step} onGo={goTo} />
      </div>

      <div className="min-w-0">
        {step === 1 && (
          <ProviderStep
            values={provider}
            errors={pErrors}
            draftSaved={draftSaved}
            onChange={handleProviderChange}
            onSaveDraft={handleSaveDraft}
            onNext={handleProviderNext}
          />
        )}

        {step === 2 && (
          <VehicleStep
            values={vehicle}
            errors={vErrors}
            onText={handleVehicleText}
            onToggle={handleVehicleToggle}
            onBack={() => goTo(1)}
            onNext={handleVehicleNext}
          />
        )}

        {step === 3 && (
          <DriverStep
            values={driver}
            errors={dErrors}
            onChange={handleDriverChange}
            onBack={() => goTo(2)}
            onNext={handleDriverNext}
          />
        )}

        {step === 4 && (
          <EquipmentStep
            values={equipment}
            errors={eErrors}
            draftSaved={eDraftSaved}
            onToggleItem={handleToggleItem}
            onKits={handleKits}
            onSaveDraft={handleEquipmentDraft}
            onBack={() => goTo(3)}
            onNext={handleEquipmentNext}
          />
        )}

        {step === 5 && (
          <DocumentsStep
            values={docs}
            errors={docErrors}
            draftSaved={docDraftSaved}
            onSelect={handleDocSelect}
            onRemove={handleDocRemove}
            onSaveDraft={handleDocsDraft}
            onBack={() => goTo(4)}
            onNext={handleDocsNext}
          />
        )}

        {step === 6 && (
          <ReviewStep
            provider={provider}
            vehicle={vehicle}
            driver={driver}
            equipment={equipment}
            docs={docs}
            accepted={accepted}
            termsError={termsError}
            submitting={submitting}
            submitError={submitError}
            onAccept={handleAccept}
            onEdit={goTo}
            onBack={() => goTo(5)}
            onSubmit={handleSubmit}
          />
        )}
      </div>
    </div>
  );
}

export default function AmbulanceRegistration() {
  const isClient = useIsClient();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0">
            <Image
              src={logo}
              alt="NS-AERS - Nepal Smart Accident & Emergency Response System"
              width={120}
              height={40}
              className="h-8 w-auto cursor-pointer transition-all duration-300 ease-in-out hover:scale-105 sm:h-9 xl:h-10"
            />
          </Link>

          <span className="text-xs font-medium text-slate-500 sm:text-sm">
            Ambulance Registration
          </span>
        </div>
      </header>

      {isClient ? <Wizard /> : <div className="min-h-[60vh]" aria-hidden="true" />}
    </div>
  );
}