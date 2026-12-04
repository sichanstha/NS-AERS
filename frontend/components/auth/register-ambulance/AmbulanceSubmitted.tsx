import Link from "next/link";
import { ArrowRight, CheckCircle2, FileSearch, PhoneCall, Siren } from "lucide-react";

type Props = {
  orgName: string;
  email: string;
  phone: string;
};

const NEXT_STEPS = [
  {
    icon: FileSearch,
    title: "Document review",
    text: "Our team checks your vehicle, driver and operator documents.",
  },
  {
    icon: PhoneCall,
    title: "Verification call",
    text: "We may call your contact number to confirm a few details.",
  },
  {
    icon: Siren,
    title: "Go live",
    text: "Once approved, your ambulance can receive dispatch requests.",
  },
];

export default function AmbulanceSubmitted({ orgName, email, phone }: Props) {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-10 sm:px-6 sm:py-16" role="status">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-10">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </span>

        <h1 className="mt-6 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Application submitted
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
          Thank you. <span className="font-semibold text-slate-900">{orgName}</span> is now under
          review. We will update you at{" "}
          <span className="break-all font-semibold text-slate-900">{email}</span> and on{" "}
          <span className="font-semibold text-slate-900">+977 {phone}</span>.
        </p>

        <ol className="mt-8 grid gap-3 text-left sm:grid-cols-3">
          {NEXT_STEPS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                <Icon className="h-4 w-4 text-[#1d3fae]" aria-hidden="true" />
                Step {i + 1}
              </span>
              <p className="mt-2 text-sm font-semibold text-slate-900">{title}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="flex h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/10"
          >
            Back to Home
          </Link>
          <Link
            href="/auth/login"
            className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0f1c3a] px-5 text-sm font-semibold text-white shadow-lg shadow-[#0f1c3a]/20 transition hover:bg-[#16295a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/30"
          >
            Go to Login
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}