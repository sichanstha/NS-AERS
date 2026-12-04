export type SecurityInfo = {
  password: string;
  confirmPassword: string;
  question: string;
  answer: string;
};

export type SecurityErrors = Partial<Record<keyof SecurityInfo, string>>;

export const emptySecurity: SecurityInfo = {
  password: "",
  confirmPassword: "",
  question: "",
  answer: "",
};

export const SECURITY_QUESTIONS = [
  "What was the name of your first school?",
  "What is your mother's maiden name?",
  "What was the name of your childhood best friend?",
  "In which town or village was your father born?",
  "What was the name of your first pet?",
  "What was the make of your first vehicle or bicycle?",
];

export const PASSWORD_RULES = [
  { id: "length", label: "8+ characters", test: (p: string) => p.length >= 8 },
  { id: "upper", label: "One uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
  { id: "number", label: "One number", test: (p: string) => /\d/.test(p) },
  { id: "symbol", label: "One symbol", test: (p: string) => /[^A-Za-z0-9\s]/.test(p) },
] as const;

export const MAX_PASSWORD = 64;

/** 0 to 4: how many rules the password passes */
export function passwordScore(password: string): number {
  return PASSWORD_RULES.filter((r) => r.test(password)).length;
}

export const STRENGTH_LABELS = ["", "Weak", "Fair", "Good", "Strong"] as const;

export function validateSecurity(v: SecurityInfo): SecurityErrors {
  const e: SecurityErrors = {};

  if (!v.password) e.password = "Create a password.";
  else if (/\s/.test(v.password)) e.password = "Password cannot contain spaces.";
  else if (v.password.length > MAX_PASSWORD)
    e.password = `Password must be ${MAX_PASSWORD} characters or fewer.`;
  else if (passwordScore(v.password) < PASSWORD_RULES.length)
    e.password = "Password does not meet all the requirements.";

  if (!v.confirmPassword) e.confirmPassword = "Confirm your password.";
  else if (v.confirmPassword !== v.password) e.confirmPassword = "Passwords do not match.";

  if (!v.question) e.question = "Select a recovery question.";

  if (v.answer.trim().length < 3) e.answer = "Enter an answer of at least 3 characters.";

  return e;
}