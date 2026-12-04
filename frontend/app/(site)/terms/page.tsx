import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service | NS-AERS",
};

const sections: LegalSection[] = [
  {
    id: "acceptance",
    title: "Accepting these terms",
    paragraphs: [
      "By using NS-AERS you agree to these terms. If you do not agree, please do not use the service.",
    ],
  },
  {
    id: "emergency",
    title: "Emergency use",
    paragraphs: [
      "If a life is in immediate danger, call 102. NS-AERS helps coordinate emergency response, but we cannot guarantee availability, response time or outcome.",
    ],
  },
  {
    id: "accounts",
    title: "Accounts and accurate information",
    paragraphs: [
      "Provide accurate, current details and keep your password private. You are responsible for activity on your account.",
      "Registrations are reviewed. We may approve, reject or suspend an account.",
    ],
  },
  {
    id: "false-reports",
    title: "False reports",
    paragraphs: [
      "Sending a false or prank emergency request wastes lifesaving resources. It may lead to account suspension, blocking of your phone number and referral to the authorities.",
    ],
  },
  {
    id: "use",
    title: "Acceptable use",
    paragraphs: [
      "Do not misuse the platform, attempt to access it without permission, interfere with its operation or upload content you have no right to share.",
    ],
  },
  {
    id: "availability",
    title: "Service availability",
    paragraphs: [
      "We work to keep NS-AERS running, but the service may be interrupted for maintenance or reasons outside our control. Always keep 102 as a backup.",
    ],
  },
  {
    id: "liability",
    title: "Limits of liability",
    paragraphs: [
      "To the extent the law allows, NS-AERS is not liable for indirect or consequential loss arising from use of the service.",
    ],
  },
  {
    id: "changes",
    title: "Changes to these terms",
    paragraphs: [
      "We may update these terms. The date at the top shows the latest version. Continued use means you accept the changes.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro="Please read these terms before using NS-AERS."
      updated="October 2026"
      sections={sections}
    />
  );
}