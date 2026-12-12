'use client'

import React from 'react'
import { Instrument_Sans, Funnel_Display } from 'next/font/google'
import { Head } from '@/components/head'
import { ThemeProvider } from '@/components/theme-provider'
import { ErrorBoundary } from '@/components/error-boundary'
import { cn } from '@/lib/utils'
import './globals.css'

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument-sans'
})

const funnelDisplay = Funnel_Display({
  subsets: ['latin'],
  variable: '--font-funnel-display',
  display: 'swap'
})

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={cn(
        'font-sans',
        instrumentSans.variable,
        funnelDisplay.variable
      )}
      suppressHydrationWarning
    >
      <Head
        metadata={{
          title: 'Links | Harshhaa',
          description:
            'Platform Engineer links — portfolio, resume, socials, communities, and DevOps/Cloud resources.',
          keywords:
            'Platform Engineer, AI Infrastructure, DevOps, Cloud, Kubernetes, MLOps, Hyderabad'
        }}
      />
      <body className="min-h-screen">
        <ErrorBoundary>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </ErrorBoundary>
      </body>
    </html>
  )
}
