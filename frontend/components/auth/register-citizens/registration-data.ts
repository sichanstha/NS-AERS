export const STEPS = [
  "Personal Info",
  "Verification",
  "Emergency Contacts",
  "Security",
  "Review",
] as const;

/* ---------- Step 1: personal info ---------- */

export type PersonalInfo = {
  fullName: string;
  dob: string;
  gender: string;
  citizenshipNumber: string;
  phone: string;
  email: string;
  address: string;
};

export type PersonalErrors = Partial<Record<keyof PersonalInfo, string>>;

export const emptyPersonalInfo: PersonalInfo = {
  fullName: "",
  dob: "",
  gender: "",
  citizenshipNumber: "",
  phone: "",
  email: "",
  address: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validatePersonalInfo(v: PersonalInfo): PersonalErrors {
  const e: PersonalErrors = {};

  if (v.fullName.trim().length < 3) e.fullName = "Enter your full legal name.";

  if (!v.dob) e.dob = "Select your date of birth.";
  else if (new Date(v.dob) > new Date()) e.dob = "Date of birth cannot be in the future.";

  if (!v.gender) e.gender = "Select a gender.";

  if (!/^[0-9A-Za-z][0-9A-Za-z\-/ ]{4,19}$/.test(v.citizenshipNumber.trim()))
    e.citizenshipNumber = "Enter a valid citizenship number.";

  if (!/^9[78]\d{8}$/.test(v.phone.replace(/[\s-]/g, "")))
    e.phone = "Enter a 10-digit mobile number starting with 97 or 98.";

  if (v.email.trim() && !EMAIL_RE.test(v.email.trim()))
    e.email = "Enter a valid email address.";

  if (v.address.trim().length < 5) e.address = "Enter your permanent address.";

  return e;
}

/* ---------- Step 2: verification ---------- */

export type DocFile = { file: File; previewUrl: string };

export type VerificationInfo = {
  front: DocFile | null;
  back: DocFile | null;
  issueDate: string;
  district: string;
};

export type VerificationErrors = Partial<Record<keyof VerificationInfo, string>>;

export const emptyVerification: VerificationInfo = {
  front: null,
  back: null,
  issueDate: "",
  district: "",
};

export const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_FILE_MB = 5;

/** returns an error message, or null if the file is fine */
export function checkImage(file: File): string | null {
  if (!ACCEPTED_TYPES.includes(file.type)) return "Upload a JPG, PNG or WebP image.";
  if (file.size > MAX_FILE_MB * 1024 * 1024) return `Image must be smaller than ${MAX_FILE_MB} MB.`;
  return null;
}

export function validateVerification(v: VerificationInfo, dob: string): VerificationErrors {
  const e: VerificationErrors = {};

  if (!v.front) e.front = "Upload the front of your citizenship card.";
  if (!v.back) e.back = "Upload the back of your citizenship card.";

  if (!v.issueDate) e.issueDate = "Select the issue date.";
  else if (new Date(v.issueDate) > new Date()) e.issueDate = "Issue date cannot be in the future.";
  else if (dob && new Date(v.issueDate) < new Date(dob))
    e.issueDate = "Issue date cannot be before your date of birth.";

  if (!v.district) e.district = "Select the district of issue.";

  return e;
}

/* ---------- Nepal districts (77), grouped by province ---------- */

export const DISTRICTS: { province: string; districts: string[] }[] = [
  {
    province: "Koshi",
    districts: [
      "Bhojpur", "Dhankuta", "Ilam", "Jhapa", "Khotang", "Morang", "Okhaldhunga",
      "Panchthar", "Sankhuwasabha", "Solukhumbu", "Sunsari", "Taplejung", "Terhathum", "Udayapur",
    ],
  },
  {
    province: "Madhesh",
    districts: ["Bara", "Dhanusha", "Mahottari", "Parsa", "Rautahat", "Saptari", "Sarlahi", "Siraha"],
  },
  {
    province: "Bagmati",
    districts: [
      "Bhaktapur", "Chitwan", "Dhading", "Dolakha", "Kathmandu", "Kavrepalanchok", "Lalitpur",
      "Makwanpur", "Nuwakot", "Ramechhap", "Rasuwa", "Sindhuli", "Sindhupalchok",
    ],
  },
  {
    province: "Gandaki",
    districts: [
      "Baglung", "Gorkha", "Kaski", "Lamjung", "Manang", "Mustang", "Myagdi",
      "Nawalpur", "Parbat", "Syangja", "Tanahun",
    ],
  },
  {
    province: "Lumbini",
    districts: [
      "Arghakhanchi", "Banke", "Bardiya", "Dang", "Eastern Rukum", "Gulmi", "Kapilvastu",
      "Palpa", "Parasi", "Pyuthan", "Rolpa", "Rupandehi",
    ],
  },
  {
    province: "Karnali",
    districts: [
      "Dailekh", "Dolpa", "Humla", "Jajarkot", "Jumla", "Kalikot", "Mugu",
      "Salyan", "Surkhet", "Western Rukum",
    ],
  },
  {
    province: "Sudurpashchim",
    districts: [
      "Achham", "Baitadi", "Bajhang", "Bajura", "Dadeldhura", "Darchula", "Doti", "Kailali", "Kanchanpur",
    ],
  },
];