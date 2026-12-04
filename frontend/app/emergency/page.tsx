import type { Metadata } from "next";
import EmergencyRequest from "@/components/emergency/EmergencyRequest";

export const metadata: Metadata = {
  title: "Emergency Assistance | NS-AERS",
};

export default function EmergencyPage() {
  return <EmergencyRequest />;
}