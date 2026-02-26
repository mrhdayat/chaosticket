import type { Metadata } from "next";
import { Montserrat, Syncopate } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/global/CustomCursor";
import Navbar from "@/components/global/Navbar";
import SmoothScroller from "@/components/global/SmoothScroller";
import ClientIntroWrapper from "@/components/global/ClientIntroWrapper";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: 'swap',
});

const syncopate = Syncopate({
  variable: "--font-syncopate",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Chaos Ticket Vortex | 2026",
  description: "Curate your vortex. Niche event platform and portfolio builder.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${montserrat.variable} ${syncopate.variable} antialiased selection:bg-[var(--acid-magenta)] selection:text-[var(--vortex-bg)] skeuomorphic-noise min-h-screen`}
      >
        <SmoothScroller>
          <CustomCursor />
          <Navbar />
          <ClientIntroWrapper>
            <main className="pt-24 min-h-screen">
              {children}
            </main>
          </ClientIntroWrapper>
        </SmoothScroller>
      </body>
    </html>
  );
}
