import type { Metadata } from "next";
import { Archivo, Space_Grotesk } from "next/font/google";

import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space"
});

export const metadata: Metadata = {
  title: "Mr. Rooter Plumbing | Austin Demo",
  description:
    "Two-page plumbing website demo focused on emergency response, residential service, and conversion-ready trust signals."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${archivo.variable} ${spaceGrotesk.variable} font-body`}>
        <div className="relative min-h-screen overflow-x-hidden">
          <div className="pointer-events-none absolute inset-0 bg-grid-lines grid-sheen opacity-[0.08]" />
          <div className="relative z-10">
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
          </div>
        </div>
      </body>
    </html>
  );
}
