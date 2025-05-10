import type React from "react"
import "./globals.css"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "PawVerse - The Complete Animal Welfare Ecosystem",
  description: "Empowering communities to care for animals through technology and compassion.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=instrument-sans@400,500,600,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-instrument-sans">{children}</body>
    </html>
  )
}
