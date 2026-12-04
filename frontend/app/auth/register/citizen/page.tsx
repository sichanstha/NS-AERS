import type { Metadata } from "next";
import CitizenRegistration from "@/components/auth/register-citizens/CitizenRegistration";

export const metadata: Metadata = {
  title: "Citizen Registration | NS-AERS",
};

export default function CitizenRegisterPage() {
  return <CitizenRegistration />;
}