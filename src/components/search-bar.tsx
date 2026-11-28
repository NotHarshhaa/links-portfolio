'use client'

import { useState, useEffect, useRef } from 'react'
import { Search, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { isAnyModalOpen } from '@/hooks/use-modals'
import { cn } from '@/lib/utils'

interface SearchBarProps {
  value?: string
  onSearch: (query: string) => void
  placeholder?: string
  className?: string
}

export function SearchBar({
  value,
  onSearch,
  placeholder = 'Search links...',
  className
}: SearchBarProps) {
  const [internalQuery, setInternalQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const isControlled = value !== undefined
  const query = isControlled ? value : internalQuery

  const setQuery = (next: string) => {
    if (!isControlled) setInternalQuery(next)
    onSearch(next)
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isAnyModalOpen()) return

      const target = e.target as HTMLElement | null
      const typing =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable

      if (e.key === 'Escape') {
        const isFocused = document.activeElement === inputRef.current
        if (isFocused || query) {
          setQuery('')
          inputRef.current?.blur()
        }
        return
      }

      if (
        !typing &&
        e.key.toLowerCase() === 'f' &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey
      ) {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, onSearch, isControlled])

  return (
    <div className={cn('relative w-full max-w-md', className)}>
      <Search className="pointer-events-none absolute top-1/2 left-0 size-4 -translate-y-1/2 text-muted-foreground" />
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="h-10 w-full border-0 border-b border-border bg-transparent pr-16 pl-7 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-foreground"
        aria-label="Search links"
      />
      <div className="absolute top-1/2 right-0 flex -translate-y-1/2 items-center gap-1">
        {query ? (
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={() => setQuery('')}
            aria-label="Clear search"
          >
            <X className="size-3.5" />
          </Button>
        ) : (
          <kbd className="hidden border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline">
            F
          </kbd>
        )}
      </div>
    </div>
  )
}
