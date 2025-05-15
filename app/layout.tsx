import type React from "react";
import "./globals.css";
import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "PawVerse - The Complete Animal Welfare Ecosystem",
  description:
    "Empowering communities to care for animals through technology and compassion.",
  generator: "v0.dev",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.cdnfonts.com/css/sf-pro-display"
        />
      </head>
      <body className="font-sf-pro">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
