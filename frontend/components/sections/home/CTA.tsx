import Link from "next/link";
import { Handshake, MessageCircle } from "lucide-react";

const CTA = () => {
  return (
    <section className="w-full bg-[#0B1220] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-16 2xl:px-24 py-16 sm:py-20 lg:py-24">
      <div className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
        <h2 className="font-poppins text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
          Ready to integrate your facility?
        </h2>

        <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
          Join the expanding network of hospitals, EMS providers, and
          citizens working together to improve emergency response outcomes
          across Nepal.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-4 w-full sm:w-auto">
          <Link href="/partner" className="w-full sm:w-auto">
            <button className="flex w-full sm:w-auto cursor-pointer items-center justify-center gap-2 rounded-[6px] bg-white px-6 py-3 text-sm font-medium text-slate-900 transition-all duration-300 ease-in-out hover:scale-105 hover:bg-slate-100">
              <Handshake className="w-4 h-4" />
              Partner With Us
            </button>
          </Link>

          <Link
  href="/support"
  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-[6px] border border-slate-700 px-6 py-3 text-sm font-medium text-white transition-all duration-300 ease-in-out hover:scale-105 hover:border-slate-500 sm:w-auto"
>
  <MessageCircle className="h-4 w-4" />
  Contact Support
</Link>
        </div>
      </div>
    </section>
  );
};

export default CTA;