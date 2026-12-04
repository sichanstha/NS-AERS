export const STEPS = [
  "Provider Info",
  "Ambulance Details",
  "Driver Info",
  "Equipment",
  "Documents",
  "Review",
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^9[78]\d{8}$/;

/* ---------- step 1: provider ---------- */
export type ProviderInfo = {
  orgName: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  district: string;
  regId: string;
};
export type ProviderErrors = Partial<Record<keyof ProviderInfo, string>>;

export const emptyProvider: ProviderInfo = {
  orgName: "",
  contactPerson: "",
  phone: "",
  email: "",
  address: "",
  district: "",
  regId: "",
};

export function validateProvider(v: ProviderInfo): ProviderErrors {
  const e: ProviderErrors = {};
  if (v.orgName.trim().length < 3) e.orgName = "Enter the organization or provider name.";
  if (v.contactPerson.trim().length < 3) e.contactPerson = "Enter the contact person's full name.";
  if (!PHONE_RE.test(v.phone)) e.phone = "Enter a 10-digit mobile number starting with 97 or 98.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Enter a valid email address.";
  if (v.address.trim().length < 5) e.address = "Enter the physical address.";
  if (!v.district) e.district = "Select a district.";
  if (v.regId.trim() && !/^[0-9A-Za-z\-/ ]{3,30}$/.test(v.regId.trim()))
    e.regId = "Use letters, numbers, / and - only.";
  return e;
}

/* ---------- step 2: ambulance details ---------- */
export const AMBULANCE_TYPES = [
  { id: "bls", label: "Basic Life Support (BLS)" },
  { id: "als", label: "Advanced Life Support (ALS)" },
  { id: "transport", label: "Patient Transport" },
  { id: "neonatal", label: "Neonatal / Infant" },
] as const;

export type AmbulanceTypeId = (typeof AMBULANCE_TYPES)[number]["id"];

export const typeLabel = (id: string) => AMBULANCE_TYPES.find((t) => t.id === id)?.label ?? "-";

export type VehicleInfo = {
  plate: string;
  makeModel: string;
  year: string;
  vin: string;
  type: AmbulanceTypeId | "";
  oxygen: boolean;
  gps: boolean;
};

export type VehicleTextField = "plate" | "makeModel" | "year" | "vin" | "type";
export type VehicleToggleField = "oxygen" | "gps";
export type VehicleErrors = Partial<Record<VehicleTextField, string>>;

export const emptyVehicle: VehicleInfo = {
  plate: "",
  makeModel: "",
  year: "",
  vin: "",
  type: "",
  oxygen: true,
  gps: true,
};

export function validateVehicle(v: VehicleInfo): VehicleErrors {
  const e: VehicleErrors = {};
  const plate = v.plate.trim();
  const thisYear = new Date().getFullYear();
  const year = Number(v.year);

  if (!/^[A-Za-z0-9\- ]{4,20}$/.test(plate) || !/\d/.test(plate))
    e.plate = "Enter a valid plate number, e.g. Ba 1 Pa 1234.";
  if (v.makeModel.trim().length < 2) e.makeModel = "Enter the vehicle make and model.";
  if (v.year.length !== 4 || year < 1990 || year > thisYear)
    e.year = `Enter a year between 1990 and ${thisYear}.`;
  if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(v.vin))
    e.vin = "Enter the 17-character VIN (letters I, O and Q are not used).";
  if (!v.type) e.type = "Select the type of ambulance.";
  return e;
}

/* ---------- step 3: driver ---------- */
export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;

export type DriverInfo = {
  fullName: string;
  licenseNumber: string;
  licenseExpiry: string; // yyyy-mm-dd
  phone: string;
  experience: string;
  bloodGroup: string;
};
export type DriverField = keyof DriverInfo;
export type DriverErrors = Partial<Record<DriverField, string>>;

export const emptyDriver: DriverInfo = {
  fullName: "",
  licenseNumber: "",
  licenseExpiry: "",
  phone: "",
  experience: "",
  bloodGroup: "",
};

export const todayISO = () => {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export function validateDriver(v: DriverInfo): DriverErrors {
  const e: DriverErrors = {};
  const license = v.licenseNumber.trim();

  if (v.fullName.trim().length < 3) e.fullName = "Enter the driver's full name.";
  if (!/^[A-Za-z0-9\-/ ]{5,20}$/.test(license) || !/\d/.test(license))
    e.licenseNumber = "Enter a valid license number, e.g. DL-1234-5678.";
  if (!v.licenseExpiry) e.licenseExpiry = "Select the license expiry date.";
  else if (v.licenseExpiry <= todayISO()) e.licenseExpiry = "License must not be expired.";
  if (!PHONE_RE.test(v.phone)) e.phone = "Enter a 10-digit mobile number starting with 97 or 98.";
  if (v.experience && Number(v.experience) > 60) e.experience = "Enter years between 0 and 60.";
  if (!v.bloodGroup) e.bloodGroup = "Select a blood group.";
  return e;
}

/* ---------- step 4: equipment ---------- */
export const EQUIPMENT = [
  { id: "defibrillator", label: "Defibrillator", hint: "AED or Manual" },
  { id: "ventilator", label: "Ventilator", hint: "Portable transport" },
  { id: "monitor", label: "Patient Monitor", hint: "Multi-parameter" },
  { id: "suction", label: "Suction Machine", hint: "Battery operated" },
  { id: "oximeter", label: "Pulse Oximeter", hint: "Fingertip or continuous" },
  { id: "nebulizer", label: "Nebulizer", hint: "Compressor system" },
  { id: "oxygen", label: "Oxygen Cylinders", hint: "Type D or E, filled" },
  { id: "spinal", label: "Spinal Board", hint: "With straps & head immobilizer" },
  { id: "stretcher", label: "Stretcher", hint: "Collapsible wheeled cot" },
] as const;

export type EquipmentInfo = {
  items: string[]; // selected EQUIPMENT ids
  kits: string; // free text, comma separated
};
export type EquipmentErrors = Partial<Record<"items" | "kits", string>>;

export const emptyEquipment: EquipmentInfo = { items: [], kits: "" };

export function validateEquipment(v: EquipmentInfo): EquipmentErrors {
  const e: EquipmentErrors = {};
  if (v.items.length === 0) e.items = "Select at least one piece of onboard equipment.";
  if (v.kits.length > 500) e.kits = "Keep this under 500 characters.";
  return e;
}
/* ---------- step 5: documents ---------- */
export const DOCUMENTS = [
  { id: "vehicleReg", title: "Vehicle Registration", hint: "Bluebook / Logbook" },
  { id: "insurance", title: "Insurance Certificate", hint: "Valid Comprehensive Coverage" },
  { id: "license", title: "Driver's License Copy", hint: "Primary Operator" },
  { id: "permit", title: "Provider Operating Permit", hint: "Health Authority Issued" },
] as const;

export type DocId = (typeof DOCUMENTS)[number]["id"];
export type DocumentsInfo = Record<DocId, File | null>;
export type DocumentErrors = Partial<Record<DocId, string>>;

export const emptyDocuments: DocumentsInfo = {
  vehicleReg: null,
  insurance: null,
  license: null,
  permit: null,
};

export const DOC_MAX_MB = 10;
export const DOC_ACCEPT = ".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg";
const DOC_TYPES = ["application/pdf", "image/png", "image/jpeg"];

export const formatSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

// returns an error message, or null when the file is fine
export function checkDocFile(file: File): string | null {
  if (!DOC_TYPES.includes(file.type)) return "Only PDF, PNG or JPG files are accepted.";
  if (file.size > DOC_MAX_MB * 1024 * 1024) return `File is too large. Maximum size is ${DOC_MAX_MB} MB.`;
  if (file.size === 0) return "This file is empty.";
  return null;
}

export function validateDocuments(v: DocumentsInfo): DocumentErrors {
  const e: DocumentErrors = {};
  for (const d of DOCUMENTS) {
    if (!v[d.id]) e[d.id] = `Upload the ${d.title.toLowerCase()}.`;
  }
  return e;
}