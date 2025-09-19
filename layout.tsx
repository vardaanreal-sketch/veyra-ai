import type React from "react"
import type { Metadata } from "next"
import { Inter, Alegreya } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const alegreya = Alegreya({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-alegreya",
})

export const metadata: Metadata = {
  title: "Veyra AI - Your Private Sexual Health Guide",
  description: "Ask anything about sexual health. Safe, confidential, and judgment-free guidance.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${alegreya.variable} dark`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
