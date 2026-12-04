export const STEPS = ["Location", "Details", "Verify", "Confirm"] as const;

/* ---------- location ---------- */
export type LocationInfo = {
  lat: number | null;
  lng: number | null;
  accuracy: number | null; // metres
  address: string;
  landmark: string;
};

export const emptyLocation: LocationInfo = {
  lat: null,
  lng: null,
  accuracy: null,
  address: "",
  landmark: "",
};

/** rough bounding box of Nepal */
export const inNepal = (lat: number, lng: number) =>
  lat >= 26.3 && lat <= 30.5 && lng >= 80.0 && lng <= 88.3;

/** returns an error message, or "" if fine */
export function validateLocation(l: LocationInfo): string {
  const hasGps = l.lat !== null && l.lng !== null;
  const gpsOk = hasGps && inNepal(l.lat as number, l.lng as number);
  const addressOk = l.address.trim().length >= 5;

  if (gpsOk || addressOk) return "";
  if (hasGps && !gpsOk) return "Your location appears to be outside Nepal. Type your address instead.";
  return "Share your location or type your address so we can find you.";
}

/* ---------- details ---------- */
export const EMERGENCY_TYPES = [
  { id: "accident", label: "Road accident" },
  { id: "cardiac", label: "Chest pain / heart" },
  { id: "breathing", label: "Breathing trouble" },
  { id: "bleeding", label: "Severe bleeding" },
  { id: "pregnancy", label: "Pregnancy / delivery" },
  { id: "other", label: "Other emergency" },
] as const;

export type EmergencyTypeId = (typeof EMERGENCY_TYPES)[number]["id"];

export type DetailsInfo = {
  type: EmergencyTypeId | "";
  patients: number;
  note: string;
};

export const emptyDetails: DetailsInfo = { type: "", patients: 1, note: "" };

export const MAX_PATIENTS = 10;
export const MAX_NOTE = 200;

export const typeLabel = (id: string) => EMERGENCY_TYPES.find((t) => t.id === id)?.label ?? "-";

/* ---------- phone ---------- */
export const PHONE_RE = /^9[78]\d{8}$/;
export const maskPhone = (p: string) => `${p.slice(0, 2)}••••••${p.slice(-2)}`;