import type { Metadata } from "next";
import HospitalRegistration from "@/components/auth/register-hospital/HospitalRegistration";

export const metadata: Metadata = {
  title: "Hospital Registration | NS-AERS",
};

export default function HospitalRegisterPage() {
  return <HospitalRegistration />;
}