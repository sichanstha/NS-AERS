import { ArrowLeft, Hourglass } from "lucide-react";
import logo from "@/public/assets/Navbar/Landing1.png";

type Props = {
  title: string;
};

export default function ComingSoon({ title }: Props) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
          <a href="/" className="shrink-0">
            <img
              src={logo.src}
              alt="NS-AERS - Nepal Smart Accident & Emergency Response System"
              className="h-8 w-auto cursor-pointer transition-all duration-300 ease-in-out hover:scale-105 sm:h-9 xl:h-10"
            />
          </a>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-amber-50 text-amber-600">
            <Hourglass className="h-6 w-6" aria-hidden="true" />
          </span>
          <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            This registration form is coming soon. Please check back shortly, or contact support
            if you need help signing up now.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href="/auth/register"
              className="flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/10"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Choose another role
            </a>
            <a
              href="/support"
              className="flex h-11 items-center justify-center rounded-lg bg-[#0f1c3a] px-5 text-sm font-semibold text-white transition hover:bg-[#16295a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/30"
            >
              Contact support
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}