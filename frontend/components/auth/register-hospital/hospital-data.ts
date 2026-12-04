
export const STEPS = [
  "Hospital Info",
  "Department & Beds",
  "Emergency Services",
  "Staffing",
  "Documents",
  "Review",
] as const;

export const CATEGORIES = [
  { id: "government", label: "Government Hospital" },
  { id: "private", label: "Private Hospital" },
  { id: "teaching", label: "Teaching / Medical College" },
  { id: "community", label: "Community / Non-profit" },
  { id: "specialty", label: "Specialty Hospital" },
  { id: "primary", label: "Primary Health Center" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export const categoryLabel = (id: string) =>
  CATEGORIES.find((c) => c.id === id)?.label ?? "-";

/* ---------- step 1: hospital info ---------- */

export type HospitalInfo = {
  name: string;
  regNumber: string;
  category: CategoryId | "";
  contactPhone: string;
  hotline: string;
  beds: string;
  address: string;
};

export type HospitalInfoErrors = Partial<
  Record<keyof HospitalInfo, string>
>;

export const emptyHospitalInfo: HospitalInfo = {
  name: "",
  regNumber: "",
  category: "",
  contactPhone: "",
  hotline: "",
  beds: "",
  address: "",
};

export const MAX_BEDS = 5000;
export const MAX_ADDRESS = 300;

// Mobile (10 digits) or landline with area code (7 to 10 digits)
const PHONE_RE = /^\d{7,10}$/;

export function validateHospitalInfo(
  v: HospitalInfo
): HospitalInfoErrors {
  const e: HospitalInfoErrors = {};
  const reg = v.regNumber.trim();
  const beds = Number(v.beds);

  if (v.name.trim().length < 3) {
    e.name = "Enter the hospital's full name.";
  }

  if (!/^[A-Za-z0-9\-/ ]{4,30}$/.test(reg) || !/\d/.test(reg)) {
    e.regNumber =
      "Enter a valid registration number, e.g. HOS-2024-001.";
  }

  if (!v.category) {
    e.category = "Select a hospital category.";
  }

  if (!PHONE_RE.test(v.contactPhone)) {
    e.contactPhone =
      "Enter a valid phone number (7 to 10 digits).";
  }

  if (!PHONE_RE.test(v.hotline)) {
    e.hotline =
      "Enter the direct emergency line (7 to 10 digits).";
  }

  if (
    !v.beds ||
    !Number.isInteger(beds) ||
    beds < 1 ||
    beds > MAX_BEDS
  ) {
    e.beds = `Enter a number between 1 and ${MAX_BEDS}.`;
  }

  if (v.address.trim().length < 10) {
    e.address =
      "Enter the complete street address, ward number and municipality.";
  }

  return e;
}

/* ---------- step 2: departments ---------- */

export const STANDARD_DEPARTMENTS = [
  { id: "er", name: "Emergency Room (ER)" },
  { id: "icu", name: "Intensive Care Unit (ICU)" },
  { id: "ccu", name: "Cardiac Care Unit (CCU)" },
  { id: "peds", name: "Pediatrics" },
  { id: "maternity", name: "Maternity" },
  { id: "general", name: "General Ward" },
] as const;

export const MAX_DEPARTMENTS = 12;

export type Department = {
  id: string;
  name: string;
  custom: boolean;
  enabled: boolean;
  total: string;
  available: string;
};

export type DepartmentsInfo = {
  departments: Department[];
  liveSync: boolean;
  endpoint: string;
};

export type DeptField = "name" | "total" | "available";

export type DepartmentsErrors = {
  rows: Record<string, Partial<Record<DeptField, string>>>;
  summary?: string;
  endpoint?: string;
};

export const noDepartmentErrors: DepartmentsErrors = {
  rows: {},
};

export const emptyDepartments = (): DepartmentsInfo => ({
  departments: STANDARD_DEPARTMENTS.map((d) => ({
    id: d.id,
    name: d.name,
    custom: false,
    enabled: d.id === "er",
    total: "",
    available: "",
  })),
  liveSync: true,
  endpoint: "",
});

/* Department helper functions */

export function toggleDepartment(
  v: DepartmentsInfo,
  id: string
): DepartmentsInfo {
  return {
    ...v,
    departments: v.departments.map((d) =>
      d.id !== id
        ? d
        : d.enabled
          ? {
              ...d,
              enabled: false,
              total: "",
              available: "",
            }
          : { ...d, enabled: true }
    ),
  };
}

export function setDepartmentField(
  v: DepartmentsInfo,
  id: string,
  field: DeptField,
  value: string
): DepartmentsInfo {
  return {
    ...v,
    departments: v.departments.map((d) =>
      d.id === id ? { ...d, [field]: value } : d
    ),
  };
}

export function allStandardSelected(
  v: DepartmentsInfo
): boolean {
  return v.departments
    .filter((d) => !d.custom)
    .every((d) => d.enabled);
}

export function selectAllStandard(
  v: DepartmentsInfo
): DepartmentsInfo {
  const turnOff = allStandardSelected(v);

  return {
    ...v,
    departments: v.departments.map((d) => {
      if (d.custom) return d;

      return turnOff
        ? {
            ...d,
            enabled: false,
            total: "",
            available: "",
          }
        : { ...d, enabled: true };
    }),
  };
}

export function addCustomDepartment(
  v: DepartmentsInfo
): { next: DepartmentsInfo; id: string } {
  const id = `custom-${Math.random().toString(36).slice(2, 8)}`;

  return {
    id,
    next: {
      ...v,
      departments: [
        ...v.departments,
        {
          id,
          name: "",
          custom: true,
          enabled: true,
          total: "",
          available: "",
        },
      ],
    },
  };
}

export function removeDepartment(
  v: DepartmentsInfo,
  id: string
): DepartmentsInfo {
  return {
    ...v,
    departments: v.departments.filter((d) => d.id !== id),
  };
}

function isHttpsUrl(value: string): boolean {
  try {
    const u = new URL(value.trim());

    return (
      u.protocol === "https:" &&
      !u.username &&
      !u.password &&
      u.hostname.includes(".")
    );
  } catch {
    return false;
  }
}

export function validateDepartments(
  v: DepartmentsInfo,
  hospitalBeds: number
): DepartmentsErrors {
  const out: DepartmentsErrors = { rows: {} };
  const active = v.departments.filter((d) => d.enabled);
  const seen = new Set<string>();
  let allocated = 0;

  if (active.length === 0) {
    out.summary = "Select at least one department.";
  }

  for (const d of active) {
    const e: Partial<Record<DeptField, string>> = {};
    const name = d.name.trim();
    const key = name.toLowerCase();

    if (d.custom && name.length < 2) {
      e.name = "Enter a name.";
    } else if (seen.has(key)) {
      e.name = "Already listed.";
    }

    seen.add(key);

    const total = Number(d.total);

    const totalOk =
      d.total !== "" &&
      Number.isInteger(total) &&
      total >= 1 &&
      total <= MAX_BEDS;

    if (!totalOk) {
      e.total = `Enter 1 to ${MAX_BEDS}.`;
    }

    const avail = Number(d.available);

    if (d.available === "") {
      e.available = "Required.";
    } else if (totalOk && avail > total) {
      e.available = `Max ${total}.`;
    }

    if (totalOk) {
      allocated += total;
    }

    if (Object.keys(e).length > 0) {
      out.rows[d.id] = e;
    }
  }

  if (
    !out.summary &&
    Object.keys(out.rows).length === 0 &&
    hospitalBeds > 0 &&
    allocated > hospitalBeds
  ) {
    out.summary =
      `Departments add up to ${allocated} beds, but your hospital capacity in step 1 is ${hospitalBeds}. Reduce the bed counts or update step 1.`;
  }

  if (
    v.liveSync &&
    v.endpoint.trim() &&
    !isHttpsUrl(v.endpoint)
  ) {
    out.endpoint =
      "Enter a valid address that starts with https://";
  }

  return out;
}

export function hasDepartmentErrors(
  e: DepartmentsErrors
): boolean {
  return (
    Object.keys(e.rows).length > 0 ||
    !!e.summary ||
    !!e.endpoint
  );
}

/* ---------- step 3: emergency services ---------- */

export const FACILITIES = [
  { id: "triage", label: "Triage Area" },
  { id: "theater", label: "Operating Theater" },
  { id: "blood", label: "Blood Bank" },
  { id: "oxygen", label: "Oxygen Plant" },
  { id: "ct", label: "CT Scan" },
  { id: "mri", label: "MRI" },
  { id: "ventilators", label: "Ventilators" },
] as const;

export const TRAUMA_LEVELS = [
  {
    id: "1",
    label: "Level 1 Trauma Center",
    desc: "Provides the highest level of surgical care to trauma patients, with a full range of specialists available 24/7.",
  },
  {
    id: "2",
    label: "Level 2 Trauma Center",
    desc: "Provides comprehensive trauma care, with 24-hour immediate coverage by general surgeons.",
  },
  {
    id: "3",
    label: "Level 3 Trauma Center",
    desc: "Demonstrated ability to provide prompt assessment, resuscitation, surgery, intensive care and stabilization.",
  },
  {
    id: "4",
    label: "Level 4 Trauma Center",
    desc: "Demonstrated ability to provide advanced trauma life support prior to transfer of patients.",
  },
] as const;

export type TraumaLevelId =
  (typeof TRAUMA_LEVELS)[number]["id"];

export const traumaLabel = (id: string) =>
  TRAUMA_LEVELS.find((t) => t.id === id)?.label ?? "-";

export type EmergencyInfo = {
  facilities: string[];
  level: TraumaLevelId | "";
  bays: string;
  helipad: boolean;
};

export type EmergencyErrors = Partial<
  Record<"facilities" | "level" | "bays", string>
>;

export const MAX_BAYS = 50;

export const emptyEmergency: EmergencyInfo = {
  facilities: [],
  level: "",
  bays: "",
  helipad: false,
};

export function validateEmergency(
  v: EmergencyInfo
): EmergencyErrors {
  const e: EmergencyErrors = {};
  const bays = Number(v.bays);

  if (v.facilities.length === 0) {
    e.facilities =
      "Select at least one emergency facility.";
  }

  if (!v.level) {
    e.level = "Select the emergency department level.";
  }

  if (
    !v.bays ||
    !Number.isInteger(bays) ||
    bays < 1 ||
    bays > MAX_BAYS
  ) {
    e.bays = `Enter a number between 1 and ${MAX_BAYS}.`;
  }

  return e;
}

/* ---------- step 4: staffing ---------- */

export type StaffingInfo = {
  erDoctors: string;
  specialists: string;
  nurses: string;
  support: string;
  directorName: string;
  directorLicense: string;
  coordName: string;
  coordPhone: string;
};

export type StaffingField = keyof StaffingInfo;

export type StaffingErrors = Partial<
  Record<StaffingField, string>
>;

export const MAX_STAFF = 5000;

export const emptyStaffing: StaffingInfo = {
  erDoctors: "",
  specialists: "",
  nurses: "",
  support: "",
  directorName: "",
  directorLicense: "",
  coordName: "",
  coordPhone: "",
};

export function validateStaffing(
  v: StaffingInfo
): StaffingErrors {
  const e: StaffingErrors = {};

  const counts: [keyof StaffingInfo, number][] = [
    ["erDoctors", 1],
    ["specialists", 0],
    ["nurses", 1],
    ["support", 0],
  ];

  for (const [key, min] of counts) {
    const n = Number(v[key]);

    if (
      v[key] === "" ||
      !Number.isInteger(n) ||
      n < min ||
      n > MAX_STAFF
    ) {
      e[key] = `Enter ${min} to ${MAX_STAFF}.`;
    }
  }

  const license = v.directorLicense.trim();

  if (v.directorName.trim().length < 3) {
    e.directorName = "Enter the director's full name.";
  }

  if (
    !/^[A-Za-z0-9\-/ ]{4,30}$/.test(license) ||
    !/\d/.test(license)
  ) {
    e.directorLicense =
      "Enter a valid license number, e.g. MD-1234-5678.";
  }

  if (v.coordName.trim().length < 3) {
    e.coordName = "Enter the coordinator's full name.";
  }

  if (!PHONE_RE.test(v.coordPhone)) {
    e.coordPhone =
      "Enter a valid phone number (7 to 10 digits).";
  }

  return e;
}

/* ---------- step 5: hospital documents ---------- */

export const HOSPITAL_DOCS = [
  {
    id: "license",
    title: "Hospital Operating License",
    desc: "Current, unexpired state or national authorization to operate as a medical facility.",
  },
  {
    id: "council",
    title: "Medical Council Certification",
    desc: "Accreditation certificate from the governing national or regional medical board.",
  },
  {
    id: "safety",
    title: "Infrastructure Safety Report",
    desc: "Recent fire, structural, and electrical safety clearance from relevant authorities.",
  },
  {
    id: "insurance",
    title: "Insurance Verification",
    desc: "Proof of comprehensive liability and medical malpractice insurance coverage.",
  },
] as const;

export type HospitalDocId =
  (typeof HOSPITAL_DOCS)[number]["id"];

export type HospitalDocs = Record<
  HospitalDocId,
  File | null
>;

export type HospitalDocErrors = Partial<
  Record<HospitalDocId, string>
>;

export const emptyHospitalDocs: HospitalDocs = {
  license: null,
  council: null,
  safety: null,
  insurance: null,
};

export const HDOC_MAX_MB = 15;

export const HDOC_ACCEPT =
  ".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg";

const HDOC_TYPES = [
  "application/pdf",
  "image/png",
  "image/jpeg",
];

export const formatFileSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

// Returns an error message, or null when the file is fine.
export function checkHospitalDoc(
  file: File
): string | null {
  if (!HDOC_TYPES.includes(file.type)) {
    return "Only PDF, JPG or PNG files are accepted.";
  }

  if (file.size === 0) {
    return "This file is empty.";
  }

  if (file.size > HDOC_MAX_MB * 1024 * 1024) {
    return `File is too large. Maximum size is ${HDOC_MAX_MB} MB.`;
  }

  return null;
}

export function validateHospitalDocs(
  v: HospitalDocs
): HospitalDocErrors {
  const e: HospitalDocErrors = {};

  for (const d of HOSPITAL_DOCS) {
    if (!v[d.id]) {
      e[d.id] =
        `Upload the ${d.title.toLowerCase()}.`;
    }
  }

  return e;
}
