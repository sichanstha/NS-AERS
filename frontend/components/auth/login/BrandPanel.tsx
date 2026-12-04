import Link from "next/link";

const logo = "/assets/Navbar/Landing1.png";
import DispatchPreview from "./DispatchPreview";
import { Shield, ShieldCheck } from "lucide-react";

export default function BrandPanel() {
  return (
    <aside className="relative hidden overflow-hidden bg-gradient-to-br from-[#0a1a3a] via-[#0c2147] to-[#0f2b57] text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:gap-6 lg:p-10 xl:p-14">
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl"
        aria-hidden="true"
      />

      {/* top: logo */}
      <header className="relative flex shrink-0 items-center gap-3">
        <Link href="/" className="shrink-0 rounded-lg bg-white p-2 shadow-sm">
          <img
            src={logo}
            alt="NS-AERS - Nepal Smart Accident & Emergency Response System"
            className="h-8 w-auto cursor-pointer transition-all duration-300 ease-in-out hover:scale-105 sm:h-9 xl:h-10"
          />
        </Link>
        <div className="leading-tight">
          <p className="font-serif text-lg font-semibold">NS-AERS</p>
          <p className="text-xs text-slate-400">Nepal Command Center</p>
        </div>
      </header>

      {/* text */}
      <div className="relative max-w-md shrink-0 space-y-3">
        <h1 className="font-serif text-3xl font-bold leading-tight xl:text-4xl">
          Mission Control
          <br />
          Ready for Dispatch
        </h1>
        <p className="text-sm leading-relaxed text-slate-300 xl:text-base">
          Secure access to the national emergency medical logistics network. Monitor fleet status,
          manage hospital routing, and execute life-saving dispatches.
        </p>
      </div>

      {/* image: fills leftover height */}
      <div className="relative min-h-0 flex-1">
        <DispatchPreview />
      </div>

      {/* footer */}
      <footer className="relative flex shrink-0 items-center justify-between text-xs text-slate-400">
        <p>© {new Date().getFullYear()} NS-AERS Nepal. Emergency Response Optimized.</p>
        <div className="flex items-center gap-2 text-slate-500">
  <Shield className="h-4 w-4" aria-hidden="true" />
  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
</div>
      </footer>
    </aside>
  );
}