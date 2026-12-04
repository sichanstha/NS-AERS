import type { Metadata } from "next";
import VerifyCodeForm from "@/components/auth/verify-code/VerifyCodeForm";

export const metadata: Metadata = {
  title: "Verify Code | NS-AERS",
};

export default function VerifyCodePage() {
  return <VerifyCodeForm />;
}