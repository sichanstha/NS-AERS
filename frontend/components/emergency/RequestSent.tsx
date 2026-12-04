import Link from "next/link";
import { Check, CheckCircle2, Phone } from "lucide-react";
import { maskPhone } from "./emergency-data";

type Props = {
  requestId: string;
  phone: string;
};

const TIMELINE = [
  { title: "Request received", text: "Your SOS reached the dispatch center.", state: "done" },
  { title: "Dispatcher reviewing", text: "Finding the nearest available ambulance.", state: "current" },
  { title: "Ambulance assigned", text: "You will get an SMS with the crew details.", state: "next" },
] as const;

export default function RequestSent({ requestId, phone }: Props) {
  return (
    <section
      className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm sm:p-8"
      role="status"
    >
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600">
        <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
      </span>

      <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Help is on the way
      </h1>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
        Keep your phone nearby. A dispatcher may call{" "}
        <span className="font-semibold text-slate-900">+977 {maskPhone(phone)}</span>.
      </p>

      <div className="mx-auto mt-5 inline-block rounded-xl border border-slate-200 bg-slate-50 px-5 py-3">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          Request ID
        </p>
        <p className="mt-0.5 font-mono text-lg font-bold tracking-wider text-slate-900">
          {requestId}
        </p>
      </div>

      <ol className="mx-auto mt-7 max-w-sm space-y-0 text-left">
        {TIMELINE.map((item, i) => (
          <li key={item.title} className="relative flex gap-3 pb-6 last:pb-0">
            {i < TIMELINE.length - 1 && (
              <span
                aria-hidden="true"
                className={`absolute left-[13px] top-7 h-[calc(100%-1.75rem)] w-0.5 ${
                  item.state === "done" ? "bg-emerald-400" : "bg-slate-200"
                }`}
              />
            )}
            <span
              className={`relative z-10 grid h-7 w-7 shrink-0 place-items-center rounded-full ${
                item.state === "done"
                  ? "bg-emerald-500 text-white"
                  : item.state === "current"
                    ? "bg-blue-100 ring-4 ring-blue-50"
                    : "border-2 border-slate-300 bg-white"
              }`}
              aria-hidden="true"
            >
              {item.state === "done" && <Check className="h-4 w-4" />}
              {item.state === "current" && (
                <span className="h-2.5 w-2.5 rounded-full bg-[#1d3fae] motion-safe:animate-pulse" />
              )}
            </span>
            <div>
              <p
                className={`text-sm font-semibold ${
                  item.state === "next" ? "text-slate-500" : "text-slate-900"
                }`}
              >
                {item.title}
              </p>
              <p className="text-xs text-slate-500">{item.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <a
          href="tel:102"
          className="flex h-12 items-center justify-center gap-2 rounded-lg bg-red-600 px-6 text-sm font-semibold text-white shadow-lg shadow-red-600/20 transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-600/30"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call 102 now
        </a>
        <Link
          href="/"
          className="flex h-12 items-center justify-center rounded-lg border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/10"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}