"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CircleHelp, Save } from "lucide-react";

import DepartmentsStep from "./DepartmentsStep";
import DocumentsStep from "./DocumentsStep";
import EmergencyStep from "./EmergencyStep";
import HospitalInfoStep from "./HospitalInfoStep";
import HospitalSidebar from "./HospitalSidebar";
import HospitalSubmitted from "./HospitalSubmitted";
import ReviewStep from "./ReviewStep";
import StaffingStep from "./StaffingStep";

import {
  STEPS,
  addCustomDepartment,
  emptyDepartments,
  emptyHospitalInfo,
  emptyEmergency,
  emptyStaffing,
  emptyHospitalDocs,
  noDepartmentErrors,
  hasDepartmentErrors,
  toggleDepartment,
  setDepartmentField,
  selectAllStandard,
  removeDepartment,
  validateHospitalInfo,
  validateDepartments,
  validateEmergency,
  validateStaffing,
  validateHospitalDocs,
  checkHospitalDoc,
  type HospitalInfo,
  type HospitalInfoErrors,
  type DepartmentsInfo,
  type DepartmentsErrors,
  type DeptField,
  type EmergencyInfo,
  type EmergencyErrors,
  type TraumaLevelId,
  type StaffingInfo,
  type StaffingErrors,
  type StaffingField,
  type HospitalDocs,
  type HospitalDocId,
  type HospitalDocErrors,
} from "./hospital-data";

const logo = "/assets/Navbar/Landing1.png";
const DRAFT_KEY = "hospital_registration_draft";

// Browser hydration check
const subscribe = () => () => {};

const useIsClient = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

// Draft structure
type Draft = {
  info: HospitalInfo;
  dept: DepartmentsInfo;
  emergency: EmergencyInfo;
  staffing: StaffingInfo;
};

// Load saved draft
function loadDraft(): Draft {
  const fallback: Draft = {
    info: emptyHospitalInfo,
    dept: emptyDepartments(),
    emergency: emptyEmergency,
    staffing: emptyStaffing,
  };

  try {
    const raw = localStorage.getItem(DRAFT_KEY);

    if (!raw) return fallback;

    const parsed = JSON.parse(raw);

    // Support older drafts
    const info = parsed.info ?? parsed;

    const dept =
      parsed.dept && Array.isArray(parsed.dept.departments)
        ? parsed.dept
        : fallback.dept;

    return {
      info: { ...emptyHospitalInfo, ...info },
      dept,
      emergency: {
        ...emptyEmergency,
        ...(parsed.emergency ?? {}),
      },
      staffing: {
        ...emptyStaffing,
        ...(parsed.staffing ?? {}),
      },
    };
  } catch {
    return fallback;
  }
}

// Focus first invalid field
function focusFirstInvalid(keys: string[]) {
  if (keys.length === 0) return;

  document.querySelector<HTMLElement>(`[id$="-${keys[0]}"]`)?.focus();
}

function Wizard() {
  const router = useRouter();
  const topRef = useRef<HTMLDivElement>(null);

  const [initial] = useState<Draft>(loadDraft);

  const [step, setStep] = useState(1);
  const [draftSaved, setDraftSaved] = useState(false);

  // STEP 1: Hospital information
  const [info, setInfo] = useState<HospitalInfo>(initial.info);
  const [errors, setErrors] = useState<HospitalInfoErrors>({});

  // STEP 2: Departments
  const [dept, setDept] = useState<DepartmentsInfo>(initial.dept);
  const [dErrors, setDErrors] = useState<DepartmentsErrors>(noDepartmentErrors);

  // STEP 3: Emergency facilities
  const [emergency, setEmergency] = useState<EmergencyInfo>(initial.emergency);
  const [emErrors, setEmErrors] = useState<EmergencyErrors>({});

  // STEP 4: Staffing
  const [staffing, setStaffing] = useState<StaffingInfo>(initial.staffing);
  const [stErrors, setStErrors] = useState<StaffingErrors>({});

  // STEP 5: Documents
  // File objects stay in memory only.
  const [docs, setDocs] = useState<HospitalDocs>(emptyHospitalDocs);
  const [docErrors, setDocErrors] = useState<HospitalDocErrors>({});

  // STEP 6: Review and submit
  const [accepted, setAccepted] = useState(false);
  const [termsError, setTermsError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function goTo(n: number) {
    if (n < 1 || n > STEPS.length) return;

    setStep(n);

    topRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  // Save draft
  function handleSaveDraft() {
    try {
      localStorage.setItem(
        DRAFT_KEY,
        JSON.stringify({
          info,
          dept,
          emergency,
          staffing,
        }),
      );

      setDraftSaved(true);

      setTimeout(() => {
        setDraftSaved(false);
      }, 3000);
    } catch {
      // Ignore storage errors.
    }
  }

  /* ---------------- STEP 1 ---------------- */

  function handleChange(field: keyof HospitalInfo, value: string) {
    setInfo(
      (v) =>
        ({
          ...v,
          [field]: value,
        }) as HospitalInfo,
    );

    if (errors[field]) {
      setErrors((e) => ({
        ...e,
        [field]: undefined,
      }));
    }

    if (draftSaved) setDraftSaved(false);
  }

  function handleNext() {
    const found = validateHospitalInfo(info);

    setErrors(found);

    if (Object.keys(found).length > 0) {
      focusFirstInvalid(Object.keys(found));
      return;
    }

    goTo(2);
  }

  /* ---------------- STEP 2 ---------------- */

  function clearField(id: string, field: DeptField) {
    setDErrors((e) => {
      const rows = { ...e.rows };
      const row = rows[id];

      if (row) {
        const next = {
          ...row,
          [field]: undefined,
        };

        if (!next.name && !next.total && !next.available) {
          delete rows[id];
        } else {
          rows[id] = next;
        }
      }

      return {
        ...e,
        rows,
        summary: undefined,
      };
    });

    if (draftSaved) setDraftSaved(false);
  }

  function clearRow(id: string) {
    setDErrors((e) => {
      const rows = { ...e.rows };
      delete rows[id];

      return {
        ...e,
        rows,
        summary: undefined,
      };
    });

    if (draftSaved) setDraftSaved(false);
  }

  function handleToggleDept(id: string) {
    setDept((d) => toggleDepartment(d, id));
    clearRow(id);
  }

  function handleDeptField(id: string, field: DeptField, value: string) {
    setDept((d) => setDepartmentField(d, id, field, value));

    clearField(id, field);
  }

  function handleSelectAll() {
    setDept((d) => selectAllStandard(d));

    setDErrors((e) => ({
      ...e,
      rows: {},
      summary: undefined,
    }));

    if (draftSaved) setDraftSaved(false);
  }

  function handleAddDept() {
    const { next, id } = addCustomDepartment(dept);

    setDept(next);

    setDErrors((e) => ({
      ...e,
      summary: undefined,
    }));

    setTimeout(() => {
      document.getElementById(`dept-${id}-name`)?.focus();
    }, 0);
  }

  function handleRemoveDept(id: string) {
    setDept((d) => removeDepartment(d, id));
    clearRow(id);
  }

  function handleLiveSync(value: boolean) {
    setDept((d) => ({
      ...d,
      liveSync: value,
    }));

    setDErrors((e) => ({
      ...e,
      endpoint: undefined,
    }));

    if (draftSaved) setDraftSaved(false);
  }

  function handleEndpoint(value: string) {
    setDept((d) => ({
      ...d,
      endpoint: value,
    }));

    setDErrors((e) => ({
      ...e,
      endpoint: undefined,
    }));

    if (draftSaved) setDraftSaved(false);
  }

  function handleDeptNext() {
    const found = validateDepartments(dept, Number(info.beds) || 0);

    setDErrors(found);

    if (!hasDepartmentErrors(found)) {
      goTo(3);
      return;
    }

    setTimeout(() => {
      const firstRow = dept.departments.find((d) => found.rows[d.id]);

      if (firstRow) {
        const field = (["name", "total", "available"] as const).find(
          (k) => found.rows[firstRow.id][k],
        );

        if (field) {
          document.getElementById(`dept-${firstRow.id}-${field}`)?.focus();
        }

        return;
      }

      document
        .getElementById(found.summary ? "dept-summary" : "dept-endpoint")
        ?.focus();
    }, 0);
  }

  /* ---------------- STEP 3 ---------------- */

  function handleToggleFacility(id: string) {
    setEmergency((m) => ({
      ...m,
      facilities: m.facilities.includes(id)
        ? m.facilities.filter((f) => f !== id)
        : [...m.facilities, id],
    }));

    if (emErrors.facilities) {
      setEmErrors((e) => ({
        ...e,
        facilities: undefined,
      }));
    }

    if (draftSaved) setDraftSaved(false);
  }

  function handleLevel(id: TraumaLevelId) {
    setEmergency((m) => ({
      ...m,
      level: id,
    }));

    if (emErrors.level) {
      setEmErrors((e) => ({
        ...e,
        level: undefined,
      }));
    }

    if (draftSaved) setDraftSaved(false);
  }

  function handleBays(value: string) {
    setEmergency((m) => ({
      ...m,
      bays: value,
    }));

    if (emErrors.bays) {
      setEmErrors((e) => ({
        ...e,
        bays: undefined,
      }));
    }

    if (draftSaved) setDraftSaved(false);
  }

  function handleHelipad(value: boolean) {
    setEmergency((m) => ({
      ...m,
      helipad: value,
    }));

    if (draftSaved) setDraftSaved(false);
  }

  function handleEmergencyNext() {
    const found = validateEmergency(emergency);

    setEmErrors(found);

    if (Object.keys(found).length > 0) {
      focusFirstInvalid(Object.keys(found));
      return;
    }

    goTo(4);
  }

  /* ---------------- STEP 4 ---------------- */

  function handleStaffingChange(field: StaffingField, value: string) {
    setStaffing((v) => ({
      ...v,
      [field]: value,
    }));

    if (stErrors[field]) {
      setStErrors((e) => ({
        ...e,
        [field]: undefined,
      }));
    }

    if (draftSaved) setDraftSaved(false);
  }

  function handleStaffingNext() {
    const found = validateStaffing(staffing);

    setStErrors(found);

    if (Object.keys(found).length > 0) {
      focusFirstInvalid(Object.keys(found));
      return;
    }

    goTo(5);
  }

  /* ---------------- STEP 5 ---------------- */

  function handleDocSelect(id: HospitalDocId, file: File) {
    const problem = checkHospitalDoc(file);

    if (problem) {
      setDocErrors((e) => ({
        ...e,
        [id]: docs[id] ? `${problem} Your previous file was kept.` : problem,
      }));

      return;
    }

    setDocs((d) => ({
      ...d,
      [id]: file,
    }));

    setDocErrors((e) => ({
      ...e,
      [id]: undefined,
    }));
  }

  function handleDocRemove(id: HospitalDocId) {
    setDocs((d) => ({
      ...d,
      [id]: null,
    }));

    setDocErrors((e) => ({
      ...e,
      [id]: undefined,
    }));
  }

  function handleDocsNext() {
    const found = validateHospitalDocs(docs);

    setDocErrors(found);

    const first = Object.keys(found)[0] as HospitalDocId | undefined;

    if (first) {
      setTimeout(() => {
        document.getElementById(`hdoc-${first}`)?.focus();
      }, 0);

      return;
    }

    goTo(6);
  }

  /* ---------------- STEP 6 ---------------- */

  function handleAccept(value: boolean) {
    setAccepted(value);

    if (value) setTermsError(false);
  }

  async function handleSubmit() {
    if (!accepted) {
      setTermsError(true);
      document.getElementById("hreview-terms")?.focus();
      return;
    }

    setSubmitting(true);
    setSubmitError("");

    try {
      // TODO: replace with the real API call. Send files with FormData (multipart):
      // const body = new FormData();
      // body.append("info", JSON.stringify(info));
      // body.append("departments", JSON.stringify(dept));
      // body.append("emergency", JSON.stringify(emergency));
      // body.append("staffing", JSON.stringify(staffing));
      // Object.entries(docs).forEach(([key, file]) => file && body.append(key, file));
      // const res = await fetch("/api/auth/register/hospital", { method: "POST", body });
      // if (!res.ok) throw new Error();
      await new Promise((r) => setTimeout(r, 1200));

      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch {
        // Ignore storage errors.
      }

      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setSubmitError(
        "We could not submit your application. Check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return <HospitalSubmitted name={info.name} phone={info.contactPhone} />;
  }

  const percent = Math.round((step / STEPS.length) * 100);

  return (
    <div className="min-h-screen bg-slate-50 lg:pl-64">
      <HospitalSidebar
        steps={STEPS}
        current={step}
        draftSaved={draftSaved}
        onGo={goTo}
        onSaveDraft={handleSaveDraft}
      />

      {/* Top bar */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="flex h-14 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Link href="/" className="shrink-0 lg:hidden">
              <Image
                src={logo}
                alt="NS-AERS"
                width={120}
                height={40}
                className="h-8 w-auto"
              />
            </Link>

            <p className="hidden text-sm font-bold text-slate-900 lg:block">
              NS-AERS Portal
            </p>

            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#1d3fae]">
              Draft
            </span>
          </div>

          <Link
            href="/support"
            className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium text-slate-600 transition hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f1c3a]"
          >
            <CircleHelp className="h-4 w-4" aria-hidden="true" />
            Help
          </Link>
        </div>
      </header>

      {/* Mobile and tablet progress */}
      <div className="flex justify-center px-4 pt-4 sm:px-6 lg:hidden">
        <div className="w-full max-w-3xl rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between gap-3 text-sm">
            <p className="min-w-0 truncate font-semibold text-slate-900">
              {step}. {STEPS[step - 1]}
            </p>

            <p className="shrink-0 text-slate-500">
              Step {step} of {STEPS.length}
            </p>
          </div>

          <div
            className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={STEPS.length}
            aria-valuenow={step}
            aria-label="Registration progress"
          >
            <div
              className="h-full rounded-full bg-[#1d3fae] transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleSaveDraft}
              className="flex items-center gap-1.5 text-xs font-semibold text-[#1d3fae] transition hover:underline"
            >
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
              Save Progress
            </button>

            <span
              aria-live="polite"
              className="text-[11px] font-medium text-emerald-600"
            >
              {draftSaved ? "Saved on this device." : ""}
            </span>
          </div>
        </div>
      </div>

      {/* Main step content */}
      <main
        ref={topRef}
        className="flex scroll-mt-20 justify-center px-4 py-6 sm:px-6 sm:py-8 lg:py-12"
      >
        <div className="w-full max-w-3xl">
          {/* STEP 1 */}
          {step === 1 && (
            <HospitalInfoStep
              values={info}
              errors={errors}
              onChange={handleChange}
              onBack={() => router.push("/auth/register")}
              onNext={handleNext}
            />
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <DepartmentsStep
              values={dept}
              errors={dErrors}
              hospitalBeds={Number(info.beds) || 0}
              onToggle={handleToggleDept}
              onField={handleDeptField}
              onSelectAll={handleSelectAll}
              onAdd={handleAddDept}
              onRemove={handleRemoveDept}
              onLiveSync={handleLiveSync}
              onEndpoint={handleEndpoint}
              onBack={() => goTo(1)}
              onNext={handleDeptNext}
            />
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <EmergencyStep
              values={emergency}
              errors={emErrors}
              onToggleFacility={handleToggleFacility}
              onLevel={handleLevel}
              onBays={handleBays}
              onHelipad={handleHelipad}
              onBack={() => goTo(2)}
              onNext={handleEmergencyNext}
            />
          )}

          {/* STEP 4 */}
          {step === 4 && (
            <StaffingStep
              values={staffing}
              errors={stErrors}
              onChange={handleStaffingChange}
              onBack={() => goTo(3)}
              onNext={handleStaffingNext}
            />
          )}

          {/* STEP 5 */}
          {step === 5 && (
            <DocumentsStep
              values={docs}
              errors={docErrors}
              onSelect={handleDocSelect}
              onRemove={handleDocRemove}
              onBack={() => goTo(4)}
              onNext={handleDocsNext}
            />
          )}

          {/* STEP 6 */}
          {step === 6 && (
            <ReviewStep
              info={info}
              dept={dept}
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
      </main>
    </div>
  );
}

export default function HospitalRegistration() {
  const isClient = useIsClient();

  return isClient ? (
    <Wizard />
  ) : (
    <div className="min-h-screen bg-slate-50" aria-hidden="true" />
  );
}