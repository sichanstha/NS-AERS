import { SquarePlus, ShieldCheck, HeartHandshake, Cross } from "lucide-react";

const institutions = [
  { icon: SquarePlus, name: "Metro Health" },
  { icon: ShieldCheck, name: "National Gov" },
  { icon: HeartHandshake, name: "CareAlliance" },
  { icon: Cross, name: "Global EMS" },
];

const TrustedBy = () => {
  return (
    <section className="w-full bg-slate-50 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-16 2xl:px-24 py-12 sm:py-14">
      <p className="text-center text-xs font-semibold tracking-wider text-slate-400 font-poppins mb-8">
        TRUSTED BY LEADING INSTITUTIONS
      </p>

      <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
        {institutions.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.name}
              className="flex items-center gap-2 text-slate-400 grayscale opacity-80 transition-all duration-300 hover:opacity-100 hover:grayscale-0 hover:text-slate-700"
            >
              <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="font-poppins text-sm sm:text-base font-medium whitespace-nowrap">
                {item.name}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default TrustedBy;