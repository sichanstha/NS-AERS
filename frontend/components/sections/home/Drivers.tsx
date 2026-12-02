import Image from "next/image";
import { Bell, CornerUpRight, BedSingle, Hospital } from "lucide-react";

const driverFeatures = [
  {
    icon: Bell,
    title: "Instant Dispatch",
    description:
      "Receive loud, clear alerts with all necessary patient details and incident categorization the moment a call is assigned.",
  },
  {
    icon: CornerUpRight,
    title: "Live Navigation",
    description:
      "Smart Route optimization utilizes predictive traffic modeling and dynamically reroutes based on live API feeds to ensure the fastest possible path to the patient.",
  },
  {
    icon: BedSingle,
    title: "Patient Pickup Workflow",
    description:
      "Simplified on-scene data entry to log vitals and initial treatments quickly before heading to the hospital.",
  },
  {
    icon: Hospital,
    title: "Hospital Finder",
    description:
      "Automatically locate the optimal destination using logic based on current ER load, specialty matching (e.g., stroke vs trauma center), and automated pre-alerts.",
  },
];

const Drivers = () => {
  return (
    <section
      id="ambulances"
      className="w-full bg-slate-50 scroll-mt-20 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-16 2xl:px-24 py-14 sm:py-18 lg:py-24"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="flex flex-col gap-6">
          <span className="text-xs font-semibold tracking-wider text-[#2563EB] font-poppins">
            FOR FIRST RESPONDERS
          </span>

          <h2 className="font-poppins text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 leading-tight">
            Optimizing the Driver Module
          </h2>

          <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-lg">
            Equip your EMS teams with the tools they need to navigate faster,
            communicate clearer, and save more lives. The dedicated driver
            app streamlines the entire dispatch-to-hospital workflow.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
            {driverFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                >
                  <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-blue-50 text-[#2563EB]">
                    <Icon className="w-4 h-4" />
                  </span>
                  <h3 className="font-poppins text-sm font-semibold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

<div className="hidden lg:flex justify-center lg:justify-end">
  <Image
    src="/assets/home/Container.png"
    alt="NS-AERS driver app on mobile"
    width={210}
    height={420}
    className="w-full max-w-[160px] sm:max-w-[190px] lg:max-w-[450px] h-auto drop-shadow-2xl"
  />
</div>
      </div>
    </section>
  );
};

export default Drivers;