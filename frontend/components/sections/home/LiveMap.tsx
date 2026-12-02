"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import L, { type LatLngTuple } from "leaflet";
import {
  AttributionControl,
  MapContainer,
  Marker,
  Polyline,
  TileLayer,
  useMap,
} from "react-leaflet";
import { ArrowRight } from "lucide-react";

/* ---------- sample data: change to your city ---------- */
const AMBULANCE_START: LatLngTuple = [27.736, 85.3304]; // Maharajgunj
const PATIENT: LatLngTuple = [27.7154, 85.3123]; // Thamel
const TRIP_MS = 16000; // one drive, in the demo
const PAUSE_MS = 1800; // pause at arrival before it restarts

/* ---------- map tiles ---------- */
const MAPTILER_KEY = process.env.NEXT_PUBLIC_MAPTILER_KEY;

const TILES = MAPTILER_KEY
  ? {
      // production: free key from maptiler.com
      url: `https://api.maptiler.com/maps/streets-v2/256/{z}/{x}/{y}.png?key=${MAPTILER_KEY}`,
      attribution:
        '&copy; <a href="https://www.maptiler.com/copyright/">MapTiler</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }
  : {
      // no key needed: fine for dev and light traffic
      url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    };

/* ---------- reduced motion ---------- */
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const getServerReduced = () => false;

/* ---------- marker icons ---------- */
const ambulanceIcon = L.divIcon({
  className: "",
  iconSize: [40, 40],
  iconAnchor: [20, 20],
  html: `<div class="grid h-10 w-10 place-items-center rounded-full bg-[#2563EB] text-white shadow-lg ring-4 ring-white">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
  </div>`,
});

const patientIcon = L.divIcon({
  className: "",
  iconSize: [40, 40],
  iconAnchor: [20, 20],
  html: `<div class="relative grid h-10 w-10 place-items-center">
    <span class="absolute inline-flex h-full w-full rounded-full bg-red-500/40 animate-ping motion-reduce:animate-none"></span>
    <span class="relative h-4 w-4 rounded-full bg-red-600 shadow ring-4 ring-white"></span>
  </div>`,
});

/* ---------- route helpers ---------- */
type RouteData = { points: LatLngTuple[]; meters: number; seconds: number };

function straightLine(a: LatLngTuple, b: LatLngTuple, n = 40): LatLngTuple[] {
  return Array.from({ length: n + 1 }, (_, i) => [
    a[0] + ((b[0] - a[0]) * i) / n,
    a[1] + ((b[1] - a[1]) * i) / n,
  ]);
}

function cumulative(points: LatLngTuple[]): number[] {
  const out = [0];
  for (let i = 1; i < points.length; i++) {
    out.push(out[i - 1] + L.latLng(points[i - 1]).distanceTo(points[i]));
  }
  return out;
}

function pointAt(points: LatLngTuple[], cum: number[], t: number): LatLngTuple {
  const total = cum[cum.length - 1];
  if (total === 0) return points[0];
  const target = total * t;
  let i = 1;
  while (i < cum.length - 1 && cum[i] < target) i++;
  const seg = cum[i] - cum[i - 1] || 1;
  const k = Math.min(Math.max((target - cum[i - 1]) / seg, 0), 1);
  const a = points[i - 1];
  const b = points[i];
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
}

const ease = (x: number) => x * x * (3 - 2 * x);

/** real road route from OSRM; falls back to a straight line if it fails */
function useRoute(): RouteData {
  const fallback = useMemo<RouteData>(() => {
    const meters = L.latLng(AMBULANCE_START).distanceTo(PATIENT);
    return {
      points: straightLine(AMBULANCE_START, PATIENT),
      meters,
      seconds: meters / 8, // about 29 km/h
    };
  }, []);

  const [route, setRoute] = useState<RouteData | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    const url =
      `https://router.project-osrm.org/route/v1/driving/` +
      `${AMBULANCE_START[1]},${AMBULANCE_START[0]};${PATIENT[1]},${PATIENT[0]}` +
      `?overview=full&geometries=geojson`;

    fetch(url, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        const r = data?.routes?.[0];
        if (!r) return;
        setRoute({
          points: r.geometry.coordinates.map(([lng, lat]: [number, number]) => [lat, lng]),
          meters: r.distance,
          seconds: r.duration,
        });
      })
      .catch(() => {
        /* keep the straight-line fallback */
      });

    return () => ctrl.abort();
  }, []);

  return route ?? fallback;
}

/** zoom the map so the whole route fits, with room for the info card */
function FitRoute({ points }: { points: LatLngTuple[] }) {
  const map = useMap();
  useEffect(() => {
    map.fitBounds(L.latLngBounds(points), {
      paddingTopLeft: [28, 56],
      paddingBottomRight: [28, 130],
      animate: false,
    });
  }, [map, points]);
  return null;
}

/* ---------- component ---------- */
export default function LiveMap() {
  const reduced = useSyncExternalStore(subscribe, getReduced, getServerReduced);
  const route = useRoute();
  const cum = useMemo(() => cumulative(route.points), [route.points]);
  const [t, setT] = useState(0);

  // drive the ambulance along the route, then restart
  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const start = performance.now();
    const cycle = TRIP_MS + PAUSE_MS;

    const tick = (now: number) => {
      const elapsed = (now - start) % cycle;
      setT(Math.min(elapsed / TRIP_MS, 1));
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  const progress = reduced ? 0.35 : ease(t);
  const position = pointAt(route.points, cum, progress);
  const arrived = progress >= 0.99;
  const km = ((route.meters * (1 - progress)) / 1000).toFixed(1);
  const eta = Math.max(1, Math.ceil((route.seconds * (1 - progress)) / 60));

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
      {/* "isolate" keeps Leaflet's high z-index layers from covering the Navbar */}
      <div
        className="relative isolate aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/3]"
        role="img"
        aria-label="Live map showing an ambulance driving to a patient location"
      >
        <MapContainer
          center={PATIENT}
          zoom={14}
          className="h-full w-full"
          zoomControl={false}
          attributionControl={false}
          dragging={false}
          touchZoom={false}
          doubleClickZoom={false}
          scrollWheelZoom={false}
          boxZoom={false}
          keyboard={false}
        >
          <TileLayer key={TILES.url} url={TILES.url} attribution={TILES.attribution} maxZoom={19} />
          <AttributionControl position="topright" prefix={false} />
          <FitRoute points={route.points} />

          <Polyline
            positions={route.points}
            pathOptions={{ color: "#2563EB", weight: 10, opacity: 0.15, lineCap: "round" }}
          />
          <Polyline
            positions={route.points}
            pathOptions={{
              color: "#2563EB",
              weight: 4,
              opacity: 0.9,
              dashArray: "1 9",
              lineCap: "round",
            }}
          />

          <Marker position={PATIENT} icon={patientIcon} interactive={false} keyboard={false} />
          <Marker
            position={position}
            icon={ambulanceIcon}
            interactive={false}
            keyboard={false}
            zIndexOffset={1000}
          />
        </MapContainer>

        <span className="absolute left-3 top-3 z-[1000] inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-slate-800 shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-red-500 motion-safe:animate-pulse" />
          Live
        </span>
      </div>

      {/* info card */}
      <div className="absolute inset-x-3 bottom-3 z-10 rounded-xl bg-white p-4 shadow-xl sm:inset-x-auto sm:bottom-4 sm:right-4 sm:w-64">
        <div className="flex items-center justify-between">
          <p className="text-sm font-bold text-slate-900">AMB-024</p>
          <p className="flex items-center gap-1.5 text-xs font-medium text-[#2563EB]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
            {arrived ? "Arrived" : "En route"}
          </p>
        </div>

        <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
          <span className="tabular-nums">{km} km away</span>
          <span className="tabular-nums">{arrived ? "Arrived" : `ETA ${eta} min`}</span>
        </div>

        <Link
          href="/emergency"
          className="mt-3 flex h-9 w-full items-center justify-center gap-1.5 rounded-md bg-[#2563EB] text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2563EB]/30"
        >
          Request This Ambulance
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}