"use client";

import dynamic from "next/dynamic";

const LiveMap = dynamic(() => import("./LiveMap"), {
  ssr: false,
  loading: () => (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
      <div className="aspect-[4/5] animate-pulse motion-reduce:animate-none sm:aspect-[5/4] lg:aspect-[4/3]" />
    </div>
  ),
});

export default function HeroMapCard() {
  return <LiveMap />;
}