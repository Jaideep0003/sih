import type React from "react"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import ServiceWorkerRegistration from "@/components/service-worker-registration"
import { I18nProvider } from "@/components/i18n-provider";

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "VidyAI++ | Education for All",
  description: "Voice-first educational platform for underprivileged students",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#4f46e5" />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <I18nProvider>
            {children}
          </I18nProvider>
          <ServiceWorkerRegistration />
        </ThemeProvider>
      </body>
    </html>
  )
}