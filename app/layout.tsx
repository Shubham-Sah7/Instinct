import type { Metadata } from "next"
import { Inter, Geist_Mono, Newsreader } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  style: ["normal", "italic"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Instinct — Your life, handled.",
  description:
    "Your personal AI assistant that understands what matters to you and gets things done. Just text or call.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased scroll-smooth",
        inter.variable,
        fontMono.variable,
        newsreader.variable,
        "font-sans"
      )}
    >
      <body
        suppressHydrationWarning
        className="bg-background text-foreground selection:bg-[#EA580C]/15 selection:text-foreground"
      >
        <ThemeProvider defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
