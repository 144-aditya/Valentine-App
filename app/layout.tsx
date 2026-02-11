import React from "react"
import type { Metadata, Viewport } from 'next'
import { Dancing_Script, Quicksand } from 'next/font/google'

import './globals.css'

const dancingScript = Dancing_Script({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

const quicksand = Quicksand({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Will You Be Mine Forever?',
  description: 'A romantic Valentine\'s proposal for the one I love.',
}

export const viewport: Viewport = {
  themeColor: '#1a0a10',
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${dancingScript.variable} ${quicksand.variable}`}>
      <body className="font-sans antialiased overflow-hidden">{children}</body>
    </html>
  )
}
