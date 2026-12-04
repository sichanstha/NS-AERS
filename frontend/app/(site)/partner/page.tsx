import type { Metadata } from "next";
import PartnerContent from "@/components/partner/PartnerContent";

export const metadata: Metadata = {
  title: "Partner With Us | NS-AERS",
  description: "Join the NS-AERS emergency response network as a hospital or ambulance provider.",
};

export default function PartnerPage() {
  return <PartnerContent />;
}