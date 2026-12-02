import { X, HeartPulse, Share2, Bot, MapPin } from "lucide-react";

const citizenFeatures = [
  {
    icon: Share2,
    iconBg: "bg-red-50",
    iconColor: "text-red-600",
    title: "One-Tap Emergency Request",
    description:
      "Instantly share your precise location and vital details with dispatchers without wasting precious seconds.",
  },
  {
    icon: Bot,
    iconBg: "bg-indigo-50",
    iconColor: "text-indigo-600",
    title: "AI Triage Assistant",
    description:
      "Receive immediate, AI-guided first-aid instructions tailored to the reported symptoms using advanced NLP models. The dynamic questioning engine provides contextual, potentially life-saving guidance while waiting for the ambulance to arrive.",
  },
  {
    icon: MapPin,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    title: "Live Ambulance Tracking",
    description:
      "Watch your assigned ambulance approach in real-time on the map via low-latency web-socket connections. Enjoy sub-meter tracking accuracy and continuous, traffic-aware ETA updates directly to your device.",
  },
];

const Citizens = () => {
  return (
    <section
      id="citizens"
      className="w-full scroll-mt-20 bg-slate-50 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-16 2xl:px-24 py-14 sm:py-18 lg:py-24"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <div className="flex justify-center lg:justify-start">
          <div className="w-full max-w-[340px] rounded-2xl bg-white shadow-xl border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between bg-slate-900 px-4 py-3">
              <span className="text-white text-sm font-semibold font-poppins">
                Emergency Request
              </span>
              <X className="w-4 h-4 text-slate-400" />
            </div>

            <div className="flex flex-col gap-4 p-4">
              <div className="flex items-start gap-3 rounded-lg bg-red-50 border border-red-100 px-3 py-2.5">
                <span className="flex items-center justify-center w-7 h-7 rounded-md bg-red-100 text-red-600 shrink-0">
                  <HeartPulse className="w-4 h-4" />
                </span>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-red-700">
                    Chest Pain reported
                  </span>
                  <span className="text-xs text-red-500">
                    Severity: Critical
                  </span>
                </div>
              </div>

              <div className="relative w-full h-36 sm:h-40 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden">
                <svg
                  className="absolute inset-0 w-full h-full"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M 10 30 L 130 100 L 260 40"
                    fill="none"
                    stroke="#94A3B8"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />
                </svg>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-8 h-8 rounded-full bg-[#2563EB] text-white shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-white" />
                </div>
              </div>

              <button className="w-full rounded-lg bg-[#DC2626] py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#B91C1C]">
                Slide to Confirm SOS
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <span className="text-xs font-semibold tracking-wider text-[#2563EB] font-poppins">
            FOR THE PUBLIC
          </span>

          <h2 className="font-poppins text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 leading-tight">
            Empowering Citizens with Immediate Care
          </h2>

          <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-lg">
            The NS-AERS citizen module provides direct access to emergency
            services, ensuring you are never alone during critical moments.
            Fast, reliable, and intelligent.
          </p>

          <div className="flex flex-col gap-6 mt-2">
            {citizenFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="flex items-start gap-4">
                  <span
                    className={`flex items-center justify-center w-9 h-9 rounded-full ${feature.iconBg} ${feature.iconColor} shrink-0`}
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
        </div>
      </div>
    </section>
  );
};

export default Citizens;