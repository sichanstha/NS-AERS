import Image from "next/image";
import Link from "next/link";
import {
  BedDouble,
  Building2,
  Check,
  ClipboardCheck,
  FileText,
  Save,
  Siren,
  Users,
  type LucideIcon,
} from "lucide-react";

const logo = "/assets/Navbar/Landing1.png";

// one icon per step, same order as STEPS
const STEP_ICONS: LucideIcon[] = [
  Building2, // Hospital Info
  BedDouble, // Department & Beds
  Siren, // Emergency Services
  Users, // Staffing
  FileText, // Documents
  ClipboardCheck, // Review
];

type Props = {
  steps: readonly string[];
  current: number; // 1-based
  draftSaved: boolean;
  onGo: (step: number) => void;
  onSaveDraft: () => void;
};

export default function HospitalSidebar({ steps, current, draftSaved, onGo, onSaveDraft }: Props) {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-200 bg-white lg:flex">
      {/* brand */}
      <div className="border-b border-slate-200 px-6 py-5">
        <Link href="/" className="inline-block">
          <Image
            src={logo}
            alt="NS-AERS - Nepal Smart Accident & Emergency Response System"
            width={140}
            height={44}
            className="h-10 w-auto transition-transform duration-300 hover:scale-105"
          />
        </Link>
        <p className="mt-2 text-xs font-medium text-slate-500">Hospital Onboarding</p>
      </div>

      {/* steps */}
      <nav aria-label="Registration steps" className="flex-1 overflow-y-auto px-4 py-5">
        <ol className="space-y-1">
          {steps.map((label, i) => {
            const n = i + 1;
            const done = n < current;
            const active = n === current;
            const Icon = STEP_ICONS[i];

            const row = (
              <>
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors motion-reduce:transition-none ${
                    done
                      ? "bg-[#1d3fae] text-white"
                      : active
                        ? "bg-[#1d3fae] text-white ring-4 ring-blue-100"
                        : "border border-slate-300 bg-white text-slate-400"
                  }`}
                  aria-hidden="true"
                >
                  {done ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                </span>
                <span className="text-left">{label}</span>
              </>
            );

            const base = "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm";

            return (
              <li key={label} aria-current={active ? "step" : undefined}>
                {done ? (
                  <button
                    type="button"
                    onClick={() => onGo(n)}
                    className={`${base} font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d3fae]`}
                  >
                    {row}
                    <span className="sr-only">(completed, click to edit)</span>
                  </button>
                ) : (
                  <div
                    className={`${base} ${
                      active ? "bg-slate-50 font-semibold text-slate-900" : "font-medium text-slate-500"
                    }`}
                  >
                    {row}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      {/* save progress */}
      <div className="border-t border-slate-200 p-4">
        <button
          type="button"
          onClick={onSaveDraft}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/10"
        >
          <Save className="h-4 w-4" aria-hidden="true" />
          Save Progress
        </button>
        <p aria-live="polite" className="mt-2 min-h-4 text-center text-[11px] font-medium text-emerald-600">
          {draftSaved ? "Progress saved on this device." : ""}
        </p>
      </div>
    </aside>
  );
}