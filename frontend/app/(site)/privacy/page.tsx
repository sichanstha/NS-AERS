import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | NS-AERS",
};

const sections: LegalSection[] = [
  {
    id: "collect",
    title: "Information we collect",
    paragraphs: [
      "Account details: your name, date of birth, gender, phone number, email address and permanent address.",
      "Identity documents: images of your citizenship card, citizenship number, issue date and district of issue.",
      "Emergency contacts you give us, and your location when you request help.",
      "Technical data such as device type and usage logs, used to keep the service secure.",
    ],
  },
  {
    id: "use",
    title: "How we use it",
    paragraphs: [
      "To dispatch ambulances and coordinate emergency response.",
      "To verify your identity, contact you about a request, and reduce false reports.",
      "To maintain, secure and improve the platform.",
    ],
  },
  {
    id: "sharing",
    title: "Who we share it with",
    paragraphs: [
      "Dispatchers, ambulance crews and hospitals handling your request see the details they need to help you.",
      "Service providers, such as SMS and hosting providers, process data on our behalf.",
      "We may disclose information to authorities when the law requires it. We do not sell personal data.",
    ],
  },
  {
    id: "security",
    title: "Data security",
    paragraphs: [
      "We protect your data with access controls and encryption in transit. Identity documents are stored privately and are visible only to authorized reviewers.",
      "No system is completely secure. If a breach affects you, we will notify you as the law requires.",
    ],
  },
  {
    id: "retention",
    title: "How long we keep it",
    paragraphs: [
      "We keep information for as long as your account is active and as needed for emergency records, safety and legal obligations. After that we delete or anonymize it.",
    ],
  },
  {
    id: "rights",
    title: "Your choices",
    paragraphs: [
      "You can ask to see, correct or delete your information, or withdraw your account, by contacting our support team.",
    ],
  },
  {
    id: "contact",
    title: "Contact us",
    paragraphs: ["Questions about this policy? Reach us through the Contact Support page."],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This policy explains what information NS-AERS collects, why we collect it and how we protect it."
      updated="October 2026"
      sections={sections}
    />
  );
}