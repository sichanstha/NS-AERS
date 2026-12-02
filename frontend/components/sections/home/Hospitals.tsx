import Link from "next/link";
import {
  BedDouble,
  BadgeCheck,
  Stethoscope,
  Activity,
  Ambulance,
} from "lucide-react";

const hospitalFeatures = [
  {
    icon: BedDouble,
    iconBg: "bg-slate-100",
    iconColor: "text-slate-600",
    title: "Live Capacity Management",
    description:
      "Real-time bed availability and service tracking enabling dynamic triage balancing and automated diversion protocols when ERs reach critical capacity.",
  },
  {
    icon: BadgeCheck,
    iconBg: "bg-blue-50",
    iconColor: "text-[#2563EB]",
    title: "Patient Handover Protocol",
    description:
      "Digitized transfer of care documentation ensuring zero data loss between EMS and hospital staff, accelerating time-to-treatment upon arrival.",
  },
  {
    icon: Stethoscope,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    title: "Integrated Diagnostics",
    description:
      "Secure transmission of incident data and continuous telemetry directly to the ER dashboards.",
  },
];

const Hospitals = () => {
  return (
    <section
      id="hospitals"
      className="w-full bg-white scroll-mt-20 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-16 2xl:px-24 py-14 sm:py-18 lg:py-24"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="flex justify-center lg:justify-start">
          <div className="w-full max-w-sm rounded-2xl bg-white shadow-xl border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <span className="font-poppins text-sm font-semibold text-slate-900">
                Incoming Patient Alert
              </span>
              <span className="text-[10px] font-bold tracking-wider text-red-600 bg-red-50 px-2.5 py-1 rounded-full">
                CRITICAL
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-3 py-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex items-center justify-center w-7 h-7 rounded-md bg-blue-50 text-[#2563EB]">
                    <Activity className="w-4 h-4" />
                  </span>
                  <span className="text-sm font-medium text-slate-700">
                    Vitals: HR 120, BP 90/60
                  </span>
                </div>
                <span className="text-[11px] text-slate-400 whitespace-nowrap">
                  Updated 1m ago
                </span>
              </div>

              <div className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-3 py-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex items-center justify-center w-7 h-7 rounded-md bg-red-50 text-red-600">
                    <Ambulance className="w-4 h-4" />
                  </span>
                  <span className="text-sm font-medium text-slate-700">
                    AMB-024 (ALS)
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-[#2563EB] whitespace-nowrap">
                  ETA: 4 mins
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <span className="text-xs font-semibold tracking-wider text-[#2563EB] font-poppins">
            FOR HEALTHCARE FACILITIES
          </span>

          <h2 className="font-poppins text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 leading-tight">
            Streamlining emergency admissions and resource management.
          </h2>

          <div className="flex flex-col gap-5 mt-2">
            {hospitalFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="flex items-start gap-4">
                  <span
                    className={`flex items-center justify-center w-9 h-9 rounded-lg ${feature.iconBg} ${feature.iconColor} shrink-0`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-poppins text-sm sm:text-base font-semibold text-slate-900">
                      {feature.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <Link
            href="/partner"
            className="mt-2 w-fit rounded-[6px] bg-slate-900 px-5 py-3 text-sm font-medium text-white transition-all duration-300 ease-in-out hover:scale-105 hover:bg-slate-800"
          >
            Partner With Us
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hospitals;
