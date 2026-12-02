import { Shield, Crosshair, Sprout, Check } from "lucide-react";

const missionPillars = [
  {
    icon: Shield,
    iconBg: "bg-slate-100",
    iconColor: "text-slate-700",
    title: "Reliability",
    points: [
      "Tier-4 data centers ensuring 99.99% critical systems uptime.",
      "Automated regional failovers preventing localized outages.",
      "Offline-first mobile architecture for connectivity blackspots.",
    ],
  },
  {
    icon: Crosshair,
    iconBg: "bg-blue-50",
    iconColor: "text-[#2563EB]",
    title: "Precision",
    points: [
      "Sub-meter precision via multi-band GPS integration.",
      "Real-time telemetry polling every 500ms for exact ETA.",
      "Geospatial mapping layered with localized topography data.",
    ],
  },
  {
    icon: Sprout,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    title: "Governance",
    points: [
      "Fully compliant with national healthcare privacy standards.",
      "End-to-end AES-256 encryption on all transit data.",
      "Immutable audit logs for every emergency incident.",
    ],
  },
];

const Mission = () => {
  return (
    <section
      id="about"
      className="w-full scroll-mt-20 bg-slate-50 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-16 2xl:px-24 py-14 sm:py-18 lg:py-24"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center text-center gap-3 mb-10 sm:mb-14">
          <h2 className="font-poppins text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900">
            Our Mission: Nepal&apos;s Integrated Response
          </h2>
          <p className="text-sm sm:text-base text-slate-500 max-w-2xl">
            A detailed breakdown of NS-AERS — a collaborative platform
            connecting citizens, responders, and hospitals into a single,
            cohesive emergency network.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {missionPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <span
                  className={`flex items-center justify-center w-10 h-10 rounded-full ${pillar.iconBg} ${pillar.iconColor}`}
                >
                  <Icon className="w-5 h-5" />
                </span>

                <h3 className="font-poppins text-base sm:text-lg font-semibold text-slate-900">
                  {pillar.title}
                </h3>

                <ul className="flex flex-col gap-2.5">
                  {pillar.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm text-slate-600 leading-relaxed"
                    >
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Mission;