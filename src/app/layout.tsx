import type { Metadata } from "next";
import "./globals.css";
import { CampusProvider } from "@/context/CampusContext";

export const metadata: Metadata = {
  title: "CampusRide — Intelligent Campus Ride-Sharing & Commute Coordination",
  description: "Connect with verified college peers for safe, scheduled, and cost-effective daily commutes and weekend journeys.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=Manrope:wght@400..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#F7F7F2] text-[#202923]">
        <CampusProvider>
          {children}
        </CampusProvider>
      </body>
    </html>
  );
}
