import { cn } from '@/lib/utils'

/** Blueprint calibration trace used to separate the major page sections. */
export function StripedBox({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        'relative h-8 w-full overflow-hidden',
        className
      )}
    >
      <div
        className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2"
        style={{
          background:
            'linear-gradient(90deg, transparent, color-mix(in oklch, var(--border) 85%, transparent) 8%, color-mix(in oklch, var(--border) 85%, transparent) 44%, color-mix(in oklch, var(--signal) 55%, var(--border)) 50%, color-mix(in oklch, var(--border) 85%, transparent) 56%, color-mix(in oklch, var(--border) 85%, transparent) 92%, transparent)',
        }}
      />

      {[8, 20, 32, 44, 56, 68, 80, 92].map((position) => (
        <span
          key={position}
          className={cn(
            'absolute top-1/2 h-1.5 w-px -translate-y-1/2 bg-border/80',
            position === 44 || position === 56 ? 'h-2.5 bg-signal/70' : ''
          )}
          style={{ left: `${position}%` }}
        />
      ))}

      <span className="absolute top-1/2 left-1/2 flex size-3 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-signal/60 bg-background">
        <span className="size-1 bg-signal" />
      </span>
    </div>
  )
}
