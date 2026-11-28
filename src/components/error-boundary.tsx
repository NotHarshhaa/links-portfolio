'use client'

import { type ReactNode, Component } from 'react'
import type React from 'react'
import { AlertTriangle, RefreshCw } from 'lucide-react'

interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
}

interface ErrorBoundaryProps {
  children: ReactNode
  fallback?: ReactNode
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    if (process.env.NODE_ENV === 'development') {
      console.error('ErrorBoundary caught an error:', error, errorInfo)
    }
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null })
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <div className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
          <div className="w-full max-w-md border border-border bg-background p-6 sm:p-8">
            <div className="flex flex-col items-center space-y-5 text-center">
              <div className="flex size-12 items-center justify-center border border-destructive/40 bg-destructive/10 text-destructive">
                <AlertTriangle className="size-6" />
              </div>

              <div className="space-y-2">
                <h2 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
                  Something went wrong
                </h2>
                <p className="max-w-sm text-sm text-muted-foreground">
                  We encountered an unexpected error. Please try refreshing the page.
                </p>
              </div>

              {process.env.NODE_ENV === 'development' && this.state.error && (
                <details className="w-full text-left">
                  <summary className="mb-2 cursor-pointer font-mono text-xs text-muted-foreground hover:text-foreground">
                    Error details (development only)
                  </summary>
                  <pre className="max-h-40 overflow-auto border border-border bg-muted/30 p-3 font-mono text-xs">
                    {this.state.error.toString()}
                  </pre>
                </details>
              )}

              <button
                type="button"
                onClick={this.handleReset}
                className="inline-flex items-center gap-2 bg-foreground px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-background uppercase transition-opacity hover:opacity-90"
              >
                <RefreshCw className="size-3.5" />
                <span>Refresh Page</span>
              </button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
