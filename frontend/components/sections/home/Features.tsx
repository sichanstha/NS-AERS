import { Crosshair, Route, Hospital, CircleCheck } from "lucide-react";

const features = [
  {
    icon: Crosshair,
    iconBg: "bg-slate-100",
    iconColor: "text-slate-700",
    title: "Precision Live Tracking",
    description:
      "Track ambulance locations in real-time with sub-meter accuracy. Our proprietary GPS integration ensures continuous visibility even in low-connectivity areas.",
    points: [
      "Real-time ETA updates",
      "Traffic-aware route plotting",
      "Live mapping for citizens",
    ],
  },
  {
    icon: Route,
    iconBg: "bg-indigo-50",
    iconColor: "text-indigo-600",
    title: "Intelligent AI Routing",
    description:
      "Automatically dispatch the closest available and appropriately equipped ambulance based on dynamic traffic data, distance, and the specific nature of the medical emergency.",
    points: [
      "Automated vehicle matching",
      "Dynamic rerouting",
      "Priority-based dispatching",
    ],
  },
  {
    icon: Hospital,
    iconBg: "bg-red-50",
    iconColor: "text-red-600",
    title: "Hospital Integration",
    description:
      "Seamless bidirectional communication with receiving hospitals, transmitting patient vital signs, preliminary diagnoses, and precise ETA before the ambulance even arrives.",
    points: [
      "Pre-arrival notification",
      "Bed availability tracking",
      "Secure data transmission",
    ],
  },
];

const Features = () => {
  return (
    <section className="w-full bg-white px-4 sm:px-6 md:px-8 lg:px-10 xl:px-16 2xl:px-24 py-14 sm:py-18 lg:py-24">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center text-center gap-3 mb-10 sm:mb-14">
          <h2 className="font-poppins text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900">
            A Comprehensive Emergency Network
          </h2>
          <p className="text-sm sm:text-base text-slate-500 max-w-2xl">
            Providing real-time coordination and critical information exchange
            when every second counts. The NS-AERS platform integrates every
            stakeholder in the emergency response chain into a single, cohesive
            system.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <span
                  className={`flex items-center justify-center w-11 h-11 rounded-lg ${feature.iconBg} ${feature.iconColor}`}
                >
                  <Icon className="w-5 h-5" />
                </span>

                <h3 className="font-poppins text-base sm:text-lg font-semibold text-slate-900">
                  {feature.title}
                </h3>

                <p className="text-sm text-slate-500 leading-relaxed">
                  {feature.description}
                </p>

                <ul className="flex flex-col gap-2 mt-1">
                  {feature.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2 text-sm text-slate-600"
                    >
                      <CircleCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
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

export default Features;