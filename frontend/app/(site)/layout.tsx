import Navbar from "@/components/common/Navbar/Navbar";
import Footer from "@/components/common/footer/footer";
import SplashScreen from "@/components/common/splash/SplashScreen";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <SplashScreen />
      <Navbar />
      {children}
      <Footer />
    </>
  );
}