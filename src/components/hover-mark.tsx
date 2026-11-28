import { cn } from '@/lib/utils'
import type { HTMLAttributes, ReactNode } from 'react'

type HoverMarkProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode
  /** Monospace action chip shown at bottom-right on hover */
  label?: string
  disabled?: boolean
  as?: 'div' | 'li' | 'article' | 'section'
}

/**
 * Blueprint hover: a quiet surface tint, registration brackets, and a monospace
 * action label — matching the Langfuse-style changelog row interaction.
 */
export function HoverMark({
  children,
  label,
  className,
  disabled = false,
  as: Comp = 'div',
  ...props
}: HoverMarkProps) {
  return (
    <Comp
      className={cn(
        'group/mark relative',
        !disabled && 'cursor-pointer',
        className
      )}
      {...props}
    >
      {!disabled && (
        <>
          <span
            aria-hidden
            className={cn(
              'pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-150',
              'group-hover/mark:opacity-100 group-focus-within/mark:opacity-100'
            )}
            style={{
              backgroundColor:
                'color-mix(in oklch, var(--signal) 4%, transparent)'
            }}
          />

          <span
            aria-hidden
            className="pointer-events-none absolute top-0 left-4 z-20 h-px w-8 origin-left scale-x-0 bg-signal transition-transform duration-200 group-hover/mark:scale-x-100 group-focus-within/mark:scale-x-100"
          />

          <span
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 z-20 size-3 border-t border-l border-signal opacity-0 transition-opacity duration-150 group-hover/mark:opacity-100 group-focus-within/mark:opacity-100"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute top-0 right-0 z-20 size-3 border-t border-r border-signal opacity-0 transition-opacity duration-150 group-hover/mark:opacity-100 group-focus-within/mark:opacity-100"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-0 left-0 z-20 size-3 border-b border-l border-signal opacity-0 transition-opacity duration-150 group-hover/mark:opacity-100 group-focus-within/mark:opacity-100"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute right-0 bottom-0 z-20 size-3 border-r border-b border-signal opacity-0 transition-opacity duration-150 group-hover/mark:opacity-100 group-focus-within/mark:opacity-100"
          />

          {label && (
            <span
              aria-hidden
              className={cn(
                'pointer-events-none absolute right-0 bottom-0 z-30 translate-y-1/2',
                'bg-foreground px-1.5 py-0.5 font-mono text-[10px] leading-none tracking-wide text-background whitespace-nowrap',
                'opacity-0 transition-opacity duration-150',
                'group-hover/mark:opacity-100 group-focus-within/mark:opacity-100'
              )}
            >
              {label}
            </span>
          )}
        </>
      )}

      <div className="relative z-10 h-full">{children}</div>
    </Comp>
  )
}
