import BrandPanel from "@/components/auth/login/BrandPanel";
import LoginForm from "@/components/auth/login/LoginForm";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">
      <BrandPanel />
      <LoginForm />
    </main>
  );
}