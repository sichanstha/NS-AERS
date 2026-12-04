import type { Metadata } from "next";
import SupportContent from "@/components/support/SupportContent";

export const metadata: Metadata = {
  title: "Contact Support | NS-AERS",
  description: "Get help with your NS-AERS account, registration or emergency requests.",
};

export default function SupportPage() {
  return <SupportContent />;
}