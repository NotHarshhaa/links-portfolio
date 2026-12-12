'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { TrackedLink } from '@/components/tracked-link'
import { SECTIONS } from '@/data/links'
import { cn } from '@/lib/utils'
import type { LinkItem } from '@/types'

const FILTERS = [{ id: 'all', label: 'All' }, ...SECTIONS]

const hostname = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '')

export function LinkDirectory() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const rootRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Results change height, so return to their start if the visitor has scrolled past it
  const showFirstResult = () => {
    const root = rootRef.current
    if (root && root.getBoundingClientRect().top < 0) root.scrollIntoView()
  }

  // "/" jumps to search from anywhere on the page
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return
      if (document.activeElement === inputRef.current) return
      event.preventDefault()
      inputRef.current?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const term = query.trim().toLowerCase()
  const sections = SECTIONS.filter(({ id }) => filter === 'all' || filter === id)
    .map((section) => ({
      ...section,
      links: section.links.filter(({ title, url, description = '' }) =>
        `${title} ${url} ${description}`.toLowerCase().includes(term)
      )
    }))
    .filter(({ links }) => links.length > 0)

  const reset = () => {
    setQuery('')
    setFilter('all')
    inputRef.current?.focus()
  }

  return (
    <div ref={rootRef} className="min-w-0">
      <div className="sticky top-0 z-10 -mx-4 bg-background px-4 pt-4 pb-3 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 lg:pt-12">
        <div className="relative">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
          />
          <input
            ref={inputRef}
            type="text"
            inputMode="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              showFirstResult()
            }}
            onKeyDown={(event) => event.key === 'Escape' && setQuery('')}
            placeholder="Search links"
            aria-label="Search links"
            className="h-13 w-full rounded-2xl border border-input bg-card pr-13 pl-12 text-base placeholder:text-muted-foreground"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('')
                inputRef.current?.focus()
              }}
              aria-label="Clear search"
              className="absolute top-1 right-1 flex size-11 items-center justify-center rounded-xl text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Filter by category"
          className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:px-0.5"
        >
          {FILTERS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={(event) => {
                setFilter(id)
                showFirstResult()
                event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center' })
              }}
              className={cn(
                'h-10 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors',
                filter === id
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground'
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-10 pt-5 pb-16">
        {sections.map(({ id, label, links }) => (
          <section key={id} aria-labelledby={id}>
            <h2 id={id} className="mb-3 text-lg font-semibold">
              {label}
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {links.map((link) => (
                <LinkCard key={link.url} {...link} />
              ))}
            </ul>
          </section>
        ))}

        {sections.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border px-6 py-14 text-center">
            <p className="font-medium">No links match “{query.trim()}”</p>
            <button
              type="button"
              onClick={reset}
              className="mt-3 min-h-11 px-3 text-signal underline underline-offset-4"
            >
              Show all links
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function LinkCard({ title, url, icon: Icon, description }: LinkItem) {
  return (
    <li>
      <TrackedLink
        href={url}
        linkTitle={title}
        className="group flex h-full items-start gap-3.5 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-signal"
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-signal/10 text-signal">
          <Icon className="size-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block leading-snug font-medium text-pretty">{title}</span>
          <span className="mt-1 block text-sm leading-snug text-muted-foreground [overflow-wrap:anywhere]">
            {description ?? hostname(url)}
          </span>
        </span>
        <ArrowUpRight
          aria-hidden
          className="mt-0.5 size-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal"
        />
      </TrackedLink>
    </li>
  )
}
