import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter, Limelight } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { AppProvider } from '@/context/app-context'
import { Toaster } from '@/components/ui/toaster'
import './globals.css'

const _inter = Inter({ subsets: ["latin"] });
const _limelight = Limelight({ weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Esports Dashboard | Player Profile',
  description: 'Track your esports performance, rankings, and trophies',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#1A1A1A',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans antialiased`}>
        <AppProvider>
          {children}
          <Toaster />
        </AppProvider>
        <Analytics />
      </body>
    </html>
  )
}
