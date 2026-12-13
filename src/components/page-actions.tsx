'use client'

import { useEffect, useState } from 'react'
import { Check, Moon, Share2, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { PROFILE } from '@/data/links'

const buttonClass =
  'flex size-11 items-center justify-center rounded-full bg-tonal text-tonal-foreground transition-[background-color,border-radius] duration-200 hover:bg-card active:rounded-xl'

export function PageActions() {
  const { resolvedTheme, setTheme } = useTheme()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  const share = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: `${PROFILE.name} | Links`, url: PROFILE.siteUrl })
      } else {
        await navigator.clipboard.writeText(PROFILE.siteUrl)
        setCopied(true)
      }
    } catch {
      // The visitor dismissed the share sheet, or the browser blocked clipboard access.
    }
  }

  return (
    <div className="flex items-center gap-2 tall:flex-col tall:items-end">
      <span role="status" className="rounded-full bg-background/80 px-3 py-1 text-sm empty:hidden">
        {copied ? 'Link copied' : ''}
      </span>
      <button type="button" onClick={share} aria-label="Share this page" title="Share" className={buttonClass}>
        {copied ? <Check className="size-4 text-signal" /> : <Share2 className="size-4" />}
      </button>
      {/* The `dark` class moves the switch, which avoids a hydration mismatch. */}
      <button
        type="button"
        onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
        aria-label="Toggle theme"
        title="Toggle theme"
        className="theme-switch my-1.5"
      >
        <span>
          <Sun className="dark:hidden" />
          <Moon className="hidden dark:block" />
        </span>
      </button>
    </div>
  )
}
