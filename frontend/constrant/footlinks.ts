export type FooterLink = { name: string; href: string };

export const companyLinks: FooterLink[] = [
  { name: "About NS-AERS", href: "/#about" },
  { name: "Partners", href: "/partner" },
  { name: "Contact", href: "/support" },
];

export const platformLinks: FooterLink[] = [
  { name: "Emergency Response", href: "/emergency" },
  { name: "For Citizens", href: "/#citizens" },
  { name: "Hospital Network", href: "/#hospitals" },
  { name: "For Ambulances", href: "/#ambulances" },
  { name: "Staff Login", href: "/auth/login" },
];

export const legalLinks: FooterLink[] = [
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Terms of Service", href: "/terms" },
  { name: "Accessibility", href: "/accessibility" },
];

// TODO: use your real email
export const SUPPORT_EMAIL = "support@ns-aers.gov.np";