"use client";

import { KeyboardEvent, PointerEvent, useRef, useState } from "react";
import { ChevronsRight, Loader2 } from "lucide-react";

type Props = {
  onConfirm: () => void;
  loading: boolean;
};

const HANDLE = 56; // px
const PAD = 4; // px

export default function SlideToConfirm({ onConfirm, loading }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const startX = useRef(0);
  const dragging = useRef(false);

  const [x, setX] = useState(0);
  const [max, setMax] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  function down(e: PointerEvent<HTMLDivElement>) {
    if (loading || !trackRef.current) return;
    setMax(trackRef.current.clientWidth - HANDLE - PAD * 2);
    startX.current = e.clientX - x;
    dragging.current = true;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function move(e: PointerEvent<HTMLDivElement>) {
    if (!dragging.current || !trackRef.current) return;
    const limit = trackRef.current.clientWidth - HANDLE - PAD * 2;
    setX(Math.min(Math.max(e.clientX - startX.current, 0), limit));
  }

  function up() {
    if (!dragging.current) return;
    dragging.current = false;
    setIsDragging(false);

    if (max > 0 && x >= max * 0.9) {
      setX(max);
      onConfirm();
    } else {
      setX(0);
    }
  }

  // keyboard / screen reader fallback
  function key(e: KeyboardEvent<HTMLDivElement>) {
    if (loading) return;
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") {
      e.preventDefault();
      onConfirm();
    }
  }

  const textOpacity = max > 0 ? Math.max(0, 1 - x / (max * 0.7)) : 1;

  return (
    <div
      ref={trackRef}
      className="relative h-16 select-none overflow-hidden rounded-full bg-red-600 shadow-lg shadow-red-600/25"
    >
      {/* filled part */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 rounded-full bg-red-800/60"
        style={{ width: x + HANDLE + PAD * 2 }}
      />

      {/* label */}
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pl-10 text-sm font-bold uppercase tracking-wider text-white"
        style={{ opacity: textOpacity }}
      >
        {loading ? "Sending SOS…" : "Slide to Confirm SOS"}
      </span>

      {/* handle */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Confirm SOS. Drag to the right, or press Enter."
        aria-disabled={loading}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={key}
        className={`absolute top-1 grid cursor-grab touch-none place-items-center rounded-full bg-white text-red-600 shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60 active:cursor-grabbing ${
          isDragging ? "" : "transition-transform duration-200 ease-out motion-reduce:transition-none"
        }`}
        style={{ left: PAD, width: HANDLE, height: HANDLE, transform: `translateX(${x}px)` }}
      >
        {loading ? (
          <Loader2 className="h-6 w-6 animate-spin motion-reduce:animate-none" aria-hidden="true" />
        ) : (
          <ChevronsRight className="h-6 w-6" aria-hidden="true" />
        )}
      </div>
    </div>
  );
}