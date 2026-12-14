'use client'

import React from 'react'
import { Google_Sans_Flex } from 'next/font/google'
import { Head } from '@/components/head'
import { ThemeProvider } from '@/components/theme-provider'
import { ErrorBoundary } from '@/components/error-boundary'
import { cn } from '@/lib/utils'
import './globals.css'

const googleSans = Google_Sans_Flex({
  subsets: ['latin'],
  axes: ['ROND'],
  variable: '--font-google-sans',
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
        googleSans.variable,
      )}
      suppressHydrationWarning
    >
      <Head
        metadata={{
          title: 'Links | Harshhaa',
          description:
            'AI Engineer links — portfolio, resume, socials, communities, and GenAI, MLOps & Cloud resources.',
          keywords:
            'AI Engineer, Generative AI, AI Agents, MCP, RAG, LLMOps, MLOps, AI DevOps, Kubernetes, Hyderabad'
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
