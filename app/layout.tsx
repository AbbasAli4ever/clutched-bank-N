import type { Metadata } from "next";
import "../src/styles/globals.css";
import { Navigation } from "@/components/Navigation";
import AOSInit from "@/components/AOSInit";
import PerformanceOptimizer from "./performance-optimizer";
import { StatsSection } from "@/screens/ClutchedHomePage/sections/StatsSection";
import { FooterSection } from "@/screens/ClutchedHomePage/sections/FooterSection";

export const metadata: Metadata = {
  title: "Clutched Bank - Modern Banking Reimagined",
  description: "Bank and crypto, finally together. Ditch the juggling act.",
};

export default function RootLayout({
  children,
}: Readonly<{ 
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css?family=Plus+Jakarta+Sans:500|Bebas+Neue:700|Inter:600"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#030303]">
        <PerformanceOptimizer />
        <AOSInit />
        <Navigation />
        <div className="relative">
          {children}
        </div>
        <StatsSection />
      <FooterSection /> 
      </body>
    </html>
  );
}
