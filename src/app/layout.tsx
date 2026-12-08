'use client'

import React from 'react'
import { Geist_Mono, Instrument_Sans, Space_Grotesk } from 'next/font/google'
import { Head } from '@/components/head'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ErrorBoundary } from '@/components/error-boundary'
import { CommandPalette } from '@/components/command-palette'
import { KeyboardHelp } from '@/components/keyboard-help'
import { QrModal } from '@/components/qr-modal'
import { TelemetryModal } from '@/components/telemetry-modal'
import { TerminalModal } from '@/components/terminal-modal'
import { cn } from '@/lib/utils'
import './globals.css'

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument-sans'
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap'
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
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
        'min-h-screen font-sans antialiased',
        instrumentSans.variable,
        spaceGrotesk.variable,
        geistMono.variable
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
      <body className="flex min-h-screen min-w-0 flex-col font-sans antialiased">
        <ErrorBoundary>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <TooltipProvider>
              <Header />
              <main id="main-content" className="min-w-0 flex-grow" tabIndex={-1}>
                {children}
              </main>
              <Footer />
              <CommandPalette />
              <KeyboardHelp />
              <QrModal />
              <TelemetryModal />
              <TerminalModal />
            </TooltipProvider>
            <Toaster position="bottom-right" />
          </ThemeProvider>
        </ErrorBoundary>
      </body>
    </html>
  )
}
