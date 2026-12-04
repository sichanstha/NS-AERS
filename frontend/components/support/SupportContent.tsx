import { ChevronDown, Clock, Mail, Phone, TriangleAlert, type LucideIcon } from "lucide-react";
import SupportForm from "./SupportForm";

// TODO: replace with your real contact details
const SUPPORT_EMAIL = "support@ns-aers.gov.np";
const SUPPORT_PHONE = "+977-1-0000000";

const CONTACTS: { icon: LucideIcon; label: string; value: string; href: string }[] = [
  { icon: Mail, label: "Email", value: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}` },
  { icon: Phone, label: "Phone", value: SUPPORT_PHONE, href: `tel:${SUPPORT_PHONE.replace(/[^+\d]/g, "")}` },
];

const FAQS = [
  {
    q: "How do I request an ambulance?",
    a: "Tap Emergency Assistance, share your location, choose the type of emergency, verify your phone number and slide to confirm. You do not need an account.",
  },
  {
    q: "Why do I need to verify my phone number?",
    a: "A short SMS code confirms the number is real, so dispatchers can reach you and false reports are kept out of the system.",
  },
  {
    q: "How long does account approval take?",
    a: "After you submit your registration, our team reviews your documents. You will get an SMS when your account is cleared.",
  },
  {
    q: "I forgot my password. What now?",
    a: "Use Forgot Password on the login page. We send a 6-digit code to your email or phone so you can set a new password.",
  },
  {
    q: "I entered the wrong details in my registration.",
    a: "Contact support with your registered phone number and the correction you need. We will help you update it.",
  },
];

export default function SupportContent() {
  return (
    <main className="bg-slate-50">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#1d3fae]">Support</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            How can we help?
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Questions about your account, registration or the platform? Send us a message and we
            will reply as soon as we can.
          </p>
        </div>

        {/* emergency notice */}
        <div className="mt-8 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
          <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-red-900">
            <span className="font-semibold">In an emergency, do not use this form.</span> Call{" "}
            <a href="tel:102" className="font-bold underline underline-offset-4">
              102
            </a>{" "}
            or use{" "}
            <a href="/emergency" className="font-bold underline underline-offset-4">
              Emergency Assistance
            </a>{" "}
            right away.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-14">
          {/* left: contact details */}
          <div className="space-y-4">
            {CONTACTS.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-slate-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/10"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-slate-100 text-[#0f1c3a]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {label}
                  </span>
                  <span className="block truncate text-sm font-semibold text-slate-900">{value}</span>
                </span>
              </a>
            ))}

            <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-slate-100 text-[#0f1c3a]">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Support hours
                </span>
                <span className="block text-sm font-semibold text-slate-900">
                  Sun to Fri, 9:00 AM to 5:00 PM
                </span>
              </span>
            </div>
          </div>

          {/* right: form */}
          <SupportForm />
        </div>

        {/* FAQ */}
        <section className="mt-16" aria-labelledby="faq-title">
          <h2 id="faq-title" className="text-xl font-bold text-slate-900 sm:text-2xl">
            Frequently asked questions
          </h2>

          <div className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm">
            {FAQS.map(({ q, a }) => (
              <details key={q} className="group px-5 py-4 sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f1c3a] [&::-webkit-details-marker]:hidden">
                  {q}
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}