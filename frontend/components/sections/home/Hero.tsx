import Link from "next/link";
import { ArrowRight, Navigation, MapPin, Siren } from "lucide-react";
import HeroMapCard from "./HeroMapCard";

const Hero = () => {
  return (
    <section
      id="hero"
      className="w-full bg-white px-4 sm:px-6 md:px-8 lg:px-10 xl:px-16 2xl:px-24 py-12 sm:py-16 lg:py-20 xl:py-24"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        {/* Left: copy */}
        <div className="flex flex-col gap-6">
          <span className="w-fit flex items-center gap-2 rounded-full bg-red-50 border border-red-100 px-3 py-1.5 text-xs font-medium text-red-600 font-poppins">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
            Live emergency network — Nepal
          </span>

          <h1 className="font-poppins text-3xl sm:text-4xl md:text-5xl xl:text-[56px] font-bold leading-[1.1] text-slate-900">
            Emergency Response,{" "}
            <span className="text-[#2563EB]">Connected.</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-500 max-w-lg leading-relaxed">
            NS-AERS connects citizens, ambulances, and hospitals to coordinate
            emergency response faster. Matching official steps ensures every
            second counts through a single, cohesive system.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 pt-2">
            <Link
              href="/emergency"
              className="flex w-full sm:w-auto cursor-pointer items-center justify-center gap-2 rounded-[6px] bg-[#DC2626] px-5 py-3 text-sm font-medium text-white transition-all duration-300 ease-in-out hover:scale-105 hover:bg-[#B91C1C]"
            >
              <Siren className="w-4 h-4" />
              Request Ambulance
            </Link>

            <a href="#how-it-works">
              <button className="flex w-full sm:w-auto cursor-pointer items-center justify-center gap-2 rounded-[6px] border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 transition-all duration-300 ease-in-out hover:scale-105 hover:border-slate-400">
                Explore Platform
                <ArrowRight className="w-4 h-4" />
              </button>
            </a>
          </div>
        </div>

        <HeroMapCard />
      </div>
    </section>
  );
};

export default Hero;
