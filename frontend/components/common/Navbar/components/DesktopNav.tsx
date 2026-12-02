"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Siren } from "lucide-react";
import {
  navLinks,
  authLink,
  emergencyLink,
} from "../../../../constrant/navlinks";

const DesktopNav = () => {
  const pathname = usePathname();

  return (
    <div className="hidden lg:flex flex-1 min-w-0 items-center justify-between font-poppins text-[13px] xl:text-sm font-medium">
     <div className="flex items-center gap-4 xl:gap-8">
  {navLinks.map((link) =>
    link.isAnchor ? (
      <Link
        key={link.name}
        href={`/#${link.path}`}
        className="relative whitespace-nowrap pb-1 text-slate-700 after:absolute after:bottom-0 after:-left-1.5 after:h-0.5 after:w-[calc(100%+12px)] after:bg-[#2563EB] after:origin-right after:scale-x-0 after:transition-transform after:duration-300 hover:text-[#2563EB] hover:after:origin-left hover:after:scale-x-100"
      >
        {link.name}
      </Link>
    ) : (
      <Link
        key={link.name}
        href={link.path}
        className={`relative whitespace-nowrap pb-1 after:absolute after:bottom-0 after:-left-1.5 after:h-0.5 after:w-[calc(100%+12px)] after:bg-[#2563EB] after:origin-right after:transition-transform after:duration-300 hover:after:origin-left ${
          pathname === link.path
            ? "text-[#2563EB] after:origin-left after:scale-x-100"
            : "text-slate-700 after:scale-x-0 hover:text-[#2563EB] hover:after:scale-x-100"
        }`}
      >
        {link.name}
      </Link>
    )
  )}
</div>
      <div className="flex items-center gap-3 xl:gap-5 pl-3 xl:pl-4 border-l border-slate-200 whitespace-nowrap">
        <Link
          href={authLink.path}
          className="text-slate-700 transition-colors duration-200 hover:text-[#2563EB]"
        >
          {authLink.name}
        </Link>

        <Link href={emergencyLink.path}>
          <button className="flex cursor-pointer items-center gap-1.5 xl:gap-2 rounded-full bg-[#DC2626] px-4 xl:px-5 py-2.5 text-white transition-all duration-300 ease-in-out hover:scale-105 hover:bg-[#B91C1C]">
            <Siren className="w-4 h-4 shrink-0" />
            <span className="hidden xl:inline">
              {emergencyLink.name}
            </span>
            <span className="xl:hidden">Emergency</span>
          </button>
        </Link>
      </div>
    </div>
  );
};

export default DesktopNav;