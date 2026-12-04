import Image from "next/image";
import { Ambulance } from "lucide-react";

const mapImg = "/assets/login/map.png";
export default function DispatchPreview() {
  return (
    <div className="absolute inset-0 pb-4" aria-hidden="true">
      <div className="h-full w-full rounded-xl border border-white/10 bg-slate-950/50 p-1.5 shadow-2xl shadow-black/40">
        <div className="relative h-full w-full overflow-hidden rounded-lg bg-[#0a1630]">
          <Image
            src={mapImg}
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 0px"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1630]/50 via-transparent to-[#0a1630]/20" />

          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-950/70 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wide text-slate-100">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 motion-safe:animate-pulse" />
            SYSTEM ONLINE
          </span>
        </div>
      </div>

      <div className="absolute bottom-0 left-4 flex items-center gap-2.5 rounded-lg bg-white px-3 py-2 shadow-xl">
       <span className="grid h-7 w-7 place-items-center rounded-md bg-red-600 text-white">
  <Ambulance className="h-4 w-4" aria-hidden="true" />
</span>
        <span className="leading-tight">
          <span className="block font-mono text-[11px] font-semibold text-slate-900">UNIT-04</span>
          <span className="block font-mono text-[10px] font-semibold text-red-600">EN ROUTE</span>
        </span>
      </div>
    </div>
  );
}