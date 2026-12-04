import Link from "next/link";
import type { ReactNode } from "react";

type RoleCardProps = {
  href: string;
  title: string;
  description: string;
  icon: ReactNode;
};

export default function RoleCard({ href, title, description, icon }: RoleCardProps) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col items-center rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-[#0f1c3a]/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0f1c3a]/20 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7"
    >
      <span className="grid h-14 w-14 place-items-center rounded-full bg-slate-100 text-[#0f1c3a] transition group-hover:bg-[#0f1c3a] group-hover:text-white">
        {icon}
      </span>

      <h2 className="mt-5 text-lg font-semibold text-slate-900">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">{description}</p>

      <span className="mt-auto w-full pt-6">
        <span className="block border-t border-slate-100 pt-4 text-sm font-semibold text-[#1d3fae]">
          Continue as {title}
        </span>
      </span>
    </Link>
  );
}