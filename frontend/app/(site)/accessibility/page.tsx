import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Accessibility | NS-AERS",
};

const sections: LegalSection[] = [
  {
    id: "commitment",
    title: "Our commitment",
    paragraphs: [
      "Emergency help must be reachable by everyone. We design NS-AERS to be usable on any device, by people with different abilities.",
    ],
  },
  {
    id: "features",
    title: "What we do",
    paragraphs: [
      "Pages work with a keyboard, and focus is always visible.",
      "Form fields have labels, and errors are announced to screen readers.",
      "Text has strong contrast, and layouts adapt from small phones to large screens.",
      "Animations are reduced for people who turn on reduced motion in their device settings.",
    ],
  },
  {
    id: "limits",
    title: "Known limitations",
    paragraphs: [
      "Some parts, such as the slide-to-confirm control, rely on dragging. A keyboard alternative is provided. We keep improving areas that fall short.",
    ],
  },
  {
    id: "feedback",
    title: "Tell us about a problem",
    paragraphs: [
      "If you cannot use part of NS-AERS, contact us through the Contact Support page and describe the problem. In an emergency, always call 102.",
    ],
  },
];

export default function AccessibilityPage() {
  return (
    <LegalPage
      title="Accessibility"
      intro="How NS-AERS works to be usable by everyone."
      updated="October 2026"
      sections={sections}
    />
  );
}