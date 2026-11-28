'use client'

import { forwardRef, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { ArrowUpRight, Check, Copy, Star } from 'lucide-react'
import { toast } from 'sonner'
import type { Links } from '@/types'
import { HoverMark } from '@/components/hover-mark'

interface CardLinkProps extends Links {
  className?: string
  onTrackClick?: () => void
  isLast?: boolean
  isFavorite?: boolean
  onToggleFavorite?: () => void
  visits?: number
}

const revealClasses =
  '[@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/mark:opacity-100 [@media(hover:hover)]:group-focus-within/mark:opacity-100'

const CardLink = forwardRef<HTMLAnchorElement, CardLinkProps>(
  (
    {
      className,
      icon: Icon,
      title,
      url,
      description,
      onTrackClick,
      isLast,
      isFavorite,
      onToggleFavorite,
      visits
    },
    ref
  ) => {
    const [isCopied, setIsCopied] = useState(false)
    const copyTimerRef = useRef<number | null>(null)
    const isMailto = url.startsWith('mailto:')

    useEffect(() => {
      return () => {
        if (copyTimerRef.current !== null) {
          window.clearTimeout(copyTimerRef.current)
        }
      }
    }, [])

    const handleCopy = async (e: React.MouseEvent) => {
      e.preventDefault()
      e.stopPropagation()
      try {
        await navigator.clipboard.writeText(url)
        setIsCopied(true)
        toast.success('Link copied')
        if (copyTimerRef.current !== null) {
          window.clearTimeout(copyTimerRef.current)
        }
        copyTimerRef.current = window.setTimeout(() => setIsCopied(false), 2000)
      } catch {
        toast.error('Failed to copy')
      }
    }

    return (
      <HoverMark
        as="li"
        label="Open link"
        className={cn(!isLast && 'card-link-rule', className)}
      >
        <div className="flex h-full items-start justify-between gap-3 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5">
          <Link
            ref={ref}
            href={url}
            target={isMailto ? undefined : '_blank'}
            rel={isMailto ? undefined : 'noopener noreferrer'}
            prefetch={false}
            onClick={() => onTrackClick?.()}
            className="flex min-w-0 flex-1 items-start gap-3 sm:gap-4"
            aria-label={`Visit ${title}`}
          >
            {Icon && (
              <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center border border-border bg-muted/40">
                <span className="flex size-6 items-center justify-center border border-border/70 bg-background">
                  <Icon className="size-3.5 text-foreground" />
                </span>
              </span>
            )}
            <span className="min-w-0 space-y-1">
              <span className="flex items-center gap-1.5 text-sm font-medium sm:text-base">
                {title}
                <ArrowUpRight className="size-3.5 shrink-0 opacity-40 transition-all duration-200 group-hover/mark:rotate-45 group-hover/mark:opacity-100" />
              </span>
              <span className="hidden break-all font-mono text-xs text-muted-foreground sm:block">
                {url.replace(/^https?:\/\//, '')}
              </span>
              {description && (
                <span className="block text-xs text-muted-foreground">
                  {description}
                </span>
              )}
            </span>
          </Link>

          <div className="relative z-20 mt-0.5 flex shrink-0 items-center gap-0.5">
            {typeof visits === 'number' && visits > 0 && (
              <span className="hidden px-1.5 font-mono text-[10px] text-muted-foreground tabular-nums sm:inline">
                {visits}×
              </span>
            )}
            {onToggleFavorite && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  onToggleFavorite()
                  toast.success(
                    isFavorite ? 'Removed from favorites' : 'Saved to favorites'
                  )
                }}
                className={cn(
                  'flex size-8 items-center justify-center text-muted-foreground transition-colors hover:text-foreground',
                  !isFavorite && revealClasses
                )}
                aria-label={
                  isFavorite ? 'Remove from favorites' : 'Save to favorites'
                }
                aria-pressed={isFavorite}
                title={isFavorite ? 'Unfavorite' : 'Favorite'}
              >
                <Star
                  className={cn('size-3.5', isFavorite && 'fill-current')}
                />
              </button>
            )}
            <button
              type="button"
              onClick={handleCopy}
              className={cn(
                'flex size-8 items-center justify-center text-muted-foreground transition-colors hover:text-foreground',
                revealClasses
              )}
              aria-label="Copy link"
              title="Copy link"
            >
              {isCopied ? (
                <Check className="size-3.5" />
              ) : (
                <Copy className="size-3.5" />
              )}
            </button>
          </div>
        </div>
      </HoverMark>
    )
  }
)

CardLink.displayName = 'CardLink'

export { CardLink }
