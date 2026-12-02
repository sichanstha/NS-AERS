"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Siren } from "lucide-react";
import {
  navLinks,
  authLink,
  emergencyLink,
} from "../../../../constrant/navlinks";

interface MobileNavProps {
  isMobileMenuOpen: boolean;
  navbarHeight: number;
  closeMobileMenu: () => void;
}

const MobileNav = ({
  isMobileMenuOpen,
  navbarHeight,
  closeMobileMenu,
}: MobileNavProps) => {
  const pathname = usePathname();

  return (
    <>
      <div
        className={`lg:hidden fixed left-0 right-0 bottom-0 bg-black/50 backdrop-blur-[1px] z-40 transition-all duration-300 ${
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        style={{ top: `${navbarHeight}px` }}
        onClick={closeMobileMenu}
      />

      <div
        className={`lg:hidden fixed right-0 w-64 sm:w-72 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-out overflow-y-auto ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{
          top: `${navbarHeight}px`,
          height: `calc(100vh - ${navbarHeight}px)`,
        }}
      >
        <div className="flex flex-col gap-2 p-6 font-poppins font-medium text-sm">
          {navLinks.map((link) =>
            link.isAnchor ? (
              <Link
                key={link.name}
                href={`/#${link.path}`}
                onClick={closeMobileMenu}
                className="rounded-md px-4 py-2 text-slate-700 transition-colors duration-200 hover:bg-[#2563EB]/10 hover:text-[#2563EB]"
              >
                {link.name}
              </Link>
            ) : (
              <Link
                key={link.name}
                href={link.path}
                onClick={closeMobileMenu}
                className={`rounded-md px-4 py-2 transition-colors duration-200 ${
                  pathname === link.path
                    ? "bg-[#2563EB] text-white"
                    : "text-slate-700 hover:bg-[#2563EB]/10 hover:text-[#2563EB]"
                }`}
              >
                {link.name}
              </Link>
            ),
          )}

          <hr className="my-2 border-slate-200" />

          <Link
            href={authLink.path}
            onClick={closeMobileMenu}
            className="py-2 px-4 rounded-md text-slate-700 hover:bg-[#2563EB]/10 hover:text-[#2563EB] transition-colors duration-200"
          >
            {authLink.name}
          </Link>

          <Link href={emergencyLink.path} onClick={closeMobileMenu}>
            <button className="w-full flex cursor-pointer items-center justify-center gap-2 rounded-[6px] bg-[#DC2626] px-4 py-2.5 text-white transition-all duration-300 ease-in-out hover:scale-105 hover:bg-[#B91C1C]">
              <Siren className="w-4 h-4" />
              {emergencyLink.name}
            </button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default MobileNav;
