"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

import DesktopNav from "./components/DesktopNav";
import MobileNav from "./components/MobileNav";

const logo = "/assets/Navbar/Landing1.png";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [navbarHeight, setNavbarHeight] = useState(0);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const navbar = document.querySelector("nav");

    if (!navbar) return;

    const updateHeight = () => {
      const rect = navbar.getBoundingClientRect();
      setNavbarHeight(rect.bottom);
    };

    updateHeight();

    window.addEventListener("scroll", updateHeight);
    window.addEventListener("resize", updateHeight);

    return () => {
      window.removeEventListener("scroll", updateHeight);
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "unset";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <nav className="sticky top-0 z-40 flex w-full items-center justify-between gap-6 border-b border-slate-200 bg-white px-4 py-3.5 sm:px-6 sm:py-4 md:px-8 lg:px-10 xl:gap-10 xl:px-16 2xl:px-24">
        <Link href="/" className="shrink-0">
          <img
            src={logo}
            alt="NS-AERS - Nepal Smart Accident & Emergency Response System"
            className="h-8 w-auto cursor-pointer transition-all duration-300 ease-in-out hover:scale-105 sm:h-9 xl:h-10"
          />
        </Link>

        <DesktopNav />

        <button
          onClick={toggleMobileMenu}
          className="relative z-50 flex h-4 w-4 items-center justify-center text-xl lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
        >
          <div className="relative flex h-4 w-4 flex-col justify-center">
            <span
              className={`absolute left-0 h-[1.5px] w-full bg-slate-800 transition-all duration-300 ease-in-out ${
                isMobileMenuOpen
                  ? "top-1/2 -translate-y-1/2 rotate-45"
                  : "top-0 translate-y-0 rotate-0"
              }`}
            />

            <span
              className={`absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 bg-slate-800 transition-all duration-300 ease-in-out ${
                isMobileMenuOpen
                  ? "scale-0 opacity-0"
                  : "scale-100 opacity-100"
              }`}
            />

            <span
              className={`absolute left-0 h-[1.5px] w-full bg-slate-800 transition-all duration-300 ease-in-out ${
                isMobileMenuOpen
                  ? "top-1/2 -translate-y-1/2 -rotate-45"
                  : "bottom-0 translate-y-0 rotate-0"
              }`}
            />
          </div>
        </button>
      </nav>

      <MobileNav
        isMobileMenuOpen={isMobileMenuOpen}
        navbarHeight={navbarHeight}
        closeMobileMenu={closeMobileMenu}
      />
    </>
  );
};

export default Navbar;