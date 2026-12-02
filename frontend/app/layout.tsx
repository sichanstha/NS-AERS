import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NS-AERS",
  description: "Nepal's Integrated Emergency Response System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}