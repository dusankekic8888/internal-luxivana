import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
// import { GeistSans } from "geist/font/sans"
// import { GeistMono } from "geist/font/mono"
// import { Analytics } from "@vercel/analytics/next"
import { AuthProvider } from "@/contexts/auth-context"
import { Suspense } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "KYC Platform - Professional Verification System",
  description: "Secure and compliant KYC verification for real estate investment professionals",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${inter.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>
          <AuthProvider>
            <MainLayout>{children}</MainLayout>
          </AuthProvider>
        </Suspense>
        {/* <Analytics /> */}
      </body>
    </html>
  )
}
