'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { TrackedLink } from '@/components/tracked-link'
import { SECTIONS } from '@/data/links'
import { cn } from '@/lib/utils'
import type { LinkItem } from '@/types'

const FILTERS = [{ id: 'all', label: 'All' }, ...SECTIONS]

/** Each section takes its icon colour from a different container role */
const TONES: Record<string, string> = {
  community: 'bg-primary-container text-primary-container-foreground',
  tools: 'bg-tertiary-container text-tertiary-container-foreground',
  learning: 'bg-tonal text-tonal-foreground',
  guides: 'bg-primary text-primary-foreground'
}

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
      <div className="sticky top-0 z-10 -mx-3 bg-background px-3 pt-3 pb-3 sm:-mx-4 sm:px-4 lg:mx-0 lg:px-0 lg:pt-4">
        <div className="relative">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-muted-foreground"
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
            className="h-14 w-full rounded-full bg-card pr-14 pl-13 text-lg placeholder:text-muted-foreground"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('')
                inputRef.current?.focus()
              }}
              aria-label="Clear search"
              className="absolute top-1.5 right-1.5 flex size-11 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Filter by category"
          className="no-scrollbar -mx-3 mt-3 flex gap-2 overflow-x-auto px-3 py-1 sm:mx-0 sm:px-0.5"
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
                'h-10 shrink-0 border px-4 text-sm font-medium transition-[background-color,border-radius] duration-200',
                filter === id
                  ? 'rounded-[1.25rem] border-transparent bg-primary text-primary-foreground'
                  : 'rounded-xl border-transparent bg-tonal text-tonal-foreground hover:bg-tonal/70'
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-10 pt-6 pb-16">
        {sections.map(({ id, label, links }) => (
          <section key={id} aria-labelledby={id}>
            <h2 id={id} className="mb-3 px-2 text-2xl font-semibold sm:text-3xl">
              {label}
            </h2>
            <ul className="group-list sm:grid-cols-2">
              {links.map((link) => (
                <LinkRow key={link.url} tone={TONES[id]} {...link} />
              ))}
            </ul>
          </section>
        ))}

        {sections.length === 0 && (
          <div className="rounded-2xl bg-card px-6 py-14 text-center">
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

function LinkRow({
  title,
  url,
  icon: Icon,
  description,
  tone = 'bg-tonal text-tonal-foreground'
}: LinkItem & { tone?: string }) {
  return (
    <li className="sm:last:odd:col-span-2">
      <TrackedLink
        href={url}
        linkTitle={title}
        className="state-layer flex h-full items-center gap-4 px-4 py-4 sm:px-5"
      >
        <span
          aria-hidden
          className={cn('flex size-11 shrink-0 items-center justify-center rounded-full', tone)}
        >
          <Icon className="size-5.5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-lg leading-snug font-medium text-pretty">{title}</span>
          <span className="mt-0.5 block leading-snug text-muted-foreground [overflow-wrap:anywhere]">
            {description ?? hostname(url)}
          </span>
        </span>
        <ArrowUpRight aria-hidden className="size-4.5 shrink-0 text-muted-foreground" />
      </TrackedLink>
    </li>
  )
}
