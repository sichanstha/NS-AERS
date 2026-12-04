import { Activity, Ambulance, Hospital, ShieldCheck, type LucideIcon } from "lucide-react";
import PartnerForm from "./PartnerForm";

const BENEFITS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Ambulance,
    title: "Faster, smarter dispatch",
    text: "Get matched with emergency requests based on real distance and availability.",
  },
  {
    icon: Hospital,
    title: "Live capacity sharing",
    text: "Share bed and service availability so patients reach the right ER first time.",
  },
  {
    icon: Activity,
    title: "Incoming patient alerts",
    text: "Receive vitals and ETA before the ambulance arrives, so your team is ready.",
  },
  {
    icon: ShieldCheck,
    title: "Verified network",
    text: "Every partner is reviewed, so citizens and crews can trust who they reach.",
  },
];

export default function PartnerContent() {
  return (
    <main className="bg-slate-50">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:gap-14 lg:px-8 lg:py-20">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#1d3fae]">Partnerships</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Partner with NS-AERS
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
            Join the network of hospitals and ambulance providers working together to cut emergency
            response times across Nepal. Tell us about your organization and our team will get in
            touch.
          </p>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {BENEFITS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-slate-100 text-[#0f1c3a]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="mt-3 text-sm font-bold text-slate-900">{title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{text}</p>
              </li>
            ))}
          </ul>
        </div>

        <PartnerForm />
      </div>
    </main>
  );
}