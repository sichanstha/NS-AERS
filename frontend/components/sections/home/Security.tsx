import { Lock, Layers, ShieldCheck, Zap } from "lucide-react";

const trustPoints = [
  {
    icon: Lock,
    title: "End-to-End Encryption",
    description: "All patient data is encrypted at rest and in transit.",
  },
  {
    icon: Layers,
    title: "Redundant Architecture",
    description: "Multi-region failbacks ensure uninterrupted service.",
  },
  {
    icon: ShieldCheck,
    title: "Data Compliance",
    description: "Adheres to strict national healthcare privacy standards.",
  },
  {
    icon: Zap,
    title: "Low Latency",
    description: "Optimized data routing for millisecond updates.",
  },
];

const statusRows = [
  { label: "API Latency", value: "12ms", color: "text-emerald-400" },
  { label: "Active Connections", value: "14,208", color: "text-sky-400" },
  { label: "Encryption Standard", value: "AES-256", color: "text-slate-200" },
  { label: "Uptime (30d)", value: "99.998%", color: "text-emerald-400" },
];

const Security = () => {
  return (
    <section className="w-full bg-white px-4 sm:px-6 md:px-8 lg:px-10 xl:px-16 2xl:px-24 py-14 sm:py-18 lg:py-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="flex flex-col gap-6">
          <span className="text-xs font-semibold tracking-wider text-[#2563EB] font-poppins">
            ENTERPRISE-GRADE INFRASTRUCTURE
          </span>

          <h2 className="font-poppins text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 leading-tight">
            Built for Reliability. Designed for Security.
          </h2>

          <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-lg">
            Emergency systems cannot fail. NS-AERS is built on a highly
            resilient, cloud-native architecture ensuring 99.99% uptime,
            while maintaining strict compliance with healthcare data
            security standards.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 mt-2">
            {trustPoints.map((point) => {
              const Icon = point.icon;
              return (
                <div key={point.title} className="flex items-start gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-50 text-[#2563EB] shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-poppins text-sm font-semibold text-slate-900">
                      {point.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="w-full rounded-xl bg-[#0B1220] border border-slate-800 shadow-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              sys_status: optimal
            </span>
          </div>

          <div className="flex flex-col gap-4 p-5 sm:p-6 font-mono text-xs sm:text-sm">
            {statusRows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between border-b border-slate-800/60 pb-3 last:border-0 last:pb-0"
              >
                <span className="text-slate-400">{row.label}</span>
                <span className={`font-semibold ${row.color}`}>
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Security;