import Link from "next/link";
import RoleCard from "./RoleCard";

const logo = "/assets/Navbar/Landing1.png";
import { Ambulance, Hospital, MapPin } from "lucide-react";
const roles = [
  {
    href: "/auth/register/citizen",
    title: "Citizen",
    description: "Request emergency assistance and track ambulances.",
    icon: <MapPin className="h-6 w-6" aria-hidden="true" />,
  },
  {
    href: "/auth/register/ambulance",
    title: "Ambulance",
    description: "Receive emergency requests and provide emergency transportation.",
    icon: <Ambulance className="h-6 w-6" aria-hidden="true" />,
  },
  {
    href: "/auth/register/hospital",
    title: "Hospital",
    description: "Manage emergency services, beds and incoming patients.",
    icon: <Hospital className="h-6 w-6" aria-hidden="true" />,
  },
];

export default function RoleSelector() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
  <header className="border-b border-slate-200 bg-white">
  <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
    <Link href="/" className="shrink-0">
      <img
        src={logo}
        alt="NS-AERS - Nepal Smart Accident & Emergency Response System"
        className="h-8 w-auto cursor-pointer transition-all duration-300 ease-in-out hover:scale-105 sm:h-9 xl:h-10"
      />
    </Link>
  </div>
</header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-10 sm:px-6 sm:py-14">
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Create Your NS-AERS Account
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
            Select your role to get started with the emergency response network.
          </p>
        </div>

        <div className="mx-auto mt-10 grid w-full max-w-md gap-4 md:max-w-none md:grid-cols-3 md:gap-6">
          {roles.map((role) => (
            <RoleCard key={role.title} {...role} />
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link
            href="/auth/login"
            className="font-semibold text-[#1d3fae] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d3fae]"
          >
            Login
          </Link>
        </p>
      </main>
    </div>
  );
}