import { Siren, Radio, Ambulance, Building2 } from "lucide-react";

const steps = [
  {
    number: 1,
    icon: Siren,
    iconBg: "bg-red-50",
    iconColor: "text-red-600",
    label: "SOS",
    labelColor: "text-red-600",
    title: "Emergency Triggered",
    description:
      "Citizen requests assistance via app, web, or hotline. Location and initial medical details are captured instantly.",
  },
  {
    number: 2,
    icon: Radio,
    iconBg: "bg-indigo-50",
    iconColor: "text-indigo-600",
    label: "DISPATCH",
    labelColor: "text-indigo-600",
    title: "Intelligent Dispatch",
    description:
      "System evaluates nearby units, equipment types, and traffic to dispatch the optimal ambulance in milliseconds.",
  },
  {
    number: 3,
    icon: Ambulance,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    label: "EN ROUTE",
    labelColor: "text-emerald-600",
    title: "En Route Care",
    description:
      "Paramedics receive optimal routing and begin care upon arrival, logging vitals directly into the connected system.",
  },
  {
    number: 4,
    icon: Building2,
    iconBg: "bg-slate-100",
    iconColor: "text-slate-700",
    label: "ARRIVAL",
    labelColor: "text-slate-700",
    title: "Hospital Reception",
    description:
      "Receiving hospital is pre-alerted with patient data, allowing the trauma team to prepare before the ambulance arrives.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="w-full scroll-mt-20 bg-slate-50 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-16 2xl:px-24 py-14 sm:py-18 lg:py-24">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center text-center gap-3 mb-12 sm:mb-16">
          <h2 className="font-poppins text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900">
            How NS-AERS Works
          </h2>
          <p className="text-sm sm:text-base text-slate-500 max-w-2xl">
            A seamless orchestration of data and resources from the moment an
            emergency is reported to hospital admission.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative pt-4">
                <span className="absolute -top-1 left-4 z-10 flex items-center justify-center w-7 h-7 rounded-full bg-slate-900 text-white text-xs font-semibold font-poppins">
                  {step.number}
                </span>

                <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-6 h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <span
                    className={`flex items-center justify-center w-9 h-9 rounded-lg ${step.iconBg} ${step.iconColor}`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>

                  <span className={`text-[10px] font-bold tracking-wider ${step.labelColor}`}>
                    {step.label}
                  </span>

                  <h3 className="font-poppins text-sm sm:text-base font-semibold text-slate-900 -mt-1">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;