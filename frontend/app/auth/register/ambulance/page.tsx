import type { Metadata } from "next";
import AmbulanceRegistration from "@/components/auth/register-ambulance/AmbulanceRegistration";

export const metadata: Metadata = {
  title: "Ambulance Registration | NS-AERS",
};

export default function AmbulanceRegisterPage() {
  return <AmbulanceRegistration />;
}