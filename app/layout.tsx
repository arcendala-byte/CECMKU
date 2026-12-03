import "core-js/stable";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/language-provider";
import { Polyfills } from "@/components/polyfills";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "CECMKU | Communauté des Étudiants Congolais à MKU",
  description: "Secure, transparent online elections for the Congolese Students Community at Mount Kenya University.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Polyfills />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
