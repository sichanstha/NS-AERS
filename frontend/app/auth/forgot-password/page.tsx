import type { Metadata } from "next";
import ForgotPasswordForm from "@/components/auth/forgot-password/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Forgot Password | NS-AERS",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}