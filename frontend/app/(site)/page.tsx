import Hero from "@/components/sections/home/Hero";
import Features from "@/components/sections/home/Features";
import HowItWorks from "@/components/sections/home/HowItWorks";
import Citizens from "@/components/sections/home/Citizens";
import Drivers from "@/components/sections/home/Drivers";
import Hospitals from "@/components/sections/home/Hospitals";
import Mission from "@/components/sections/home/Mission";
import Security from "@/components/sections/home/Security";
import TrustedBy from "@/components/sections/home/TrustedBy";
import CTA from "@/components/sections/home/CTA";


export default function Home() {
  return (
    <main className="flex flex-col bg-white">
      <Hero />
      <Features />
      <HowItWorks />
      <Citizens />
      <Drivers />
      <Hospitals />
      <Mission />
      <Security />
      <TrustedBy />
      <CTA />
     
    </main>
  );
}