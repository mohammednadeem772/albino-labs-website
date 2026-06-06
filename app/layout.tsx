import type { Metadata } from 'next'
import { SITE_NAME, SITE_URL } from '@/lib/constants'
import { ModalProvider } from '@/context/ModalContext'
import { ThemeProvider } from 'next-themes'
import SEOSchema from '@/components/seo-schema'
import GoogleAnalytics from '@/components/google-analytics'
import './globals.css'

export const revalidate = 0

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'AlbinoLabs — The Modern Healthcare Operating System',
  description: 'Run your entire clinic from one platform. Patient management, appointments, EMR, pharmacy, and more — unified, secure, and multi-tenant.',
  keywords: 'clinic management, hospital software, EMR, pharmacy management, healthcare SaaS, multi-tenant',
  openGraph: {
    title: 'AlbinoLabs — The Modern Healthcare Operating System',
    description: 'Run your entire clinic from one platform. Patient management, appointments, EMR, pharmacy, and more.',
    url: SITE_URL,
    siteName: SITE_NAME,
    type: 'website',
    locale: 'en_US'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AlbinoLabs — The Modern Healthcare Operating System',
    description: 'Unified healthcare management for clinics and hospitals.'
  }
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <SEOSchema />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <ModalProvider>
            {children}
          </ModalProvider>
        </ThemeProvider>
        <GoogleAnalytics />
      </body>
    </html>
  )
}
