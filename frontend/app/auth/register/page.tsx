import type { Metadata } from "next";
import RoleSelector from "@/components/auth/register/RoleSelector";

export const metadata: Metadata = {
  title: "Create Account | NS-AERS",
};

export default function RegisterPage() {
  return <RoleSelector />;
}