import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

export type FooterLink = {
  name: string;
  href: string;
};

export const SUPPORT_EMAIL = "support@ns-aers.gov.np";

export const companyLinks: FooterLink[] = [
  { name: "About NS-AERS", href: "/about" },
  { name: "Our Mission", href: "/mission" },
  { name: "Partners", href: "/partners" },
  { name: "Careers", href: "/careers" },
];

export const platformLinks: FooterLink[] = [
  { name: "Emergency Response", href: "/emergency" },
  { name: "Hospital Network", href: "/hospitals" },
  { name: "Dispatch Dashboard", href: "/dashboard" },
  { name: "Community Alerts", href: "/alerts" },
];

export const legalLinks: FooterLink[] = [
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Terms of Service", href: "/terms" },
  { name: "Accessibility", href: "/accessibility" },
  { name: "Contact", href: "/contact" },
];

function Column({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <nav aria-label={title}>
      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</h3>
      <ul className="mt-4 space-y-3">
        {links.map((l) => (
          <li key={l.name}>
            <Link
              href={l.href}
              className="text-sm text-slate-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              {l.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#0b1220] text-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr] lg:gap-8">
          {/* brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="max-w-xs text-sm leading-relaxed text-slate-400">
              Nepal&apos;s Integrated Emergency Response System. Connecting citizens, first
              responders, and healthcare facilities to save lives.
            </p>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              aria-label="Email NS-AERS support"
              className="mt-5 inline-grid h-9 w-9 place-items-center rounded-full border border-slate-700 text-slate-400 transition hover:border-slate-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <Column title="Company" links={companyLinks} />
          <Column title="Platform" links={platformLinks} />
          <Column title="Legal" links={legalLinks} />

          {/* emergency card */}
          <div className="rounded-xl border border-red-900/60 bg-red-950/30 p-5 sm:col-span-2 lg:col-span-1">
            <p className="text-sm font-semibold text-red-500">In an emergency</p>
            <a
              href="tel:102"
              className="mt-1 block text-2xl font-bold text-red-500 transition-colors hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
            >
              Call 102
            </a>
            <Link
              href="/emergency"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-red-400 transition-colors hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
            >
              Request an Ambulance
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-10 flex flex-col gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NS-AERS Nepal. All rights reserved.</p>
          <p className="flex items-center gap-2">
            System Status:
            <span className="flex items-center gap-1.5 font-medium text-emerald-500">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              Operational
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}