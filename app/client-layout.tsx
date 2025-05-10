"use client"

import type { ReactNode } from "react"
import { ReactLenis } from "@studio-freight/react-lenis"
import { ThemeProvider } from "@/components/theme-provider"

export default function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light">
      <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
        {children}
      </ReactLenis>
    </ThemeProvider>
  )
}
