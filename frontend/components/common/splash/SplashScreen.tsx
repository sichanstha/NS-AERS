"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import logo from "@/public/assets/Navbar/Landing1.png";

const DURATION = 2500; // ms for the black line to fill 0 -> 100%
const HOLD = 350; // ms the full line stays visible before opening the site
const FADE = 500; // ms fade-out
const KEY = "splash_seen";

// read "already shown this session?" without setState in an effect
const subscribe = () => () => {};
const getSeen = () => {
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
};
const getServerSeen = () => false;

// gentle ease: moves right away, slightly slower at the end
const ease = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

export default function SplashScreen() {
  const seen = useSyncExternalStore(subscribe, getSeen, getServerSeen);
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [closed, setClosed] = useState(false);

  const active = !seen && !closed;

  useEffect(() => {
    if (!active) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduceMotion ? 600 : DURATION;

    document.body.style.overflow = "hidden";

    let raf = 0;
    let holdTimer: ReturnType<typeof setTimeout> | undefined;
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      setProgress(ease(t) * 100);

      if (t < 1) {
        raf = requestAnimationFrame(tick);
        return;
      }

      // line is full: hold, then fade out, then open the website
      holdTimer = setTimeout(() => {
        setLeaving(true);
        fadeTimer = setTimeout(() => {
          try {
            sessionStorage.setItem(KEY, "1");
          } catch {
            /* storage blocked: ignore */
          }
          setClosed(true);
        }, FADE);
      }, HOLD);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(holdTimer);
      clearTimeout(fadeTimer);
      document.body.style.overflow = "";
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white px-6 transition-opacity ease-out motion-reduce:transition-none ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      style={{ transitionDuration: `${FADE}ms` }}
      role="status"
      aria-label="Loading NS-AERS"
    >
      <img
        src={logo.src}
        alt="NS-AERS - Nepal Smart Accident & Emergency Response System"
        className="h-12 w-auto sm:h-14"
      />

      <div
        className="mt-8 h-1.5 w-56 overflow-hidden rounded-full bg-slate-200 sm:w-72"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
        aria-label="Loading"
      >
        <div className="h-full rounded-full bg-black" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}